const { Client, LocalAuth, MessageMedia, Poll } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const cron = require('node-cron');
const express = require('express');
const fs = require('fs');
const path = require('path');

const { formatDayChallenge, formatTomorrowChallenge, getPollsForDay } = require('./playbook');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const STATE_FILE = path.join(DATA_DIR, 'state.json');
const CONFIG_FILE = path.join(__dirname, 'config.json');
const MEDIA_DIR = path.join(DATA_DIR, 'media');
const LOG_FILE = path.join(DATA_DIR, 'activity.log');

function loadState() {
  if (fs.existsSync(STATE_FILE)) return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  return { groups: {}, paused: false };
}

function saveState(s) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(s, null, 2));
}

function loadConfig() {
  return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
}

function logActivity(action, details) {
  const ts = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const line = `[${ts}] ${action}: ${JSON.stringify(details)}\n`;
  fs.appendFileSync(LOG_FILE, line);
  console.log(line.trim());
}

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(MEDIA_DIR)) fs.mkdirSync(MEDIA_DIR, { recursive: true });

let state = loadState();
const config = loadConfig();

// --- Multi-account support ---
// config.accounts is an array of { name, dataPath, groups: ["GroupName1", ...] }
// If not set, falls back to a single default account.
const accounts = config.accounts || [{ name: 'default', dataPath: '.wwebjs_auth' }];
const clients = {};

function createClient(account) {
  const authPath = path.resolve(account.dataPath || path.join(DATA_DIR, `auth_${account.name}`));
  if (!fs.existsSync(authPath)) fs.mkdirSync(authPath, { recursive: true });

  const client = new Client({
    authStrategy: new LocalAuth({ dataPath: authPath }),
    puppeteer: {
      headless: true,
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || '/usr/bin/chromium',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--disable-software-rasterizer',
        '--disable-extensions',
        '--disable-background-networking',
        '--disable-default-apps',
        '--disable-translate',
        '--no-first-run'
      ],
      protocolTimeout: 180000
    }
  });

  client.on('qr', (qr) => {
    console.log(`\n=== SCAN QR FOR ACCOUNT: ${account.name} ===`);
    qrcode.generate(qr, { small: true });
    console.log('===\n');
  });

  client.on('ready', () => {
    console.log(`Account "${account.name}" ready`);
    logActivity('ACCOUNT_READY', { account: account.name });
  });

  client.on('authenticated', () => console.log(`Account "${account.name}" authenticated`));
  client.on('auth_failure', (msg) => console.error(`Account "${account.name}" auth failed:`, msg));
  client.on('disconnected', (reason) => {
    console.log(`Account "${account.name}" disconnected:`, reason);
    setTimeout(() => client.initialize(), 15000);
  });

  clients[account.name] = { client, config: account };
  return client;
}

// Resolve which client should message a given group
function getClientForGroup(groupName) {
  const info = state.groups[groupName];
  if (!info) return null;

  // If group has an explicit account assignment, use that
  if (info.account && clients[info.account]) return clients[info.account].client;

  // Check config-level account-to-group mappings
  for (const acc of accounts) {
    if (acc.groups && acc.groups.includes(groupName)) return clients[acc.name]?.client;
  }

  // Fall back to first connected account
  for (const acc of Object.values(clients)) {
    if (acc.client.info) return acc.client;
  }
  return null;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getActiveGroups() {
  const active = {};
  for (const [name, info] of Object.entries(state.groups)) {
    if (info.currentDay >= 1 && info.currentDay <= 21 && !info.paused && !info.completed) {
      active[name] = info;
    }
  }
  return active;
}

// --- Sending with human-like delays ---

function humanDelay() {
  // Random delay between 3-8 seconds to mimic human behavior
  return 3000 + Math.random() * 5000;
}

async function sendToGroup(groupName, message, mediaPath) {
  const client = getClientForGroup(groupName);
  const info = state.groups[groupName];
  if (!client || !info) {
    logActivity('SEND_FAILED', { group: groupName, error: 'no client or group not found' });
    return false;
  }

  try {
    if (mediaPath && fs.existsSync(mediaPath)) {
      const media = MessageMedia.fromFilePath(mediaPath);
      await client.sendMessage(info.groupId, media, { caption: message });
    } else {
      await client.sendMessage(info.groupId, message);
    }
    logActivity('MESSAGE_SENT', { group: groupName, account: info.account || 'default', preview: message.substring(0, 60) });
    return true;
  } catch (err) {
    logActivity('MESSAGE_FAILED', { group: groupName, error: err.message });
    return false;
  }
}

async function sendPollToGroup(groupName, question, options) {
  const client = getClientForGroup(groupName);
  const info = state.groups[groupName];
  if (!client || !info) return false;

  try {
    const poll = new Poll(question, options, { allowMultipleAnswers: false });
    await client.sendMessage(info.groupId, poll);
    logActivity('POLL_SENT', { group: groupName, question });
    return true;
  } catch (err) {
    logActivity('POLL_FAILED', { group: groupName, error: err.message });
    return false;
  }
}

// --- Video resolution ---
// Videos can be: media/day5.mp4, media/day5.mov, or mapped via config.videoMap

function resolveVideoForDay(dayNum) {
  // 1. Check config-level video mapping (day -> filename or Drive ID)
  if (config.videoMap && config.videoMap[String(dayNum)]) {
    const mapped = path.join(MEDIA_DIR, config.videoMap[String(dayNum)]);
    if (fs.existsSync(mapped)) return mapped;
  }

  // 2. Check standard naming: day5.mp4, day5.mov, day5.mp4
  for (const ext of ['mp4', 'mov', 'MP4', 'MOV']) {
    const file = path.join(MEDIA_DIR, `day${dayNum}.${ext}`);
    if (fs.existsSync(file)) return file;
  }

  return null;
}

// --- Scheduled jobs (core: daily challenge + polls only) ---

function setupScheduledJobs() {
  const tz = config.timezone || 'Asia/Kolkata';

  // 9 AM — Day challenge with video (per-group day)
  cron.schedule(config.schedule.dayChallenge, async () => {
    if (state.paused) return;
    const groups = Object.entries(state.groups);

    for (const [name, info] of groups) {
      if (info.paused || info.completed || info.currentDay < 1 || info.currentDay > 21) continue;

      const msg = formatDayChallenge(info.currentDay);
      if (!msg) continue;

      const video = resolveVideoForDay(info.currentDay);
      await sendToGroup(name, msg, video);
      logActivity('DAY_CHALLENGE', { group: name, day: info.currentDay, hasVideo: !!video });
      await sleep(humanDelay());
    }
  }, { timezone: tz });

  // 8 PM — Polls (per-group day)
  cron.schedule(config.schedule.eveningPolls, async () => {
    if (state.paused) return;

    for (const [name, info] of Object.entries(state.groups)) {
      if (info.paused || info.completed || info.currentDay < 1 || info.currentDay > 21) continue;

      const polls = getPollsForDay(info.currentDay);
      for (const poll of polls) {
        await sendPollToGroup(name, poll.question, poll.options);
        await sleep(humanDelay());
      }
      await sleep(humanDelay());
    }
  }, { timezone: tz });

  // 10 PM — Tomorrow's preview + advance day (per-group)
  cron.schedule(config.schedule.tomorrowChallenge, async () => {
    if (state.paused) return;

    for (const [name, info] of Object.entries(state.groups)) {
      if (info.paused || info.completed || info.currentDay < 1) continue;

      if (info.currentDay >= 21) {
        info.completed = true;
        info.completedOn = new Date().toISOString();
        logActivity('CHALLENGE_COMPLETED', { group: name });
        await sendToGroup(name, '*Congratulations! You have completed the 21-Day Move-a-thon!*\n\nYour consistency and dedication have brought you this far. Keep the momentum going!\n\nStay Strong\nPain Free Club');
      } else {
        const msg = formatTomorrowChallenge(info.currentDay + 1);
        if (msg) await sendToGroup(name, msg);
        info.currentDay++;
        logActivity('DAY_ADVANCED', { group: name, newDay: info.currentDay });
      }
      await sleep(humanDelay());
    }
    saveState(state);
  }, { timezone: tz });

  console.log('Scheduled: 9AM challenges, 8PM polls, 10PM preview+advance');
}

// --- HTTP API ---

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  const connectedAccounts = Object.entries(clients)
    .filter(([, v]) => v.client.info)
    .map(([name]) => name);
  res.json({
    status: 'ok',
    connectedAccounts,
    activeGroups: Object.keys(getActiveGroups()).length,
    totalGroups: Object.keys(state.groups).length,
    globalPaused: state.paused
  });
});

app.get('/dashboard', (req, res) => {
  const rows = Object.entries(state.groups).map(([name, info]) => ({
    name,
    day: info.currentDay,
    status: info.completed ? 'completed' : info.paused ? 'paused' : info.currentDay >= 1 ? 'active' : 'not started',
    account: info.account || 'default',
    startedOn: info.startedOn || null,
    completedOn: info.completedOn || null
  }));
  res.json({ globalPaused: state.paused, groups: rows, accounts: Object.keys(clients) });
});

app.get('/list-wa-groups', async (req, res) => {
  const accountName = req.query.account;
  const results = [];

  for (const [name, { client }] of Object.entries(clients)) {
    if (accountName && name !== accountName) continue;
    if (!client.info) continue;
    try {
      const chats = await client.getChats();
      const groups = chats.filter(c => c.isGroup).map(g => ({
        account: name,
        name: g.name,
        id: g.id._serialized,
        participants: g.participants?.length || 0
      }));
      results.push(...groups);
    } catch (err) {
      results.push({ account: name, error: err.message });
    }
  }
  res.json(results);
});

// Add a group, assign to an account, optionally start at a day
app.post('/add-group', (req, res) => {
  const { name, groupId, startDay, account } = req.body;
  if (!name || !groupId) return res.status(400).json({ error: 'name and groupId required' });
  const day = startDay || 0;
  state.groups[name] = {
    groupId,
    currentDay: day,
    paused: false,
    completed: false,
    account: account || 'default',
    startedOn: day >= 1 ? new Date().toISOString() : null,
    completedOn: null
  };
  saveState(state);
  logActivity('GROUP_ADDED', { name, groupId, account: account || 'default', startDay: day });
  res.json({ message: `Group "${name}" added at day ${day}`, group: state.groups[name] });
});

app.post('/remove-group', (req, res) => {
  const { name } = req.body;
  if (!state.groups[name]) return res.status(404).json({ error: 'Group not found' });
  delete state.groups[name];
  saveState(state);
  res.json({ message: `Group "${name}" removed` });
});

app.post('/start-challenge', (req, res) => {
  const { name, startDay } = req.body;
  if (!name || !state.groups[name]) return res.status(404).json({ error: 'Group not found' });
  const day = startDay || 1;
  if (day < 1 || day > 21) return res.status(400).json({ error: 'startDay must be 1-21' });
  state.groups[name].currentDay = day;
  state.groups[name].paused = false;
  state.groups[name].completed = false;
  state.groups[name].startedOn = new Date().toISOString();
  state.groups[name].completedOn = null;
  saveState(state);
  logActivity('CHALLENGE_STARTED', { group: name, day });
  res.json({ message: `"${name}" started at Day ${day}` });
});

app.post('/set-day', (req, res) => {
  const { name, day } = req.body;
  if (!name || !day || !state.groups[name]) return res.status(400).json({ error: 'name and day required, group must exist' });
  if (day < 1 || day > 21) return res.status(400).json({ error: 'day must be 1-21' });
  state.groups[name].currentDay = day;
  state.groups[name].completed = false;
  saveState(state);
  res.json({ message: `"${name}" set to Day ${day}` });
});

app.post('/pause-group', (req, res) => {
  const { name } = req.body;
  if (!state.groups[name]) return res.status(404).json({ error: 'Group not found' });
  state.groups[name].paused = true;
  saveState(state);
  res.json({ message: `"${name}" paused` });
});

app.post('/resume-group', (req, res) => {
  const { name } = req.body;
  if (!state.groups[name]) return res.status(404).json({ error: 'Group not found' });
  state.groups[name].paused = false;
  saveState(state);
  res.json({ message: `"${name}" resumed` });
});

app.post('/pause', (req, res) => {
  state.paused = true;
  saveState(state);
  res.json({ message: 'Bot globally paused' });
});

app.post('/resume', (req, res) => {
  state.paused = false;
  saveState(state);
  res.json({ message: 'Bot globally resumed' });
});

// Manual trigger: send a specific day's challenge to a group
app.post('/send-day', async (req, res) => {
  const { name, day } = req.body;
  if (!name || !state.groups[name]) return res.status(404).json({ error: 'Group not found' });
  const dayNum = day || state.groups[name].currentDay;
  const msg = formatDayChallenge(dayNum);
  if (!msg) return res.status(400).json({ error: `No challenge for day ${dayNum}` });
  const video = resolveVideoForDay(dayNum);
  await sendToGroup(name, msg, video);
  res.json({ message: `Day ${dayNum} sent to "${name}"`, hasVideo: !!video });
});

// Manual trigger: send polls for a specific day
app.post('/send-polls-for-day', async (req, res) => {
  const { name, day } = req.body;
  if (!name || !state.groups[name]) return res.status(404).json({ error: 'Group not found' });
  const dayNum = day || state.groups[name].currentDay;
  const polls = getPollsForDay(dayNum);
  if (polls.length === 0) return res.json({ message: `No polls for day ${dayNum}` });
  for (const poll of polls) {
    await sendPollToGroup(name, poll.question, poll.options);
    await sleep(humanDelay());
  }
  res.json({ message: `${polls.length} polls sent for Day ${dayNum} to "${name}"` });
});

// Manual: send any message to a specific group or all active
app.post('/send-message', async (req, res) => {
  const { message, group, mediaPath } = req.body;
  if (!message) return res.status(400).json({ error: 'message required' });
  if (group) {
    if (!state.groups[group]) return res.status(404).json({ error: 'Group not found' });
    await sendToGroup(group, message, mediaPath);
  } else {
    for (const name of Object.keys(getActiveGroups())) {
      await sendToGroup(name, message, mediaPath);
      await sleep(humanDelay());
    }
  }
  res.json({ message: 'Sent' });
});

// Check which days have videos available
app.get('/video-status', (req, res) => {
  const status = {};
  for (let d = 1; d <= 21; d++) {
    const video = resolveVideoForDay(d);
    status[d] = video ? path.basename(video) : null;
  }
  res.json(status);
});

// Dashboard UI
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard.html'));
});

// Activity log
app.get('/logs', (req, res) => {
  const lines = req.query.lines || 50;
  if (!fs.existsSync(LOG_FILE)) return res.json({ logs: [] });
  const all = fs.readFileSync(LOG_FILE, 'utf8').trim().split('\n');
  res.json({ logs: all.slice(-lines) });
});

// --- Start ---

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`PFC Community WA Bot running on 0.0.0.0:${PORT}`);
});

// Prevent crashes from killing the process
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception (kept alive):', err.message || err);
});
process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection (kept alive):', err.message || err);
});

// Initialize WhatsApp account with retry
async function initAccount(account) {
  for (let attempt = 1; attempt <= 5; attempt++) {
    console.log(`Initializing "${account.name}" (attempt ${attempt}/5)...`);
    try {
      const client = createClient(account);
      await client.initialize();
      console.log(`"${account.name}" initialized successfully`);
      return;
    } catch (err) {
      console.error(`"${account.name}" init failed (attempt ${attempt}):`, err.message);
      delete clients[account.name];
      if (attempt < 5) {
        const delay = attempt * 15000;
        console.log(`Waiting ${delay / 1000}s before retry...`);
        await new Promise(r => setTimeout(r, delay));
      }
    }
  }
  console.error(`"${account.name}" failed after 5 attempts. Use /health to check status.`);
}

// Delay WhatsApp init to let the HTTP server stabilize
setTimeout(async () => {
  for (const account of accounts) {
    await initAccount(account);
  }
}, 3000);

// Set up cron jobs after startup
setTimeout(() => setupScheduledJobs(), 5000);

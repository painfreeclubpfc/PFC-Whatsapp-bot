const DAY_CHALLENGES = {
  1: {
    theme: 'Getting Started',
    hasVideo: true,
    activities: [
      { emoji: '\u{1F4F1}', category: 'Setup', text: 'Download the PFC App and log in with your registered number' },
      { emoji: '\u{1F465}', category: 'Community', text: 'Join the WhatsApp group and introduce yourself' },
      { emoji: '\u{1F957}', category: 'Nutrition', text: 'Fill out the food guide selection form' },
      { emoji: '\u{1F3A5}', category: 'Learning', text: 'Watch the app tutorial videos shared in the group' }
    ]
  },
  2: {
    theme: 'Calming the Nervous System',
    activities: [
      { emoji: '\u{1F32C}', category: 'Breathing', text: 'Slow breathing (4s inhale, 6s exhale) \u00D7 10 rounds' },
      { emoji: '\u{1F9E0}', category: 'Neck movements', text: 'Gentle neck rotations (no jerks)' },
      { emoji: '\u{1F34E}', category: 'Nutrition', text: 'Include 1 seasonal fruit in your meals' },
      { emoji: '\u{1F4F5}', category: 'Sleep', text: 'Avoid screens 30 minutes before bed' }
    ]
  },
  3: {
    theme: 'Focus, Strength & Stillness',
    activities: [
      { emoji: '\u{1F9E0}', category: 'Focus', text: 'Count backwards from 100 to 1' },
      { emoji: '\u{1F504}', category: 'Movement', text: 'Gentle shoulder rotations' },
      { emoji: '\u{1F957}', category: 'Nutrition', text: 'Include protein (dal/paneer/eggs/sprouts)' },
      { emoji: '\u{1F9D8}\u200D\u2640\uFE0F', category: 'Stillness', text: '5 minutes observing your breath' }
    ]
  },
  4: {
    theme: 'Light Activity & Positivity',
    activities: [
      { emoji: '\u{1F4D6}', category: 'Reading', text: '5 pages of a positive book' },
      { emoji: '\u{1F6B6}\u200D\u2640\uFE0F', category: 'Walk', text: '15-minute easy walk' },
      { emoji: '\u{1F96C}', category: 'Nutrition', text: 'Add green vegetables to your meals' },
      { emoji: '\u{1F9B5}', category: 'Recovery', text: 'Elevate your legs for 5 minutes' }
    ]
  },
  5: {
    theme: 'Emotional Balance',
    activities: [
      { emoji: '\u{1F4AC}', category: 'Affirmations', text: 'Say 5 positive affirmations aloud' },
      { emoji: '\u{1F9B6}', category: 'Exercise', text: 'Slow ankle exercises' },
      { emoji: '\u{1F6AB}', category: 'Nutrition', text: 'Avoid sugar today' },
      { emoji: '\u{1F3B6}', category: 'Relaxation', text: 'Calming music, eyes closed, 20\u201330 minutes' }
    ]
  },
  6: {
    theme: 'Deep Relaxation & Release',
    activities: [
      { emoji: '\u{1F56F}', category: 'Focus', text: 'Candle gazing (Tratak) for 3 minutes' },
      { emoji: '\u{1F9D8}\u200D\u2640\uFE0F', category: 'Stretching', text: 'Full-body stretch for 10 minutes' },
      { emoji: '\u{1F33F}', category: 'Nutrition', text: 'Add turmeric or ginger to your food' },
      { emoji: '\u{1F6C1}', category: 'Recovery', text: 'Take a warm bath' }
    ]
  },
  7: {
    theme: 'Connection & Reset',
    hasVideo: true,
    activities: [
      { emoji: '\u{1F4DE}', category: 'Connection', text: 'Call an old friend or loved one' },
      { emoji: '\u{1F6B6}\u200D\u2640\uFE0F', category: 'Walk', text: '15-minute relaxed walk' },
      { emoji: '\u{1F372}', category: 'Nutrition', text: 'Only home-cooked food today' },
      { emoji: '\u{1F4D6}', category: 'Reading', text: '5 pages before bedtime' }
    ]
  },
  8: {
    theme: 'Building Clarity & Strength',
    activities: [
      { emoji: '\u{1F3AF}', category: 'Goal setting', text: 'Write down 1 clear health goal' },
      { emoji: '\u{1F4AA}', category: 'Exercise', text: 'Alternate toe touch (5 reps \u00D7 2 sets)' },
      { emoji: '\u{1F4A7}', category: 'Hydration', text: '2 extra glasses of water' },
      { emoji: '\u{1F319}', category: 'Breathing', text: '5 minutes deep breathing before sleep' }
    ]
  },
  9: {
    theme: 'Energy & Sunlight',
    hasVideo: true,
    activities: [
      { emoji: '\u2600', category: 'Sun exposure', text: '15 minutes in natural sunlight' },
      { emoji: '\u{1F9B5}', category: 'Exercise', text: 'Seated leg raises (5 reps each leg)' },
      { emoji: '\u{1F330}', category: 'Nutrition', text: 'Soaked almonds or walnuts in breakfast' },
      { emoji: '\u{1F4F5}', category: 'Digital', text: 'No phone after dinner' }
    ]
  },
  10: {
    theme: 'Awareness & Movement Flow',
    hasVideo: true,
    activities: [
      { emoji: '\u{1F9E0}', category: 'Awareness', text: 'Observe your thoughts without judgment' },
      { emoji: '\u{1F6B6}', category: 'Movement', text: 'Stand or move every hour' },
      { emoji: '\u{1F9C2}', category: 'Nutrition', text: 'Reduce salt intake today' },
      { emoji: '\u{1F3B6}', category: 'Relaxation', text: 'Calming music for 5\u20137 minutes' }
    ]
  },
  11: {
    theme: 'Mood & Gentle Strength',
    hasVideo: true,
    activities: [
      { emoji: '\u{1F60A}', category: 'Smiling', text: 'Smile consciously 5+ times today' },
      { emoji: '\u{1F3CB}\uFE0F', category: 'Exercise', text: 'Water bottle lifts (10 reps \u00D7 2 sets)' },
      { emoji: '\u{1F95B}', category: 'Nutrition', text: 'Include curd or chaach in your meal' },
      { emoji: '\u{1F9D8}', category: 'Stretching', text: 'Gentle stretching before bed' }
    ]
  },
  12: {
    theme: 'Detox, Mobility & Mental Clarity',
    activities: [
      { emoji: '\u{1F4DD}', category: 'Journaling', text: 'Write your thoughts freely for 5 minutes' },
      { emoji: '\u{1F9B4}', category: 'Mobility', text: 'Ankle mobility exercises' },
      { emoji: '\u{1F6AB}', category: 'Nutrition', text: 'Avoid fried and packaged foods' },
      { emoji: '\u{1F375}', category: 'Night routine', text: 'Turmeric milk or green tea before bed' }
    ]
  },
  13: {
    theme: 'Patience, Discipline & Inner Stability',
    activities: [
      { emoji: '\u{1F9D8}', category: 'Emotional', text: 'Practice patience, avoid reactive responses' },
      { emoji: '\u{1F6B6}', category: 'Walk', text: '10 min morning walk + 10 min evening walk' },
      { emoji: '\u{1F957}', category: 'Nutrition', text: 'Fiber-rich foods + protein in every meal' },
      { emoji: '\u{1F4D6}', category: 'Reading', text: '10 pages of a good book' }
    ]
  },
  14: {
    theme: 'Gratitude & Recovery',
    hasVideo: true,
    activities: [
      { emoji: '\u{1F64F}', category: 'Gratitude', text: 'Write 3 things you are grateful for' },
      { emoji: '\u{1F4A7}', category: 'Hydration', text: '2 extra glasses of water today' },
      { emoji: '\u{1F957}', category: 'Nutrition', text: 'Add sprouts or fresh salad to your meal' },
      { emoji: '\u{1F9D8}', category: 'Stretching', text: 'Full-body gentle stretch' }
    ]
  },
  15: {
    theme: 'Visualization & Identity Shift',
    hasVideo: true,
    activities: [
      { emoji: '\u{1F31F}', category: 'Visualization', text: 'Imagine your healthiest, strongest self' },
      { emoji: '\u{1F6B6}', category: 'Exercise', text: 'March walk (focus on control + stability)' },
      { emoji: '\u{1F957}', category: 'Nutrition', text: 'Protein in at least 2 meals' },
      { emoji: '\u{1F634}', category: 'Sleep', text: 'Go to bed before 10:30 PM' }
    ]
  },
  16: {
    theme: 'Emotional Strength & Discipline',
    activities: [
      { emoji: '\u{1F6AB}', category: 'Discipline', text: 'Avoid complaining all day' },
      { emoji: '\u{1F4AA}', category: 'Exercise', text: 'Arm circles with light weights or water bottles' },
      { emoji: '\u{1F957}', category: 'Nutrition', text: 'Avoid fried and packaged foods' },
      { emoji: '\u{1F32C}', category: 'Breathing', text: '10 minutes of deep breathing' }
    ]
  },
  17: {
    theme: 'Joyful Expression & Energy',
    hasVideo: true,
    activities: [
      { emoji: '\u{1F483}', category: 'Movement', text: 'Dance freely to your favourite music' },
      { emoji: '\u2600', category: 'Sunlight', text: '10\u201315 minutes of natural light' },
      { emoji: '\u{1F34E}', category: 'Nutrition', text: 'Include seasonal fruits' },
      { emoji: '\u{1F4D6}', category: 'Reading', text: '10 pages of a book' }
    ]
  },
  18: {
    theme: 'Digital Detox & Reset',
    hasVideo: true,
    activities: [
      { emoji: '\u{1F4F5}', category: 'Detox', text: '1 hour screen-free break' },
      { emoji: '\u{1F9D8}', category: 'Stretching', text: '10\u201315 minutes of gentle stretching' },
      { emoji: '\u{1F957}', category: 'Nutrition', text: 'Anti-inflammatory foods (turmeric, ginger, green leafy)' },
      { emoji: '\u{1F3B6}', category: 'Relaxation', text: 'Calming music before sleep' }
    ]
  },
  19: {
    theme: 'Forgiveness & Emotional Healing',
    activities: [
      { emoji: '\u{1F49B}', category: 'Forgiveness', text: 'Release one emotional burden or negative thought' },
      { emoji: '\u{1F6B6}', category: 'Movement', text: 'Light movement or stretching' },
      { emoji: '\u{1F34E}', category: 'Nutrition', text: 'Seasonal fruits and vegetables' },
      { emoji: '\u{1F9B5}', category: 'Recovery', text: 'Alternate leg raises for 5 minutes' }
    ]
  },
  20: {
    theme: 'Silence & Deep Reflection',
    activities: [
      { emoji: '\u{1F92B}', category: 'Silence', text: '1 hour in silence (Maun)' },
      { emoji: '\u{1F6B6}', category: 'Movement', text: '10-minute walk + stretching' },
      { emoji: '\u{1F6AB}', category: 'Nutrition', text: 'No outside food today' },
      { emoji: '\u{1F319}', category: 'Routine', text: 'Early, light dinner' }
    ]
  },
  21: {
    theme: 'Completion & Integration',
    activities: [
      { emoji: '\u{1F4DD}', category: 'Reflection', text: 'Write about your complete 21-day journey' },
      { emoji: '\u{1F6B6}', category: 'Movement', text: '20-minute peaceful walk' },
      { emoji: '\u{1F957}', category: 'Nutrition', text: 'Integrate all healthy habits learned' },
      { emoji: '\u{1F64F}', category: 'Gratitude', text: 'Gratitude + breathing to close the challenge' }
    ]
  }
};

const POLL_TEMPLATES = {
  exercise: (activity) => ({
    question: `Did you complete your ${activity} today?`,
    options: ['\u2705 Yes, completed!', '\u23F3 Not yet, will do it!', '\u{1F4AA} Planning to do it soon!']
  }),
  nutrition: (activity) => ({
    question: `Did you ${activity} today?`,
    options: ['\u2705 Yes, done!', '\u{1F7E1} Partially', '\u274C Not yet']
  }),
  mindset: (activity) => ({
    question: `Have you ${activity} today?`,
    options: ['\u2705 Yes, practised!', '\u{1F7E1} Tried for a few minutes', '\u274C Not yet']
  }),
  lifestyle: (activity) => ({
    question: `Did you ${activity} today?`,
    options: ['\u2705 Yes, completed!', '\u23F3 Will do before bed', '\u274C Couldn\'t today']
  })
};

const POLL_MAP = {
  2: [
    { type: 'exercise', activity: 'complete your slow breathing (10 rounds)' },
    { type: 'nutrition', activity: 'include 1 seasonal fruit in your meals' }
  ],
  3: [
    { type: 'mindset', activity: 'counted backwards from 100 to 1' },
    { type: 'exercise', activity: 'complete your gentle shoulder rotations' },
    { type: 'nutrition', activity: 'include protein in your meals' }
  ],
  4: [
    { type: 'mindset', activity: 'read 5 pages of a positive or uplifting book' },
    { type: 'exercise', activity: 'complete your 15-minute easy walk' },
    { type: 'nutrition', activity: 'include green vegetables in your meals' }
  ],
  5: [
    { type: 'mindset', activity: 'spoken your 5 positive affirmations' },
    { type: 'exercise', activity: 'complete your slow ankle exercises' },
    { type: 'nutrition', activity: 'avoid sugar' },
    { type: 'lifestyle', activity: 'spend 20\u201330 minutes listening to calming music with eyes closed' }
  ],
  6: [
    { type: 'mindset', activity: 'practised candle gazing (Tratak) for 3 minutes' },
    { type: 'exercise', activity: 'complete your full-body stretch' },
    { type: 'nutrition', activity: 'add turmeric or ginger to your food' }
  ],
  7: [
    { type: 'lifestyle', activity: 'spend some time reading before bedtime' },
    { type: 'nutrition', activity: 'eat only home-cooked food' },
    { type: 'exercise', activity: 'complete your 15-minute walk' },
    { type: 'mindset', activity: 'reconnected with an old friend or loved one' }
  ],
  8: [
    { type: 'mindset', activity: 'written down one clear health goal' },
    { type: 'exercise', activity: 'complete your Alternate Toe Touch (5 reps \u00D7 2 sets)' },
    { type: 'nutrition', activity: 'drink 2 extra glasses of water' },
    { type: 'lifestyle', activity: 'practise 5 minutes of deep breathing before sleeping' }
  ],
  9: [
    { type: 'lifestyle', activity: 'take 15 minutes to enjoy natural sunlight' },
    { type: 'exercise', activity: 'complete your seated leg raises' },
    { type: 'nutrition', activity: 'include soaked almonds or walnuts in your breakfast' }
  ],
  10: [
    { type: 'mindset', activity: 'taken a moment to observe your thoughts' },
    { type: 'exercise', activity: 'get up and move every hour' },
    { type: 'nutrition', activity: 'been mindful of your salt intake' },
    { type: 'lifestyle', activity: 'listen to calming music for 5\u20137 minutes' }
  ],
  11: [
    { type: 'mindset', activity: 'smiled consciously 5+ times today' },
    { type: 'exercise', activity: 'complete your water bottle lifts (10 reps \u00D7 2 sets)' },
    { type: 'nutrition', activity: 'include curd or chaach in your meal' }
  ],
  12: [
    { type: 'mindset', activity: 'taken a few minutes to journal your thoughts and feelings' },
    { type: 'exercise', activity: 'practise your ankle mobility exercises' },
    { type: 'nutrition', activity: 'avoid fried and packaged foods' },
    { type: 'lifestyle', activity: 'follow your night routine (turmeric milk or green tea)' }
  ],
  13: [
    { type: 'mindset', activity: 'practised patience and avoided reactive responses' },
    { type: 'exercise', activity: 'complete your morning + evening walk (10 min each)' },
    { type: 'nutrition', activity: 'include fiber-rich foods and protein in every meal' }
  ],
  14: [
    { type: 'mindset', activity: 'written 3 things you are grateful for' },
    { type: 'nutrition', activity: 'drink 2 extra glasses of water' },
    { type: 'exercise', activity: 'complete your full-body gentle stretch' }
  ],
  15: [
    { type: 'mindset', activity: 'visualized your healthiest and strongest self' },
    { type: 'exercise', activity: 'complete your march walk with focus on stability and control' },
    { type: 'nutrition', activity: 'include protein in at least two meals' },
    { type: 'lifestyle', activity: 'go to bed before 10:30 PM' }
  ],
  16: [
    { type: 'mindset', activity: 'avoided complaining throughout the day' },
    { type: 'exercise', activity: 'complete your arm circles using light weights or water bottles' },
    { type: 'nutrition', activity: 'avoid fried and packaged foods' },
    { type: 'lifestyle', activity: 'practise 10 minutes of deep breathing' }
  ],
  17: [
    { type: 'exercise', activity: 'give yourself a little dance break' },
    { type: 'lifestyle', activity: 'soak up some sunshine' },
    { type: 'nutrition', activity: 'add some seasonal goodness to your plate' },
    { type: 'mindset', activity: 'read 10 pages of a book' }
  ],
  18: [
    { type: 'lifestyle', activity: 'take a 1-hour screen-free break' },
    { type: 'exercise', activity: 'complete your 10\u201315 minutes of gentle stretching' },
    { type: 'nutrition', activity: 'include anti-inflammatory foods (turmeric, ginger, green leafy)' }
  ],
  19: [
    { type: 'mindset', activity: 'consciously released one emotional burden or negative thought' },
    { type: 'exercise', activity: 'do light movement or stretching' },
    { type: 'nutrition', activity: 'include seasonal fruits and vegetables in your meals' },
    { type: 'exercise', activity: 'complete 5 minutes of alternate leg raises' }
  ],
  20: [
    { type: 'lifestyle', activity: 'spend 1 hour in silence (Maun)' },
    { type: 'exercise', activity: 'complete your 10-minute walk + stretching' },
    { type: 'nutrition', activity: 'eat only home-cooked food today' }
  ],
  21: [
    { type: 'mindset', activity: 'written about your complete 21-day journey' },
    { type: 'exercise', activity: 'complete your 20-minute peaceful walk' },
    { type: 'mindset', activity: 'completed your gratitude + breathing to close the challenge' }
  ]
};

function formatDayChallenge(dayNum) {
  const day = DAY_CHALLENGES[dayNum];
  if (!day) return null;
  let msg = `*Day ${dayNum} \u2013 ${day.theme}*\n\n`;
  for (const act of day.activities) {
    msg += `${act.emoji} *${act.category}:* ${act.text}\n`;
  }
  msg += '\nStay Strong\nPain Free Club';
  return msg.trim();
}

function formatTomorrowChallenge(dayNum) {
  const day = DAY_CHALLENGES[dayNum];
  if (!day) return null;
  let msg = `*TOMORROW'S CHALLENGE*\n\n*Day ${dayNum} \u2013 ${day.theme}*\n\n`;
  for (const act of day.activities) {
    msg += `${act.emoji} *${act.category}:* ${act.text}\n`;
  }
  msg += '\nGet ready and stay consistent!';
  return msg.trim();
}

function getPollsForDay(dayNum) {
  const pollDefs = POLL_MAP[dayNum];
  if (!pollDefs) return [];
  return pollDefs.map(p => POLL_TEMPLATES[p.type](p.activity));
}

module.exports = {
  DAY_CHALLENGES,
  POLL_TEMPLATES,
  POLL_MAP,
  formatDayChallenge,
  formatTomorrowChallenge,
  getPollsForDay
};

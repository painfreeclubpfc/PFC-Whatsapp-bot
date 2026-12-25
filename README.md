# PFC Community WhatsApp Bot

Automated 21-day Move-a-thon challenge bot for Pain Free Club Silver Members.

## What it does
- **9 AM** — Sends the day's challenge message (with video on days 1, 7, 9, 10, 11, 14, 15, 17, 18)
- **8 PM** — Sends evening polls (3-4 polls per day tracking each activity)
- **10 PM** — Sends tomorrow's challenge preview + advances the day counter

## Setup

### 1. Deploy on Railway
- Connect this repo to Railway
- Add a **Volume** mounted at `/app/data` for persistent session storage
- Railway auto-detects the Dockerfile

### 2. Scan QR Codes
Check Railway logs after deploy. Scan QR codes with your WhatsApp numbers.

### 3. Add Groups
Use the dashboard or API to add active Move-a-thon groups:
```
POST /add-group
{
  "name": "Batch-H",
  "groupId": "120363xxxxx@g.us",
  "startDay": 1,
  "account": "number-1"
}
```

### 4. Upload Videos
Download the 9 challenge videos from Drive, rename per `config.json` videoSources mapping, and place in `media/` folder.

## API Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/status` | GET | Bot status + all group states |
| `/dashboard` | GET | Visual dashboard |
| `/add-group` | POST | Add a group to the challenge |
| `/remove-group` | POST | Remove a group |
| `/pause-group` | POST | Pause/resume a group |
| `/set-day` | POST | Set a group's current day |
| `/trigger-day` | POST | Manually trigger today's challenge |
| `/trigger-polls` | POST | Manually trigger polls |
| `/video-status` | GET | Check which days have videos |
| `/list-wa-groups` | GET | List all WhatsApp groups |

## Multi-Account Support
Configure multiple WhatsApp numbers in `config.json` to distribute messages across accounts and reduce ban risk.

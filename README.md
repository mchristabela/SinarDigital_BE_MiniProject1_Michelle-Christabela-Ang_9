# TPM_BE_MiniProject1_Michelle_Christabela_Ang_9

Simple Mood Logger — a minimal Express.js backend with a small static frontend for logging and viewing mood entries.

## Project Overview

- Backend: Express.js 
- Frontend: static HTML/CSS in `public/`
- Data: JSON file in `data/data.json` 

## Features

- Routes:
  - `GET /` -> `public/index.html` (home)
  - `GET /api/moods` -> returns JSON list of moods
  - `POST /api/moods` -> accepts form POST (adds mood and redirects to `/moods.html`)
  - `GET /api/tasks` -> returns tasks (example added)
  - `POST /api/tasks` -> add a task (example added)

- Form input: `public/form.html` (mood, reason, date)
- Data file: `data/data.json` (contains `moods` array)

## Project Structure

```
├── data/
│   ├── data.json
│   └── tasks.json
├── public/
│   ├── index.html
│   ├── form.html
│   ├── moods.html
│   └── styles.css
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   └── utils/
├── server.js
├── package.json
└── README.md
```

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start server (development):

```bash
node server.js
```


3. Open browser: `http://localhost:3000`

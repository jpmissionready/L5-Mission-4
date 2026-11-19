# Tina - AI Insurance Policy Assistant

Turners Car Insurance, Mission 4.

Tina is a chat app that asks the user a few questions and recommends one or more car insurance policies:
Mechanical Breakdown Insurance (MBI), Comprehensive Car Insurance or Third Party Car Insurance.

## Tech

- Front end: React (Vite)
- Back end: Node.js + Express
- AI: Google Gemini
- Docker Compose (one container for the front end, one for the back end)

## Setup

Create `backend/.env`:

```
API_KEY_GEMINI=your-gemini-api-key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=4000
CHATBOT_NAME=Tina
```

## Run with npm

```
cd backend
npm install
node server.js
```

In a second terminal:

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Run with Docker

```
docker compose up --build
```

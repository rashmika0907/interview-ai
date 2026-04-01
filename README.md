# Interview AI

This project has a React frontend and an Express backend. It now supports local development on both Windows and macOS with environment-based setup.

## Prerequisites

- Node.js 20+
- MongoDB running locally or a hosted MongoDB connection string
- A Gemini API key from Google AI Studio

## Backend setup

1. Copy [Backend/.env.example](/E:/opensource/interview-ai/Backend/.env.example) to `Backend/.env`.
2. Fill in:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `GEMINI_API_KEY`
3. Optionally set `PUPPETEER_EXECUTABLE_PATH` only if Puppeteer cannot detect Chrome automatically.

Run:

```bash
cd Backend
npm install
npm run dev
```

The backend runs on `http://localhost:3000` by default and exposes `GET /api/health`.

## Frontend setup

1. Copy [Frontend/.env.example](/E:/opensource/interview-ai/Frontend/.env.example) to `Frontend/.env` if you want to override the backend URL.

Run:

```bash
cd Frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` by default.

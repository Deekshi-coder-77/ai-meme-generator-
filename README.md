# AI Meme Generator

Simple full-stack meme generator with a React frontend and Express backend.

## Architecture

User Input (topic + tone) -> AI Caption Generator -> Template Selector -> Meme Renderer -> Generated Meme URL

## Tech Stack

- Backend: Node.js, Express, OpenAI API, Canvas
- Frontend: React, Axios, Vite

## Project Structure

```
ai-meme-generator/
├── backend/
│   ├── server.js
│   ├── routes/generateMeme.js
│   ├── services/aiService.js
│   ├── services/memeService.js
│   ├── templates/
│   ├── output/
│   └── utils/textFormatter.js
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       └── components/MemeForm.jsx
└── package.json
```

## Setup

```bash
npm install
npm --workspace backend install
npm --workspace frontend install
```

Run backend:

```bash
npm run start:backend
```

Run frontend:

```bash
npm run start:frontend
```

Optional env vars:

- `OPENAI_API_KEY` for real AI captions (fallback captions are used if missing)
- `VITE_API_URL` for frontend API base URL

# AI Backend (minimal)

This is a minimal Express backend scaffold used by the hackathon frontend.

Available endpoints:

- GET /health — service health
- POST /predict — example endpoint that echoes input and returns a dummy prediction

How to run locally

1. Install dependencies

```bash
cd ai-backend
npm install
```

2. Run in development mode (auto-restart on change)

```bash
npm run dev
```

3. Production run

```bash
npm start
```

Environment variables

- PORT — set the server port (default 3001)
- NODE_ENV — environment

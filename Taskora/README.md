# Taskora

A MERN task management application with JWT authentication, user-owned tasks, dashboard filters, and responsive task workflows.

## Run locally

Requirements: Node.js 18+ and MongoDB or MongoDB Atlas.

Backend:

```bash
cd backend
copy .env.example .env
npm install
npm run dev
```

Set `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` in `backend/.env`.

Frontend, in another terminal:

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`.

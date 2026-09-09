# Field Notes Blog Platform

A simple MERN blog platform with JWT authentication, post CRUD, and comments.

## Setup

1. Make sure MongoDB is running locally, or provide a MongoDB Atlas connection string.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`, `JWT_SECRET`, and `PORT`.
3. Copy `frontend/.env.example` to `frontend/.env` if the API is not running at `http://localhost:5000/api`.

Run the backend:

```bash
cd backend
npm install
npm run dev
```

Run the frontend in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the frontend terminal. The backend exposes `GET /api/health` for a quick health check.

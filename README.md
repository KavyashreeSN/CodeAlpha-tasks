# Developer Portfolio — Full Stack (MERN)

A modern, dark-themed personal portfolio site. Projects are stored in MongoDB
and served through a small Express API; the contact form also writes to
MongoDB. Everything else (About, Skills, Experience, Achievements) is static
content you edit directly in the frontend, since it doesn't need a database.

```
portfolio/
├── frontend/     React + Vite + Tailwind CSS
├── backend/      Node.js + Express + MongoDB (Mongoose)
└── README.md
```

## Tech stack

- **Frontend:** React 18, Vite, Tailwind CSS, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB (local or MongoDB Atlas)

## Features

- Projects are fetched dynamically from `GET /api/projects` — nothing is hardcoded.
- Full CRUD API for projects (`create`, `read`, `update`, `delete`).
- Contact form posts to `POST /api/contact`, is validated on both the client
  and the server, and is stored in MongoDB.
- Centralized error handling and consistent JSON responses on the backend.
- Responsive, accessible, dark UI with restrained motion.

---

## 1. Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- A MongoDB database — either:
  - [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally, or
  - a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster

## 2. Backend setup

```bash
cd portfolio/backend
npm install
cp .env.example .env
```

Open `.env` and fill in your values:

| Variable        | Description                                                                 |
|-----------------|-------------------------------------------------------------------------------|
| `MONGO_URI`     | MongoDB connection string, e.g. `mongodb://127.0.0.1:27017/portfolio`        |
| `PORT`          | Port the API runs on locally (defaults to `5000`)                            |
| `CLIENT_ORIGIN` | Comma-separated list of frontend origins allowed to call the API (CORS)      |

Start the API:

```bash
npm run dev      # with nodemon (auto-restarts on changes)
# or
npm start        # plain node
```

The API will be available at `http://localhost:5000/api`.
Check it's alive: `GET http://localhost:5000/api/health`.

Optional — seed a few sample projects into your database:

```bash
npm run seed
```

### API endpoints

| Method | Route               | Description                |
|--------|----------------------|-----------------------------|
| GET    | `/api/health`         | Health check                |
| GET    | `/api/projects`       | Get all projects            |
| GET    | `/api/projects/:id`   | Get one project             |
| POST   | `/api/projects`       | Create a project             |
| PUT    | `/api/projects/:id`   | Update a project             |
| DELETE | `/api/projects/:id`   | Delete a project             |
| POST   | `/api/contact`        | Submit a contact form message |
| GET    | `/api/contact`        | Get all contact messages     |

Example request body for `POST /api/projects`:

```json
{
  "title": "D-Fauchet",
  "description": "A decentralized faucet application built on blockchain.",
  "techStack": ["React", "Node.js", "Motoko", "Internet Computer / ICP"],
  "githubUrl": "https://github.com/KavyashreeSN/D-Fauchet-",
  "liveUrl": "",
  "featured": true,
  "order": 1
}
```

## 3. Frontend setup

In a separate terminal:

```bash
cd portfolio/frontend
npm install
cp .env.example .env
```

Open `.env` and set:

| Variable        | Description                                            |
|-----------------|----------------------------------------------------------|
| `VITE_API_URL`  | Base URL of the backend API, e.g. `http://localhost:5000/api` |

Start the dev server:

```bash
npm run dev
```

Visit `http://localhost:5173`. With the backend running and reachable, the
Projects section will load data straight from MongoDB.

## 4. Customizing content

- **Name, bio, socials:** `portfolio/frontend/src/data/staticData.js` (also update the
  hero copy in `portfolio/frontend/src/components/Hero.jsx` and the page title in
  `portfolio/frontend/index.html`).
- **Skills, Experience, Achievements:** also in `portfolio/frontend/src/data/staticData.js`.
- **Projects:** managed through the API/database, not hardcoded. Add them via
  `npm run seed` (backend) or by calling `POST /api/projects` with a tool like
  Postman or `curl`.

---

## 5. Deployment

### Backend → Render

1. Push this repository to GitHub.
2. In [Render](https://render.com), create a **New Web Service** and point it
  at the repo, with **Root Directory** set to `portfolio/backend`.
3. Build command: `npm install`
   Start command: `npm start`
4. Add environment variables in Render's dashboard:
   - `MONGO_URI` — your MongoDB Atlas connection string
   - `PORT` — Render sets this automatically; you can omit it or leave the default
   - `CLIENT_ORIGIN` — your deployed frontend URL, e.g. `https://your-portfolio.vercel.app`
5. Deploy. Note the resulting URL, e.g. `https://your-backend.onrender.com`.

### Frontend → Vercel

1. In [Vercel](https://vercel.com), import the same repo as a new project,
  with **Root Directory** set to `portfolio/frontend`.
2. Framework preset: **Vite**.
3. Add an environment variable:
   - `VITE_API_URL` — your deployed backend API, e.g. `https://your-backend.onrender.com/api`
4. Deploy.

### After both are live

- Update `CLIENT_ORIGIN` on Render to include your final Vercel URL (Render
  redeploys automatically when env vars change).
- Update `VITE_API_URL` on Vercel if your Render URL changes, then redeploy.

---

## 6. Notes

- MongoDB Atlas free tier works fine for this project — just make sure your
  Render service's IP is allowed in Atlas's Network Access settings (or allow
  access from anywhere, `0.0.0.0/0`, for simplicity).
- The contact form currently only stores messages in MongoDB — wiring up an
  email notification (e.g. via Nodemailer) is a natural next step if you want
  one, but is left out here to keep things simple.

---

## Other projects in this repository

This repository also contains the following CodeAlpha projects:

| Folder | Description |
|--------|-------------|
| [ShopVerse](./ShopVerse) | E-commerce store (Node.js, Express, MongoDB) |
| [meetsphere](./meetsphere/meetsphere) | Video conferencing app — Zoom clone (React, Node.js, Socket.io) |

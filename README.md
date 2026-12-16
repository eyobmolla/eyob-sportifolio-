# Eyob — Futuristic Full-Stack Developer Portfolio

Monorepo architecture containing three separate JavaScript applications:

1. **Public Portfolio Frontend** (`frontend/public`) — React + Vite + Tailwind CSS + Motion
2. **Admin Dashboard Frontend** (`frontend/admin`) — React + Vite + Tailwind CSS + React Router
3. **Shared Backend** (`backend`) — Node.js + Express + MongoDB (Mongoose) + JWT Auth

> **Language Standard:** JavaScript (`.js`, `.jsx`) and ES modules only across all applications. No TypeScript.

---

## Project Structure

```text
eyob-portfolio/
├── frontend/
│   ├── public/          # Public portfolio React/Vite app (port 5173)
│   └── admin/           # Private admin CMS React/Vite app (port 5174)
├── backend/             # Shared Express + MongoDB REST API server (port 5000)
├── .gitignore
├── package.json         # Root convenience scripts
└── README.md
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm run install:all
```

### 2. Configure Environment Variables

Copy each `.env.example` file to `.env` and fill in your values (never commit `.env` files):

```bash
cp backend/.env.example backend/.env
cp frontend/public/.env.example frontend/public/.env
cp frontend/admin/.env.example frontend/admin/.env
```

#### Backend (`backend/.env`)

| Variable | Description |
| --- | --- |
| `PORT` | Express server port (default `5000`) |
| `NODE_ENV` | `development` or `production` |
| `PUBLIC_APP_URL` | Public portfolio origin for CORS |
| `ADMIN_APP_URL` | Admin dashboard origin for CORS |
| `CORS_ALLOWED_ORIGINS` | Comma-separated list of allowed origins |
| `MONGODB_URI` | MongoDB connection string (local or MongoDB Atlas) |
| `JWT_SECRET` | Strong random secret used to sign admin JWT tokens |
| `JWT_EXPIRES_IN` | Token lifetime (e.g. `7d`) |
| `ADMIN_EMAIL` | Initial admin login email (seeded on first startup if no admin exists) |
| `ADMIN_PASSWORD` | Initial admin password (hashed with bcryptjs on seed) |
| `ADMIN_NAME` | Display name for the seeded admin account |

#### Frontends (`frontend/public/.env` & `frontend/admin/.env`)

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Backend API base URL (e.g. `http://localhost:5000/api`) |

### 3. Run Development Servers

```bash
# Shared Backend API (http://localhost:5000)
npm run dev:backend

# Public Portfolio (http://localhost:5173)
npm run dev:public

# Admin Dashboard (http://localhost:5174)
npm run dev:admin
```

---

## API Endpoints

### Public Endpoints
- `GET /api/health` — Server & MongoDB connection health check
- `GET /api/portfolio` — Aggregated public portfolio content (Hero, About, Contact, Skills, Projects)
- `GET /api/skills` — List skill categories
- `GET /api/projects` — List projects
- `POST /api/contact` — Submit contact form message (validated & rate-limited)

### Authentication & Protected Admin Endpoints (`Authorization: Bearer <token>`)
- `POST /api/auth/login` — Admin login (rate-limited)
- `GET /api/auth/me` — Verify current admin session
- `PATCH /api/auth/password` — Change admin password
- `PUT /api/portfolio/hero` — Update Hero section
- `PUT /api/portfolio/about` — Update About section
- `PUT /api/portfolio/contact` — Update Contact details & social links
- `POST /api/skills`, `PUT /api/skills/:id`, `DELETE /api/skills/:id` — Manage skill categories
- `POST /api/skills/:id/items`, `DELETE /api/skills/:id/items/:skillId` — Add/remove individual skills
- `POST /api/projects`, `PUT /api/projects/:id`, `DELETE /api/projects/:id` — Manage projects
- `GET /api/contact`, `PATCH /api/contact/:id`, `DELETE /api/contact/:id` — Manage inbox messages

---

## Production Builds

```bash
npm run build:public
npm run build:admin
# Or build both frontends:
npm run build
```

---

## Deployment Preparation

1. **Database (MongoDB Atlas):**
   - Create a MongoDB cluster and database user.
   - Set `MONGODB_URI` in your backend host environment variables.
2. **Backend (Render / Railway / Fly.io / VPS):**
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
   - Set `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `CORS_ALLOWED_ORIGINS` (your deployed public + admin URLs), `ADMIN_EMAIL`, and `ADMIN_PASSWORD` (remove `ADMIN_PASSWORD` after initial seed if desired).
3. **Public & Admin Frontends (Vercel / Netlify):**
   - Deploy `frontend/public` and `frontend/admin` as separate projects.
   - Build command: `npm run build`, Output directory: `dist`.
   - Set `VITE_API_URL` to your deployed backend URL (e.g., `https://api.yourdomain.com/api`).
   - Both apps include `vercel.json` SPA rewrite rules.

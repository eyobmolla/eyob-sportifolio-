# Eyob — Futuristic Full-Stack Developer Portfolio

Monorepo architecture containing three separate JavaScript applications:

1. **Public Portfolio Frontend** (`frontend/public`) — React + Vite + Tailwind CSS (JS/JSX)
2. **Admin Dashboard Frontend** (`frontend/admin`) — React + Vite + Tailwind CSS (JS/JSX)
3. **Shared Backend** (`backend`) — Node.js + Express (ES Modules)

> **Language Standard:** JavaScript (`.js`, `.jsx`) and ES modules only across all applications. No TypeScript.

---

## Project Structure

```text
eyob-portfolio/
├── frontend/
│   ├── public/          # Public portfolio React/Vite app
│   └── admin/           # Admin dashboard React/Vite app
├── backend/             # Shared Express REST API server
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

Or install each part individually:

```bash
npm run install:public
npm run install:admin
npm run install:backend
```

### 2. Configure Backend Environment

Copy `backend/.env.example` to `backend/.env` and adjust values as needed:

```bash
cp backend/.env.example backend/.env
```

### 3. Run Development Servers

Run each application in its own terminal from the repository root:

```bash
# Public Portfolio (default: http://localhost:5173)
npm run dev:public

# Admin Dashboard (default: http://localhost:5174)
npm run dev:admin

# Shared Backend API (default: http://localhost:5000)
npm run dev:backend
```

### 4. Production Builds

```bash
npm run build:public
npm run build:admin
# Or build both frontends:
npm run build
```

---

## Health Check

When the backend is running, verify service status at:

- `GET http://localhost:5000/api/health`

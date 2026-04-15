# Lumière — Modern Fashion House

A full-stack fashion e-commerce platform built with React, Express, and Supabase.

## ✨ Features

- 🛍 **Product Catalog** — Browse fashion items with filtering by category
- 👤 **Role-based Auth** — Customer and Seller roles via Supabase Auth
- 🏪 **Seller Dashboard** — Add, edit, and delete products
- 🔒 **Row Level Security** — Supabase RLS policies protect all data
- 🚀 **Deployed on Vercel** — Frontend + Backend as serverless functions

---

## 🗂 Project Structure

```
LUMI-RE/
├── frontend/          # React + Vite + Tailwind (deployed on Vercel)
├── backend/           # Express.js API (deployed on Vercel)
├── database/          # Supabase SQL setup scripts
└── .gitignore
```

---

## 🛠 Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 19, Vite, Tailwind CSS v4     |
| Backend   | Express 5, Node.js                  |
| Database  | Supabase (PostgreSQL)               |
| Auth      | Supabase Auth                       |
| Hosting   | Vercel (frontend + backend)         |

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/LUMI-RE.git
cd LUMI-RE
```

### 2. Setup Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run `database/supabase_setup.sql`
3. Copy your keys from **Settings → API**

### 3. Setup Frontend

```bash
cd frontend
npm install
cp .env.example .env      # Fill in your Supabase keys
npm run dev
```

### 4. Setup Backend

```bash
cd backend
npm install
cp .env.example .env      # Fill in your Supabase service_role key
npm run dev
```

---

## 🌍 Deployment

### Supabase (Database)
Run `database/supabase_setup.sql` in your Supabase SQL Editor.

### Frontend → Vercel
1. Push `frontend/` to GitHub
2. Import on [vercel.com](https://vercel.com) → set **Root Directory** to `frontend`
3. Add environment variables:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   VITE_API_URL=https://your-backend.vercel.app
   ```

### Backend → Vercel
1. Import the same repo → set **Root Directory** to `backend`
2. Add environment variables:
   ```
   SUPABASE_URL=...
   SUPABASE_SERVICE_ROLE_KEY=...
   JWT_SECRET=...
   FRONTEND_URL=https://your-frontend.vercel.app
   ```

---

## 📡 API Endpoints

| Method | Endpoint             | Auth     | Description           |
|--------|----------------------|----------|-----------------------|
| GET    | /api/health          | —        | Health check          |
| POST   | /api/auth/register   | —        | Register new user     |
| GET    | /api/auth/me         | Required | Get current user      |
| GET    | /api/products        | —        | List all products     |
| GET    | /api/products/:id    | —        | Get single product    |
| POST   | /api/products        | Seller   | Create product        |
| PUT    | /api/products/:id    | Seller   | Update own product    |
| DELETE | /api/products/:id    | Seller   | Delete own product    |
| GET    | /api/users/profile   | Required | Get own profile       |
| PUT    | /api/users/profile   | Required | Update own profile    |

---

## 🔐 Environment Variables

See `frontend/.env.example` and `backend/.env.example` for required variables.

> ⚠️ Never commit `.env` files — they are in `.gitignore`

---

## 📄 License

MIT

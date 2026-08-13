# 🏥 CarePulse — Hospital Management System

A full-stack MERN (MongoDB, Express, React, Node.js) Hospital Management System featuring role-based access control, appointment booking, patient records, doctor management, invoicing, and a public-facing portal.

---

## 📁 Project Structure

```
HMS/
├── Backend/     # Node.js + Express REST API
└── Frontend/    # React + Vite SPA
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)
- Git

---

### Backend Setup

```bash
cd Backend
npm install
cp .env.example .env      # Fill in your values
npm run dev               # Start dev server (port 5001)
npm run seed              # (Optional) Seed demo accounts and data
```

### Frontend Setup

```bash
cd Frontend
npm install
cp .env.example .env      # Fill in your values
npm run dev               # Start dev server (port 5173)
```

---

## ⚙️ Environment Variables

### Backend (`Backend/.env`)
| Variable | Description |
|---|---|
| `NODE_ENV` | `development` / `production` |
| `PORT` | API server port (default `5001`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_ACCESS_SECRET` | Secret for signing access tokens |
| `JWT_REFRESH_SECRET` | Secret for signing refresh tokens |
| `JWT_ACCESS_EXPIRES` | Access token TTL (e.g. `15m`) |
| `JWT_REFRESH_EXPIRES` | Refresh token TTL (e.g. `7d`) |
| `CORS_ORIGIN` | Allowed frontend origin |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window in ms |
| `RATE_LIMIT_MAX` | Max requests per window |
| `SEED_SUPERADMIN_PASSWORD` | Password for seeded superadmin |
| `SEED_ADMIN_PASSWORD` | Password for seeded admin |
| `SEED_PATIENT_PASSWORD` | Password for seeded patient |

### Frontend (`Frontend/.env`)
| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend API base URL |
| `VITE_ENABLE_MOCK_FALLBACK` | Enable mock data when API is unreachable |

> ⚠️ **Never commit `.env` files.** Use `.env.example` as a reference.

---

## 👥 Default Seed Accounts

After running `npm run seed` in the Backend:

| Role | Email | Password |
|---|---|---|
| Super Admin | `superadmin@carepulse.com` | *(set in `.env`)* |
| Admin | `admin@carepulse.com` | *(set in `.env`)* |
| Patient | `patient@carepulse.com` | *(set in `.env`)* |

---

## 🛠️ Tech Stack

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Express Rate Limit

**Frontend**
- React 18 + Vite
- React Router v6
- Vanilla CSS Design System

---

## 📄 License

MIT

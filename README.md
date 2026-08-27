# 📚 Nexus Library Management System (LMS) - Monolithic Single Deployable Unit

> An enterprise-grade, high-performance, monolithic Library Management System engineered as a **single deployable unit** (Node.js/Express + embedded SQLite + React/Tailwind SPA). Designed to run out of the box with zero external database configuration, deliver sub-second response times, provide 100% responsive experience across all screen sizes, and deploy in 1 click to get a public cloud URL.

---

## 🌟 Key Performance Indicators (KPIs)

| KPI Dimension | Target / Benchmark | Realization Mechanism |
| :--- | :--- | :--- |
| **Monolithic Architecture** | **1 Single Process / Port** | Server serves both REST APIs (`/api/*`) and static optimized client assets from a single port (`PORT`). |
| **Cloud Deployment** | **< 3 minutes to Public URL** | Built-in `render.yaml`, `Dockerfile`, and `Procfile` for instant deployment on Render, Railway, Fly.io, or any container host. |
| **Cross-Device Responsiveness** | **100% (Mobile 320px to 4K)** | Tailwind mobile-first design with responsive drawers, collapsible tables, touch-friendly checkout buttons, and digital pass generators. |
| **Circulation Velocity** | **< 3 seconds per Transaction** | Instant barcode/ISBN/Member ID lookup, automated quota validation, one-click checkout, check-in, and renewal. |
| **Financial Audit & Fines** | **100% Real-Time Calculation** | Dynamic fine calculation engine based on configurable daily rates with waiver and partial payment audit trails. |
| **Zero Database Setup** | **0 External Dependencies** | Embedded SQLite with automatic table schema generation, indexing, and rich demo data seeding on first boot. |

---

## 🏗️ Skeletal Directory Architecture

```
library-management-system/
├── package.json                   # Build orchestrator & dependencies
├── server.js                      # Monolithic Express API + Static SPA Server
├── Dockerfile                     # Multi-stage container for cloud deployment
├── render.yaml                    # 1-click cloud blueprint (Render)
├── Procfile                       # Heroku / Railway web process definition
├── .env.example                   # Environment configuration variables
├── README.md                      # Documentation & API reference
├── src/
│   ├── backend/
│   │   ├── config/
│   │   │   └── database.js        # Embedded SQLite with auto-initialization & seed data
│   │   ├── controllers/
│   │   │   ├── bookController.js        # Books catalog, inventory, full-text search
│   │   │   ├── memberController.js      # Member profiles, digital pass, borrowing limits
│   │   │   ├── circulationController.js # Checkout, return, dynamic fine engine, renewal
│   │   │   ├── fineController.js        # Overdue fee settlement, waiver, CSV export
│   │   │   ├── statsController.js       # Executive KPI dashboard, turnover leaderboard
│   │   │   └── settingsController.js    # Circulation policies, loan duration, daily fine rates
│   │   └── routes/
│   │       └── api.js                   # Unified REST API router
│   └── frontend/
│       ├── index.html             # HTML5 responsive shell
│       ├── vite.config.js         # Production compiler
│       ├── tailwind.config.js     # Responsive styling system
│       └── src/
│           ├── components/        # Navbar, Sidebar, StatCards, Modals, Barcode Scanner, Toasts
│           ├── pages/             # Dashboard, Catalog, Circulation, Members, Fines, Analytics, Settings
│           └── services/api.js    # Centralized HTTP client
```

---

## 🚀 Quick Start (Local Run)

### 1. Prerequisites
- **Node.js**: v18+ (Tested on Node 20 / 24)
- **npm**: v9+

### 2. Installation
```bash
npm install
```

### 3. Build & Run Monolith
```bash
# Compile frontend and start monolithic server
npm run build
npm start
```
Open your browser and navigate to: **`http://localhost:3000`**

*(For live UI development with hot reload, run `npm run dev` and `npm run dev:server` in separate terminals).*

---

## 🌐 Deploy to Get a Live Public URL

### Option 1: 1-Click Deploy on Render (Recommended)
1. Push this repository to GitHub or GitLab.
2. Go to [Render.com](https://render.com) and click **New +** -> **Blueprint**.
3. Connect your repository. Render will automatically read `render.yaml`, provision the service, build the frontend, and provide a secure public URL (e.g. `https://nexus-library.onrender.com`).

### Option 2: Deploy with Docker
```bash
# Build the production container
docker build -t library-management-system .

# Run on port 3000 with persistent data volume
docker run -d -p 3000:3000 -v $(pwd)/data:/app/data --name lms-monolith library-management-system
```

### Option 3: Deploy on Railway / Fly.io / Heroku
- **Railway**: Simply connect your GitHub repo. Railway detects the `package.json` and runs `npm run build && npm start`.
- **Fly.io**: Run `fly launch` to deploy using the provided `Dockerfile`.

---

## 📡 REST API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Healthcheck & system uptime |
| `GET` | `/api/books` | Search & filter books by category and stock |
| `GET` | `/api/books/:id` | Get book details & active borrowing status |
| `POST` | `/api/books` | Add a new book to catalog |
| `PUT` | `/api/books/:id` | Update book information or stock copies |
| `DELETE` | `/api/books/:id` | Remove a book (guarded against active loans) |
| `GET` | `/api/members` | List members with active loan counts and unpaid fines |
| `POST` | `/api/members` | Register new member |
| `PUT` | `/api/members/:id` | Update member profile |
| `GET` | `/api/circulation` | List active, overdue, or returned loans |
| `POST` | `/api/circulation/issue` | Check out a book to a patron |
| `POST` | `/api/circulation/return` | Check in a book & assess overdue fines |
| `POST` | `/api/circulation/renew` | Extend loan due date |
| `GET` | `/api/fines` | Audit ledger of all assessed fines |
| `POST` | `/api/fines/:id/pay` | Record fine payment (full or partial) |
| `POST` | `/api/fines/:id/waive` | Waive fine with reason |
| `GET` | `/api/stats/dashboard` | Real-time KPI metrics, category distributions, logs |
| `GET` | `/api/settings` | Get library circulation rules |
| `PUT` | `/api/settings` | Update fine rates, loan duration, and library branding |

---

## 🛡️ Key Features

- **Automated Fine Engine**: Dynamically computes overdue penalties based on configurable daily rates with full audit logs.
- **Barcode & Fast ID Scanner**: Scan or look up ISBNs and Member IDs in milliseconds.
- **Digital Library Pass**: Generates printable membership cards with barcode format and tier badge.
- **Financial Desk**: Record payments, forgive fees with administrative waiver logging, and export CSV reports.
- **Adaptive UI**: High-contrast, mobile-friendly interface designed for touchscreens, mobile tablets, and desktop workstations.

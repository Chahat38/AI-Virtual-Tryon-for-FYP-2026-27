# AI Virtual Try-On for FYP 2026-27 — Nexora

Nexora is a React + Vite fashion storefront with AI styling, virtual try-on, a MySQL-backed checkout, and a protected admin panel for order submissions.

## Features

- Responsive storefront: home, shop, product details, stores, about, AI stylist, and virtual try-on pages
- Product catalog with local assets and category browsing
- Shopping cart with quantity controls, coupon demo, and checkout flow
- Checkout submissions saved to MySQL through a REST API
- Admin panel at `/admin` to view orders, change status, and delete orders
- Admin status counters: Pending, Processing, Completed, Cancelled

## Tech stack

- React 19, React Router 7, Vite 8, Tailwind CSS 4
- Express 5, MySQL 8 (`mysql2`)
- Lucide icons

## Local setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and update the values for your machine:

```bash
copy .env.example .env
```

Important variables:

| Variable | Description |
| --- | --- |
| `PORT` | Backend API port, default `5000` |
| `DB_HOST` | MySQL host, default `127.0.0.1` |
| `DB_PORT` | MySQL port, default `3306` |
| `DB_USER` | MySQL user |
| `DB_PASSWORD` | MySQL password |
| `DB_NAME` | Database name, default `nexora_store` |
| `ADMIN_PASSWORD` | Password for `/admin` |

`.env` and local MySQL data are intentionally ignored by Git.

### 3. Create the database

The schema in `server/schema.sql` creates the `nexora_store` database and these tables:

- `orders`
- `order_items`

Run it with MySQL:

```bash
mysql -u root -p < server/schema.sql
```

### 4. Start the backend

```bash
npm run server
```

The API runs at `http://127.0.0.1:5000`.

### 5. Start the frontend

In a second terminal:

```bash
npm run dev
```

Open `http://127.0.0.1:5173`. Vite proxies `/api` requests to the backend.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check database connection |
| `POST` | `/api/admin/login` | Validate admin password |
| `POST` | `/api/orders` | Save a checkout order and its items |
| `GET` | `/api/admin/orders` | List all orders with items |
| `PATCH` | `/api/admin/orders/:id/status` | Update order status |
| `DELETE` | `/api/admin/orders/:id` | Delete an order |

Admin endpoints require the `x-admin-password` header.

## Admin panel

The admin panel has no public navigation link. Open it directly:

```text
http://127.0.0.1:5173/admin
```

Enter the `ADMIN_PASSWORD` from `.env`. From there you can review customer details, items, totals, payment method, and update order status.

## Build

```bash
npm run build
```

## Notes

- Login and signup are UI demos; no customer account system is connected yet.
- Online payment is a demo option; no payment gateway is integrated.
- AI recommendations and virtual try-on currently use sample assets and local UI state.

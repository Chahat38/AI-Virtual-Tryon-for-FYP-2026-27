# Nexora — Fashion, Styled for You (FYP 2026-27)

Nexora is a React + Vite fashion storefront with an editorial, human-feeling design, a browser-based hand try-on module, a MySQL-backed checkout, and a protected admin panel for order submissions.

## Features

- Responsive storefront with an editorial print-inspired visual style
- Pages: home, shop, product details, stores, about, cart, checkout, and virtual try-on
- Product catalog with local assets and category browsing
- Shopping cart with quantity controls, coupon demo, and checkout flow
- Checkout submissions saved to MySQL through a REST API
- Admin panel at `/admin` to view orders, change status, and delete orders
- Admin status counters: Pending, Processing, Completed, Cancelled
- Browser-based hand try-on with local model and vendor assets in `public/hand-tryon/`

## Tech stack

- React 19, React Router 7, Vite 8, Tailwind CSS 4
- Express 5, MySQL 8 (`mysql2`)
- Lucide icons
- Three.js and MediaPipe assets for the hand try-on module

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

- The public UI uses a warm paper palette, serif display type, tighter corners, and understated product-focused copy instead of a template-style look.
- `/ai-stylist` now redirects to the home page; outfit ideas are presented as part of the main storefront.
- Login and signup are UI demos; no customer account system is connected yet.
- Online payment is a demo option; no payment gateway is integrated.
- The hand try-on module uses local browser assets; camera access depends on browser permissions.

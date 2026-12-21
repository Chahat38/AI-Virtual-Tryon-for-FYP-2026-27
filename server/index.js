import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool, testConnection } from "./db.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 5000);
const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const clean = (value, maxLength = 255) => String(value ?? "").trim().slice(0, maxLength);
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidStatus = (status) => ["Pending", "Processing", "Completed", "Cancelled"].includes(status);
const isAdmin = (req) => req.headers["x-admin-password"] === adminPassword;

function requireAdmin(req, res, next) {
  if (!isAdmin(req)) {
    return res.status(401).json({ message: "Invalid admin password." });
  }
  next();
}

app.get("/api/health", async (_req, res) => {
  try {
    await testConnection();
    res.json({ ok: true, database: "connected" });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
});

app.post("/api/admin/login", (req, res) => {
  if (clean(req.body?.password) !== adminPassword) {
    return res.status(401).json({ message: "Invalid admin password." });
  }
  res.json({ ok: true });
});

app.post("/api/orders", async (req, res) => {
  const { customer, items, paymentMethod } = req.body || {};
  const form = {
    fullName: clean(customer?.fullName, 150),
    email: clean(customer?.email, 190),
    phone: clean(customer?.phone, 50),
    address: clean(customer?.address, 1000),
    city: clean(customer?.city, 100),
    postalCode: clean(customer?.postalCode, 30),
  };

  if (!form.fullName || !isValidEmail(form.email) || !form.phone || !form.address || !form.city) {
    return res.status(400).json({ message: "Please provide valid shipping information." });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Your cart is empty." });
  }

  const orderItems = items
    .map((item) => {
      const quantity = Number(item.quantity);
      const unitPrice = Number(item.price);
      if (!Number.isFinite(quantity) || quantity < 1 || quantity > 999) {
        throw new Error("Invalid item quantity.");
      }
      if (!Number.isFinite(unitPrice) || unitPrice < 0) {
        throw new Error("Invalid item price.");
      }
      return {
        productId: clean(item.id, 80),
        name: clean(item.name, 190) || "Untitled product",
        image: clean(item.image, 1000),
        unitPrice,
        quantity,
        lineTotal: Number((unitPrice * quantity).toFixed(2)),
      };
    })
    .slice(0, 100);

  const subtotal = Number(orderItems.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2));
  const shipping = subtotal >= 5000 ? 0 : 200;
  const total = Number((subtotal + shipping).toFixed(2));
  const method = clean(paymentMethod, 30) || "cod";
  const orderId = `NXR-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  const placedAt = new Date();

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    await connection.execute(
      `INSERT INTO orders
        (id, customer_name, customer_email, customer_phone, delivery_address, city,
         postal_code, subtotal, shipping, total, payment_method, status, placed_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?)`,
      [
        orderId,
        form.fullName,
        form.email,
        form.phone,
        form.address,
        form.city,
        form.postalCode || null,
        subtotal,
        shipping,
        total,
        method,
        placedAt,
      ]
    );

    for (const item of orderItems) {
      await connection.execute(
        `INSERT INTO order_items
          (order_id, product_id, product_name, product_image, unit_price, quantity, line_total)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [orderId, item.productId || null, item.name, item.image || null, item.unitPrice, item.quantity, item.lineTotal]
      );
    }

    await connection.commit();
    res.status(201).json({ ok: true, id: orderId, total, status: "Pending" });
  } catch (error) {
    await connection.rollback();
    console.error("Failed to save order:", error);
    res.status(500).json({ message: "The order could not be saved. Please try again." });
  } finally {
    connection.release();
  }
});

app.get("/api/admin/orders", requireAdmin, async (_req, res) => {
  try {
    const [orders] = await pool.execute(
      `SELECT id, customer_name, customer_email, customer_phone, delivery_address, city,
              postal_code, subtotal, shipping, total, payment_method, status, placed_at, created_at
       FROM orders ORDER BY placed_at DESC, created_at DESC LIMIT 500`
    );

    if (orders.length === 0) return res.json({ orders: [] });

    const ids = orders.map((order) => order.id);
    const placeholders = ids.map(() => "?").join(",");
    const [items] = await pool.execute(
      `SELECT id, order_id, product_id, product_name, product_image, unit_price, quantity, line_total
       FROM order_items WHERE order_id IN (${placeholders})
       ORDER BY id ASC`,
      ids
    );

    const itemsByOrder = new Map();
    for (const item of items) {
      if (!itemsByOrder.has(item.order_id)) itemsByOrder.set(item.order_id, []);
      itemsByOrder.get(item.order_id).push(item);
    }

    res.json({
      orders: orders.map((order) => ({ ...order, items: itemsByOrder.get(order.id) || [] })),
    });
  } catch (error) {
    console.error("Failed to load orders:", error);
    res.status(500).json({ message: "The orders could not be loaded." });
  }
});

app.patch("/api/admin/orders/:id/status", requireAdmin, async (req, res) => {
  const status = clean(req.body?.status, 30);
  if (!isValidStatus(status)) {
    return res.status(400).json({ message: "Invalid order status." });
  }

  try {
    const [result] = await pool.execute(
      "UPDATE orders SET status = ? WHERE id = ?",
      [status, clean(req.params.id, 40)]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Order not found." });
    }
    res.json({ ok: true, status });
  } catch (error) {
    console.error("Failed to update order:", error);
    res.status(500).json({ message: "The order status could not be updated." });
  }
});

app.delete("/api/admin/orders/:id", requireAdmin, async (req, res) => {
  try {
    const [result] = await pool.execute("DELETE FROM orders WHERE id = ?", [clean(req.params.id, 40)]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Order not found." });
    }
    res.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete order:", error);
    res.status(500).json({ message: "The order could not be deleted." });
  }
});

app.listen(port, () => {
  console.log(`Nexora API running at http://127.0.0.1:${port}`);
});

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, ClipboardList, Clock, LogOut, Package, RefreshCw, Trash2, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import {
  clearAdminPassword,
  deleteOrder,
  getAdminOrders,
  getAdminPassword,
  loginAdmin,
  setAdminPassword,
  updateOrderStatus,
} from "../services/api";

const money = (amount) => `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;
const statuses = ["Pending", "Processing", "Completed", "Cancelled"];

const statusStyle = {
  Pending: "bg-amber-50 text-amber-800 border-amber-200",
  Processing: "bg-blue-50 text-blue-800 border-blue-200",
  Completed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Cancelled: "bg-red-50 text-red-800 border-red-200",
};

function Admin() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(() => Boolean(getAdminPassword()));
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(null);

  const loadOrders = useCallback(async () => {
    setError("");
    try {
      const data = await getAdminOrders();
      setOrders(data.orders || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
      if (err.message.includes("Invalid admin password")) {
        clearAdminPassword();
        setAuthenticated(false);
      }
    }
  }, []);

  useEffect(() => {
    if (authenticated) loadOrders();
  }, [authenticated, loadOrders]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await loginAdmin(password);
      setAdminPassword(password);
      setLoading(true);
      setAuthenticated(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearAdminPassword();
    setAuthenticated(false);
    setPassword("");
    setOrders([]);
  };

  const handleStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      await loadOrders();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await deleteOrder(id);
      await loadOrders();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f8f6] px-4 py-28">
        <form onSubmit={handleLogin} className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
            <ClipboardList size={27} />
          </div>
          <h1 className="text-center font-serif text-3xl font-bold text-[#17130e]">Admin Panel</h1>
          <p className="mt-2 text-center text-sm text-gray-500">Enter the admin password to view orders.</p>
          <label className="mt-7 block text-sm font-semibold text-gray-700">
            Admin Password
            <input
              required
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter admin password"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-700"
            />
          </label>
          {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={loading} className="mt-6 w-full rounded-xl bg-[#17130e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#17130e] disabled:opacity-60">
            {loading ? "Checking..." : "Login"}
          </button>
          <Link to="/" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-emerald-800">
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f8f6] px-4 pb-16 pt-28 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Nexora Admin</p>
            <h1 className="font-serif text-3xl font-bold text-[#17130e] sm:text-4xl">Order Submissions</h1>
            <p className="mt-2 text-sm text-gray-500">Orders submitted at checkout are loaded here from the MySQL database.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={loadOrders} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-emerald-700 hover:text-emerald-800">
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh
            </button>
            <button onClick={handleLogout} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-red-300 hover:text-red-700">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        {error && <p className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statuses.map((status) => (
            <div key={status} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{status}</p>
              <p className="mt-2 text-3xl font-bold text-[#17130e]">{orders.filter((order) => order.status === status).length}</p>
            </div>
          ))}
        </div>

        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4 sm:px-6">
            <h2 className="font-bold text-gray-900">All Orders ({orders.length})</h2>
          </div>

          {loading && orders.length === 0 ? (
            <p className="px-6 py-12 text-center text-sm text-gray-500">Loading orders...</p>
          ) : orders.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <Package size={34} className="mx-auto text-gray-300" />
              <p className="mt-3 text-sm text-gray-500">No orders have been submitted yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {orders.map((order) => (
                <div key={order.id} className="px-5 py-5 sm:px-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="font-bold text-gray-900">{order.id}</p>
                        <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyle[order.status] || statusStyle.Pending}`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">
                        {new Date(order.placed_at).toLocaleString("en-PK")} · {order.customer_name} · {order.customer_phone}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-emerald-900">{money(order.total)}</p>
                      <p className="mt-1 text-xs text-gray-500">{order.payment_method === "cod" ? "Cash on Delivery" : "Online Payment"}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {statuses.map((status) => (
                      <button
                        key={status}
                        onClick={() => handleStatus(order.id, status)}
                        disabled={order.status === status}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-default disabled:opacity-50 ${order.status === status ? "border-emerald-800 bg-emerald-800 text-white" : "border-gray-200 bg-white text-gray-600 hover:border-emerald-700"}`}
                      >
                        {status === "Completed" && <CheckCircle2 size={13} />}
                        {status === "Cancelled" && <XCircle size={13} />}
                        {status === "Pending" && <Clock size={13} />}
                        {status}
                      </button>
                    ))}
                    <button
                      onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                      className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:border-emerald-700"
                    >
                      {expanded === order.id ? "Hide details" : "View details"}
                    </button>
                    <button
                      onClick={() => handleDelete(order.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>

                  {expanded === order.id && (
                    <div className="mt-4 grid gap-5 rounded-xl bg-[#fafaf8] p-4 md:grid-cols-2">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-gray-500">Customer</p>
                        <p className="mt-2 text-sm text-gray-800">{order.customer_name}</p>
                        <p className="text-sm text-gray-600">{order.customer_email}</p>
                        <p className="text-sm text-gray-600">{order.customer_phone}</p>
                        <p className="mt-2 text-sm text-gray-600">{order.delivery_address}, {order.city}{order.postal_code ? `, ${order.postal_code}` : ""}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-gray-500">Items</p>
                        {order.items.map((item) => (
                          <div key={item.id} className="mt-2 flex items-center justify-between gap-3 text-sm">
                            <span className="text-gray-800">{item.product_name} × {item.quantity}</span>
                            <span className="font-semibold text-gray-900">{money(item.line_total)}</span>
                          </div>
                        ))}
                        <div className="mt-3 border-t border-gray-200 pt-2 text-xs text-gray-600">
                          Subtotal: {money(order.subtotal)} · Shipping: {money(order.shipping)}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Admin;

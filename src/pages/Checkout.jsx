import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, LockKeyhole, MapPin, PackageCheck, Truck } from "lucide-react";
import { placeOrder as submitOrder } from "../services/api";

const readCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("nexora-cart") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const money = (amount) => `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;

function Checkout() {
  const navigate = useNavigate();
  const [cartItems] = useState(readCart);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0),
    [cartItems]
  );
  const shipping = subtotal === 0 || subtotal >= 5000 ? 0 : 200;
  const total = subtotal + shipping;

  const updateField = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const placeOrder = async (event) => {
    event.preventDefault();
    if (!cartItems.length || submitting) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      const result = await submitOrder({ customer: form, items: cartItems, paymentMethod });
      localStorage.setItem("nexora-last-order", JSON.stringify({
        id: result.id,
        customer: form,
        items: cartItems,
        subtotal,
        shipping,
        total,
        paymentMethod,
        placedAt: new Date().toISOString(),
      }));
      localStorage.removeItem("nexora-cart");
      window.dispatchEvent(new Event("nexora-cart-change"));
      setPlacedOrderId(result.id);
      setOrderPlaced(true);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (orderPlaced) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f8f6] px-4 py-28">
        <section className="w-full max-w-lg rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
            <CheckCircle2 size={34} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Nexora order</p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#17231f]">Order placed!</h1>
          <p className="mt-3 text-sm leading-6 text-gray-500">
            Thank you for shopping with Nexora. Your order details have been saved.
          </p>
          {placedOrderId && <p className="mt-2 text-sm font-semibold text-emerald-900">Order ID: {placedOrderId}</p>}
          <button onClick={() => navigate("/shop")} className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#064e3b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#043d2f]">
            Continue Shopping <ArrowRight size={16} />
          </button>
        </section>
      </main>
    );
  }

  if (!cartItems.length) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f8f6] px-4 py-28">
        <section className="w-full max-w-lg rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
            <PackageCheck size={28} />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#17231f]">Your cart is empty</h1>
          <p className="mt-2 text-sm text-gray-500">Add a product to your cart before proceeding to checkout.</p>
          <Link to="/shop" className="mt-6 inline-flex rounded-xl bg-[#064e3b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#043d2f]">
            Go to Shop
          </Link>
        </section>
      </main>
    );
  }

  const inputClass = "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-emerald-700";

  return (
    <main className="min-h-screen bg-[#f8f8f6] px-4 pb-16 pt-28 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7">
          <Link to="/cart" className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-emerald-800">
            <ArrowLeft size={16} /> Back to Cart
          </Link>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Almost yours</p>
          <h1 className="font-serif text-3xl font-bold text-[#17231f] sm:text-4xl">Checkout</h1>
          <p className="mt-2 text-sm text-gray-500">Enter your details to complete your Nexora order.</p>
        </div>

        {submitError && (
          <p className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{submitError}</p>
        )}

        <form onSubmit={placeOrder} className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.85fr)]">
          <div className="space-y-5">
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-800"><MapPin size={19} /></div>
                <div>
                  <h2 className="font-bold text-gray-900">Shipping Information</h2>
                  <p className="mt-0.5 text-xs text-gray-500">Where should we deliver your order?</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold text-gray-700 sm:col-span-2">
                  Full Name
                  <input required name="fullName" value={form.fullName} onChange={updateField} placeholder="Enter your full name" className={inputClass} />
                </label>
                <label className="text-sm font-semibold text-gray-700">
                  Email Address
                  <input required type="email" name="email" value={form.email} onChange={updateField} placeholder="you@example.com" className={inputClass} />
                </label>
                <label className="text-sm font-semibold text-gray-700">
                  Phone Number
                  <input required type="tel" name="phone" value={form.phone} onChange={updateField} placeholder="03XX XXXXXXX" className={inputClass} />
                </label>
                <label className="text-sm font-semibold text-gray-700 sm:col-span-2">
                  Delivery Address
                  <textarea required rows={3} name="address" value={form.address} onChange={updateField} placeholder="House number, street, area" className={`${inputClass} resize-y`} />
                </label>
                <label className="text-sm font-semibold text-gray-700">
                  City
                  <input required name="city" value={form.city} onChange={updateField} placeholder="Your city" className={inputClass} />
                </label>
                <label className="text-sm font-semibold text-gray-700">
                  Postal Code
                  <input name="postalCode" value={form.postalCode} onChange={updateField} placeholder="Postal code (optional)" className={inputClass} />
                </label>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-800"><LockKeyhole size={19} /></div>
                <div>
                  <h2 className="font-bold text-gray-900">Payment Method</h2>
                  <p className="mt-0.5 text-xs text-gray-500">Choose how you want to pay.</p>
                </div>
              </div>
              <label className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${paymentMethod === "cod" ? "border-emerald-800 bg-emerald-50/50" : "border-gray-200 hover:border-gray-300"}`}>
                <input type="radio" name="paymentMethod" value="cod" checked={paymentMethod === "cod"} onChange={(event) => setPaymentMethod(event.target.value)} className="accent-emerald-800" />
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-gray-900">Cash on Delivery</span>
                  <span className="mt-1 block text-xs text-gray-500">Pay when your order arrives.</span>
                </span>
                <Truck size={20} className="text-emerald-800" />
              </label>
              <label className={`mt-3 flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${paymentMethod === "online" ? "border-emerald-800 bg-emerald-50/50" : "border-gray-200 hover:border-gray-300"}`}>
                <input type="radio" name="paymentMethod" value="online" checked={paymentMethod === "online"} onChange={(event) => setPaymentMethod(event.target.value)} className="accent-emerald-800" />
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-gray-900">Online Payment</span>
                  <span className="mt-1 block text-xs text-gray-500">Demo option — no payment gateway is connected.</span>
                </span>
                <LockKeyhole size={20} className="text-emerald-800" />
              </label>
            </section>
          </div>

          <aside className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
            <div className="mt-5 max-h-72 space-y-4 overflow-y-auto border-b border-gray-100 pb-5">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-[#f5f5f3]">
                    <img src={item.image} alt={item.name} className="h-full w-full object-contain p-1" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-900">{item.name}</p>
                    <p className="mt-1 text-xs text-gray-500">Qty: {item.quantity || 1}</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{money(Number(item.price || 0) * Number(item.quantity || 1))}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3 border-b border-gray-100 py-5 text-sm">
              <div className="flex justify-between text-gray-600"><span>Subtotal</span><span className="font-medium text-gray-900">{money(subtotal)}</span></div>
              <div className="flex justify-between text-gray-600"><span>Shipping</span><span className="font-medium text-gray-900">{shipping === 0 ? "Free" : money(shipping)}</span></div>
            </div>
            <div className="flex items-center justify-between py-5">
              <span className="font-bold text-gray-900">Total</span>
              <span className="text-xl font-bold text-emerald-900">{money(total)}</span>
            </div>
            <button type="submit" disabled={submitting} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#064e3b] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#043d2f] disabled:opacity-60">
              {submitting ? "Saving Order..." : "Place Order"} <ArrowRight size={17} />
            </button>
            <p className="mt-3 text-center text-[11px] leading-5 text-gray-400">By placing your order, you confirm that the information provided is correct.</p>
          </aside>
        </form>
      </div>
    </main>
  );
}

export default Checkout;

import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Heart, Minus, Plus, Trash2, ArrowLeft, ArrowRight,
  Truck, ShieldCheck, RotateCcw, Tag, ShoppingBag,
} from "lucide-react";

const readCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("nexora-cart") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const money = (amount) => `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(readCart);
  const [coupon, setCoupon] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem("nexora-cart", JSON.stringify(items));
    window.dispatchEvent(new Event("nexora-cart-change"));
  };

  const updateQuantity = (id, change) => {
    const updated = cartItems
      .map((item) => item.id === id
        ? { ...item, quantity: Math.max(1, Number(item.quantity || 1) + change) }
        : item);
    saveCart(updated);
  };

  const removeItem = (id) => {
    saveCart(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0),
    [cartItems]
  );
  const shipping = subtotal === 0 || subtotal >= 5000 ? 0 : 200;
  const discount = Math.round(subtotal * discountRate);
  const total = Math.max(0, subtotal + shipping - discount);
  const itemCount = cartItems.reduce((sum, item) => sum + Number(item.quantity || 1), 0);

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "NEXORA10") {
      setDiscountRate(0.1);
      setCouponMessage("Coupon applied: 10% discount.");
    } else {
      setDiscountRate(0);
      setCouponMessage("Invalid coupon code.");
    }
  };

  const clearCart = () => {
    saveCart([]);
    setDiscountRate(0);
    setCoupon("");
    setCouponMessage("");
  };

  return (
    <main className="min-h-screen bg-[#f8f8f6] px-4 pb-16 pt-28 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Your selection</p>
            <h1 className="font-serif text-3xl font-bold text-[#17231f] sm:text-4xl">
              Shopping Cart <span className="text-lg font-medium text-gray-500">({itemCount} items)</span>
            </h1>
            <p className="mt-2 text-sm text-gray-500">Review your pieces before completing your order.</p>
          </div>
          <Link to="/shop" className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-emerald-800 hover:text-emerald-800">
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.9fr)]">
          <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-base font-bold text-gray-900">Cart Items</h2>
                <p className="mt-0.5 text-xs text-gray-500">{cartItems.length} products selected</p>
              </div>
              {cartItems.length > 0 && <button onClick={clearCart} className="text-xs font-semibold text-rose-600 transition hover:text-rose-700">Clear Cart</button>}
            </div>

            {cartItems.length === 0 ? (
              <div className="flex min-h-72 flex-col items-center justify-center px-6 py-12 text-center">
                <div className="mb-4 rounded-full bg-emerald-50 p-5 text-emerald-800"><ShoppingBag size={32} /></div>
                <h3 className="text-lg font-bold text-gray-900">Your cart is empty</h3>
                <p className="mt-2 max-w-sm text-sm text-gray-500">You haven't added any products yet. Explore the shop and add your favourite items.</p>
                <Link to="/shop" className="mt-5 rounded-xl bg-[#064e3b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#043d2f]">Browse Products</Link>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {cartItems.map((item) => (
                  <article key={item.id} className="flex flex-wrap items-center gap-4 px-4 py-5 sm:flex-nowrap sm:px-6">
                    <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-[#f5f5f3] sm:h-32 sm:w-28">
                      <img src={item.image} alt={item.name} className="h-full w-full object-contain p-2" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold text-gray-900 sm:text-base">{item.name}</h3>
                          {item.brand && <p className="mt-1 text-xs text-gray-500">Brand: {item.brand}</p>}
                          <p className="mt-1 text-xs text-gray-500">{item.category || item.type || "Fashion"}</p>
                        </div>
                        <p className="text-sm font-bold text-gray-900 sm:text-base">{money(Number(item.price || 0) * Number(item.quantity || 1))}</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-gray-200 bg-white">
                          <button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity" className="p-2 text-gray-600 hover:text-emerald-800"><Minus size={13} /></button>
                          <span className="min-w-7 text-center text-xs font-semibold">{item.quantity || 1}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity" className="p-2 text-gray-600 hover:text-emerald-800"><Plus size={13} /></button>
                        </div>
                        <button onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`} className="rounded-lg p-2 text-gray-400 transition hover:bg-rose-50 hover:text-rose-600"><Trash2 size={17} /></button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
            <div className="border-t border-gray-100 bg-[#fcfcfb] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2 text-xs text-gray-500"><ShoppingBag size={15} className="text-emerald-800" /> Your items are saved in your cart while you shop.</div>
            </div>
          </section>

          <aside className="space-y-4">
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
              <div className="mt-5 space-y-3 border-b border-gray-100 pb-5 text-sm">
                <div className="flex justify-between text-gray-600"><span>Subtotal</span><span className="font-medium text-gray-900">{money(subtotal)}</span></div>
                <div className="flex justify-between text-gray-600"><span>Shipping</span><span className="font-medium text-gray-900">{shipping === 0 ? "Free" : money(shipping)}</span></div>
                <div className="flex justify-between text-gray-600"><span>Discount</span><span className="font-medium text-emerald-800">{discount ? `− ${money(discount)}` : "—"}</span></div>
              </div>
              <div className="flex items-center justify-between py-5"><span className="font-bold text-gray-900">Total</span><span className="text-xl font-bold text-emerald-900">{money(total)}</span></div>
              <button disabled={cartItems.length === 0} onClick={() => navigate("/checkout")} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#064e3b] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#043d2f] disabled:cursor-not-allowed disabled:opacity-40">Proceed to Checkout <ArrowRight size={17} /></button>
              <div className="mt-6">
                <label htmlFor="coupon" className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800"><Tag size={15} className="text-emerald-800" /> Apply Coupon</label>
                <div className="flex gap-2">
                  <input id="coupon" value={coupon} onChange={(event) => setCoupon(event.target.value)} type="text" placeholder="Enter coupon code" className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-2.5 text-xs outline-none transition placeholder:text-gray-400 focus:border-emerald-700" />
                  <button onClick={applyCoupon} disabled={cartItems.length === 0} className="rounded-lg bg-[#064e3b] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#043d2f] disabled:opacity-40">Apply</button>
                </div>
                {couponMessage && <p className={`mt-2 text-xs ${discountRate ? "text-emerald-700" : "text-rose-600"}`}>{couponMessage}</p>}
                <p className="mt-2 text-[11px] text-gray-400">Demo coupon: NEXORA10</p>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3"><div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-800"><Truck size={19} /></div><div><h3 className="text-sm font-bold text-gray-900">Free Shipping</h3><p className="mt-1 text-xs text-gray-500">On orders over Rs. 5,000</p></div></div>
              <div className="my-4 border-t border-gray-100" />
              <div className="flex items-start gap-3"><div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-800"><ShieldCheck size={19} /></div><div><h3 className="text-sm font-bold text-gray-900">Secure Payment</h3><p className="mt-1 text-xs text-gray-500">Your payment information is protected</p></div></div>
              <div className="my-4 border-t border-gray-100" />
              <div className="flex items-start gap-3"><div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-800"><RotateCcw size={19} /></div><div><h3 className="text-sm font-bold text-gray-900">Easy Returns</h3><p className="mt-1 text-xs text-gray-500">7 days return policy</p></div></div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Cart;

import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingBag,
  ShoppingCart,
  Truck,
  RotateCcw,
  ShieldCheck,
  Minus,
  Plus,
  Star,
} from "lucide-react";
import products from "../data/products";

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => String(item.id) === String(id));
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setQuantity(1);
  }, [id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (item) =>
          item.id !== product.id &&
          (item.category === product.category || item.type === product.type)
      )
      .slice(0, 4);
  }, [product]);

  const formatPrice = (price) =>
    `Rs. ${Number(price || 0).toLocaleString("en-PK")}`;

  const addToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem("nexora-cart") || "[]");
    const existingItem = existingCart.find(
      (item) => item.id === product.id
    );

    const updatedCart = existingItem
      ? existingCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: Number(item.quantity || 1) + quantity,
              }
            : item
        )
      : [...existingCart, { ...product, quantity }];

    localStorage.setItem("nexora-cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("nexora-cart-change"));
    navigate("/cart");
  };

  const buyNow = () => {
    addToCart();
  };

  if (!product) {
    return (
      <main className="min-h-screen bg-[#FAF7F2] px-5 pt-32 pb-16">
        <div className="mx-auto max-w-4xl rounded-2xl bg-white p-10 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">
            Product not found
          </h1>
          <p className="mt-2 text-gray-500">
            The product you are looking for is not available.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-emerald-900 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const discount =
    product.oldPrice && Number(product.oldPrice) > Number(product.price)
      ? Math.round(
          ((Number(product.oldPrice) - Number(product.price)) /
            Number(product.oldPrice)) *
            100
        )
      : null;

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-4 pb-16 pt-28 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-emerald-900"
        >
          <ArrowLeft size={18} />
          Go Back
        </button>

        <section className="grid grid-cols-1 gap-8 rounded-3xl bg-white p-4 shadow-sm sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-8">
          <div className="flex min-h-[380px] items-center justify-center overflow-hidden rounded-2xl bg-[#F5F2ED] sm:min-h-[520px]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full max-h-[620px] w-full object-contain"
            />
          </div>

          <div className="flex flex-col py-2 lg:py-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-800">
              {product.brand || "Nexora"}
            </p>

            <h1
              className="mt-3 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-gray-500">
              <span className="rounded-full bg-[#F4F1EC] px-3 py-1">
                {product.category}
              </span>
              {product.type && (
                <span className="rounded-full bg-[#F4F1EC] px-3 py-1">
                  {product.type}
                </span>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-emerald-900">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
              {discount && (
                <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-semibold text-red-600">
                  {discount}% OFF
                </span>
              )}
            </div>

            {product.oldPrice && (
              <p className="mt-2 text-sm font-medium text-emerald-800">
                You save {formatPrice(Number(product.oldPrice) - Number(product.price))}
              </p>
            )}

            <div className="mt-7 border-y border-gray-100 py-5">
              <h2 className="text-base font-bold text-gray-900">
                Product Details
              </h2>
              <p className="mt-2 leading-7 text-gray-600">
                {product.description ||
                  `${product.name} by ${product.brand || "Nexora"}. Explore this ${String(
                    product.type || "fashion"
                  ).toLowerCase()} style from our ${String(
                    product.category || "fashion"
                  ).toLowerCase()} collection.`}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-sm">
                <div>
                  <dt className="text-gray-400">Brand</dt>
                  <dd className="mt-1 font-semibold text-gray-800">
                    {product.brand || "Nexora"}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-400">Category</dt>
                  <dd className="mt-1 font-semibold text-gray-800">
                    {product.category || "Fashion"}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-400">Product Type</dt>
                  <dd className="mt-1 font-semibold text-gray-800">
                    {product.type || "Fashion"}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-400">Availability</dt>
                  <dd className="mt-1 font-semibold text-emerald-700">
                    In Stock
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-gray-800">
                Quantity
              </p>
              <div className="inline-flex items-center rounded-full border border-gray-200">
                <button
                  type="button"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  className="grid h-11 w-11 place-items-center text-gray-600 hover:text-emerald-900"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center font-semibold text-gray-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((value) => value + 1)}
                  className="grid h-11 w-11 place-items-center text-gray-600 hover:text-emerald-900"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={addToCart}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-900 px-6 py-4 font-semibold text-white transition hover:bg-emerald-800"
              >
                <ShoppingCart size={19} />
                Add to Cart
              </button>
              <button
                type="button"
                onClick={buyNow}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-900 px-6 py-4 font-semibold text-emerald-900 transition hover:bg-emerald-50"
              >
                <ShoppingBag size={19} />
                Buy Now
              </button>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 border-t border-gray-100 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Truck className="shrink-0 text-emerald-800" size={21} />
                <span>Delivery available</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <RotateCcw className="shrink-0 text-emerald-800" size={21} />
                <span>Easy returns</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <ShieldCheck className="shrink-0 text-emerald-800" size={21} />
                <span>Secure shopping</span>
              </div>
            </div>
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-800">
                You may also like
              </p>
              <h2
                className="mt-2 text-3xl font-bold text-gray-900"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Related Products
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="group cursor-pointer overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="aspect-[5/4] overflow-hidden bg-[#F5F2ED]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                      {item.brand}
                    </p>
                    <h3 className="mt-1 line-clamp-1 text-sm font-semibold text-gray-900">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-bold text-emerald-900">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default ProductDetailsPage;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Play,
  ArrowRight,
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";

import heroBg from "../assets/hero-bg.jpg";

import menImg from "../assets/men.png";
import womenImg from "../assets/women.png";
import shoesImg from "../assets/shoes.png";
import accessoriesImg from "../assets/accessories.png";
import bagsImg from "../assets/bags.png";

import shirtImg from "../assets/shirt.png";
import sweaterImg from "../assets/sweater.png";
import jeansImg from "../assets/jeans.png";
import blazerImg from "../assets/blazer.png";


// Product Showcase Images
import showcaseBlazerImg from "../assets/blazer.png";
import showcaseSweaterImg from "../assets/sweater.png";
import trousersImg from "../assets/trousers.png";
import shoesShowcaseImg from "../assets/shoes-showcase.png";

// New Arrivals Images
import casualJacket from "../assets/casual-jacket.png";
import poloTShirt from "../assets/polo-t-shirt.png";
import knitSweater from "../assets/knit-sweater.png";
import runningShoes from "../assets/running-shoes.png";
import classicWatch from "../assets/classic-watch.png";
import travelBag from "../assets/travel-bag.png";

function Home() {
  const navigate = useNavigate();
  // Categories
  const categories = [
    { name: "Men", image: menImg },
    { name: "Women", image: womenImg },
    { name: "Shoes", image: shoesImg },
    { name: "Accessories", image: accessoriesImg },
    { name: "Bags", image: bagsImg },
  ];

  // Featured Products
  const products = [
    {
      id: 1,
      name: "Classic White Shirt",
      image: shirtImg,
      rating: "4.8",
      reviews: "324 Reviews",
      price: "3,299",
    },
    {
      id: 2,
      name: "Green Sweater",
      image: sweaterImg,
      rating: "4.6",
      reviews: "210 Reviews",
      price: "2,499",
    },
    {
      id: 3,
      name: "Denim Jeans",
      image: jeansImg,
      rating: "4.7",
      reviews: "189 Reviews",
      price: "4,299",
    },
    {
      id: 4,
      name: "Beige Blazer",
      image: blazerImg,
      rating: "4.8",
      reviews: "276 Reviews",
      price: "9,999",
    },
  ];

  // Product Showcase
  const showcaseProducts = [
    { name: "Blazer", image: showcaseBlazerImg },
    { name: "Sweater", image: showcaseSweaterImg },
    { name: "Trousers", image: trousersImg },
    { name: "Shoes", image: shoesShowcaseImg },
  ];

  // New Arrivals & Offers
  const newArrivalsProducts = [
    {
      id: 1,
      name: "Casual Jacket",
      image: casualJacket,
      rating: 4.6,
      reviews: 98,
      price: 5499,
      oldPrice: null,
      badge: "New",
      badgeType: "new",
    },
    {
      id: 2,
      name: "Polo T-Shirt",
      image: poloTShirt,
      rating: 4.5,
      reviews: 142,
      price: 2499,
      oldPrice: null,
      badge: "",
      badgeType: "",
    },
    {
      id: 3,
      name: "Knit Sweater",
      image: knitSweater,
      rating: 4.7,
      reviews: 167,
      price: 3199,
      oldPrice: 3999,
      badge: "-20%",
      badgeType: "discount",
    },
    {
      id: 4,
      name: "Running Shoes",
      image: runningShoes,
      rating: 4.6,
      reviews: 201,
      price: 5499,
      oldPrice: null,
      badge: "",
      badgeType: "",
    },
    {
      id: 5,
      name: "Classic Watch",
      image: classicWatch,
      rating: 4.8,
      reviews: 309,
      price: 6499,
      oldPrice: null,
      badge: "",
      badgeType: "",
    },
    {
      id: 6,
      name: "Travel Bag",
      image: travelBag,
      rating: 4.7,
      reviews: 114,
      price: 4249,
      oldPrice: 4999,
      badge: "-15%",
      badgeType: "discount",
    },
  ];

  // Featured Products Wishlist and Cart
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  const readCart = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("nexora-cart") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  };

  const addToCart = (product) => {
    const normalizedProduct = {
      ...product,
      price: Number(String(product.price).replace(/[^0-9.]/g, "")) || 0,
    };
    const savedCart = readCart();
    const existingItem = savedCart.find((item) => item.id === product.id);
    const updatedCart = existingItem
      ? savedCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Number(item.quantity || 1) + 1 }
            : item
        )
      : [...savedCart, { ...normalizedProduct, quantity: 1 }];

    localStorage.setItem("nexora-cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("nexora-cart-change"));
    navigate("/cart");
  };

  // New Arrivals Wishlist
  const [newArrivalsWishlist, setNewArrivalsWishlist] = useState([]);

  const toggleNewArrivalsWishlist = (id) => {
    if (newArrivalsWishlist.includes(id)) {
      setNewArrivalsWishlist(
        newArrivalsWishlist.filter((item) => item !== id)
      );
    } else {
      setNewArrivalsWishlist([...newArrivalsWishlist, id]);
    }
  };

  const formatPrice = (price) => {
    return `Rs. ${price.toLocaleString("en-PK")}`;
  };

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section
        className="relative mt-0 min-h-[850px] sm:min-h-[850px] lg:min-h-[900px] rounded-none overflow-hidden bg-cover bg-[position:50%_38%]"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#f3ede3_0%,rgba(243,237,227,0.94)_40%,rgba(243,237,227,0.35)_66%,rgba(243,237,227,0)_88%)] lg:bg-[linear-gradient(90deg,#f3ede3_0%,rgba(243,237,227,0.94)_32%,rgba(243,237,227,0.2)_58%,rgba(243,237,227,0)_80%)]" />
        <div className="relative z-10 px-6 sm:px-10 md:px-14 lg:px-16 pt-16 sm:pt-20 md:pt-24 lg:pt-24">

          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 border border-[#17130e]/20 bg-[#fbf8f2]/85 px-4 py-2 mb-4">
            <span className="h-1.5 w-1.5 bg-[#a8492b]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#17130e]">
              Winter 2026 collection
            </span>
          </div>

          {/* Heading */}
          <h1
            className="max-w-2xl font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] leading-[0.92] text-black"
          >
            Style that<br />
            feels like<br />
            <span className="italic text-emerald-900">you.</span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-xl text-base sm:text-lg md:text-xl leading-relaxed text-gray-800">
            New season shirts, knitwear and denim,{" "}
            <br className="hidden sm:block" />
            chosen for everyday wear. Try any piece on{" "}
            <br className="hidden sm:block" />
            before you buy.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button onClick={() => navigate("/shop")} className="flex items-center gap-3 rounded-none bg-emerald-950 px-8 py-4 text-base font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-emerald-900">
              Shop new in
              <ArrowRight size={20} />
            </button>

            <button className="flex items-center gap-3 rounded-none border border-[#17130e]/25 bg-[#fbf8f2]/80 px-8 py-4 text-base font-semibold uppercase tracking-[0.14em] text-gray-900 transition hover:border-[#17130e]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white">
                <Play size={15} fill="white" />
              </span>
              Watch Demo
            </button>
          </div>

          {/* Statistics */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 w-[620px] max-w-full -translate-x-13">
            <div className="text-center sm:border-r border-gray-400/40">
              <h3 className="text-lg sm:text-xl font-serif text-black">10K+</h3>
              <p className="text-[10px] sm:text-xs text-gray-800">
                Happy Customers
              </p>
            </div>

            <div className="text-center sm:border-r border-gray-400/40">
              <h3 className="text-lg sm:text-xl font-serif text-black">500+</h3>
              <p className="text-[10px] sm:text-xs text-gray-800">
                Fashion Brands
              </p>
            </div>

            <div className="text-center sm:border-r border-gray-400/40">
              <h3 className="text-lg sm:text-xl font-serif text-black">7 days</h3>
              <p className="text-[10px] sm:text-xs text-gray-800">
                Easy returns
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-lg sm:text-xl font-serif text-black">24/7</h3>
              <p className="text-[10px] sm:text-xs text-gray-800">
                Style Support
              </p>
            </div>
          </div>

        </div>

        {/* Product Showcase */}
        <div className="absolute right-5 lg:right-8 top-32 z-20 hidden md:flex items-center">
          <div className="flex flex-col gap-3 rounded-3xl border border-[#17130e]/15 bg-[#fbf8f2] p-4">
            {showcaseProducts.map((product) => (
              <div
                key={product.name}
                className="flex h-[105px] w-[115px] items-center justify-center overflow-hidden rounded-2xl bg-white"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain p-2"
                />
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* ================= CATEGORY SECTION ================= */}
      <section
        className="relative z-30 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5
        gap-2 sm:gap-3 px-4 sm:px-5 lg:px-6 -mt-40 pb-0"
      >
        {categories.map((category) => (
          <div
            key={category.name}
            className="group flex items-center h-[140px] sm:h-[140px]
            overflow-hidden rounded-none border border-[#17130e]/10 bg-[#fbf8f2]
            transition-all duration-300
            hover:-translate-y-1 hover:border-[#17130e]/40 cursor-pointer"
          >
            {/* Category Image */}
            <div className="w-1/2 h-full shrink-0 overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover object-center
                transition-transform duration-500
                group-hover:scale-105"
              />
            </div>

            {/* Category Text */}
            <div className="w-1/2 flex flex-col justify-center pl-2 sm:pl-3">
              <h3 className="font-serif text-lg sm:text-xl text-black whitespace-nowrap">
                {category.name}
              </h3>

              <span className="mt-1.5 flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#6b6055] transition-colors group-hover:text-[#a8492b]">
                Shop now
                <span className="text-xs">→</span>
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="bg-[#f3ede3] px-5 sm:px-8 lg:px-16 pt-18 pb-10">

        {/* Section Heading */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2
              className="font-serif text-3xl sm:text-4xl text-gray-900"
            >
              Featured Products
            </h2>

            <p className="mt-2 text-sm sm:text-base text-gray-600">
              A few pieces we keep coming back to.
            </p>
          </div>

          <a
            href="/shop"
            className="hidden sm:flex items-center gap-2 font-semibold text-emerald-900 hover:gap-3 transition-all"
          >
            View All →
          </a>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-none bg-[#fbf8f2] border border-[#17130e]/10 hover:border-[#17130e]/40 transition duration-300"
            >
              {/* Product Image */}
              <div className="relative h-[170px] sm:h-[230px] overflow-hidden bg-[#e9e0d2]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-none border border-[#17130e]/15 bg-[#fbf8f2]"
                  aria-label="Add to wishlist"
                >
                  <Heart
                    size={19}
                    fill={wishlist.includes(product.id) ? "#a8492b" : "none"}
                    color={wishlist.includes(product.id) ? "#a8492b" : "#222222"}
                  />
                </button>
              </div>

              {/* Product Details */}
              <div className="p-3 sm:p-4">
                <h3 className="font-serif text-base sm:text-lg leading-snug text-gray-900">
                  {product.name}
                </h3>

                {product.brand && (
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-gray-500">
                    {product.brand}
                  </p>
                )}

                {/* Rating */}
                <div className="flex items-center gap-1 mt-2 text-sm">
                  <span className="text-[#a8492b]">★</span>
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-gray-500 text-xs">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <p className="mt-1.5 text-base sm:text-lg font-semibold text-gray-900">
                  Rs. {product.price}
                </p>

                {/* Add to Cart */}
                <button
                  onClick={() => addToCart(product)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-none bg-emerald-900 py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#a8492b]"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 text-center sm:hidden">
          <a href="/shop" className="font-semibold text-emerald-900">
            View All Products →
          </a>
        </div>

      </section>

      {/* ================= NEW ARRIVALS & OFFERS ================= */}
      <section className="w-full bg-[#f3ede3] py-6 sm:py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Section Heading */}
          <div className="mb-4 flex items-end justify-between gap-3 sm:mb-5">
            <div>
              <h2 className="font-serif text-2xl text-[#17130e] sm:text-3xl">
                New Arrivals & Offers
              </h2>

              <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                Fresh drops, plus a few pieces on sale.
              </p>
            </div>

            <a
              href="/shop"
              className="mb-1 flex shrink-0 items-center gap-1 text-xs font-semibold text-[#17130e] transition hover:gap-2 sm:text-sm"
            >
              View All
              <span>→</span>
            </a>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">

            {newArrivalsProducts.map((product) => (
              <article
                key={product.id}
                className="group min-w-0 overflow-hidden rounded-none border border-[#ddd1bf] bg-[#fbf8f2] transition duration-300 hover:-translate-y-1 hover:border-[#17130e]/40"
              >

                {/* Product Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e0d2]">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  {/* New / Discount Badge */}
                  {product.badge && (
                    <span
                      className={`absolute left-1.5 top-1.5 rounded-md px-2 py-1 text-[9px] font-bold text-white sm:left-2 sm:top-2 sm:text-[10px] ${
                        product.badgeType === "new"
                          ? "bg-[#a8492b]"
                          : "bg-[#17130e]"
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}

                  {/* Wishlist Button */}
                  <button
                    type="button"
                    onClick={() => toggleNewArrivalsWishlist(product.id)}
                    aria-label={
                      newArrivalsWishlist.includes(product.id)
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                    aria-pressed={newArrivalsWishlist.includes(product.id)}
                    className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-none border border-[#17130e]/15 bg-[#fbf8f2] transition sm:right-2 sm:top-2 sm:h-8 sm:w-8"
                  >
                    <Heart
                      size={15}
                      className={
                        newArrivalsWishlist.includes(product.id)
                          ? "fill-[#a8492b] text-[#a8492b]"
                          : "text-gray-900"
                      }
                    />
                  </button>
                </div>

                {/* Product Details */}
                <div className="px-2 py-2 sm:px-2.5 sm:py-2.5">

                  <h3 className="truncate font-serif text-xs text-[#17130e] sm:text-sm">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="mt-1 flex items-center gap-1">
                    <Star
                      size={12}
                      className="shrink-0 fill-[#a8492b] text-[#a8492b]"
                    />

                    <span className="text-[10px] text-gray-700">
                      {product.rating}
                    </span>

                    <span className="text-[10px] text-gray-500">
                      ({product.reviews})
                    </span>
                  </div>

                  {/* Product Prices */}
                  <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">

                    {product.oldPrice && (
                      <span className="text-[10px] text-gray-400 line-through sm:text-xs">
                        {formatPrice(product.oldPrice)}
                      </span>
                    )}

                    <span
                      className={`text-xs font-bold sm:text-sm ${
                        product.oldPrice
                          ? "text-[#17130e]"
                          : "text-[#151515]"
                      }`}
                    >
                      {formatPrice(product.price)}
                    </span>

                  </div>
                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

    </>
  );
}

export default Home;

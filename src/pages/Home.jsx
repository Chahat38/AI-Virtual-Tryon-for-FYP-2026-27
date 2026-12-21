
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Play,
  ArrowRight,
  Heart,
  ShoppingCart,
  Upload,
  Sparkles,
  CalendarDays,
  Coins,
  Shirt,
  Check,
  Star,
} from "lucide-react";

import heroBg from "../assets/hero-bg.png";

import menImg from "../assets/men.png";
import womenImg from "../assets/women.png";
import shoesImg from "../assets/shoes.png";
import accessoriesImg from "../assets/accessories.png";
import bagsImg from "../assets/bags.png";

import shirtImg from "../assets/shirt.png";
import sweaterImg from "../assets/sweater.png";
import jeansImg from "../assets/jeans.png";
import blazerImg from "../assets/blazer.png";

import outfitImg from "../assets/recommended-outfit.png";
import greenShirtImg from "../assets/green-shirt.png";
import creamChinosImg from "../assets/cream-chinos.png";
import whiteSneakersImg from "../assets/white-sneakers.png";
import sunglassesImg from "../assets/sunglasses.png";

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

  // AI Fashion Stylist States
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState("");
  const [style, setStyle] = useState("");
  const [showRecommendations, setShowRecommendations] = useState(false);

  function uploadPhoto(event) {
    const file = event.target.files[0];

    if (file) {
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
      setShowRecommendations(false);
    }
  }

  function getRecommendations() {
    if (!photo || !occasion || !budget || !style) {
      alert("Please upload your photo and select all preferences.");
      return;
    }

    setShowRecommendations(true);
  }

  function tryThisLook() {
    alert("Virtual Try-On feature will be connected here.");
  }

  function shopThisLook() {
    const lookItems = [
      { id: "ai-look-green-shirt", name: "Dark Green Shirt", image: greenShirtImg, price: 3299, quantity: 1 },
      { id: "ai-look-cream-chinos", name: "Cream Chinos", image: creamChinosImg, price: 4299, quantity: 1 },
      { id: "ai-look-white-sneakers", name: "White Sneakers", image: whiteSneakersImg, price: 3999, quantity: 1 },
      { id: "ai-look-sunglasses", name: "Sunglasses", image: sunglassesImg, price: 2499, quantity: 1 },
    ];

    const savedCart = readCart();
    const updatedCart = [...savedCart];

    lookItems.forEach((item) => {
      const existingItem = updatedCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        existingItem.quantity = Number(existingItem.quantity || 1) + 1;
      } else {
        updatedCart.push(item);
      }
    });

    localStorage.setItem("nexora-cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("nexora-cart-change"));
    navigate("/cart");
  }

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section
        className="relative mt-0 min-h-[850px] sm:min-h-[850px] lg:min-h-[900px] rounded-2xl overflow-hidden bg-cover bg-[position:50%_30%]"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="relative z-10 px-6 sm:px-10 md:px-14 lg:px-16 pt-16 sm:pt-20 md:pt-24 lg:pt-24">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F5E3D5] px-5 py-2.5 mb-4">
            <span className="text-[#B96B25] text-lg">✦</span>
            <span className="text-xs font-semibold tracking-[0.22em] text-gray-900">
              AI POWERED FASHION ASSISTANT
            </span>
          </div>

          {/* Heading */}
          <h1
            className="max-w-2xl text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold leading-[0.9] text-black"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Discover<br />
            Your Style<br />
            <span className="text-emerald-900">with AI</span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-xl text-base sm:text-lg md:text-xl leading-relaxed text-gray-800">
            Upload your photo, get personalized outfit
            <br className="hidden sm:block" />
            recommendations, and try them on virtually
            <br className="hidden sm:block" />
            before you buy.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button onClick={() => navigate("/ai-stylist")} className="flex items-center gap-3 rounded-2xl bg-emerald-950 px-8 py-4 text-lg font-semibold text-white transition hover:bg-emerald-900">
              Get Started
              <ArrowRight size={23} />
            </button>

            <button className="flex items-center gap-3 rounded-2xl bg-white/80 px-8 py-4 text-lg font-semibold text-gray-900 transition hover:bg-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white">
                <Play size={15} fill="white" />
              </span>
              Watch Demo
            </button>
          </div>

          {/* Statistics */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 w-[620px] max-w-full -translate-x-13">
            <div className="text-center sm:border-r border-gray-400/40">
              <h3 className="text-lg sm:text-xl font-bold text-black">10K+</h3>
              <p className="text-[10px] sm:text-xs text-gray-800">
                Happy Customers
              </p>
            </div>

            <div className="text-center sm:border-r border-gray-400/40">
              <h3 className="text-lg sm:text-xl font-bold text-black">500+</h3>
              <p className="text-[10px] sm:text-xs text-gray-800">
                Fashion Brands
              </p>
            </div>

            <div className="text-center sm:border-r border-gray-400/40">
              <h3 className="text-lg sm:text-xl font-bold text-black">AI</h3>
              <p className="text-[10px] sm:text-xs text-gray-800">
                Personal Stylist
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-lg sm:text-xl font-bold text-black">24/7</h3>
              <p className="text-[10px] sm:text-xs text-gray-800">
                Style Support
              </p>
            </div>
          </div>

        </div>

        {/* Product Showcase */}
        <div className="absolute right-5 lg:right-8 top-32 z-20 hidden md:flex items-center">
          <div className="flex flex-col gap-3 rounded-3xl bg-white/45 backdrop-blur-md p-4 shadow-lg">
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
            overflow-hidden rounded-2xl bg-white
            shadow-sm transition-all duration-300
            hover:-translate-y-1 hover:shadow-lg cursor-pointer"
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
              <h3 className="text-base sm:text-lg font-bold text-black whitespace-nowrap">
                {category.name}
              </h3>

              <span className="mt-1 flex items-center gap-2 text-sm sm:text-base text-gray-900">
                Explore
                <span className="text-xl">→</span>
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="bg-[#FAF7F2] px-5 sm:px-8 lg:px-16 pt-18 pb-10">

        {/* Section Heading */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2
              className="text-3xl sm:text-4xl font-bold text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Featured Products
            </h2>

            <p className="mt-2 text-sm sm:text-base text-gray-600">
              Handpicked styles for every occasion.
            </p>
          </div>

          <a
            href="#"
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
              className="group overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg transition duration-300"
            >
              {/* Product Image */}
              <div className="relative h-[170px] sm:h-[230px] overflow-hidden bg-[#F2E8DD]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm"
                  aria-label="Add to wishlist"
                >
                  <Heart
                    size={19}
                    fill={wishlist.includes(product.id) ? "#047857" : "none"}
                    color={wishlist.includes(product.id) ? "#047857" : "#222222"}
                  />
                </button>
              </div>

              {/* Product Details */}
              <div className="p-3 sm:p-4">
                <h3 className="font-bold text-sm sm:text-base text-gray-900">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mt-2 text-sm">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-gray-500 text-xs">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <p className="mt-2 text-lg font-bold text-gray-900">
                  Rs. {product.price}
                </p>

                {/* Add to Cart */}
                <button
                  onClick={() => addToCart(product)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-900 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
                >
                  <ShoppingCart size={17} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 text-center sm:hidden">
          <a href="#" className="font-semibold text-emerald-900">
            View All Products →
          </a>
        </div>

      </section>

      {/* ================= AI FASHION STYLIST ================= */}
      <section className="bg-[#FAF7F2] px-5 sm:px-8 lg:px-16 py-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-6">

          {/* LEFT: AI Fashion Stylist */}
          <div className="self-start rounded-3xl bg-[#F8EDE3] border border-[#EADCCF] p-5 sm:p-7">

            <div className="flex items-center gap-3 mb-2">
              <Sparkles size={32} className="text-emerald-900" />

              <h2
                className="text-2xl sm:text-3xl font-bold text-emerald-950"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                AI Fashion Stylist
              </h2>
            </div>

            <p className="text-sm sm:text-base text-gray-700 mb-6">
              Get personalized outfit recommendations for any occasion.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Photo Upload */}
              <div>
                <label className="relative flex h-[250px] items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-emerald-800/40 bg-white/70 cursor-pointer">

                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="Uploaded photo"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-center p-4">
                      <Upload size={38} className="text-emerald-900" />

                      <span className="font-semibold text-gray-800">
                        Upload Your Photo
                      </span>

                      <span className="text-xs text-gray-500">
                        JPG, PNG or JPEG
                      </span>
                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={uploadPhoto}
                  />
                </label>

                {photo && (
                  <p className="mt-2 flex items-center gap-1 text-xs text-emerald-800">
                    <Check size={14} />
                    Photo uploaded successfully
                  </p>
                )}
              </div>

              {/* Preferences */}
              <div className="flex flex-col gap-4">

                <div className="relative">
                  <CalendarDays
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-900"
                  />

                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-10 py-4 text-sm outline-none focus:border-emerald-800"
                  >
                    <option value="">Select Occasion</option>
                    <option>Casual</option>
                    <option>Office</option>
                    <option>Wedding</option>
                    <option>Party</option>
                    <option>Formal Event</option>
                  </select>
                </div>

                <div className="relative">
                  <Coins
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-900"
                  />

                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-10 py-4 text-sm outline-none focus:border-emerald-800"
                  >
                    <option value="">Budget Range</option>
                    <option>Under Rs. 5,000</option>
                    <option>Rs. 5,000 - 10,000</option>
                    <option>Rs. 10,000 - 20,000</option>
                    <option>Above Rs. 20,000</option>
                  </select>
                </div>

                <div className="relative">
                  <Shirt
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-900"
                  />

                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-10 py-4 text-sm outline-none focus:border-emerald-800"
                  >
                    <option value="">Style Preference</option>
                    <option>Casual</option>
                    <option>Minimalist</option>
                    <option>Streetwear</option>
                    <option>Formal</option>
                    <option>Traditional</option>
                  </select>
                </div>

              </div>
            </div>

            <button
              onClick={getRecommendations}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-950 px-4 py-4 text-sm sm:text-base font-semibold text-white transition hover:bg-emerald-800"
            >
              <Sparkles size={19} />
              Get AI Recommendations
              <ArrowRight size={20} />
            </button>

          </div>

          {/* RIGHT: Recommended Outfit */}
          <div className="self-start rounded-3xl bg-[#F8EDE3] border border-[#EADCCF] p-5 sm:p-6">

            <div className="flex items-center gap-3 mb-4">
              <Shirt size={32} className="text-emerald-900" />

              <div>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-emerald-950"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  AI Recommended Outfit
                </h2>

                <p className="text-sm text-gray-600">
                  A stylish look tailored just for you.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-3">

              {/* Outfit Image */}
              <div className="relative h-[530px] overflow-hidden rounded-2xl bg-white">
                <img
                  src={outfitImg}
                  alt="AI recommended outfit"
                  className="h-full w-full object-cover object-top"
                />

                <span className="absolute top-3 left-3 rounded-full bg-emerald-950 px-4 py-2 text-xs font-semibold text-white">
                  <Sparkles size={13} className="inline mr-1" />
                  AI Pick
                </span>
              </div>

              {/* Outfit Details */}
              <div className="rounded-2xl bg-white p-3">

                <h3 className="mb-3 rounded-full bg-emerald-950 py-2.5 text-center text-sm font-semibold text-white">
                  Outfit Details
                </h3>

                <div className="space-y-2">

                  {/* Shirt */}
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                    <img
                      src={greenShirtImg}
                      alt="Dark Green Shirt"
                      className="h-14 w-14 shrink-0 rounded-lg bg-[#F8F8F5] object-contain"
                    />

                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Dark Green Shirt
                      </p>

                      <p className="mt-1 text-sm text-emerald-900 font-bold">
                        Rs. 3,299
                      </p>
                    </div>
                  </div>

                  {/* Chinos */}
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                    <img
                      src={creamChinosImg}
                      alt="Cream Chinos"
                      className="h-14 w-14 shrink-0 rounded-lg bg-[#F8F8F5] object-contain"
                    />

                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Cream Chinos
                      </p>

                      <p className="mt-1 text-sm text-emerald-900 font-bold">
                        Rs. 4,299
                      </p>
                    </div>
                  </div>

                  {/* Sneakers */}
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                    <img
                      src={whiteSneakersImg}
                      alt="White Sneakers"
                      className="h-14 w-14 shrink-0 rounded-lg bg-[#F8F8F5] object-contain"
                    />

                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        White Sneakers
                      </p>

                      <p className="mt-1 text-sm text-emerald-900 font-bold">
                        Rs. 3,999
                      </p>
                    </div>
                  </div>

                  {/* Sunglasses */}
                  <div className="flex items-center gap-2">
                    <img
                      src={sunglassesImg}
                      alt="Sunglasses"
                      className="h-14 w-14 shrink-0 rounded-lg bg-[#F8F8F5] object-contain"
                    />

                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Sunglasses
                      </p>

                      <p className="mt-1 text-sm text-emerald-900 font-bold">
                        Rs. 2,499
                      </p>
                    </div>
                  </div>

                </div>

                <div className="mt-3 flex justify-between rounded-xl bg-[#EDF4E9] p-3 text-sm font-bold">
                  <span>Total Look</span>
                  <span className="text-emerald-900">Rs. 14,096</span>
                </div>

                {/* Virtual Try-On */}
                <button
                  onClick={tryThisLook}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-emerald-900 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-50"
                >
                  <Heart size={18} />
                  Virtual Try-On
                </button>

                {/* Add to Cart */}
                <button
                  onClick={shopThisLook}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-950 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>

              </div>
            </div>

            {showRecommendations && (
              <p className="mt-4 rounded-xl bg-white p-3 text-sm text-emerald-900">
                <Check size={16} className="inline mr-1" />
                Your preferences have been submitted. This is currently a
                sample outfit; live AI recommendations will be connected
                after model training.
              </p>
            )}

          </div>

        </div>
      </section>

      {/* ================= NEW ARRIVALS & OFFERS ================= */}
      <section className="w-full bg-[#fbf6ef] py-6 sm:py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Section Heading */}
          <div className="mb-4 flex items-end justify-between gap-3 sm:mb-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#10251b] sm:text-3xl">
                New Arrivals & Offers
              </h2>

              <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                Explore the latest styles and exclusive deals.
              </p>
            </div>

            <a
              href="/shop"
              className="mb-1 flex shrink-0 items-center gap-1 text-xs font-semibold text-[#064b36] transition hover:gap-2 sm:text-sm"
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
                className="group min-w-0 overflow-hidden rounded-xl border border-[#eee6dc] bg-[#fffdf9] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >

                {/* Product Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#f5eade]">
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
                          ? "bg-[#087448]"
                          : "bg-[#064b36]"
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
                    className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:bg-white sm:right-2 sm:top-2 sm:h-8 sm:w-8"
                  >
                    <Heart
                      size={15}
                      className={
                        newArrivalsWishlist.includes(product.id)
                          ? "fill-red-500 text-red-500"
                          : "text-gray-900"
                      }
                    />
                  </button>
                </div>

                {/* Product Details */}
                <div className="px-2 py-2 sm:px-2.5 sm:py-2.5">

                  <h3 className="truncate text-[11px] font-bold text-[#171717] sm:text-xs">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="mt-1 flex items-center gap-1">
                    <Star
                      size={12}
                      className="shrink-0 fill-[#f5b900] text-[#f5b900]"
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
                          ? "text-[#064b36]"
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

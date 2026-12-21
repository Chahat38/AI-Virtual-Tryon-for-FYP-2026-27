
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X
} from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const cart = JSON.parse(localStorage.getItem("nexora-cart") || "[]");
        setCartCount(Array.isArray(cart) ? cart.reduce((sum, item) => sum + Number(item.quantity || 1), 0) : 0);
      } catch {
        setCartCount(0);
      }
    };
    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("nexora-cart-change", updateCartCount);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("nexora-cart-change", updateCartCount);
    };
  }, [location.pathname]);

  const navLinks = [
    "Home",
    "Shop",
    "AI Stylist",
    "Try-On",
    "Stores",
    "About"
  ];

  const getLinkPath = (link) => {
    const paths = {
      Home: "/",
      Shop: "/shop",
      "AI Stylist": "/ai-stylist",
      "Try-On": "/try-on",
      Stores: "/stores",
      About: "/about"
    };

    return paths[link];
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50
      flex items-center justify-between gap-3
      bg-white/90 backdrop-blur-md
      px-4 sm:px-6 lg:px-8 py-3
      rounded-none shadow-sm"
    >
      {/* Logo */}
      <Link
        to="/"
        className="shrink-0 text-xl sm:text-2xl font-bold text-gray-900"
      >
        Nexora
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center gap-1 xl:gap-2">
        {navLinks.map((link) => (
          <Link
            key={link}
            to={getLinkPath(link)}
            className={`relative rounded-lg px-2 xl:px-3 py-2 font-medium text-sm xl:text-base transition-all duration-300 ${
              location.pathname === getLinkPath(link)
                ? "text-emerald-800 after:absolute after:left-3 after:right-3 after:bottom-1 after:h-0.5 after:bg-emerald-800"
                : "text-gray-700 hover:text-emerald-700 hover:bg-emerald-50/60"
            }`}
          >
            {link}
          </Link>
        ))}
      </div>

      {/* Desktop Right Side */}
      <div className="hidden lg:flex items-center gap-3 xl:gap-4">
        <div className="flex items-center gap-2 rounded-full bg-[#F5F5F7] px-3 py-2">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search for products..."
            className="w-[130px] xl:w-[180px] bg-transparent text-sm text-gray-800 placeholder:text-gray-400 outline-none"
          />
        </div>

        <button
          aria-label="Wishlist"
          className="text-gray-800 hover:text-emerald-800 transition"
        >
          <Heart size={20} />
        </button>

        <Link
          to="/cart"
          aria-label="Shopping cart"
          className="relative text-gray-800 hover:text-emerald-800 transition"
        >
          <ShoppingCart size={21} />
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-800 text-[10px] text-white">
              {cartCount}
            </span>
          )}
        </Link>

        {/* Sign Up */}
        <Link
          to="/signup"
          className="whitespace-nowrap rounded-full bg-emerald-800 px-5 py-2 text-white font-medium transition-all duration-300 hover:bg-emerald-900 hover:shadow-md"
        >
          Sign Up
        </Link>
      </div>

      {/* Mobile / Tablet Right Side */}
      <div className="flex lg:hidden items-center gap-2 sm:gap-3 min-w-0">
        <div className="flex flex-1 min-w-0 items-center gap-2 rounded-full bg-[#F5F5F7] px-2 sm:px-3 py-2">
          <Search size={17} className="shrink-0 text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 outline-none"
          />
        </div>

        <Link
          to="/cart"
          aria-label="Shopping cart"
          className="relative shrink-0 text-gray-800"
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-800 text-[10px] text-white">
              {cartCount}
            </span>
          )}
        </Link>

        {/* Sign Up */}
        <Link
          to="/signup"
          className="shrink-0 rounded-full bg-emerald-800 px-3 sm:px-4 py-2 text-xs sm:text-sm text-white font-medium hover:bg-emerald-900 transition"
        >
          Sign Up
        </Link>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="shrink-0 p-1 sm:p-2 text-gray-800"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`absolute left-0 top-full z-50 mt-2 w-full rounded-2xl border border-gray-100 bg-white p-5 shadow-xl lg:hidden transition-all duration-300 ease-out ${
          isMenuOpen
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 -translate-y-2 invisible pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link}
              to={getLinkPath(link)}
              onClick={() => setIsMenuOpen(false)}
              className="block rounded-xl px-4 py-3 text-gray-700 font-medium transition-all duration-300 hover:bg-emerald-50 hover:text-emerald-800 hover:pl-6"
            >
              {link}
            </Link>
          ))}

          <button className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition">
            <Heart size={20} />
            Wishlist
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
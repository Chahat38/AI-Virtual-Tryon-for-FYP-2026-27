
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full bg-[#003d2b] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-7 px-5 py-5 sm:grid-cols-3 sm:px-8 lg:grid-cols-5 lg:gap-8 lg:px-10">

        {/* Brand */}
        <div className="col-span-2 sm:col-span-1">
          <h2 className="font-serif text-2xl font-bold leading-none tracking-tight">
            Nexora
          </h2>

          <p className="mt-2 text-[11px] leading-[1.5] text-white/90">
            AI-Powered Fashion Assistant
            <br />
            Your personal style guide, with AI
            <br className="hidden lg:block" />
            recommendations and virtual try-on.
          </p>

          <div className="mt-3 flex items-center gap-3">
            <a href="#" aria-label="Facebook" className="transition hover:text-[#c9d9ce]">
              <FaFacebookF size={16} />
            </a>

            <a href="#" aria-label="Instagram" className="transition hover:text-[#c9d9ce]">
              <FaInstagram size={16} />
            </a>

            <a
              href="#"
              aria-label="X"
              className="text-base font-semibold transition hover:text-[#c9d9ce]"
            >
              𝕏
            </a>

            <a href="#" aria-label="YouTube" className="transition hover:text-[#c9d9ce]">
              <FaYoutube size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-2 text-sm font-bold">Quick Links</h3>

          <ul className="space-y-1 text-[11px] text-white/90">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/shop" className="hover:text-white">Shop</Link></li>
            <li><Link to="/ai-stylist" className="hover:text-white">AI Stylist</Link></li>
            <li><Link to="/try-on" className="hover:text-white">Virtual Try-On</Link></li>
            <li><Link to="/stores" className="hover:text-white">Stores</Link></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="mb-2 text-sm font-bold">Customer Care</h3>

          <ul className="space-y-1 text-[11px] text-white/90">
            <li><Link to="/account" className="hover:text-white">My Account</Link></li>
            <li><Link to="/orders" className="hover:text-white">Orders</Link></li>
            <li><Link to="/wishlist" className="hover:text-white">Wishlist</Link></li>
            <li><Link to="/returns" className="hover:text-white">Returns & Refunds</Link></li>
            <li><Link to="/help" className="hover:text-white">Help Center</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="mb-2 text-sm font-bold">Company</h3>

          <ul className="space-y-1 text-[11px] text-white/90">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/mission" className="hover:text-white">Our Mission</Link></li>
            <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms & Conditions</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="col-span-2 sm:col-span-1">
          <h3 className="mb-2 font-serif text-lg font-bold leading-tight">
            Stay in Style
          </h3>

          <p className="text-[11px] leading-[1.5] text-white/90">
            Subscribe to get the latest updates,
            <br className="hidden lg:block" />
            new arrivals, and special offers.
          </p>

          <div className="mt-3 flex h-8 w-full items-center rounded-lg bg-white p-1">
            <input
              type="email"
              placeholder="Enter your email"
              className="min-w-0 flex-1 bg-transparent px-2 text-[10px] text-gray-800 outline-none placeholder:text-gray-500"
            />

            <button
              type="button"
              aria-label="Subscribe"
              className="flex h-6 w-8 shrink-0 items-center justify-center rounded-md bg-[#064b36] text-white transition hover:bg-[#087448]"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

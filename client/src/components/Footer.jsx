

import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#254D3B] text-[#F8F5ED]">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:px-10 md:grid-cols-2 md:py-16">

        {/* Brand Section */}
        <div>
          <Link to="/" className="inline-flex items-center gap-4">
            <img
              src="/Botanical Beauty Care Emblem.png"
              alt="ZENVIA Logo"
              className="h-16 w-16 rounded-full border-2 border-[#E9C8B9] object-cover sm:h-20 sm:w-20"
            />

            <div>
              <h1 className="text-2xl font-extrabold tracking-[0.15em] sm:text-3xl">
                ZENVIA
              </h1>

              <p className="mt-1 text-xs font-medium tracking-widest text-[#E9C8B9]">
                BEAUTY & CARE
              </p>
            </div>
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-7 text-[#E1E8DF]">
            Glow naturally in and out. Discover beauty essentials
            that bring confidence, care, and happiness to your
            everyday routine.
          </p>
        </div>

        {/* Newsletter */}
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#E9C8B9]">
            Stay in Bloom
          </p>

          <h2 className="text-2xl font-bold sm:text-3xl">
            A Little Glow in Your Inbox
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#E1E8DF]">
            Get beauty tips, skincare inspiration, and the latest
            updates from ZENVIA.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.currentTarget.reset();
            }}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              aria-label="Email address"
              className="min-w-0 flex-1 rounded-full border border-[#D9A6A0]/50 bg-white px-5 py-3 text-sm text-[#254D3B] outline-none placeholder:text-gray-400 focus:border-[#D9A6A0] focus:ring-2 focus:ring-[#D9A6A0]/30"
            />

            <button
              type="submit"
              className="rounded-full bg-[#D9A6A0] px-7 py-3 text-sm font-bold text-[#254D3B] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0C9C0] hover:shadow-lg active:scale-95"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer Links */}
      <div className="border-t border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-6 sm:px-10 md:flex-row">

          <p className="text-xs text-[#E1E8DF] sm:text-sm">
            GLOW NATURALLY IN AND OUT
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <Link to="/" className="transition hover:text-[#E9C8B9]">
              Shops
            </Link>

            <Link to="/Categories" className="transition hover:text-[#E9C8B9]">
              Categories
            </Link>

            <Link to="/Blogs" className="transition hover:text-[#E9C8B9]">
              Blogs
            </Link>

            <Link to="/contactus" className="transition hover:text-[#E9C8B9]">
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#1C3B2D] px-4 py-4 text-center">
        <p className="text-xs font-medium tracking-wide text-[#E1E8DF] sm:text-sm">
          © 2026 ZENVIA. ALL RIGHTS RESERVED.
        </p>
      </div>

    </footer>
  );
};

export default Footer;

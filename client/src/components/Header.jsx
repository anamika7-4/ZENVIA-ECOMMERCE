


import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Header = () => {
  const { totalItems } = useCart();

  const navItems = [
    { name: "SHOPS", path: "/" },
    { name: "CATEGORIES", path: "/Categories" },
    { name: "BLOGS", path: "/Blogs" },
    { name: "ABOUT", path: "/About" },
    { name: "HELP", path: "/Help" },
  ];

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top announcement */}
      <div className="bg-[#254D3B] px-3 py-2 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#F8F5ED] sm:text-sm">
          GLOW NATURALLY IN AND OUT
        </p>
      </div>

      {/* Main Header */}
      <div className="border-b border-[#E6E2D8] bg-[#F8F5ED]/95 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-4 md:flex-row md:px-8">

          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-3"
          >
            <img
              src="/Botanical Beauty Care Emblem.png"
              alt="ZENVIA Logo"
              className="h-12 w-12 rounded-full object-cover transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105 sm:h-14 sm:w-14"
            />

            <div>
              <h1 className="text-2xl font-extrabold tracking-[0.15em] text-[#254D3B] sm:text-3xl">
                ZENVIA
              </h1>
              <p className="text-[9px] font-semibold tracking-[0.2em] text-[#9B7773] sm:text-[10px]">
                BEAUTY & CARE
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-6">

            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `group relative py-2 text-xs font-bold tracking-wide transition-colors duration-300 sm:text-sm ${
                    isActive
                      ? "text-[#254D3B]"
                      : "text-[#6B756B] hover:text-[#254D3B]"
                  }`
                }
              >
                {item.name}

                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#D9A6A0] transition-all duration-300 group-hover:w-full" />
              </NavLink>
            ))}

            {/* Contact */}
            <Link
              to="/contactus"
              className="rounded-full bg-[#D9A6A0] px-4 py-2 text-xs font-bold text-[#254D3B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#254D3B] hover:text-white sm:text-sm"
            >
              Contact Us
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="group relative flex items-center gap-2 rounded-full bg-[#254D3B] px-4 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#38684F] hover:shadow-lg active:scale-95"
            >
              <img
                src="/cart.svg"
                alt=""
                className="h-5 w-5 object-contain brightness-0 invert transition-transform duration-300 group-hover:scale-110"
              />

              <span>Cart</span>

              <span
                key={totalItems}
                className="flex h-6 min-w-6 animate-[badgePop_0.3s_ease-out] items-center justify-center rounded-full bg-[#E9C8B9] px-1.5 text-xs font-extrabold text-[#254D3B]"
              >
                {totalItems}
              </span>
            </Link>

          </nav>
        </div>
      </div>

      <style>{`
        @keyframes badgePop {
          0% { transform: scale(0.6); }
          70% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
      `}</style>
    </header>
  );
};

export default Header;

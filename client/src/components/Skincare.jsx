


import React from "react";
import { useCart } from "../context/CartContext";

const Skincare = () => {
  const { addToCart } = useCart();

  const products = [
    { id: 1, name: "Green Moisturizer", price: 1245, image: "/greenmoisturizer.jpg", category: "Moisturizer" },
    { id: 2, name: "Visible Moisturizer", price: 845, image: "/visiblemosturizer.jpg", category: "Moisturizer" },
    { id: 3, name: "Pink Moisturizer", price: 4245, image: "/pinkmoisturizer.jpg", category: "Moisturizer" },
    { id: 4, name: "White Moisturizer", price: 2245, image: "/whitemoisturizer.jpg", category: "Moisturizer" },
    { id: 5, name: "CENTALLA", price: 9245, image: "/nightcream1.jpg", category: "Night Cream" },
    { id: 6, name: "LUMINEA", price: 1045, image: "/nightcream2.jpg", category: "Night Cream" },
    { id: 7, name: "BRUITSLLA", price: 4245, image: "/nightcream3.jpg", category: "Night Cream" },
  ];

  const ProductCard = ({ product }) => (
    <div className="group overflow-hidden rounded-2xl border border-[#E8E1D5] bg-white p-4 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
      <div className="overflow-hidden rounded-xl bg-[#F8F5ED]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-60 w-full object-contain p-3 transition-transform duration-700 group-hover:scale-110 sm:h-64"
        />
      </div>

      <div className="px-1 pt-5">
        <p className="text-xs font-medium uppercase tracking-wider text-[#B77E79]">
          {product.category}
        </p>

        <h3 className="mt-2 text-lg font-semibold text-[#254D3B]">
          {product.name}
        </h3>

        <p className="mt-3 text-xl font-bold text-[#254D3B]">
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="mt-5 w-full rounded-full bg-[#254D3B] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#B77E79] active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );

  const renderProducts = (category) =>
    products
      .filter((product) => product.category === category)
      .map((product) => <ProductCard key={product.id} product={product} />);

  return (
    <main className="min-h-screen bg-[#F8F5ED]">
      {/* Page Banner */}
      <section className="relative isolate overflow-hidden bg-[#254D3B] px-4 py-16 text-center sm:py-20 md:py-24">
        <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#D9A6A0]/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#D9A6A0]">
            Care for your natural beauty
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-wide text-white sm:text-5xl md:text-7xl">
            SKINCARE
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#F8F5ED]/80 sm:text-base">
            Glow naturally with ZENVIA. Discover skincare essentials
            designed to make your everyday routine special.
          </p>

          <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-[#D9A6A0]" />
        </div>
      </section>

      {/* Moisturizers */}
      <section id="skincare" className="px-5 py-14 sm:px-10 md:px-14">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77E79]">
            Hydration and care
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#254D3B] sm:text-3xl">
            Moisturizers
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {renderProducts("Moisturizer")}
        </div>
      </section>

      {/* Night Creams */}
      <section className="px-5 pb-16 sm:px-10 md:px-14">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77E79]">
            Your nighttime ritual
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#254D3B] sm:text-3xl">
            Night Creams
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {renderProducts("Night Cream")}
        </div>
      </section>
    </main>
  );
};

export default Skincare;


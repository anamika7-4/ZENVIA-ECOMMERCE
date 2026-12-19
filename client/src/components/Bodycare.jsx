import React from "react";
import { useCart } from "../context/CartContext";

const Bodycare = () => {
  const { addToCart } = useCart();

  const products = [
    { id: 15, name: "CHOCOLOTION", price: 245, image: "/bodylotion1.jpg", category: "Body Lotions" },
    { id: 16, name: "VANILLAPLUM", price: 45, image: "/bodylotion2.jpg", category: "Body Lotions" },
    { id: 17, name: "ALEVORA", price: 245, image: "/bodylotion3.jpg", category: "Body Lotions" },
    { id: 18, name: "CEPHORA", price: 9245, image: "/bodylotion4.jpg", category: "Body Lotions" },
    { id: 19, name: "ORACLRROSE", price: 22245, image: "/combo1.jpg", category: "Combo Lotion Kit" },
    { id: 20, name: "MINEAUR", price: 1145, image: "/combo2.jpg", category: "Combo Lotion Kit" },
    { id: 21, name: "GRUITS", price: 8245, image: "/combo3.jpg", category: "Combo Lotion Kit" },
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
            Nourish and pamper
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-wide text-white sm:text-5xl md:text-7xl">
            BODY CARE
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#F8F5ED]/80 sm:text-base">
            Give your skin the care it deserves with nourishing body
            essentials from ZENVIA.
          </p>

          <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-[#D9A6A0]" />
        </div>
      </section>

      {/* Body Lotions */}
      <section id="bodycare" className="px-5 py-14 sm:px-10 md:px-14">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77E79]">
            Everyday nourishment
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#254D3B] sm:text-3xl">
            Body Lotions
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {renderProducts("Body Lotions")}
        </div>
      </section>

      {/* Combo Lotion Kit */}
      <section className="px-5 pb-16 sm:px-10 md:px-14">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77E79]">
            More care in every kit
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#254D3B] sm:text-3xl">
            Combo Lotion Kit
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {renderProducts("Combo Lotion Kit")}
        </div>
      </section>
    </main>
  );
};

export default Bodycare;

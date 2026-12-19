


import React from "react";
import { useCart } from "../context/CartContext";

const Perfumes = () => {
  const { addToCart } = useCart();

  const products = [
    { id: 22, name: "STRAWBERRY", price: 845, image: "/perfumeproduct2.jpg", category: "Perfumes" },
    { id: 23, name: "VANILLAPLUM", price: 145, image: "/perfumeproduct3.jpg", category: "Perfumes" },
    { id: 24, name: "BLACKBERRY", price: 945, image: "/perfumeproduct4.jpg", category: "Perfumes" },
    { id: 25, name: "GREENAPPLE", price: 3245, image: "/perfumeproduct5.jpg", category: "Perfumes" },
    { id: 26, name: "VANILLAROSE", price: 32245, image: "/perfumecombo1.jpg", category: "Combo Perfume Kit" },
    { id: 27, name: "SWEETCAT", price: 1045, image: "/perfumecombo2.jpg", category: "Combo Perfume Kit" },
    { id: 28, name: "DIONERLLAM", price: 5245, image: "/perfumecombo3.jpg", category: "Combo Perfume Kit" },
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
            Find your signature scent
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-wide text-white sm:text-5xl md:text-7xl">
            PERFUMES
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#F8F5ED]/80 sm:text-base">
            Discover beautiful fragrances that express your personality
            and leave a lasting impression.
          </p>

          <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-[#D9A6A0]" />
        </div>
      </section>

      {/* Perfumes */}
      <section id="perfumes" className="px-5 py-14 sm:px-10 md:px-14">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77E79]">
            Your signature fragrance
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#254D3B] sm:text-3xl">
            Perfumes
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {renderProducts("Perfumes")}
        </div>
      </section>

      {/* Combo Perfume Kit */}
      <section className="px-5 pb-16 sm:px-10 md:px-14">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77E79]">
            Fragrance collections
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#254D3B] sm:text-3xl">
            Combo Perfume Kit
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {renderProducts("Combo Perfume Kit")}
        </div>
      </section>
    </main>
  );
};

export default Perfumes;

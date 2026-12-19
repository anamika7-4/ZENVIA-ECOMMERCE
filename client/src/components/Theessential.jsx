import React from "react";
import { useCart } from "../context/CartContext";

const Theessential = () => {
  const { addToCart } = useCart();

  const products = [
    {
      id: "essential-1",
      name: "Moisturizer",
      price: 499,
      image: "/pinkmoisturizer.jpg",
    },
    {
      id: "essential-2",
      name: "Body Lotion",
      price: 399,
      image: "/bodylotion3.jpg",
    },
    {
      id: "essential-3",
      name: "Rosemary Shampoo",
      price: 349,
      image: "/rosemaryshampoo.jpg",
    },
    {
      id: "essential-4",
      name: "Perfume",
      price: 799,
      image: "/perfumeproduct2.jpg",
    },
  ];

  return (
    <section className="bg-[#F8F5ED] px-5 py-16 sm:px-10">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#B77E79]">
          Your everyday favorites
        </p>

        <h1 className="text-3xl font-bold tracking-wide text-[#254D3B] sm:text-4xl md:text-5xl">
          The Essentials Edit
        </h1>

        <p className="mt-4 text-sm leading-7 text-[#6B756B] sm:text-base">
          Little essentials for your everyday beauty routine.
        </p>

        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#D9A6A0]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="group overflow-hidden rounded-2xl border border-[#E8E1D5] bg-white p-5 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="overflow-hidden rounded-xl bg-[#F8F5ED]">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            <h2 className="mt-5 text-xl font-semibold text-[#254D3B]">
              {product.name}
            </h2>

            <p className="mt-3 text-xl font-bold text-[#254D3B]">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <button
              type="button"
              onClick={() => addToCart(product)}
              className="mt-5 w-full rounded-full bg-[#254D3B] px-4 py-3 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#B77E79] active:scale-95"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Theessential;

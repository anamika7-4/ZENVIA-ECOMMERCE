import React from "react";
import { Link } from "react-router-dom";

const Thebest = () => {
  const categories = [
    { name: "Skincare", image: "/skincareproduct1.jpg", path: "/Categories#skincare" },
    { name: "Bodycare", image: "/bodycareproduct1.jpg", path: "/Categories#bodycare" },
    { name: "Haircare", image: "/haircareproduct1.jpg", path: "/Categories#haircare" },
    { name: "Perfumes", image: "/perfumeproduct1.jpg", path: "/Categories#perfumes" },
  ];

  return (
    <section className="bg-[#F8F5ED] px-5 py-16 sm:px-10 md:py-20">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#B77E79]">
          Curated for you
        </p>

        <h1 className="text-3xl font-bold tracking-wide text-[#254D3B] sm:text-4xl md:text-5xl">
          The Best Of ZENVIA
        </h1>

        <p className="mt-4 text-sm leading-7 text-[#6B756B] sm:text-base">
          Discover the beauty essentials everyone will love.
        </p>

        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#D9A6A0]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            to={category.path}
            key={category.name}
            className="group overflow-hidden rounded-2xl border border-[#E8E1D5] bg-white p-4 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="overflow-hidden rounded-xl">
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-72"
              />
            </div>

            <div className="py-5 text-center">
              <h2 className="text-2xl font-semibold text-[#254D3B] transition-colors duration-300 group-hover:text-[#B77E79]">
                {category.name}
              </h2>

              <p className="mt-3 text-sm font-semibold tracking-wide text-[#6B756B] group-hover:text-[#254D3B]">
                EXPLORE COLLECTION →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Thebest;

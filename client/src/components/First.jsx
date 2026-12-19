import React from "react";
import { Link } from "react-router-dom";

const First = () => {
  const categories = [
    {
      name: "Skin Care",
      subtitle: "Nourish your natural glow",
      image: "/skincare.png",
      path: "/Categories#skincare",
    },
    {
      name: "Body Care",
      subtitle: "Love your skin every day",
      image: "/bodycare.jpg",
      path: "/Categories#bodycare",
    },
    {
      name: "Hair Care",
      subtitle: "Healthy hair, happy you",
      image: "/haircare.jpg",
      path: "/Categories#haircare",
    },
    {
      name: "Fragrance",
      subtitle: "Find your signature scent",
      image: "/perfume.jpg",
      path: "/Categories#perfumes",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F8F5ED] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#D9A6A0]/20 blur-3xl" />

      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#A8BCA9]/30 blur-3xl" />

      {/* Section Heading */}
      <div className="relative mx-auto mb-12 max-w-3xl text-center">

        <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-[#A77975] sm:text-sm">
          Discover the beauty of nature
        </p>

        <h1 className="text-3xl font-extrabold italic tracking-wide text-[#254D3B] sm:text-4xl md:text-5xl">
          Discover Your Glow
        </h1>

        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#D9A6A0]" />

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#6B756B] sm:text-base">
          Explore our thoughtfully selected beauty essentials
          for healthy skin, beautiful hair, body care, and
          unforgettable fragrances.
        </p>
      </div>

      {/* Category Cards */}
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

        {categories.map((category, index) => (
          <Link
            to={category.path}
            key={category.name}
            style={{ animationDelay: `${index * 120}ms` }}
            className="group overflow-hidden rounded-3xl border border-[#E8E2D7] bg-white shadow-md transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-[#254D3B]/15"
          >

            {/* Category Image */}
            <div className="relative h-64 overflow-hidden sm:h-72">

              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#183A2B]/65 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

              {/* Image Label */}
              <div className="absolute bottom-5 left-0 w-full px-4 text-center">
                <h2 className="text-2xl font-bold tracking-wide text-white drop-shadow-lg sm:text-3xl">
                  {category.name}
                </h2>
              </div>

            </div>

            {/* Card Details */}
            <div className="px-4 py-5 text-center">

              <p className="text-sm font-medium text-[#6B756B]">
                {category.subtitle}
              </p>

              <div className="mx-auto mt-4 h-0.5 w-10 rounded-full bg-[#D9A6A0] transition-all duration-500 group-hover:w-20" />

              <p className="mt-4 text-sm font-bold tracking-wide text-[#254D3B] transition-colors duration-300 group-hover:text-[#A77975]">
                EXPLORE COLLECTION →
              </p>

            </div>
          </Link>
        ))}

      </div>

      {/* Bottom Text */}
      <p className="relative mt-12 text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#8A9688]">
        Your Beauty · Your Nature · Your ZENVIA
      </p>

    </section>
  );
};

export default First;

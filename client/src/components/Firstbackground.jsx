import React from "react";

const Firstbackground = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#F8F5ED] px-4 py-16 text-center sm:py-20 md:py-24">

      {/* Background decorative elements */}
      <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#D9A6A0]/20 blur-3xl" />
      <div className="absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-[#254D3B]/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl">

        {/* Small heading */}
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#8B625E] sm:text-sm">
          Celebrate Your Natural Beauty
        </p>

        {/* Main heading */}
        <h1 className="text-3xl font-bold leading-tight tracking-wide text-[#254D3B] sm:text-5xl md:text-6xl">
          ZENVIA
          <span className="mt-2 block text-2xl font-medium text-[#B77E79] sm:text-4xl md:text-5xl">
            FESTIVE GLOW 2026
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#6B756B] sm:text-base md:text-lg">
          A little care, a little glow, and a lot of confidence.
          Discover the beauty of feeling naturally radiant every day.
        </p>

        {/* Decorative line */}
        <div className="mx-auto mt-8 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#D9A6A0]" />
          <span className="h-2 w-2 rounded-full bg-[#254D3B]" />
          <span className="h-px w-12 bg-[#D9A6A0]" />
        </div>

        <p className="mt-5 text-xs font-medium uppercase tracking-[0.25em] text-[#254D3B]">
          Glow Naturally In And Out
        </p>

      </div>
    </section>
  );
};

export default Firstbackground;






import React, { useState } from "react";

const blogData = [
  {
    id: 1,
    title: "The Secret to Naturally Glowing Skin",
    category: "Skincare",
    date: "October 10, 2026",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=80",
    description:
      "Discover simple skincare habits, hydration tips, and natural ingredients that help your skin look fresh and radiant.",
  },
  {
    id: 2,
    title: "A Haircare Routine for Healthy Hair",
    category: "Haircare",
    date: "October 8, 2026",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=80",
    description:
      "Learn how to build a haircare routine with gentle cleansing, conditioning, and regular scalp care.",
  },
  {
    id: 3,
    title: "Keep Your Skin Soft and Hydrated",
    category: "Bodycare",
    date: "October 5, 2026",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80",
    description:
      "Explore everyday bodycare tips to keep your skin moisturized, comfortable, and smooth.",
  },
  {
    id: 4,
    title: "Find Your Everyday Skincare Essentials",
    category: "Skincare",
    date: "October 2, 2026",
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=80",
    description:
      "Understand the basics of cleansers, moisturizers, and sunscreen when choosing your daily skincare products.",
  },
  {
    id: 5,
    title: "Simple Ways to Pamper Yourself",
    category: "Bodycare",
    date: "September 28, 2026",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
    description:
      "Create a relaxing self-care routine with a warm shower, body lotion, and a little time for yourself.",
  },
  {
    id: 6,
    title: "Build a Better Hair Wash Routine",
    category: "Haircare",
    date: "September 25, 2026",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=900&q=80",
    description:
      "Find a wash routine that suits your hair type and learn why gentle care matters.",
  },
  {
    id: 7,
    title: "How to Choose Your Signature Perfume",
    category: "Perfume",
    date: "September 22, 2026",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80",
    description:
      "Discover how floral, fruity, woody, and fresh fragrance notes can help you find a perfume that matches your personality.",
  },
  {
    id: 8,
    title: "Tips to Make Your Perfume Last Longer",
    category: "Perfume",
    date: "September 20, 2026",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=80",
    description:
      "Learn simple ways to enjoy your favorite fragrance for longer, including applying perfume to moisturized skin and storing it away from heat and sunlight.",
  },
  {
    id: 9,
    title: "Floral or Fruity: Find Your Fragrance",
    category: "Perfume",
    date: "September 18, 2026",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=80",
    description:
      "Explore floral, fruity, sweet, and refreshing fragrances and discover how to choose a scent for everyday wear or special occasions.",
  },
];

const categories = [
  "All",
  "Skincare",
  "Haircare",
  "Bodycare",
  "Perfume",
];

const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [activeBlog, setActiveBlog] = useState(null);

  const filteredBlogs = blogData.filter((blog) => {
    const matchesCategory =
      selectedCategory === "All" ||
      blog.category === selectedCategory;

    const matchesSearch =
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#F8F5ED] text-[#254D3B]">

      {/* Hero Section */}
      <section className="relative isolate flex min-h-[420px] items-center justify-center overflow-hidden bg-[#254D3B] px-5 py-20 text-center sm:min-h-[480px]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1600&q=80"
            alt=""
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C3B2D]/95 via-[#254D3B]/85 to-[#254D3B]/70" />
        </div>

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#D9A6A0]/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#D9A6A0] sm:text-sm">
            Welcome to ZENVIA
          </p>

          <h1 className="text-4xl font-bold tracking-wide text-white sm:text-6xl md:text-7xl">
            The Beauty Journal
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/80 sm:text-base md:text-lg">
            Your daily dose of skincare, haircare, bodycare,
            and natural beauty inspiration.
          </p>

          <a
            href="#blog-posts"
            className="mt-8 inline-flex items-center rounded-full bg-[#D9A6A0] px-8 py-3 font-semibold text-[#254D3B] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white active:scale-95"
          >
            Explore Our Blogs
            <span className="ml-2">→</span>
          </a>
        </div>
      </section>

      {/* Search and Categories */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B77E79]">
            Discover something beautiful
          </p>

          <h2 className="mt-3 text-2xl font-bold text-[#254D3B] sm:text-3xl">
            Explore Our Beauty Stories
          </h2>

          <div className="relative mt-8">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search beauty tips and stories..."
              className="w-full rounded-full border border-[#DED8CC] bg-white px-6 py-4 text-sm text-[#254D3B] shadow-sm outline-none transition-all duration-300 placeholder:text-[#92998F] focus:border-[#254D3B] focus:ring-4 focus:ring-[#254D3B]/10"
            />
            <span className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 text-lg text-[#6B756B]">
              ⌕
            </span>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95 ${
                selectedCategory === category
                  ? "bg-[#254D3B] text-white shadow-md"
                  : "border border-[#D9DED5] bg-white text-[#254D3B] hover:border-[#254D3B] hover:bg-[#EAEFE7]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Posts */}
      <section
        id="blog-posts"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-10"
      >
        <div className="mb-10 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B77E79]">
              Read. Learn. Glow.
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#254D3B]">
              Beauty Tips & Stories
            </h2>
          </div>

          <p className="text-sm text-[#6B756B]">
            {filteredBlogs.length} articles found
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBlogs.map((blog) => (
            <article
              key={blog.id}
              className="group overflow-hidden rounded-2xl border border-[#E8E1D5] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Blog Image */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#F8F5ED]/95 px-4 py-1.5 text-xs font-semibold text-[#254D3B] shadow-sm">
                  {blog.category}
                </span>
              </div>

              {/* Blog Content */}
              <div className="p-6">
                <p className="text-xs font-medium text-[#B77E79]">
                  {blog.date}
                </p>

                <h3 className="mt-3 text-xl font-bold leading-snug text-[#254D3B] transition-colors duration-300 group-hover:text-[#B77E79]">
                  {blog.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#6B756B]">
                  {blog.description}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveBlog(blog)}
                  className="mt-6 inline-flex items-center gap-2 border-b border-[#D9A6A0] pb-1 text-sm font-bold text-[#254D3B] transition-all duration-300 hover:gap-4 hover:text-[#B77E79]"
                >
                  Read More <span>→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Empty Search Result */}
        {filteredBlogs.length === 0 && (
          <div className="rounded-2xl border border-[#E8E1D5] bg-white px-5 py-16 text-center">
            <h3 className="text-xl font-bold text-[#254D3B]">
              No blogs found
            </h3>

            <p className="mt-3 text-sm text-[#6B756B]">
              Try another search or choose a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-6 rounded-full bg-[#254D3B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B77E79]"
            >
              View All Blogs
            </button>
          </div>
        )}
      </section>

      {/* Read More Modal */}
      {activeBlog && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveBlog(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-title"
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#F8F5ED] shadow-2xl animate-[fadeIn_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close blog"
              onClick={() => setActiveBlog(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-bold text-[#254D3B] shadow-md transition hover:bg-[#D9A6A0]"
            >
              ×
            </button>

            <img
              src={activeBlog.image}
              alt={activeBlog.title}
              className="h-64 w-full object-cover sm:h-80"
            />

            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#E7EDE4] px-4 py-1.5 text-xs font-semibold text-[#254D3B]">
                  {activeBlog.category}
                </span>

                <span className="text-xs text-[#6B756B]">
                  {activeBlog.date}
                </span>
              </div>

              <h2
                id="blog-title"
                className="mt-5 text-2xl font-bold leading-snug text-[#254D3B] sm:text-3xl"
              >
                {activeBlog.title}
              </h2>

              <div className="mt-5 h-1 w-16 rounded-full bg-[#D9A6A0]" />

              <p className="mt-6 text-base leading-8 text-[#6B756B]">
                {activeBlog.description}
              </p>

              <p className="mt-5 text-sm leading-8 text-[#6B756B]">
                Every beauty routine starts with understanding your
                own needs. Choose products suitable for your skin
                or hair type, stay consistent with gentle care,
                and introduce new products gradually. For skincare,
                remember that broad-spectrum sunscreen is an
                important part of a daily routine.
              </p>

              <button
                type="button"
                onClick={() => setActiveBlog(null)}
                className="mt-8 rounded-full bg-[#254D3B] px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#B77E79] active:scale-95"
              >
                Close Blog
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Newsletter Section */}
      <section className="relative isolate overflow-hidden bg-[#254D3B] px-5 py-16 text-center sm:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#D9A6A0]/15 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9A6A0]">
            A little inspiration for you
          </p>

          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Glow With ZENVIA
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            Discover beauty inspiration and make self-care a
            beautiful part of your everyday life.
          </p>

          <a
            href="/"
            className="mt-8 inline-flex items-center rounded-full bg-[#D9A6A0] px-8 py-3 font-semibold text-[#254D3B] transition-all duration-300 hover:-translate-y-1 hover:bg-white active:scale-95"
          >
            Discover ZENVIA →
          </a>
        </div>
      </section>
    </main>
  );
};

export default Blogs;

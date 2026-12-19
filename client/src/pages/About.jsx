import React from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Skincare",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80",
    description:
      "Discover cleansers, moisturizers, serums, and everyday skincare essentials.",
  },
  {
    name: "Haircare",
    image:
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80",
    description:
      "Explore shampoos, conditioners, and essentials for your haircare routine.",
  },
  {
    name: "Bodycare",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
    description:
      "Enjoy nourishing body lotions and relaxing everyday self-care essentials.",
  },
  {
    name: "Perfume",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
    description:
      "Discover elegant fragrances, floral scents, and refreshing aromas.",
  },
];

const values = [
  {
    title: "Mindful Self-Care",
    image:
      "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=500&q=80",
    description:
      "Make time for yourself and enjoy the little moments in your everyday beauty routine.",
  },
  {
    title: "Your Unique Beauty",
    image:
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=500&q=80",
    description:
      "Celebrate what makes you unique and choose products that suit your personal style.",
  },
  {
    title: "Everyday Inspiration",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=80",
    description:
      "Find beauty tips, fresh ideas, and inspiration for your daily beauty routine.",
  },
];

const About = () => {
  return (
    <main className="min-h-screen bg-[#F8F5ED] text-[#254D3B]">

      {/* Hero Section */}
      <section className="relative flex min-h-[430px] items-center justify-center overflow-hidden px-5 py-20 text-center">
        <img
          src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1600&q=80"
          alt="ZENVIA beauty collection"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#F8F5ED]/80" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#B77D78]">
            Welcome to ZENVIA
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-[#254D3B] sm:text-6xl">
            Beauty Begins With You
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#536458] sm:text-lg">
            Discover the beauty of self-care with skincare, haircare,
            bodycare, perfumes, and everyday beauty essentials.
            Your journey to feeling confident starts here.
          </p>

          <Link
            to="/Categories"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#254D3B] px-8 py-3.5 font-semibold text-white transition duration-300 hover:bg-[#1C3B2D]"
          >
            Explore Collection <span>→</span>
          </Link>
        </div>
      </section>

      {/* About Our Brand */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 lg:gap-16">

        <div className="overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1000&q=80"
            alt="ZENVIA skincare products"
            className="h-[320px] w-full object-cover transition duration-500 hover:scale-105 sm:h-[440px]"
          />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B77D78]">
            About Our Brand
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#254D3B] sm:text-4xl">
            A Little Care, A Lot of Confidence
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-[#D9A6A0]" />

          <p className="mt-6 leading-8 text-[#6B756B]">
            At ZENVIA, we believe that beauty is about more than
            appearance. It is about confidence, comfort, and taking
            time to care for yourself.
          </p>

          <p className="mt-4 leading-8 text-[#6B756B]">
            Our collection includes skincare essentials, haircare
            products, nourishing bodycare, and beautiful perfumes.
            From moisturizers and shampoos to body lotions and
            fragrances, we want to make your everyday routine special.
          </p>

          <p className="mt-4 leading-8 text-[#6B756B]">
            Because every person is unique, we encourage you to
            choose products and fragrances that suit your individual
            needs, preferences, and personal style.
          </p>

          <Link
            to="/Categories"
            className="mt-7 inline-flex items-center gap-2 border-b border-[#254D3B] pb-1 font-semibold text-[#254D3B] transition hover:text-[#B77D78]"
          >
            Discover Our Products →
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B77D78]">
              Discover Your Beauty
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#254D3B] sm:text-4xl">
              Explore Our Categories
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-[#6B756B]">
              Everything you need to make your self-care routine
              feel refreshing and enjoyable.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <article
                key={category.name}
                className="group overflow-hidden rounded-xl border border-[#E7E5DC] bg-[#F8F5ED] transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="h-60 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#254D3B]">
                    {category.name}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-7 text-[#6B756B]">
                    {category.description}
                  </p>

                  <Link
                    to="/Categories"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#254D3B] transition hover:text-[#B77D78]"
                  >
                    Discover More <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B77D78]">
            What Makes Us Special
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#254D3B] sm:text-4xl">
            The ZENVIA Experience
          </h2>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 md:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.title}
              className="rounded-xl border border-[#E7E5DC] bg-white p-7 text-center transition duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mx-auto h-28 w-28 overflow-hidden rounded-full">
                <img
                  src={value.image}
                  alt={value.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-110"
                />
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#254D3B]">
                {value.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#6B756B]">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="bg-[#254D3B] px-6 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D9A6A0]">
            Your Beauty Journey
          </p>

          <h2 className="mt-4 text-3xl font-bold text-white sm:text-5xl">
            Glow Naturally With ZENVIA
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-[#E5EDE6]">
            Your beauty journey is personal. Explore skincare,
            haircare, bodycare, and fragrances with ZENVIA.
          </p>

          <Link
            to="/Categories"
            className="mt-8 inline-flex rounded-md bg-[#F8F5ED] px-8 py-3.5 font-semibold text-[#254D3B] transition duration-300 hover:bg-[#D9A6A0]"
          >
            Shop Now →
          </Link>
        </div>
      </section>

    </main>
  );
};

export default About;

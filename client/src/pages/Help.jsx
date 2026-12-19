
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Help = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      question: "How can I place an order?",
      answer:
        "Browse our products, select your favourite items, add them to your cart, and proceed to checkout to place your order.",
    },
    {
      question: "How can I track my order?",
      answer:
        "Once your order is confirmed and shipped, you can use your order details to track its delivery.",
    },
    {
      question: "What payment methods are accepted?",
      answer:
        "We support available online payment options and other payment methods displayed during checkout.",
    },
    {
      question: "Can I cancel my order?",
      answer:
        "Order cancellation depends on the order status. Please contact our support team as soon as possible.",
    },
    {
      question: "Can I return or exchange a product?",
      answer:
        "Returns and exchanges are subject to our return policy. Please contact our support team for assistance.",
    },
    {
      question: "How can I contact ZENVIA?",
      answer:
        "You can contact us through our customer support section for any questions about products, payments, or orders.",
    },
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-gray-800">

      {/* Hero Section */}
      <section className="bg-[#e8eee5] py-16 px-5 text-center">
        <p className="text-sm tracking-[4px] text-[#56745b] font-semibold mb-4">
          ZENVIA CUSTOMER CARE
        </p>

        <h1 className="text-4xl md:text-5xl font-semibold text-[#284b35] mb-5">
          How Can We Help You?
        </h1>

        <p className="max-w-2xl mx-auto text-gray-600 text-base md:text-lg">
          We're here to make your shopping experience simple,
          comfortable, and beautiful.
        </p>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-block bg-[#355b40] text-white px-8 py-3 rounded-full hover:bg-[#284b35] transition"
          >
            Explore Products
          </Link>
        </div>
      </section>

      {/* Help Categories */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-semibold text-[#284b35]">
            How Can We Assist You?
          </h2>
          <p className="text-gray-500 mt-3">
            Find quick help with your ZENVIA shopping experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {[
            {
              icon: "🛍️",
              title: "Orders",
              desc: "Help with placing and managing your orders.",
            },
            {
              icon: "🚚",
              title: "Delivery",
              desc: "Information about shipping and delivery.",
            },
            {
              icon: "💳",
              title: "Payments",
              desc: "Get help with payment-related questions.",
            },
            {
              icon: "↩️",
              title: "Returns",
              desc: "Learn about returns and exchanges.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-7 rounded-2xl border border-[#e8e9e2] text-center hover:shadow-lg transition duration-300"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-[#355b40] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 leading-6">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-5 pb-16">
        <div className="text-center mb-10">
          <p className="text-sm tracking-widest text-[#9b8068] font-semibold mb-3">
            NEED ANSWERS?
          </p>
          <h2 className="text-3xl font-semibold text-[#284b35]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-[#e8e9e2] rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex justify-between items-center text-left p-5 md:p-6 font-medium text-[#355b40] hover:bg-[#f7f8f4] transition"
              >
                <span>{faq.question}</span>
                <span className="text-2xl ml-4">
                  {activeFaq === index ? "−" : "+"}
                </span>
              </button>

              {activeFaq === index && (
                <div className="px-6 pb-6 text-gray-600 leading-7 text-sm">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-[#e8eee5] py-14 px-5 text-center">
        <h2 className="text-3xl font-semibold text-[#284b35] mb-4">
          Still Need Help?
        </h2>

        <p className="text-gray-600 mb-7 max-w-xl mx-auto">
          Our team is always happy to help you. Reach out to us
          with your questions and concerns.
        </p>

        <Link
          to="/contact"
          className="inline-block bg-[#355b40] text-white px-9 py-3 rounded-full hover:bg-[#284b35] transition"
        >
          Contact Us
        </Link>
      </section>

    </div>
  );
};

export default Help;

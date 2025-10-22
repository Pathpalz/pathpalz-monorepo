import React from "react";

const cards = [
  {
    title: "Reach More Customers",
    desc: "Access buyers in both Nigeria and the UK from day one.",
    img: "/image1.webp",
    bg: "bg-green-100",
    btn: "border-green-700  hover:bg-green-700 hover:text-white",
  },
  {
    title: "Seamless Selling Experience",
    desc: "Manage products, orders, and returns all in one platform.",
    img: "/image2.webp",
    bg: "bg-[#fcf7ef]",
    btn: "border-orange-700  hover:bg-orange-700 hover:text-white",
  },
  {
    title: "Custom Storefront",
    desc: "Showcase your brand with a personalized online store.",
    img: "/image3.webp",
    bg: "bg-blue-100",
    btn: "border-blue-700  hover:bg-blue-700 hover:text-white",
  },
  {
    title: "Digital Business Card",
    desc: "Share your store and product details instantly with customers.",
    img: "/image1.webp",
    bg: "bg-green-100",
    btn: "border-green-700  hover:bg-green-700 hover:text-white",
  },
  {
    title: "Data-Driven Insights",
    desc: "Understand customer behavior, sales trends, and inventory performance.",
    img: "/image2.webp",
    bg: "bg-[#fcf7ef]",
    btn: "border-orange-700  hover:bg-orange-700 hover:text-white",
  },
];

export default function JoinCommunity() {
  return (
    <section className="w-full py-16 bg-white max-w-6xl mx-auto px-4">
      <div className="text-center mb-10 md:mb-16">
        <span className="bg-blue-100 text-gray-600 px-6 py-2 rounded-full text-sm md:text-lg font-medium">
          JOIN US
        </span>
        <h2 className="mt-4 text-xl md:text-3xl font-semibold md:font-bold text-gray-800">
          Why Join Martzync?
        </h2>
      </div>

      <div className="container mx-auto grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-12 ">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`rounded-xl flex flex-col shadow-md overflow-hidden ${card.bg}`}
          >
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-28 rounded-xl md:rounded-none md:h-48 object-cover"
            />
            <div className="p-2 md:p-6 flex-1 flex flex-col justify-between">
              <>
                <h3 className="text-sm md:text-[22px] font-bold text-gray-800 mb-2">
                  {card.title}
                </h3>
                <p className="text-[#333] text-xs mb-3 md:mb-6">{card.desc}</p>
              </>
              <button
                className={`px-6 py-1 md:py-3 rounded-full w-full border text-sm text-black font-medium transition ${card.btn}`}
              >
                Get started
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

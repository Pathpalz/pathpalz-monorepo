import React from "react";
import { FaCheckCircle, FaDotCircle } from "react-icons/fa";

export default function WhyMartzync() {
  return (
    <section className="w-full py-16 bg-gradient-to-r from-white to-[#DEEAF3]">
      <div className="container max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Who Can Sell on Martzync?
          </h2>
          <ul className="space-y-4">
            {[
              "Shop owners, retail businesses, and service providers.",
              "Entrepreneurs looking to expand their digital footprint.",
              "SMEs aiming to reach buyers in the UK and Nigeria.",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <FaDotCircle className=" mt-1 text-xs" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Why Martzync is Different
          </h2>
          <ul className="space-y-4">
            {[
              "Designed for cross-border business – sell to customers in Nigeria and the UK.",
              "All-in-one platform – manage products, orders, payments, returns, and feedback without switching apps.",
              "Empowering sellers – your storefront and digital business card work together to enhance discoverability.",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3 ">
                <FaDotCircle className=" mt-1 text-xs" />
                <div className="flex-1">{item}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

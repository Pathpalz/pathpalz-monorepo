"use client";

import Image from "next/image";

const testimonials = [
  {
    name: "1. Sign Up:",
    role: "Customer",
    text: "Create your seller account in minutes.",
    avatar: "/avatar.webp",
  },
  {
    name: "2. KYC:",
    role: "Customer",
    text: "Submit your KYC documents",
    avatar: "/avatar.webp",
  },
  {
    name: "3. Set Up Your Storefront:",
    role: "Customer",
    text: "Add your logo, cover image, and store details.",
    avatar: "/avatar.webp",
  },
  {
    name: "4. Upload Your Products:",
    role: "Customer",
    text: "Add product details, images, pricing, and stock.",
    avatar: "/avatar.webp",
  },
  {
    name: "5. Activate Your Digital Business Card: ",
    role: "Customer",
    text: "Make your store shareable and discoverable instantly.",
    avatar: "/avatar.webp",
  },
  {
    name: "6. Start Selling: ",
    role: "Customer",
    text: "Orders, payments, and deliveries managed directly in the app.",
    avatar: "/avatar.webp",
  },
];

export default function Testimonials() {
  return (
    <section className="">
      <div className="">
        <h2 className="text-xl md:text-2xl text-center font-semibold mb-8">
          Get Started as a Seller – Simple Steps
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-[#0078D94D]/60  lg:gap-6 py-4 px-6 md:px-14">
          {testimonials.map((t, i) => (
            <div key={i} className="p-3 lg:p-5 w-full rounded-xl ">
              <p className="font-semibold">{t.name}</p>
              <p className=" font-[300] ">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

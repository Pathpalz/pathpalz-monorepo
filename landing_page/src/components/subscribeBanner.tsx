"use client";

import Image from "next/image";

export default function SubscribeBanner() {
  return (
    <div className="flex flex-col py-16 md:flex-row items-center mt-10 justify-between md:gap-10 p-4 lg:px-20 shadow border-y border-black/10">
      <div className="flex items-center gap-4 w-full md:w-2/3">
        <div>
          <h2 className="text-lg md:text-2xl font-semibold text-black">
            Ready to grow your business with Martzync?
          </h2>
          <p className="">
            Join our seller waitlist today and be among the first to start
            selling on the platform.
          </p>
        </div>
      </div>

      <div className="w-full md:w-1/3 mt-6 md:mt-0 flex flex-col sm:flex-row items-center gap-2 md:justify-end">
        <button className="bg-primary w-full text-white px-4 py-4 rounded-full hover:bg-primary/90 transition">
          Sign Up as a Seller
        </button>
      </div>
    </div>
  );
}

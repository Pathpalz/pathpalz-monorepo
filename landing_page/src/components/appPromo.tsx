"use client";

import Image from "next/image";

export default function AppPromo() {
  return (
    <section className=" pt-16 px-4 lg:px-20">
      <div className="flex flex-col-reverse md:flex-row items-start justify-between gap-10 text-center lg:text-start">
        {/* Text + Store buttons */}
        <div className="w-full md:w-1/2 md:text-leftl">
          <h2 className="text-2xl md:text-3xl  font-bold text-black mb-2">
            Available Soon on Play Store & App Store
          </h2>
          <p className="mb-12 text-xl">
            Martzync is coming soon to both Android and iOS, enabling seamless
            selling on the go. Be among the first to join the platform and get
            exclusive early access.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-4/5 lg:w-full h-16 lg:h-20 bg-black flex items-center justify-center gap-3 px-4 rounded-lg"
            >
              <Image
                src="/apple.png"
                alt="Download on the App Store"
                width={50}
                height={50}
                className="object-contain"
                priority
              />
              <div className="text-white">
                <div className="font-bold">Download on the</div>
                <div className="text-3xl font-bold">App Store</div>
              </div>
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-4/5 lg:w-full h-16 lg:h-20  bg-black flex items-center justify-center gap-3 px-4 rounded-lg"
            >
              <Image
                src="/google.png"
                alt="Get it on Google Play"
                width={50}
                height={50}
                className="object-contain"
                priority
              />

              <div className="text-white">
                <div className="font-bold">Get it on</div>
                <div className="text-3xl font-bold">Google Play</div>
              </div>
            </a>
          </div>
        </div>

        {/* App Screenshot */}
        <div className="w-full md:w-1/2 h-full md:flex justify-center hidden ">
          <Image
            src="/image2.png"
            alt="Afro Market App Preview"
            width={650}
            height={500}
            className="rounded-lg"
            priority
          />
        </div>
      </div>
    </section>
  );
}

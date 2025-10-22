import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full lg:h-[750px] mt-32 mb-16 lg:mb-0 lg:mt-0 font-manrope">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 w-full  px-4 lg:px-20 h-full">
        <div className="space-y-6  flex flex-col items-center lg:items-start mb-4">
          <h1 className="text-5xl lg:text-7xl font-extrabold text-center lg:text-left leading-tight text-gray-900">
            Your Next Marketplace, Simplified
          </h1>
          <p className="text-[#023E73]  text-lg lg:text-xl max-w-xl text-center lg:text-left">
            Your Gateway to Selling Smarter, Anywhere. The all-in-one e-commerce
            platform designed for business owners in Nigeria and the UK.
          </p>
          <button className="bg-primary text-white px-12 py-3 font-medium rounded-md hover:bg-primary/90 transition">
            Get started
          </button>
        </div>

        {/* <div className="relative bg-gradient-to-r from-secondary/30 to-primary/30 h-full ml-52 hidden lg:block"> */}
        <div className="relaative flex justify-center">
          <Image
            src={"/image1.png"}
            alt="African food"
            className="rounded-2xl"
            width={600}
            height={350}
            priority
          />
        </div>
        {/* </div> */}
      </div>
    </section>
  );
}

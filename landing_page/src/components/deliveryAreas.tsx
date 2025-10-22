import Image from "next/image";
import { MdLocationOn } from "react-icons/md";

const cities = ["Nigeria", "UK"];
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

export default function DeliveryAreas() {
  return (
    <section className="w-full py-10">
      <div className="flex flex-col lg:flex-row  gap-12 p-4 lg:mx-20">
        <div className="lg:w-2/3 text-center lg:text-start">
          <div className="inline-block text-2xl lg:text-4xl font-thin mb-4">
            WHERE ARE WE
          </div>
          <h2 className="text-3xl md:text-5xl font-bold">WE GOT YOU COVERED</h2>
          <div className="flex items-center gap-2 mt-4 mb-6">
            <div className="relative w-full h-[200px] md:h-[500px] flex justify-center">
              <Image
                src={"/map.png"}
                alt="Delivery Coverage Map"
                className="object-contain"
                priority
                fill
              />

              <div className="absolute top-1/3 left-1/2 ">
                <Image
                  src={"/marker.png"}
                  alt="Delivery Coverage Map"
                  className="object-contain"
                  priority
                  width={50}
                  height={50}
                />
              </div>
            </div>
            <div className="relative w-full h-[200px] md:h-[500px] flex justify-center">
              <Image
                src={"/map2.png"}
                alt="Delivery Coverage Map"
                className="object-contain"
                priority
                fill
              />
              <div className="absolute top-1/2 left-1/2 ">
                <Image
                  src={"/marker.png"}
                  alt="Delivery Coverage Map"
                  className="object-contain"
                  priority
                  width={50}
                  height={50}
                />
              </div>
            </div>
          </div>
          <p className="mb-6 text-gray-700 font-medium">
            Some countries we deliver to: United Kingdom & Nigeria
          </p>
        </div>
        <div className="lg:w-1/3 lg:p-6">
          <div className="inline-block text-4xl lg:text-5xl font-bold mb-4">
            JOIN US
          </div>
          <p className="text-xl font-bold">Why Join Martoync?</p>
          <div className="mt-6 space-y-4">
            {cards.map((card, index) => (
              <div key={index} className="">
                <div className="font-bold">{card.title}</div>
                <div>{card.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

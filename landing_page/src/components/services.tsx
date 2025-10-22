import Image from "next/image";

const services = [
  {
    image: "/product.png",
    title: "Product Management",
    description: " Add, update, and manage your inventory effortlessly.",
  },
  {
    image: "/order.png",
    title: "Order & Payment Management",
    description:
      "Track orders, manage payments, and handle refunds with ease..",
  },
  {
    image: "/storefront.png",
    title: "Storefront Customization",
    description: "Tailor your store design to match your brand",
  },
  {
    image: "/customer.png",
    title: "Customer Engagement",
    description: "Receive and respond to feedback, building trust and loyalty.",
  },
  {
    image: "/analysis.png",
    title: "Analytics & Insights",
    description:
      "Monitor sales, track trends, and make smarter business decisions.",
  },
];

export default function Services() {
  return (
    <section className="w-full py-16 bg-white max-w-7xl mx-auto">
      <div className="container mx-auto text-center px-6">
        <h2 className="text-3xl md:text-5xl font-bold  mb-8">Our Services</h2>

        <div className="flex flex-col lg:flex-row flex-wrap justify-center  gap-12 w-full">
          {services.map((service, index) => (
            <div
              key={index}
              className={`${
                index % 2 === 0 ? "bg-[#B3D7F44D]/60" : "bg-[#70E0EC4D]/60"
              } w-full lg:w-[30%] rounded-2xl p-2 md:p-6 pt-4 pb-10 md:pb-16 md:mt-6 flex flex-col items-center text-center transition`}
            >
              <div className="w-48 h-48 rounded-full overflow-hidden  mb-6">
                <Image
                  src={service.image}
                  alt={service.title}
                  className="object-cover"
                  width={250}
                  height={250}
                />
              </div>

              <h3 className="text-lg font-semibold mb-4">{service.title}</h3>

              <p className="text-gray-600 text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

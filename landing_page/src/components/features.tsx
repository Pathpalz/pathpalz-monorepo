import { FaMoneyBillWave, FaUsers, FaTruck } from "react-icons/fa";
import { AiOutlineEye, AiOutlineClockCircle } from "react-icons/ai";
import { MdProductionQuantityLimits } from "react-icons/md";
import { BsShieldCheck } from "react-icons/bs";

const features = [
  { icon: <FaMoneyBillWave />, text: "Cost Effective" },
  { icon: <AiOutlineEye />, text: "Sales Visibility" },
  { icon: <AiOutlineClockCircle />, text: "Saves Time & Hassle" },
  { icon: <MdProductionQuantityLimits />, text: "Quality Products" },
  { icon: <BsShieldCheck />, text: "Satisfaction Guaranteed" },
  { icon: <FaUsers />, text: "Community Engagement" },
  { icon: <FaTruck />, text: "Seamless Delivery" },
];

export default function Features() {
  return (
    <section className="w-full py-12">
      <div className="container mx-auto flex flex-wrap justify-center gap-4 px-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex items-center gap-2 bg-primary w-[45%] md:w-auto text-white px-4 md:px-16 py-2 md:py-4 rounded-full text-sm md:text-lg font-medium shadow-md "
          >
            <span className="text-lg">{feature.icon}</span>
            <span className="whitespace-nowrap overflow-hidden text-ellipsis w-full">
              {feature.text}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

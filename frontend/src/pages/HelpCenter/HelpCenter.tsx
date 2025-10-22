import { Outlet, Link } from "react-router-dom";
import "./HelpCenter.css";
import { useState } from "react";
import { IoHomeOutline } from "react-icons/io5";

const navItems = [
  { name: "Home", link: "/enquiry/help-center" },
  { name: "FAQ", link: "/enquiry/help-center/faq" },
  { name: "Getting Started", link: "/enquiry/help-center/getting-started" },
  { name: "Selling", link: "/enquiry/help-center/selling" },
  { name: "Buying", link: "/enquiry/help-center/buying" },
  {
    name: "Shipping & Delivery",
    link: "/enquiry/help-center/shipping-delivery",
  },
  {
    name: "Payments & Withdrawals",
    link: "/enquiry/help-center/payments-withdrawals",
  },
  { name: "Trust & Safety", link: "/enquiry/help-center/trust-safety" },
  { name: "Contact", link: "/enquiry/help-center/contact" },
  { name: "Return & Refund", link: "/enquiry/help-center/return-refund" },
];

function HelpCenter() {
  const [inUse, setInUse] = useState(0);

  const GetSelectedComponent = (index: number) => {
    if (index === 8) return;
    setInUse(index);
  };
  return (
    <div className="help-center">
      <div className="help-center__header">
        <div className="help-center__title">Help Center</div>
        <div className="help-center__nav">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              onClick={() => GetSelectedComponent(index)}
              className={`help-center__nav-item ${
                index === inUse ? "help-center__nav-item--select" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
      <div className="help-center__content">
        <Link to="" className="help-center__home">
          <IoHomeOutline />
          Heip Center Home
        </Link>
        <Outlet />
      </div>
    </div>
  );
}

export default HelpCenter;

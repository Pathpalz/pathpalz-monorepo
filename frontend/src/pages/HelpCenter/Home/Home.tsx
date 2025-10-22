import { Link } from "react-router-dom";

import {
  FaRocket,
  FaStore,
  FaShoppingCart,
  FaShippingFast,
  FaMoneyCheckAlt,
  FaShieldAlt,
  FaEnvelopeOpenText,
  FaUndoAlt,
} from "react-icons/fa";
import { FiHelpCircle } from "react-icons/fi";
import "./Home.css";
const topics = [
  { name: "FAQ", icon: <FiHelpCircle size={35} />, link: "/enquiry/help-center/faq" },
  { name: "Getting Started", icon: <FaRocket size={35} />, link: "/enquiry/help-center/getting-started" },
  { name: "Selling", icon: <FaStore size={35} />, link: "/enquiry/help-center/selling" },
  { name: "Buying", icon: <FaShoppingCart size={35} />, link: "/enquiry/help-center/buying" },
  { name: "Shipping & Delivery", icon: <FaShippingFast size={35} />, link: "/enquiry/help-center/shipping-delivery" },
  { name: "Payments & Withdrawals", icon: <FaMoneyCheckAlt size={35} />, link: "/enquiry/help-center/payments-withdrawals" },
  { name: "Trust & Safety", icon: <FaShieldAlt size={35} />, link: "/enquiry/help-center/trust-safety" },
  { name: "Contact", icon: <FaEnvelopeOpenText size={35} />, link: "/enquiry/help-center/contact" },
  { name: "Return & Refund", icon: <FaUndoAlt size={35} />, link: "/enquiry/help-center/return-refund" },
];


function Home() {
  return (
    <div className="home">
      <div className="home__title">Overview Topics</div>
      <div className="home__topics">
        {topics.map((topic) => (
          <Link to={topic.link} className="home__topic" key={topic.name}>
            <div className="home__icon">{topic.icon}</div>
            <div className="home__label">{topic.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
export default Home;

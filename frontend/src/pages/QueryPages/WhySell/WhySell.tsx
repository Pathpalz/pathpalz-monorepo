import img from "@/assets/images/image 414.png";
import { useNavigate } from "react-router-dom";
import BoxItem from "../Components/BoxItem/BoxItem";
import "./WhySell.css";

function WhySell() {
  const navigate = useNavigate();
  const NavigateToSignup = () => {
    navigate("/auth/signup");
  };

  const featureItems = [
    {
      title: "Create & Own Your Storefront",
      description: "Build your digital shop in minutes custom-branded, mobile-friendly, and SEO-ready.",
      img: img,
    },
    {
      title: "Design Your Unique Landing Page",
      description: "Showcase your business with a clean, user-friendly page built to convert.",
      img: img,
    },
    {
      title: "Get a Digital Business Card - Free",
      description: "Your first card is on us! Share your brand identity anywhere, instantly.",
      img: img,
    },
    {
      title: "Join Live Bidding Marketplace",
      description: "Tap into Martzync's live bidding feature and discover buyers who want what you offer — in real-time.",
      img: img,
    },
  ];

  return (
    <div className="why-sell">
      <div className="why-sell__intro-text">
        Start Selling on Martzync - Free, Fast & Effortless
      </div>

      <div className="why-sell__cta">
        <button className="why-sell__cta-button" onClick={NavigateToSignup}>
          Sign up for free
        </button>
      </div>

      <div className="why-sell__section">
        <h2 className="why-sell__section-title">Why Sell on Martzync?</h2>

        <div className="why-sell__features">
          {featureItems.map((item, index) => (
            <BoxItem
              key={index}
              title={item.title}
              description={item.description}
              img={item.img}
              
            />
          ))}
        </div>
      </div>

      <div className="why-sell__reassurance">
        <h5 className="why-sell__reassurance-title">🔐 Safe. Seamless. Free.</h5>
        <p className="why-sell__reassurance-description">
          Martzync is designed to make selling stress-free. From onboarding to
          live bidding, everything is intuitive and secure.
        </p>
      </div>

      <div className="why-sell__steps">
        <h5 className="why-sell__steps-title">🚀 How to Get Started Sign Up</h5>
        <ol className="why-sell__steps-list">
          <li className="why-sell__step-item">It's 100% free Complete KYC</li>
          <li className="why-sell__step-item">
            Secure your storefront and start building trust Start Selling
          </li>
          <li className="why-sell__step-item">
            Launch your business, list your products, and go live
          </li>
        </ol>
      </div>
    </div>
  );
}

export default WhySell;

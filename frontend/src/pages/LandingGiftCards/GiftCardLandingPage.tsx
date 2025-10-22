import { Outlet } from "react-router-dom";
import GeneralPageNav from "@/components/GeneralPageNav.tsx/GeneralPageNav";
import ProductBoxRow from "@/components/ProductBoxRow/ProductBoxRow";
import "./GiftCardLandingPage.css";

function GiftCardLandingPage() {
  return (
    <div className="giftcard-landing-page">
      <GeneralPageNav />
      <Outlet />
      <div className="giftcard-landing-page__content">
        <ProductBoxRow giftcard />
        <ProductBoxRow giftcard />
      </div>
    </div>
  );
}

export default GiftCardLandingPage;

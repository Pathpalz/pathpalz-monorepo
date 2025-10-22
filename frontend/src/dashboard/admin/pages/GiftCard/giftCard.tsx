import PaymentDetails from "@/components/PaymentDetails/PaymentDetails";
import { useState } from "react";
import "./giftCard.css";
import CreateGiftCard from "./sections/createGiftCard/createGiftCard";
import GiftcardOverview from "./sections/giftCardOverview/giftcardOverview";
import RedeemGiftCard from "./sections/redeemGiftCard/redeemGiftCard";

import GiftCardImage from "./sections/giftcardImage/image";

function AdminGiftCard() {
  const [tab, setTab] = useState("Overview");
  const [makePayment, setMakePayment] = useState(false);
  return (
    <div className="admin-gift-card">
      <div className="admin-gift-card__cover-image"></div>
      <div className="admin-gift-card__sub-section">
        {tab === "Image" && <GiftCardImage switchTab={setTab} />}
        {tab === "Overview" && <GiftcardOverview switchTab={setTab} />}
        {tab === "Redeem" && (
          <RedeemGiftCard paymentFunc={setMakePayment} ChangeTab={setTab} />
        )}
        {tab === "Create" && <CreateGiftCard ChangeTab={setTab} />}
      </div>

      {makePayment && <PaymentDetails close={setMakePayment} />}
    </div>
  );
}

export default AdminGiftCard;

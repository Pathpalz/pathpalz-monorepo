import image205 from "@/assets/icons/image 205.png";
import PaymentDetails from "@/components/PaymentDetails/PaymentDetails";
import { useState } from "react";
import "./giftCard.css";
import CreateGiftCard from "./sections/createGiftCard/createGiftCard";
import GiftcardOverview from "./sections/giftCardOverview/giftcardOverview";
import RedeemGiftCard from "./sections/redeemGiftCard/redeemGiftCard";
import { useGetGiftcards } from "@/states/giftcard";

function GiftCard() {
  const { data: giftcards } = useGetGiftcards({});
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [tab, setTab] = useState("Overview");
  const [makePayment, setMakePayment] = useState(false);
  return (
    <div className="gift-card">
      <div className="gift-card__cover-image"></div>
      {!acceptTerms && giftcards?.data.length === 0 ? (
        <div className="gift-card__content">
          <div className="gift-card__image">
            <img src={image205} alt="" />
          </div>
          <p className="gift-card__text ">Begin offering gift cards for sale</p>
          <p className="gift-card__text-small">
            By using gift cards, you agree to our{" "}
            <span className="gift-card__text-termsOfService">
              Terms of Service
            </span>
          </p>
          <button
            className="gift-card__button"
            onClick={() => setAcceptTerms(true)}
          >
            Create Gift Card
          </button>
        </div>
      ) : (
        <>
          {tab === "Overview" && <GiftcardOverview ChangeTab={setTab} />}
          {tab === "Redeem" && (
            <RedeemGiftCard paymentFunc={setMakePayment} ChangeTab={setTab} />
          )}
          {tab === "Create" && <CreateGiftCard ChangeTab={setTab} />}
        </>
      )}
      {makePayment && <PaymentDetails close={setMakePayment} />}
    </div>
  );
}

export default GiftCard;

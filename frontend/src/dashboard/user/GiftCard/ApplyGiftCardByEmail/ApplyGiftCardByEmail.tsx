import { useAppDispatch } from "@/store/hook";
import React, { useState } from "react";
import { useParams } from "react-router-dom";

import "./ApplyGiftCardByEmail.css";

import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { ClaimGiftCardAction } from "@/store/slices/giftcard";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import toast from "react-hot-toast";
import { useGetGiftcard } from "@/states/giftcard";

const ApplyGiftCardByEmail: React.FC = () => {
  const params = useParams<{ id: string }>();
  const { isLoading } = useGetGiftcard(params.id || "");

  const dispatch = useAppDispatch();

  const [code] = useState("---");

  const ClaimGiftcard = () => {
    if (!code) return toast.error("Giftcard code is required");
    dispatch(ClaimGiftCardAction(code));
  };

  return (
    <div className="apply-gift-card-by-email">
      <div className="apply-gift-card-by-email__section">
        <div className="apply-gift-card-by-email__main">
          <div className="apply-gift-card-by-email__main-section">
            <div className="apply-gift-card-by-email__images">
              <div className="apply-gift-card-by-email__big-image">
                {/* A big image here */}
                {/* <img
                  src={
                    image352 ||
                    correctImgPath(
                      (singleProductStore.product?.image[0] as productImageType)
                        ?.url
                    )
                  }
                  alt="Gift Card"
                /> */}
              </div>
            </div>
          </div>
          <div className="apply-gift-card-by-email__actions">
            <AsyncButton isLoading={isLoading} label="Apply to your account">
              <button
                className="apply-gift-card-by-email__action-button apply-gift-card-by-email__action-button--buy"
                onClick={ClaimGiftcard}
              ></button>
            </AsyncButton>
            <button className="apply-gift-card-by-email__action-button apply-gift-card-by-email__action-button--add-to-basket">
              Claim code:{" "}
              <span className="apply-gift-card-by-email__action-button__text">
                {code}
              </span>
            </button>
          </div>
        </div>

        <div className="apply-gift-card-by-email__features">
          <div className="apply-gift-card-by-email__feature-item--title">
            Martzync Birthday eGift
          </div>
          <div className="apply-gift-card-by-email__feature-item">
            <span>£</span>
            <span>{MoneyFormat(0)}</span>
          </div>
          <div className="apply-gift-card-by-email__description">
            <div className="apply-gift-card-by-email__description-title">
              Gift Message
            </div>
            <div className="apply-gift-card-by-email__description-content">
              I'd love to buy you a more meaningful Birthday gift.. At least
              this way, you get to treat yourself to the perfect present! 🤩🎁
              Anyway, massive thanks for all your incredibly valuable hard work!
              ☃️🎄🥳🎊😊 -Tom James
            </div>
            <div className="apply-gift-card-by-email__description-terms-condition">
              Once added to your Martzync account, the full amount will be
              credited to your gift card balance. This balance will
              automatically apply to eligible orders during checkout and when
              using express payment options. If you prefer not to use your gift
              card balance for a specific order, you can deselect it as a
              payment method during checkout. <br /> If you encounter any issues
              redeeming your gift card, please provide the following details to
              our Customer Service team for assistance:
              <br />
              <ul className="">
                <li> Serial Number: 2637248799311487 </li>
                <li> Order Number: 204-4505159-7585146 </li>
              </ul>
              For more information,{" "}
              <span className="apply-gift-card-by-email__description-terms-condition--colored">
                view our terms and conditions.
              </span>
            </div>
          </div>
          <div></div>
          <div></div>
        </div>
      </div>
    </div>
  );
};

export default ApplyGiftCardByEmail;

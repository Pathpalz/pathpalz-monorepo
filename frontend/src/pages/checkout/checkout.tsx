import CheckoutSummary from "@/components/CheckoutSummary/checkoutSummary";
import GuestCheckout from "@/components/GuestCheckout/guestCheckout";
import SelectDelivery from "@/components/SelectDelivery/selectDelivery";
import { getToken } from "@/store/helpers/authToken";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./checkout.css";

function Checkout() {
  const [trackChange, setTrackChange] = useState({
    checkOut: !getToken("authToken") ? true : false,
    delivery: true,
  });
  const [currentcomponent, setCurrentComponent] = useState({
    your_details: "ongoing",
    delivery: getToken("authToken") ? "ongoing" : "pending",
    payment: "pending",
  });

  return (
    <div className="checkout">
      <div className="checkout__back-button">
        <span className="checkout__arrow-wrap">
          <Icon icon="fa:angle-left" />
        </span>
        <NavLink to="/cart">
          <span>Back to cart</span>
        </NavLink>
      </div>
      <div
        className={`checkout__content ${
          currentcomponent?.payment === "ongoing"
            ? " checkout__content__reverse"
            : ""
        }`}
      >
        <div className="checkout__content-inner">
          <div className="checkout__doughnuts">
            {!getToken("authToken") && (
              <div className="checkout__doughnut">
                <div
                  className={`checkout__doughnut-inner_dou  ${
                    currentcomponent.your_details === "ongoing"
                      ? "checkout__doughnut-inner_dou--active"
                      : currentcomponent.your_details === "done"
                      ? "checkout__doughnut-inner_dou--done"
                      : ""
                  }`}
                >
                  {currentcomponent.your_details === "done" ? (
                    <Icon
                      icon="fluent-mdl2:check-mark"
                      className="checkout__doughnut-complete-icon"
                    />
                  ) : (
                    ""
                  )}
                </div>

                <div>Your Details</div>
              </div>
            )}
            <div className="checkout__doughnut">
              <div
                className={`checkout__doughnut-inner_dou  ${
                  currentcomponent.delivery === "ongoing"
                    ? "checkout__doughnut-inner_dou--active"
                    : currentcomponent.delivery === "done"
                    ? "checkout__doughnut-inner_dou--done"
                    : ""
                }`}
              >
                {currentcomponent.delivery === "done" ? (
                  <Icon
                    icon="fluent-mdl2:check-mark"
                    className="checkout__doughnut-complete-icon"
                  />
                ) : (
                  ""
                )}
              </div>
              <div>Delivery Information</div>
            </div>
            <div className="checkout__doughnut">
              <div
                className={`checkout__doughnut-inner_dou  ${
                  currentcomponent.payment === "ongoing"
                    ? "checkout__doughnut-inner_dou--active"
                    : currentcomponent.payment === "done"
                    ? "checkout__doughnut-inner_dou--done"
                    : ""
                }`}
              >
                {currentcomponent.payment === "done" ? (
                  <Icon
                    icon="fluent-mdl2:check-mark"
                    className="checkout__doughnut-complete-icon"
                  />
                ) : (
                  ""
                )}
              </div>
              <div>Payment</div>
            </div>
          </div>
          {!getToken("authToken") && trackChange.checkOut && (
            <GuestCheckout
              setComponent={setCurrentComponent}
              tabTrack={setTrackChange}
            />
          )}
          {trackChange.checkOut === false && trackChange.delivery === true && (
            <SelectDelivery
              current={currentcomponent}
              setCurrent={setCurrentComponent}
            />
          )}
        </div>
        <div className="checkout__summary">
          <CheckoutSummary
            hidecheckout={trackChange.checkOut}
            hidecheckoutbutton
            current={currentcomponent}
            setCurrent={setCurrentComponent}
          />
        </div>
      </div>
    </div>
  );
}

export default Checkout;

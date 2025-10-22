import Rating from "@/components/Rating/Rating";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./GiftCardDetails.css";

import image352 from "@/assets/images/test2/image 352.png";
import { decodedAuthToken, getToken } from "@/store/helpers/authToken";
import { correctImgPath } from "@/utils/correctImagePath";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import toast from "react-hot-toast";
import { FaTimes } from "react-icons/fa";
import { useAddGiftcardToCart, useGetGiftcard } from "@/states/giftcard";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";

const GiftCardDetails: React.FC = () => {
  const { mutate: addToCart } = useAddGiftcardToCart();

  const [formData, setFormData] = useState({
    for: "self",
    quantity: 1,
    delivery_channel: "email",
    message: "",
    name: "",
    action: "",
    delivery_date: "",
  });
  const [email, setEmail] = useState("");
  const [emailList, setEmailList] = useState<string[]>([]);

  const handleAddEmail = () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return toast.error("Add an email");
    if (!validateEmail(trimmedEmail)) {
      toast.error("Invalid email");
    } else if (emailList.length >= formData.quantity) {
      toast.error("Number of email must tally with quantity ");
    } else if (emailList.includes(trimmedEmail)) {
      toast.error("Email added already ");
    } else {
      setEmailList([...emailList, trimmedEmail]);
      setEmail("");
    }
  };
  const validateEmail = (email: string) => {
    // Simple regex for email validation
    return /\S+@\S+\.\S+/.test(email);
  };
  const handleRemoveEmail = (emailToRemove: string) => {
    setEmailList(emailList.filter((e) => e !== emailToRemove));
  };

  const params = useParams<{ id: string }>();
  const { data: giftcard } = useGetGiftcard(params.id || "");
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { id, value, name } = e.target;
    if (name === "for") {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [id]: value,
      }));
    }
  };

  const handlePurchaseGiftCardSelf = (action: string) => {
    const selfForm = {
      for: "self",
      quantity: formData.quantity,
      delivery_channel: formData.delivery_channel,
      message: formData.message,
      delivery_date: formData.delivery_date,

      action: action,
    };
    if (!giftcard) return;
    addToCart(
      { id: giftcard?.id, data: selfForm },
      {
        onSuccess: () => {
          if (action === "buy_now") {
            navigate("/cart");
          } else {
            navigate("/checkout");
          }
          toast.success("Gift card added to your cart successfully");
        },
      }
    );
  };

  const handlePurchaseGiftCardOthers = (action: string) => {
    const othersForm = {
      for: "others",
      quantity: formData.quantity,
      delivery_channel: formData.delivery_channel,
      message: formData.message,
      delivery_date: formData.delivery_date,
      emails: emailList,
      action: action,

      name: formData.name,
    };
    if (!giftcard) return;

    addToCart(
      { id: giftcard?.id, data: othersForm },
      {
        onSuccess: () => {
          if (action === "buy_now") {
            navigate("/cart");
          } else {
            navigate("/checkout");
          }
          toast.success("Gift card added to your cart successfully");
        },
      }
    );
  };

  const handlePurchaseGiftCard = (action: string) => {
    if (!getToken("authToken")) {
      return toast.error("Login to proceed");
    }
    if (decodedAuthToken()?.usertype !== "user") {
      return toast.error(
        "To purchase gift-card, You must be a registered user"
      );
    }
    if (formData.for === "self") {
      handlePurchaseGiftCardSelf(action);
    } else {
      handlePurchaseGiftCardOthers(action);
    }
  };

  return (
    <div className="gift-card-details">
      <div className="gift-card-details__section">
        <div className="gift-card-details__main">
          <div className="gift-card-details__main-section">
            <div className="gift-card-details__images">
              <div className="gift-card-details__big-image">
                {/* A big image here */}
                <img
                  src={correctImgPath(giftcard?.occasion?.image) || image352}
                  alt="Gift Card"
                />
              </div>
            </div>
            <div className="gift-card-details__description">
              <div className="gift-card-details__description-title">
                Description
              </div>
              <div className="gift-card-details__description-content">
                {giftcard?.description ||
                  "This eGift Card can be used in the below stores: Abc Store, Tema	Store, Matt Laundry, White wines, Best Utensils Store and Footkit Store."}
              </div>
            </div>
          </div>
          <div className="gift-card-details__actions">
            <button
              className="gift-card-details__action-button gift-card-details__action-button--buy"
              onClick={() => handlePurchaseGiftCard("buy_now")}
            >
              Buy Now
            </button>
            <button
              className="gift-card-details__action-button gift-card-details__action-button--add-to-basket"
              onClick={() => handlePurchaseGiftCard("add_to_cart")}
            >
              Add to Basket
            </button>
          </div>
        </div>

        <div className="gift-card-details__features">
          <div className="gift-card-details__feature-item--title">
            Martzync Birthday eGift
          </div>
          <div className="gift-card-details__feature-item">
            <Rating number={5} />{" "}
            <div className="gift-card-details__custom-amount ">
              <span>{getCurrencySymbolByCountryCode(giftcard?.currency)}</span>
              <span>{MoneyFormat(giftcard?.amount as string)}</span>
            </div>
          </div>
          <div className="gift-card-details__radio-buttons">
            <div className="gift-card-details__radio-item">
              <input
                type="radio"
                name="for"
                id="gift-for-yourself"
                checked={formData.for === "self"}
                value={"self"}
                onChange={handleChange}
              />
              <label htmlFor="gift-for-yourself">Gift for yourself</label>
            </div>
            <div className="gift-card-details__radio-item">
              <input
                type="radio"
                name="for"
                value={"others"}
                checked={formData.for === "others"}
                onChange={handleChange}
                id="share-with-others"
              />
              <label htmlFor="share-with-others">Share with others</label>
            </div>
          </div>

          <div className="gift-card-details__form-field">
            <span className="gift-card-details__form-label">Quantity:</span>
            <input
              type="number"
              min={1}
              value={formData.quantity}
              name="quantity"
              onChange={handleChange}
              className="gift-card-details__quantity-number"
              id="quantity"
            />
          </div>
          <div className="gift-card-details__form-field">
            <div className="gift-card-details__form-label">Delivery:</div>
            <div className="gift-card-details__delivery-options">
              <span>Email</span>
            </div>
          </div>
          {formData.for === "others" ? (
            <>
              {" "}
              <div
                className={`${
                  emailList.length > 0 ? "gift-card-details__email-tags" : ""
                }`}
              >
                {emailList.map((e, index) => (
                  <div key={index} className="gift-card-details__email-tag">
                    {e}
                    <FaTimes
                      className="gift-card-details__remove-icon"
                      onClick={() => handleRemoveEmail(e)}
                    />
                  </div>
                ))}
              </div>
              <div className="gift-card-details__form-field">
                <div className="gift-card-details__form-label">
                  Receiver's Email
                </div>

                {/* Email tags */}

                {/* Input and Add button */}
                <div className="gift-card-details__email-input-row">
                  <input
                    type="text"
                    className=""
                    style={{ flex: 1 }}
                    placeholder="Enter email and click Add"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddEmail()}
                  />
                  <button
                    type="button"
                    onClick={handleAddEmail}
                    className="gift-card-details__add-btn"
                  >
                    Add
                  </button>
                </div>
              </div>
              <div className="gift-card-details__form-field">
                <div className="gift-card-details__form-label">Your Name</div>
                <input
                  type="text"
                  value={formData.name}
                  name="name"
                  id="name"
                  onChange={handleChange}
                  className="gift-card-details__form-input"
                />
              </div>
            </>
          ) : (
            ""
          )}
          <div className="gift-card-details__form-field">
            <div className="gift-card-details__form-label">Gift Message</div>
            <textarea
              placeholder="Hope you enjoy this Martzync Gift Card!"
              name="message"
              id="message"
              value={formData.message}
              onChange={handleChange}
            />
          </div>
          {formData.for === "others" && (
            <div className="gift-card-details__form-field">
              <div className="gift-card-details__form-label">Delivery Date</div>

              <input
                type="datetime-local"
                value={formData.delivery_date}
                name="delivery_date"
                id="delivery_date"
                onChange={handleChange}
                className="gift-card-details__delivery-date__input"
                placeholder="Now"
              />
            </div>
          )}
        </div>

        <div className="gift-card-details__actions side-bar-actions">
          <button
            className="gift-card-details__action-button gift-card-details__action-button--buy"
            onClick={() => handlePurchaseGiftCard("buy_now")}
          >
            Buy Now
          </button>
          <button
            className="gift-card-details__action-button gift-card-details__action-button--add-to-basket"
            onClick={() => handlePurchaseGiftCard("add_to_cart")}
          >
            Add to Basket
          </button>
        </div>
      </div>
    </div>
  );
};

export default GiftCardDetails;

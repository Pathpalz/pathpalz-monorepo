import { decodedAuthToken, getToken } from "@/store/helpers/authToken";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  Bidding_GetSingleProduct,
  Bidding_ResetProductDetailPage,
  MakeBid,
  ResetBidPopUp,
} from "@/store/slices/bidding";
import BidUtil from "@/utils/bidding";
import { correctImgPath } from "@/utils/correctImagePath";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { Icon } from "@iconify/react/dist/iconify.js";
import moment from "moment";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Modal from "react-modal";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { DotLoader } from "react-spinners";
import "./biddingProductDetail.css";

const BiddingProductDetails: React.FC = () => {
  const singleProductStore = useAppSelector(
    (store) => store.bidding.singleProduct
  );
  const makebid = useAppSelector((store) => store.bidding.makeBid);
  const MakeBidStore = useAppSelector((store) => store.bidding.makeBid);
  const [bigImage, setBigImage] = useState<string[]>([]);
  const params = useParams<{ slug: string; }>();
  const [amountToBid, setAmountToBid] = useState<number | "">("");
  const dispatch = useAppDispatch();
  const [confirmBid, setConfirmBid] = useState(false);
  const [optionalFormData, setOptionalFormData] = useState({
    auto_bid: false,
    bid_increment_amount: "",
    maximum_bid_amount: "",
  });
  const navigate = useNavigate();
  const handleOptionalFormDataChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, type, checked, value } = e.target;

    setOptionalFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const SelectImageToDisplay = (clickedUrl: string | undefined) => {
    if (!clickedUrl || !singleProductStore.product?.images) return;

    // Find the index of the clicked image
    const clickedIndex = singleProductStore.product.images.findIndex(
      (img) => correctImgPath(img.url) === clickedUrl
    );

    if (clickedIndex !== -1) {
      // Get the next 4 images (wrap around if needed)
      const images = singleProductStore.product.images;

      const nextImages =
        images.length === 1
          ? images.map((img) => correctImgPath(img.url)) // Single image case
          : images
            .slice(clickedIndex, clickedIndex + 4)
            .concat(
              images.slice(0, Math.max(0, clickedIndex + 4 - images.length))
            )
            .slice(0, 4) // Ensure only 4 images
            .map((img) => correctImgPath(img.url));

      setBigImage(nextImages);
    }
  };

  const ConfirmBid = () => {
    if (decodedAuthToken()?.usertype !== "user") {
      return toast.error("Swtich to user account to continue");
    }
    if (!amountToBid || isNaN(amountToBid)) {
      return toast.error("Enter amount to bid");
    }

    if (
      (optionalFormData.bid_increment_amount &&
        isNaN(Number(optionalFormData.bid_increment_amount))) ||
      Number(optionalFormData.bid_increment_amount) < 0
    ) {
      return toast.error("Increment amount must be positive a number");
    }
    if (
      (optionalFormData.maximum_bid_amount &&
        isNaN(Number(optionalFormData.maximum_bid_amount))) ||
      Number(optionalFormData.maximum_bid_amount) < 0
    ) {
      return toast.error("Maximum bid amount amount must be positive a number");
    }

    setConfirmBid(true);
  };
  const checkBidEndTime = (endTime: string | undefined) => {
    if (!endTime) {
      return "Invalid bid end time"; // Handle the case where end time is not provided
    }

    // Check if the bid has already ended
    const bidEnd = moment(endTime);
    const currentTime = moment();

    // Compare current time with the bid end time
    if (bidEnd.isAfter(currentTime)) {
      return `Bid closes ${bidEnd.fromNow()}`;
    } else {
      return `Bid closed ${bidEnd.fromNow()}`;
    }
  };
  const handleNumberFieldInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setValue: React.Dispatch<React.SetStateAction<number | "">>
  ) => {
    const inputValue = e.target.value;

    if (inputValue === "") {
      setValue("");
      return;
    }
    const numValue = Number(inputValue);
    if (!isNaN(numValue) && numValue > 0) {
      setValue(numValue);
    } else {
      setValue("");
    }
  };
  useEffect(() => {
    if (params.slug) dispatch(Bidding_GetSingleProduct(params.slug));
    return () => {
      dispatch(Bidding_ResetProductDetailPage());
    };
  }, [dispatch, params.slug]);

  useEffect(() => {
    SelectImageToDisplay(
      correctImgPath(singleProductStore.product?.images[0]?.url)
    );
    return () => { };
  }, [singleProductStore.product?.images.length, params.slug]);
  useEffect(() => {
    if (makebid.closeBidSuccessPopup) {
      setConfirmBid(false);
      dispatch({ type: ResetBidPopUp.type });
      navigate("/bids");
    }
    return () => { };
  }, [makebid.closeBidSuccessPopup, SelectImageToDisplay]);

  return (
    <div className="user-bidding_product-details">
      <div className="user-bidding_product-details__back-button">
        <span className="user-bidding_product-details__arrow-wrap">
          <Icon icon="fa:angle-left" />
        </span>
        <NavLink to="../">
          <span>Back to bidding Page</span>
        </NavLink>
      </div>
      <div className="user-bidding_product-details__heading">
        {singleProductStore.product?.brand_name}
      </div>
      <div className="user-bidding_product-details__bid-close">
        {singleProductStore.loading ? "loading.." : checkBidEndTime(singleProductStore.product?.end_time)}
      </div>
      <div className=" user-bidding_product-details__first-section">
        <div className="user-bidding_product-details__main">
          <div className=" user-bidding_product-details__main-section_1">
            <div className="user-bidding_product-details__images">
              <div className="user-bidding_product-details__thumbnails">
                {/* Small images lined vertically */}

                {singleProductStore.product.images.map(
                  (v: { name: string; url: string; }, index) => (
                    <div
                      className="user-bidding_product-details__thumbnails-guide"
                      key={index}
                    >
                      <img
                        src={correctImgPath(v.url)}
                        alt={v.name}
                        onClick={() => {
                          SelectImageToDisplay(correctImgPath(v.url));
                        }}
                      />
                    </div>
                  )
                )}
              </div>
              <div className="user-bidding_product-details__big-image">
                {/* A big image here */}
                {bigImage.map((url, index) => (
                  <img
                    key={index}
                    src={url}
                    alt={`Image ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            <div className="user-bidding_product-details__description-section">
              <div className="user-bidding_product-details__description">
                <div className="user-bidding_product-details__description-title">
                  Description
                </div>
                <div className="user-bidding_product-details__description-content">
                  {singleProductStore.product?.description}
                </div>
                <div className="user-bidding_product-details__description-title">
                  Title
                </div>
                <div className="user-bidding_product-details__description-content">
                  {singleProductStore.product?.name}
                </div>
                <div className="user-bidding_product-details__item-description">
                  <div className="user-bidding_product-details__item-description-blockOne">
                    <div className="user-bidding_product-details__description-title">
                      Condtition
                    </div>
                    <div className="user-bidding_product-details__description-content">
                      {singleProductStore.product?.condition}
                    </div>
                  </div>
                  <div className="user-bidding_product-details__item-description-blockTwo">
                    <div className="user-bidding_product-details__description-title">
                      Material
                    </div>
                    <div className="user-bidding_product-details__description-content">
                      {singleProductStore.product?.material}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="user-bidding_product-details__description-title">
                    Colour
                  </div>
                  <div className="user-bidding_product-details__description-content">
                    {/* {singleProductStore.product?.colour} */}
                    <input type="color" value={singleProductStore.product?.colour?.toString()} disabled />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="user-bidding__product-details__bidding-info-wrapper">
            <div className="user-bidding__product-details__bidding-info">
              <div className="user-bidding__product-details__bidding-info-item user-bidding__product-details__bidding-info-item--label">
                Current Bid
              </div>
              <div className="user-bidding__product-details__bidding-info-item user-bidding__product-details__bidding-info-item--amount">
                {(singleProductStore.loading) ? "loading.." : `£${MoneyFormat(singleProductStore.product?.highest_bid)}`}
              </div>

              <div className="user-bidding__product-details__bidding-info-item user-bidding__product-details__bidding-info-item--label">
                Reserve Price
              </div>

              <div className="user-bidding__product-details__bidding-info-item user-bidding__product-details__bidding-info-item--reserve">

                {(singleProductStore.loading) ? "loading.." : singleProductStore.product?.reserve_price
                  ? `£${MoneyFormat(singleProductStore.product?.reserve_price)}`
                  : "No reserve price"}

              </div>
              <div>
                <div className="user-bidding_product-details__description-title">
                  Rule
                </div>
                <div className="user-bidding_product-details__description-content">

                  {(singleProductStore.loading) ? "loading.." : singleProductStore.product?.rule
                    ? `£${singleProductStore.product?.rule}`
                    : "No rule specified"}

                </div>
              </div>

              {singleProductStore.loading ? "" : <div className="user-bidding__product-details__bidding-info__range">
                <span
                  className="user-bidding__product-details__bidding-info__range-item"
                  onClick={() => setAmountToBid(BidUtil.suggestHigherAmountBid(singleProductStore.product?.start_price, 10))}
                >£{MoneyFormat(BidUtil.suggestHigherAmountBid(singleProductStore.product?.start_price, 10))}
                </span>
                <span
                  className="user-bidding__product-details__bidding-info__range-item"
                  onClick={() => setAmountToBid(BidUtil.suggestHigherAmountBid(singleProductStore.product?.start_price, 100))}
                >
                  £{MoneyFormat(BidUtil.suggestHigherAmountBid(singleProductStore.product?.start_price, 100))}
                </span>
                <span
                  className="user-bidding__product-details__bidding-info__range-item"
                  onClick={() => setAmountToBid(BidUtil.suggestHigherAmountBid(singleProductStore.product?.start_price, 200))}
                >
                  £{MoneyFormat(BidUtil.suggestHigherAmountBid(singleProductStore.product?.start_price, 200))}
                </span>
              </div>}

              <div className="user-bidding__product-details__form">
                <input
                  type="checkbox"
                  name="auto_bid"
                  onChange={handleOptionalFormDataChange}
                  checked={optionalFormData.auto_bid}
                  id="auto_bid"
                  className=""
                />
                <label
                  htmlFor=""
                  className="user-bidding__product-details__auto-bid-label"
                >
                  AutoBid
                </label>
              </div>
              {optionalFormData.auto_bid && (
                <div className="user-bidding__product-details__twin-input">
                  <div className="user-bidding__product-details__twin-inputs">
                    <div>
                      <input
                        min={0}
                        type="number"
                        name="bid_increment_amount"
                        id="bid_increment_amount"
                        value={optionalFormData.bid_increment_amount}
                        onChange={handleOptionalFormDataChange}
                        className="user-bidding__product-details__twin-inputs-element"
                      />
                    </div>
                    <div>Increment amount</div>
                  </div>
                  <div className="user-bidding__product-details__twin-inputs">
                    <div>
                      <input
                        type="number"
                        min={0}
                        name="maximum_bid_amount"
                        id="maximum_bid_amount"
                        className="user-bidding__product-details__twin-inputs-element"
                        value={optionalFormData.maximum_bid_amount}
                        onChange={handleOptionalFormDataChange}
                      />
                    </div>
                    <div>Max. bid amount</div>
                  </div>
                </div>
              )}

              <div className="user-bidding__product-details__bidding-info__input">
                <input
                  type="number"
                  placeholder="Enter amount to bid"
                  name="amountToBid"
                  onChange={(e) => {
                    handleNumberFieldInputChange(e, setAmountToBid);
                  }}
                  value={amountToBid}
                  id=""
                  className="user-bidding__product-details__bidding-info__input-field"
                />
              </div>

              <button
                onClick={ConfirmBid}
                className="user-bidding__product-details__bidding-info__button"
              >
                Place a bid
              </button>

              <div className="user-bidding__product-details__bidding-info__label">
                <span>Pay with</span>
                <span>
                  <Icon icon="logos:mastercard" />
                </span>
                <span>
                  <Icon icon="logos:apple-pay" />
                </span>
                <span>
                  <Icon icon="logos:google-pay" />
                </span>
                <span>
                  <Icon
                    icon="cib:american-express"
                    style={{ color: "blue" }}
                  />
                </span>
                <span>
                  <Icon icon="logos:visaelectron" />
                </span>
              </div>
              <div className="user-bidding__product-details__bidding-info__protection">
                Martzync Buyer protection
              </div>
              <div className="user-bidding__product-details__bidding-info__safety">
                Your payment is safe
              </div>

              <div className="user-bidding__product-details__bidding-info__verified">
                <Icon
                  icon="solar:user-check-broken"
                  className="user-bidding__product-details__bidding-info__verified-icon"
                />
                <span className="user-bidding__product-details__bidding-info__verified-text">
                  <span>All sellers are verified</span>
                </span>
              </div>
            </div>
            <div className="user-bidding__product-details__bidding-info__question">
              <div className="user-bidding__product-details__bidding-info__question-title">
                Any questions?
              </div>
              <div className="user-bidding__product-details__bidding-info__question-description">
                <Icon
                  icon="ri:customer-service-2-line"
                  className="user-bidding__product-details__bidding-info__question-icon"
                />
                {"  "}
                <span className="user-bidding__product-details__bidding-info__question-text">
                  Chat our online customer service or connect with us via
                </span>
              </div>
              <div className="user-bidding__product-details__bidding-info__question-social">
                <Icon
                  icon="logos:facebook"
                  className="user-bidding__product-details__bidding-info__question-social-icon"
                />
                <Icon
                  icon="skill-icons:instagram"
                  className="user-bidding__product-details__bidding-info__question-social-icon"
                />
                <Icon
                  icon="pajamas:twitter"
                  className="user-bidding__product-details__bidding-info__question-social-icon"
                />
              </div>
            </div>
          </div>
          <Modal
            isOpen={confirmBid}
            onRequestClose={() => setConfirmBid(false)}
            contentLabel="Confirm Bid"
            className="user-bidding__product-details__confirm-bid-section"
            style={{
              overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)" },
              content: {
                maxWidth: "963px",
                width: "100%",
                margin: "auto",
                padding: "20px",
                border: "none",
                outline: "none",
                fontSize: "17px",
                fontFamily: "Inter",
                background: "#fff",
              },
            }}
          >
            <div className="user-bidding__confirm-bid">
              <div className="user-bidding__product-details__confirm-bid-heading">
                Just One Step Away from Claiming It
              </div>
              <div className="user-bidding__product-details__confirm-bid-section__amount">
                £{MoneyFormat(amountToBid)}
              </div>
              <div className="user-bidding__product-details__confirm-bid-section__note">
                Please note: All bids are binding. By being the highest bidder,
                you commit to purchasing the item.
              </div>
              {MakeBidStore.loading ? (
                <div className="site-loading">
                  <DotLoader
                    size={30}
                    color="#0078D9"
                  />
                </div>
              ) : (
                <>
                  <button
                    onClick={() => {
                      if (!getToken("authToken")) return toast.error("Login to place bid");
                      if (optionalFormData.auto_bid) {
                        dispatch(
                          MakeBid({
                            slug: singleProductStore.product!.slug,
                            current_bid: amountToBid,
                            ...optionalFormData,
                            auto_bid:
                              optionalFormData.auto_bid === true ? 1 : 0,
                          })
                        );
                      } else {
                        dispatch(
                          MakeBid({
                            slug: singleProductStore.product!.slug,
                            current_bid: amountToBid,
                            bid_increment_amount: "",
                            maximum_bid_amount: "",
                            auto_bid: 0,
                          })
                        );
                      }
                    }}
                    className="user-bidding__product-details__confirm-bid-section__button"
                  >
                    Place a bid
                  </button>
                  <button
                    onClick={() => setConfirmBid(false)}
                    className="user-bidding__product-details__confirm-bid-section__button-cancel"
                  >
                    Cancel
                  </button>
                </>
              )}
              {MakeBidStore.errors?.auto_bid?.length > 0 &&
                MakeBidStore.errors.auto_bid.map((v: string, index) => (
                  <p key={index} className="register_error">{v}</p>
                ))}
              {MakeBidStore.errors?.current_bid?.length > 0 &&
                MakeBidStore.errors.current_bid.map((v: string, index) => (
                  <p key={index} className="register_error">{v}</p>
                ))}
              {MakeBidStore.errors?.bid_increment_amount?.length > 0 &&
                MakeBidStore.errors.bid_increment_amount.map((v: string, index) => (
                  <p key={index} className="register_error">{v}</p>
                ))}

              {MakeBidStore.errors?.maximum_bid_amount?.length > 0 &&
                MakeBidStore.errors.maximum_bid_amount.map((v: string, index) => (
                  <p key={index} className="register_error">{v}</p>
                ))}
            </div>
          </Modal>
          {/* till here */}
        </div>
      </div>
    </div>
  );
};

export default BiddingProductDetails;

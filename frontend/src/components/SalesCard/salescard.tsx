import image352 from "@/assets/images/test2/image 352.png";
import Rating from "@/components/Rating/Rating";
import { Auction_BiddingType } from "@/interfaces/bidding";
import { GiftCardType } from "@/interfaces/giftcard";
import { ProductType } from "@/interfaces/products";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { Icon } from "@iconify/react/dist/iconify.js";
import moment from "moment";
import React from "react";
import { useNavigate } from "react-router-dom";
import "./salescard.css";
import LazyImage from "../ImageLazyLoader/ImageLazyLoader";
import { correctImgPath } from "@/utils/correctImagePath";
import { useAddToCart } from "@/states/cart";
interface salecard {
  toggleTab?: (param: boolean) => void;
  productData?: ProductType;
  BiddingProductData?: Auction_BiddingType;
  bidding?: boolean;
  giftcardData?: GiftCardType;
}

const SaleCard: React.FC<salecard> = ({
  productData,
  BiddingProductData,
  giftcardData,
}) => {
  const navigate = useNavigate();
  const { mutate: addToCart, isPending } = useAddToCart();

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
  const GoToPostDetailPage = (slug: string | number) => {
    if (productData) return navigate(`/product/${slug}`);
    else if (BiddingProductData) return navigate(`/bidding/${slug}`);
    else if (giftcardData) return navigate(`/gift-cards/${slug}`);
  };

  if (productData) {
    const AddItemToCart = () => {
      addToCart({
        product: productData?.slug as string,
        quantity: 1,
        currency: productData.currency,
        is_global: productData.is_global || false,
      });
    };

    return (
      <div className="sale-card">
        <div
          className="sale-card__image-container"
          onClick={() => GoToPostDetailPage(productData.slug)}
        >
          <LazyImage
            className="sale-card__image"
            src={correctImgPath(productData?.image?.[0]?.url) || ""}
            alt={productData?.image?.[0]?.name || ""}
          />
        </div>
        <div
          className={`sale-card__content ${
            productData?.brand ? "" : "sales-card__no-brand_mt"
          }`}
        >
          <div onClick={() => GoToPostDetailPage(productData.slug)}>
            <p className="sale-card__brand">{productData?.brand}</p>

            <p className={`sale-card__title `}>
              {productData?.name?.slice(0, 30)}
            </p>

            <Rating number={Number(productData?.rating || 0)} />
          </div>
          <div className="sale-card__pricing">
            <div className="sale-card__price">
              <span>
                {getCurrencySymbolByCountryCode(productData?.currency)}
              </span>
              <span>{MoneyFormat(productData.price)}</span>
            </div>

            {/* <div className="sale-card__rrp">
              <span>
                RRP:{" "}
                <Icon
                  className="sale-card__price-symbol"
                  icon="uil:pound"
                />
                29.00
              </span>
            </div> */}
            <button
              className="sale-card__shopping-cart"
              onClick={AddItemToCart}
              disabled={isPending}
            >
              <Icon icon="game-icons:shopping-cart" />
            </button>
          </div>
        </div>
      </div>
    );
  } else if (BiddingProductData)
    return (
      <div
        className="sale-card sale-card-bid"
        onClick={() => GoToPostDetailPage(BiddingProductData.slug)}
      >
        <div className="sale-card__image-container">
          <img
            src={correctImgPath(BiddingProductData?.images[0]?.url) || ""}
            alt={""}
            className="sale-card__image"
          />
        </div>
        <div className="sale-card__content">
          <p className="sale-card__brand">
            {BiddingProductData?.brand_name || BiddingProductData?.name}
          </p>

          <div className="sale-card__pricing">
            <div className="sale-card__price">
              <span>£</span>
              <span>{MoneyFormat(BiddingProductData?.highest_bid)}</span>

              <span className="sale-card__bid-price">(Current Bid)</span>
            </div>
          </div>
          {BiddingProductData?.end_time && (
            <span className="sale-card__bid-day-left">
              {checkBidEndTime(BiddingProductData?.end_time)}{" "}
            </span>
          )}
        </div>
      </div>
    );
  else if (giftcardData)
    return (
      <div
        className="sale-card"
        onClick={() => GoToPostDetailPage(giftcardData.id)}
      >
        <div className="sale-card__image-container">
          <img
            src={giftcardData?.occasion?.image || image352}
            alt={""}
            className="sale-card__image"
          />
        </div>
        <div className="sale-card__content">
          <p className="sale-card__title">{giftcardData.name}</p>

          <Rating number={Number(giftcardData?.rating || 0)} />
          <div className="sale-card__pricing">
            <div className="sale-card__price">
              <span>
                {getCurrencySymbolByCountryCode(giftcardData?.currency)}
              </span>
              <span>{MoneyFormat(giftcardData?.amount)}</span>
            </div>
          </div>
        </div>
      </div>
    );
};

export default SaleCard;

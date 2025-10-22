import React, { useRef } from "react";
import "./SectionComponent.css";
import { ProductSectionType, ProductType } from "@/interfaces/products";
import { Icon } from "@iconify/react/dist/iconify.js";
import { DotLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import { GiftCardType } from "@/interfaces/giftcard";
import giftcard from "@/assets/images/test2/image 395.png";
import { Auction_BiddingType } from "@/interfaces/bidding";
import LazyImage from "../ImageLazyLoader/ImageLazyLoader";
import { correctImgPath } from "@/utils/correctImagePath";
const ProductSection: React.FC<ProductSectionType> = ({
  sectionTitle,
  products,
  customClass,
  loading,
  bidding,
  giftcards,
}) => {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const GoToProductDetailPage = (slug: string | number) => {
    navigate(`/product/${slug}`);
  };
  const GoToGiftcardDetailPage = (id: string | number) => {
    if (giftcard) return navigate(`/gift-cards/${id}`);
  };
  const GoToBiddingDetailPage = (id: string | number) => {
    if (giftcard) return navigate(`/bidding/${id}`);
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (products)
    return (
      <div className={`home-product-section ${customClass}`}>
        <div
          className="home-product-section__button home-product-section__button--left"
          onClick={() => scroll("left")}
        >
          <Icon icon="fa:angle-left" />
        </div>
        <div
          className="home-product-section__button home-product-section__button--right"
          onClick={() => scroll("right")}
        >
          <Icon icon="fa:angle-right" />
        </div>
        <div className="home-product-section__slide-section">
          <div className="home-product-section__heading">{sectionTitle}</div>
          <div
            className="home-product-section__slider"
            ref={scrollContainerRef}
          >
            {loading && products.length === 0 ? (
              <div className="site-loading">
                <DotLoader size={30} color="var(--mid_dark-gray)" />
              </div>
            ) : (
              products.map((v: ProductType, index) => (
                <LazyImage
                  key={index}
                  src={correctImgPath(v?.image[0]?.url) || ""}
                  alt={v?.image[0]?.name || ""}
                  onClick={() => GoToProductDetailPage(v.slug)}
                  className="home-product-section__slider-image"
                />
              ))
            )}
          </div>
        </div>
      </div>
    );
  if (giftcards)
    return (
      <div className={`home-product-section ${customClass}`}>
        <div
          className="home-product-section__button home-product-section__button--left"
          onClick={() => scroll("left")}
        >
          <Icon icon="fa:angle-left" />
        </div>
        <div
          className="home-product-section__button home-product-section__button--right"
          onClick={() => scroll("right")}
        >
          <Icon icon="fa:angle-right" />
        </div>
        <div className="home-product-section__slide-section">
          <div className="home-product-section__heading">{sectionTitle}</div>
          <div
            className="home-product-section__slider"
            ref={scrollContainerRef}
          >
            {loading && giftcards.length === 0 ? (
              <div className="site-loading">
                <DotLoader size={30} color="var(--mid_dark-gray)" />
              </div>
            ) : (
              giftcards.map((v: GiftCardType, index) => (
                <LazyImage
                  src={correctImgPath(v?.occassion?.image) || ""}
                  alt={v?.name || ""}
                  key={index}
                  onClick={() => GoToGiftcardDetailPage(v.id)}
                  className="home-product-section__slider-image"
                />
              ))
            )}
          </div>
        </div>
      </div>
    );
  if (bidding)
    return (
      <div className={`home-product-section ${customClass}`}>
        <div
          className="home-product-section__button home-product-section__button--left"
          onClick={() => scroll("left")}
        >
          <Icon icon="fa:angle-left" />
        </div>
        <div
          className="home-product-section__button home-product-section__button--right"
          onClick={() => scroll("right")}
        >
          <Icon icon="fa:angle-right" />
        </div>
        <div className="home-product-section__slide-section">
          <div className="home-product-section__heading">{sectionTitle}</div>
          <div
            className="home-product-section__slider"
            ref={scrollContainerRef}
          >
            {loading && bidding.length === 0 ? (
              <div className="site-loading">
                <DotLoader size={30} color="var(--mid_dark-gray)" />
              </div>
            ) : (
              bidding.map((v: Auction_BiddingType, index) => (
                <LazyImage
                  key={index}
                  src={
                    v?.images && v?.images[0]?.url
                      ? correctImgPath(v?.images[0]?.url)
                      : ""
                  }
                  alt={v?.images[0]?.name}
                  onClick={() => GoToBiddingDetailPage(v.slug)}
                  className="home-product-section__slider-image"
                />
              ))
            )}
          </div>
        </div>
      </div>
    );
};

export default ProductSection;

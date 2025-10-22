import Rating from "@/components/Rating/Rating";
import { productImageType, ProductType } from "@/interfaces/products";
import { useAppDispatch } from "@/store/hook";
import { Icon } from "@iconify/react/dist/iconify.js";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Review from "@/components/Review/Review";
import { reviewType } from "@/interfaces/review";
import { storefrontType } from "@/interfaces/storefront";
import { decodedAuthToken } from "@/store/helpers/authToken";
import { StoreUserBrowsingHistory } from "@/store/slices/auth";
import { correctImgPath } from "@/utils/correctImagePath";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import toast from "react-hot-toast";
import ProductSection from "../SectionComponent/SectionComponent";
import { FaAngleRight } from "react-icons/fa";
import kpay from "@/assets/images/Vector.png";
import "./ProductDetails.css";
import { useAddToCart } from "@/states/cart";
import { alphabets, features } from "@/constants/product";
import {
  useGetAlsoBought,
  useGetProduct,
  useGetProductReviews,
} from "@/states/products";
import { DotLoader } from "react-spinners";

const ProductDetails: React.FC = () => {
  const params = useParams<{ slug: string }>();

  const { mutate: addToCart, isPending } = useAddToCart();
  const { data: product, isLoading } = useGetProduct(params.slug || "");
  const { data: productReview } = useGetProductReviews({
    slug: params.slug || "",
  });
  const { data: alsoBought } = useGetAlsoBought(params.slug || "");

  const [variation, setVariation] = useState<number | null>(null);
  const [bigImage, setBigImage] = useState<string>("");
  const dispatch = useAppDispatch();
  const refProduct = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();
  const SelectImageToDisplay = (url: string | undefined) => {
    if (url) setBigImage(url);
  };

  useEffect(() => {
    if (product) {
      if (decodedAuthToken()?.usertype === "user")
        dispatch(StoreUserBrowsingHistory((product as ProductType).id));
    }
    return () => {};
  }, [dispatch, decodedAuthToken()?.usertype, product]);

  useEffect(() => {
    if (refProduct && refProduct.current) {
      refProduct.current?.scrollIntoView({ behavior: "instant" });
    }
    return () => {};
  }, [refProduct]);

  const addItemToCart = (redirect = false) => {
    if (!product) return;
    let reqObject: {
      product: string;
      quantity: number;
      currency: string;
      is_global: boolean;
      variation?: string;
    } = {
      product: product?.slug,
      quantity: 1,
      currency: product?.currency,
      is_global: product?.is_global || false,
    };

    if (variation) {
      reqObject = {
        ...reqObject,
        variation: product?.variations[variation].slug,
      };
    }
    addToCart(reqObject, {
      onSuccess: () => {
        if (redirect) {
          navigate("/checkout");
        }
      },
    });
  };

  const visitStore = () => {
    if (product?.storefronts && product?.storefronts.length > 0) {
      window.open(
        (product?.storefronts[0] as unknown as storefrontType).store_link,
        "_blank"
      );
    } else {
      toast.error("No storefront attached, Platform Product");
    }
  };

  const SelectVariation = (index: number) => {
    if (index === variation) {
      setVariation(null);
    } else {
      setVariation(index);
    }
  };

  if (isLoading)
    return (
      <div className=" site-intial-loading">
        <DotLoader size={30} color="var(--mid_dark-gray)" />
      </div>
    );

  return (
    <div className="product-details" ref={refProduct}>
      <div className=" product-details__first-section">
        <div className="product-details__main">
          <div className=" product-details__main-section_1">
            <div className="product-details__images">
              <div className="product-details__thumbnails">
                {product?.image &&
                  product?.image?.length > 0 &&
                  product?.image.map((v: productImageType, index) => (
                    <img
                      key={index}
                      src={correctImgPath(v.url)}
                      alt={v.name}
                      onClick={() => {
                        SelectImageToDisplay(correctImgPath(v.url));
                      }}
                    />
                  ))}
              </div>
              <div className="product-details__big-image">
                <img
                  src={
                    bigImage ||
                    correctImgPath((product?.image[0] as productImageType)?.url)
                  }
                  alt=""
                />
              </div>
            </div>
            <div className="product-details__description product-details__description--lg">
              <div className="product-details__description-title">
                Product Description
              </div>
              <div className="product-details__description-content">
                {product?.description}
              </div>
            </div>
          </div>
          <div className="product-details__info">
            <div className="product-details__info__parent-section">
              <div className="product-details__info__section-one">
                <p className="product-details__store-link" onClick={visitStore}>
                  Visit the store
                </p>
                {product?.brand && (
                  <p className="product-details__store-cloth-name">
                    {product?.brand}
                  </p>
                )}
                <div className="product-details__title">{product?.name}</div>
                <div className="product-details__rating">
                  <Rating number={Number(product?.rating)} />
                  <span className="product-details__rating-figure">
                    {" "}
                    {product?.rating} ratings
                  </span>
                </div>
                <div className="product-details__price">
                  <span>
                    {getCurrencySymbolByCountryCode(product?.currency)}
                  </span>
                  <span>{MoneyFormat(product?.price || "")}</span>
                </div>
              </div>
              {product?.variations && product?.variations.length > 0 && (
                <div className="product-details__variations">
                  <div className="product-details__variations-label">
                    Variations
                  </div>
                  <div className="product-details__variations-options">
                    {product?.variations.map((_, index) => (
                      <span
                        key={index}
                        className={`product-details__variations-option ${
                          index === variation
                            ? "product-details__variations-option--active"
                            : ""
                        }`}
                        onClick={() => SelectVariation(index)}
                      >
                        {alphabets[index]}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="product-details__info__section-two">
                <div className="product-details__color">
                  <div className="product-details__color-label">Color</div>
                  <div className="product-details__color-options">
                    <span
                      className="product-details__color-option product-details__color-option--active"
                      style={{
                        backgroundColor:
                          variation !== null
                            ? product?.variations[variation].color
                            : product?.colour,
                      }}
                    ></span>
                  </div>
                </div>
                <div>
                  <div className="product-details__size-label">Size</div>
                  <div className="product-details__sizes">
                    {product?.variations && product?.variations.length > 0 ? (
                      ["S", "M", "L", "XL", "XXL"].map(
                        (text: string, index) => (
                          <span
                            key={index}
                            className={`product-details__size ${
                              variation !== null &&
                              product?.variations[
                                variation
                              ]?.size.toUpperCase() === text
                                ? "product-details__size--active"
                                : variation === null &&
                                  product?.size?.toUpperCase() === text
                                ? "product-details__size--active"
                                : ""
                            }`}
                          >
                            {text}
                          </span>
                        )
                      )
                    ) : (
                      <span
                        className={`product-details__size product-details__size--active`}
                      >
                        {product?.size?.toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="product-details__description product-details__description--sm">
              <div className="product-details__description-title">
                Product Description
              </div>
              <div className="product-details__description-content">
                {product?.description}
              </div>
            </div>
            <div className="product-details__quantity">
              <div className="product-details__quantity_title">
                Available Quantity:{" "}
              </div>
              <div className="product-details__quantity_value">
                {variation !== null
                  ? product?.variations[variation].stock_quantity
                  : product?.qty}
              </div>
            </div>
            <div className="product-details__actions">
              <div>
                <button
                  disabled={isPending}
                  className="product-details__buy-button"
                  onClick={() => addItemToCart(true)}
                >
                  Buy Now
                </button>
              </div>
              <div>
                <button
                  disabled={isPending}
                  className="product-details__basket-button"
                  onClick={() => addItemToCart()}
                >
                  Add to Basket
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="product-details__features">
          {features.map((feature, index) => (
            <div className="product-details__feature" key={index}>
              <div className="details__feature__top">
                <Icon
                  height={50}
                  width={50}
                  icon={feature.icon}
                  className="product-details__feature-icon"
                />
                <span
                  className="product-details__feature-text"
                  onClick={() => {
                    if (feature.link) navigate(feature.link);
                  }}
                >
                  {feature.text}
                </span>
                {feature.link && (
                  <span>
                    <FaAngleRight color="var(--light--navyblue)" size={17} />
                  </span>
                )}
              </div>
              {feature.p ? (
                <p className="product-details__feature-p">{feature.p}</p>
              ) : (
                <div className="product-details__payment-methods">
                  <span className="product-details__payment-method">
                    <Icon icon="logos:mastercard" />
                  </span>
                  <span className="product-details__payment-method">
                    <Icon icon="logos:visaelectron" />
                  </span>
                  <span className="product-details__payment-method product-details__payment-method--amex">
                    <Icon
                      icon="cib:american-express"
                      style={{ color: "#006FCF" }}
                    />
                  </span>
                  <span className="product-details__payment-method">
                    <Icon icon="logos:google-pay" />
                  </span>
                  <span className="product-details__payment-method">
                    <Icon icon="logos:apple-pay" />
                  </span>
                  <span className="product-details__payment-method">
                    <img src={kpay} alt="" />
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {productReview?.reviews?.data.length > 0 ? (
        <div className="product-details__reviews-section__container">
          <h3 className="product-details__reviews-section__container__header">
            Reviews
          </h3>
          {productReview?.reviews?.data.map(
            (review: reviewType, index: number) => (
              <Review key={index} review={review} />
            )
          )}
        </div>
      ) : (
        <div className="not-available">
          No review available for this product
        </div>
      )}
      <ProductFeatureComponent />
      <div className="product-details__people-also-bought">
        {alsoBought?.data?.also_bought?.length > 0 &&
          alsoBought.loading !== true && (
            <ProductSection
              sectionTitle={"People also Bought"}
              products={alsoBought.data.also_bought}
              loading={alsoBought.loading}
            />
          )}
      </div>
    </div>
  );
};

export default ProductDetails;

export const ProductFeatureComponent = () => {
  const navigate = useNavigate();

  return (
    <div className="product-details__features product-details__features--sm">
      {features.map((feature, index) => (
        <div className="product-details__feature" key={index}>
          <div className="details__feature__top">
            <Icon
              height={50}
              width={50}
              icon={feature.icon}
              className="product-details__feature-icon"
            />
            <span
              className="product-details__feature-text"
              onClick={() => {
                if (feature.link) navigate(feature.link);
              }}
            >
              {feature.text}
            </span>
            {feature.link && (
              <span className="product-details__feature-text__icon">
                <FaAngleRight color="var(--light--navyblue)" size={17} />
              </span>
            )}
          </div>
          {feature.p ? (
            <p className="product-details__feature-p">{feature.p}</p>
          ) : (
            <div className="product-details__payment-methods">
              <span className="product-details__payment-method">
                <Icon icon="logos:mastercard" />
              </span>
              <span className="product-details__payment-method">
                <Icon icon="logos:visaelectron" />
              </span>
              <span className="product-details__payment-method product-details__payment-method--amex">
                <Icon
                  icon="cib:american-express"
                  style={{ color: "#006FCF" }}
                />
              </span>
              <span className="product-details__payment-method">
                <Icon icon="logos:google-pay" />
              </span>
              <span className="product-details__payment-method">
                <Icon icon="logos:apple-pay" />
              </span>
              <span className="product-details__payment-method">
                <img src={kpay} alt="" />
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

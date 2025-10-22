import SaleCard from "@/components/SalesCard/salescard";
import { useAppDispatch } from "@/store/hook";
import {
  FilterGiftcardByOccasion,
  FilterGiftcardByPrice,
} from "@/store/slices/giftcard";
import { DotLoader } from "react-spinners";
import "./GiftCardLandingPageProductDisplay.css";
import GiftcardProductDisplayEmpty from "./GiftcardProductDisplayEmpty/GiftcardProductDisplayEmpty";
import { useGetGiftcards, useGetOccasions } from "@/states/giftcard";
import { useState } from "react";
import ProductPagination from "../ProductPagination/ProductPagination";

const priceRange = [
  { text: "Up to £20", min: 0, max: 20 },
  { text: "£20 to £50", min: 20, max: 50 },
  { text: "£50 to £100", min: 50, max: 100 },
  { text: "£100 to £200", min: 100, max: 200 },
  { text: "£200 & above", min: 200, max: null },
];

function GiftCardLandingPageProductDisplay(): JSX.Element {
  const [page, setpage] = useState(1);
  const { data: giftcards, isLoading: loading } = useGetGiftcards({ page });
  const { data: occasions, isLoading: loadingOccasions } = useGetOccasions();
  const dispatch = useAppDispatch();
  const FilterByPrice = (min: number, max: number | null) => {
    dispatch(FilterGiftcardByPrice({ min, max }));
  };
  const FilterByOccasion = (occasion: string) => {
    dispatch(FilterGiftcardByOccasion({ occasion }));
  };

  return (
    <>
      <div className="giftcard-landing-page-product-display">
        {/* Filters Section */}
        <div className="giftcard-landing-page-product-display__filters">
          <div className="giftcard-landing-page-product-display__header">
            Gift cards & Gift Vouchers
          </div>
          {/* Category Filters */}
          <div className="giftcard-landing-page-product-display__categories">
            <div className="giftcard-landing-page-product-display__title">
              Price
            </div>
            <div className="giftcard-landing-page-product-display__category-list">
              {priceRange.map((value, index) => (
                <div
                  key={index}
                  className="giftcard-landing-page-product-display__category-item"
                >
                  <span
                    className="giftcard-landing-page-product-display__label"
                    onClick={() => FilterByPrice(value.min, value.max)}
                  >
                    {value.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Sub-Category Filters */}
          <div className="giftcard-landing-page-product-display__subcategories">
            <div className="giftcard-landing-page-product-display__title">
              Occasion
            </div>
            <div className="giftcard-landing-page-product-display__subcategory-list">
              {loadingOccasions ? (
                <div className="site-loading">
                  <DotLoader size={30} color="var(--mid_dark-gray)" />
                </div>
              ) : occasions && occasions?.length > 0 ? (
                occasions?.map(({ occasion }, index) => (
                  <div
                    key={index}
                    className="giftcard-landing-page-product-display__subcategory-item"
                  >
                    <input
                      type="radio"
                      name="occasion"
                      value={occasion}
                      onChange={(e) => FilterByOccasion(e.target.value)}
                      className="giftcard-landing-page-product-display__checkbox"
                    />{" "}
                    <span className="giftcard-landing-page-product-display__label">
                      {occasion}
                    </span>
                  </div>
                ))
              ) : (
                <div className="giftcard-landing-page-product-display__no-results">
                  No Occasion data found.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search Results Section */}

        {loading ? (
          <div className="site-loading">
            <DotLoader size={30} color="var(--mid_dark-gray)" />
          </div>
        ) : giftcards?.data && giftcards?.data.length > 0 ? (
          <div className="giftcard-landing-page-product-display__results">
            {giftcards?.data.map((giftcard, index) => (
              <SaleCard key={index} giftcardData={giftcard} />
            ))}
          </div>
        ) : (
          <GiftcardProductDisplayEmpty />
        )}
      </div>
      {giftcards && (
        <ProductPagination
          {...giftcards}
          onPageChange={(page) => setpage(page)}
        />
      )}
    </>
  );
}

export default GiftCardLandingPageProductDisplay;

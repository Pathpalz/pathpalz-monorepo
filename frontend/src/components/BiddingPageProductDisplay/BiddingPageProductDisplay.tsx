import image289 from "@/assets/images/image 289.png";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import SaleCarousel from "../SalesCarousel/SalesCarousel";
import "./BiddingPageProductDisplay.css";
import { useEffect } from "react";
import { Bidding_GetProducts } from "@/store/slices/bidding";

function BiddingPageProductDisplay() {
  const biddingStore = useAppSelector((store) => store.bidding.allProducts);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!location.search) {
      dispatch(Bidding_GetProducts({}));

    }
    return () => { };
  }, []);

  return (
    <>
      <div className="bidding-page__sales-container">
        <div className="bidding-page__sales-container-left">
          <img
            src={image289}
            className="bidding-page__sales-container-left-img"
            alt=""
          />
          <div className="bidding-page__sales-container-left-content">
            Explore This Week's Most Popular Bids
          </div>
        </div>

        <div className=" bidding-page__sales-container-right">


          {biddingStore.products?.data?.length > 0 && (
            <SaleCarousel
              biddingProducts={biddingStore.products.data}
            />
          )}



          {biddingStore.products?.data?.length > 0 && (
            <SaleCarousel
              biddingProducts={biddingStore.products.data}
            />
          )}
        </div>
      </div>
      <div className="bidding-page__sales-second-section">
        {biddingStore.products?.data?.length > 0 && (
          <SaleCarousel
            biddingProducts={biddingStore.products.data}
          />
        )}
      </div>
    </>
  );
}
export default BiddingPageProductDisplay;

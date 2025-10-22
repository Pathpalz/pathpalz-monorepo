import ProductDisplayEmpty from "@/components/LandingPageProductDisplay/ProductDisplayEmpty/ProductDisplayEmpty";
import SaleCard from "@/components/SalesCard/salescard";
import { Auction_BiddingType } from "@/interfaces/bidding";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { BiddingSearchAction } from "@/store/slices/bidding";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DotLoader } from "react-spinners";
import "./SearchResultBidding.css";

function SearchResultBidding() {
  const filterKeys = ['min_price', 'max_price', 'closing_date', 'condition', 'category','search'];
  const biddingStore = useAppSelector((store) => store.bidding.searchResult);
  const dispatch = useAppDispatch();
  const location = useLocation();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const filters: Record<string, string> = {};
    filterKeys.forEach((key) => {
      const value = searchParams.get(key);
      if (value) {
        filters[key] = value;
      }
    });



    if (Object.keys(filters).length > 0) {
      dispatch(BiddingSearchAction(filters));
    }
  }, [location.search]);

  if (biddingStore.loading && biddingStore.products?.data?.length === 0)
    return (
      <div className=" site-intial-loading">
        <DotLoader
          size={30}
          color="var(--mid_dark-gray)"
        />
      </div>

    );
  else if (biddingStore.products?.data?.length > 0)
    return (
      <div className="LandingPageProductDisplay__sales">
        {biddingStore.products.data.map((data: Auction_BiddingType, index) => (
          <SaleCard BiddingProductData={data} key={index} />
        ))}
      </div>
    );
  else return <ProductDisplayEmpty title="No auction found"/>;
}
export default SearchResultBidding;
// productStore.loading && biddingStore.products?.data?.length === 0
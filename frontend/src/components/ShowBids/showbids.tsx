import image1 from "@/assets/images/test2/Mask group.png";
import image2 from "@/assets/images/test2/image 327.png";
import image3 from "@/assets/images/test2/image 328.png";
import image4 from "@/assets/images/test2/image 329.png";
import image5 from "@/assets/images/test2/image 330.png";
import image6 from "@/assets/images/test2/image 331.png";
import PopularCategory from "@/components/PopularCategory/PopularCategory";
import { Auction_BiddingType, BidHistoryType } from "@/interfaces/bidding";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { selectFilteredBids } from "@/store/selectors/bids";
import {
  // AutoIncrementBid,
  FilterBidHistory,
  GetBidHistory,
} from "@/store/slices/bidding";
import { correctImgPath } from "@/utils/correctImagePath";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { Icon } from "@iconify/react/dist/iconify.js";
import React, { useEffect, useState } from "react";
import { BiTrashAlt } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import { DotLoader } from "react-spinners";
import UserBidsEmpty from "./UserBidsEmpty/UserBidsEmpty";
import { decodedAuthToken } from "@/store/helpers/authToken";
import { ScrollToPageTop } from "@/utils/scrollToTop";
import ProductPagination from "../ProductPagination/ProductPagination";
import "./showbids.css";
import "@/pages/bidding/bidding.css";
import LiveBid from "./Modals/LiveBid/LiveBid";
import TopUpBid from "./Modals/TopUpBid/TopUpBid";
import { useAddToCart } from "@/states/cart";
// // Define the type for each bid item
// const history = [
//   historyImg,
//   shoe1,
//   shoe2,
//   historyImg,
//   qw,
//   qw,
//   historyImg,
//   qw,
//   qw,
//   historyImg,
// ];
// const bags = [bag1, bag2, bag3];

function Showbids() {
  const dispatch = useAppDispatch();
  const { mutate: addToCart } = useAddToCart();
  const navigate = useNavigate();
  const BidHistory = useAppSelector(selectFilteredBids);

  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [selectedRows, setSelectedRows] = useState<(string | number)[]>([]);
  const [filters, setFilters] = useState<string[]>([]);
  const [search, setSearch] = useState<string>("");
  const [isBidModalOpen, setIsBidModalOpen] = useState(false);
  const [isTopupBidOpen, setIsTopupBidOpen] = useState(false);

  useEffect(() => {
    if (decodedAuthToken()?.usertype === "user") dispatch(GetBidHistory({}));
    ScrollToPageTop();
    return () => {};
  }, [dispatch, decodedAuthToken()?.usertype]);

  const handleSelectAllChange = () => {
    if (selectAll) {
      setSelectedRows([]);
    } else {
      setSelectedRows(
        BidHistory.data.data.map((item: Auction_BiddingType) => item.slug)
      );
    }
    setSelectAll(!selectAll);
  };

  const handleRowCheckboxChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    slug: string
  ) => {
    if (e.target.checked) {
      setSelectedRows((prev) => [...prev, slug]);
    } else {
      setSelectedRows((prev) => prev.filter((rowId) => rowId !== slug));
    }
  };
  const SubmitSearch = () => {
    const trimmedSearch = search.trim();
    if (!trimmedSearch) return;
    dispatch(GetBidHistory({ search: trimmedSearch }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;

    // Update filters state
    const updatedFilters = checked
      ? [...filters, value] // Add the checked filter
      : filters.filter((filter) => filter !== value); // Remove the unchecked filter

    setFilters(updatedFilters); // Update the local state
    dispatch(FilterBidHistory(updatedFilters.join(","))); // Dispatch the updated filters to Redux
  };
  const OpenBidModal = () => {
    setIsBidModalOpen(true);
  };
  const OpenBidTopUpModal = () => {
    setIsTopupBidOpen(true);
  };

  return (
    <div className="showbids">
      {/* Header Section */}
      <div className="showbids__header">
        <div>
          <div className="showbids__title">Bids</div>
          <div className="user-bidding_product-details__back-button">
            <span className="user-bidding_product-details__arrow-wrap">
              <Icon icon="fa:angle-left" height={17} width={17} />
            </span>

            <span onClick={() => navigate("/bidding")}>
              Back to bidding Page
            </span>
          </div>
        </div>
        <div className="showbids__search">
          <div className="showbids__search-child">
            <div className="showbids__search-box">
              <Icon icon="mdi:magnify" />
              <input
                type="text"
                className="showbids__search-input"
                placeholder="Search all bids"
                onChange={(v) => setSearch(v.target.value)}
              />
            </div>
            <button className="showbids__search-button" onClick={SubmitSearch}>
              Search Bid
            </button>
          </div>
          <div className="showbids__search__child-bottom">
            <button onClick={OpenBidTopUpModal}>Top-up Bids</button>{" "}
            <button>
              <BiTrashAlt /> Delete Bid
            </button>
          </div>
        </div>
      </div>

      {/* Body Section */}
      <div className="showbids__body">
        {/* Filters */}

        <div className="showbids__filters">
          <div className="showbids__filter-title">Bid status</div>
          {["All", "Active", "Closed", "Won", "Lost", "Paid"].map(
            (status, index) => (
              <div className="showbids__filter-option" key={index}>
                <input
                  type="checkbox"
                  value={status}
                  className="showbids__filter-checkbox"
                  onChange={handleCheckboxChange}
                />
                <span className="showbids__filter-label">{status}</span>
              </div>
            )
          )}
        </div>

        {/* Table Section */}
        <div className="showbids__table">
          {BidHistory.loading && BidHistory.data.data.length === 0 ? (
            <div className="site-loading">
              <DotLoader size={30} color="var(--mid_dark-gray)" />
            </div>
          ) : BidHistory.data.data.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      checked={selectAll}
                      onChange={handleSelectAllChange}
                    />
                  </th>
                  <th></th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Condition</th>
                  <th>Bid Placed</th>

                  <th>Live</th>
                  <th>Payment/Checkout</th>
                </tr>
              </thead>
              <tbody>
                {BidHistory.data.data
                  // .filter((value: BidHistoryType) => value.auction !== null)
                  .map((value: BidHistoryType, index: number) => (
                    <tr key={index}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedRows.includes(value.slug)}
                          onChange={(e) =>
                            handleRowCheckboxChange(e, value.slug)
                          }
                        />
                      </td>
                      <td>
                        <img
                          src={correctImgPath(value.auction?.images[0].url)}
                          alt=""
                          height={25}
                          width={25}
                        />
                      </td>
                      <td>{value.auction?.name}</td>
                      <td>{value.auction?.category?.name}</td>
                      <td>{value.auction?.condition}</td>
                      <td>Not returned</td>

                      <td>
                        {" "}
                        <span
                          className="showbids__live-bid"
                          onDoubleClick={OpenBidModal}
                        >
                          £{MoneyFormat(value.auction?.highest_bid)}
                        </span>
                      </td>
                      <td>
                        {/* <Icon
													icon="ic:baseline-plus"
													className="showbids__increment_bid"
													onClick={() =>
														dispatch(
															AutoIncrementBid({
																slug: value?.slug,
																bid_increment_amount:
																	value.auction?.bid_increment,
																maximum_bid_amount: 500000,
																auto_bid: true,
															})
														)
													}
												/> */}
                        <button
                          className="showbids__table-makepayment"
                          onClick={() => {
                            addToCart({
                              product: value.auction?.slug,
                              quantity: 1,
                              currency: value.auction.currency,
                              is_global: false,
                            });
                          }}
                        >
                          Make payment
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
              {BidHistory.data.data.length > 0 && (
                <tfoot>
                  <tr>
                    <td colSpan={9}>
                      <ProductPagination
                        {...BidHistory.data}
                        onPageChange={(page) => {
                          dispatch(GetBidHistory({ page: page }));
                        }}
                      />
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          ) : (
            <UserBidsEmpty />
          )}
        </div>
      </div>
      <div>
        <div className="bidding-page__popular-categories">
          <div className="bidding-page__popular-categories-heading">
            Popular Categories
          </div>
          <div className="bidding-page__popular-categories-box">
            <PopularCategory BgColor="#FBB763" image={image2} title="Art" />
            <PopularCategory
              BgColor="#F3CDDB"
              image={image3}
              title="Automobile"
            />
            <PopularCategory
              BgColor="#AF6663"
              image={image4}
              title="Electronics"
            />
          </div>
          <div className="bidding-page__popular-categories-box">
            <PopularCategory BgColor="#D5D3E1" image={image5} title="Fashion" />
            <PopularCategory BgColor="#334FB4" image={image6} title="Home" />
            <PopularCategory
              BgColor="#2495C4"
              image={image1}
              title="Interiors & Decorations"
            />
          </div>
        </div>
      </div>
      <LiveBid
        isModalOpen={isBidModalOpen}
        isModalOpenFunc={setIsBidModalOpen}
      />
      <TopUpBid
        isModalOpen={isTopupBidOpen}
        isModalOpenFunc={setIsTopupBidOpen}
      />
    </div>
  );
}

export default Showbids;

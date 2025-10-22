import image285 from "@/assets/images/image 285.png";
import slide2 from "@/assets/images/image 287B.png";
import slide1 from "@/assets/images/image 288.png";
import slide3 from "@/assets/images/image 382.png";
import image1 from "@/assets/images/test2/Mask group.png";
import image2 from "@/assets/images/test2/image 327.png";
import image3 from "@/assets/images/test2/image 328.png";
import image4 from "@/assets/images/test2/image 329.png";
import image5 from "@/assets/images/test2/image 330.png";
import image6 from "@/assets/images/test2/image 331.png";
import SwitchUserTypeModal from "@/components/GeneralPageNav.tsx/Modals/SwitchUserTypeModal/SwitchUserTypeModal";
import PopularCategory from "@/components/PopularCategory/PopularCategory";
import ProductPagination from "@/components/ProductPagination/ProductPagination";
import SearchResultBidding from "@/components/SectionComponent/SearchResultBidding/SearchResultBidding";
import { CategorysType, CategoryType } from "@/interfaces/category";
import { decodedAuthToken, getToken } from "@/store/helpers/authToken";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { BiddingSearchAction } from "@/store/slices/bidding";
import { GetAuctionCategories } from "@/store/slices/categories";
import { useInterval } from "@/utils/setInterval";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FcClearFilters } from "react-icons/fc";
import { IoFilter } from "react-icons/io5";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import "./bidding.css";
import FilterModal from "./Modal/FilterModal/FilterModal";

// Slide data
const SlideProps = [
  {
    title: "Bid Smarter, Win Bigger",
    caption:
      "Discover seamless bidding for unique products and experiences - all in one place.",
    img: image285,
  },
  {
    title: "Unlock the Thrill of Winning",
    caption:
      "Join live auctions, bid confidently, and secure the deals you’ve been waiting for.",
    img: slide1,
  },
  {
    title: "Your Marketplace, Your Rules",
    caption:
      "Explore exclusive items, set your bids, and take home what you love.",
    img: slide2,
  },
  {
    title: "Smart Competition",
    caption:
      "Bid effortlessly, track real-time updates, and own the things that matter to you.",
    img: slide3,
  },
];


function Bidding() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isSwitchUserTypeModalOpen, setIsSwitchUserTypeModalOpen] = useState(false);
  const navigate = useNavigate();
  const [isSearch, setIsSearch] = useState(false);
  const bidStore = useAppSelector((store) => store.bidding.allProducts);
  const searchResult = useAppSelector((store) => store.bidding.searchResult);
  const categoryStore = useAppSelector(
    (store) => store.category.auctionCategory.data
  ) as CategorysType;

  // Custom hook for the interval
  useInterval(() => {
    setActiveSlide((prevSlide) => (prevSlide + 1) % SlideProps.length);
  }, 2000);

  // State for form inputs
  const [formInputs, setFormInputs] = useState({
    min_price: "",
    max_price: "",
    closing_date: "",
    condition: "",
    category: "",
    search: "",
  });
  const SwitchUserType = (): void => {
    setIsSwitchUserTypeModalOpen(true);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormInputs((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const ClearFilters = () => {

    setFormInputs({
      min_price: "",
      max_price: "",
      closing_date: "",
      condition: "",
      category: "",
      search: "",
    });
    CloseFilterModal();
    navigate(`/bidding`, { replace: true });
  };


  useEffect(() => {

    dispatch(GetAuctionCategories({ per_page: 50 }));
  }, [dispatch]);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    console.log(searchParams);
    setIsSearch(searchParams.size > 0);



  }, [location.search]);

  // useEffect(() => {

  // }, [formInputs, navigate]);

  const Search = () => {
    const { min_price, max_price } = formInputs;

    if (min_price && max_price && +min_price > +max_price) {
      toast.error("Min Price must be less than Max Price");
      return;
    }

    const params = new URLSearchParams();

    Object.entries(formInputs).forEach(([key, val]) => {
      if (val) params.set(key, val);
    });
    CloseFilterModal();

    navigate(`/bidding?${params.toString()}`, { replace: true });

  };
  const CloseFilterModal = () => {
    setIsFilterModalOpen(false);
  };


  return (
    <div className="user-bidding__section">
      <div className="user-bidding__annoucement-section">
        <div className="user-bidding__annoucement-left">
          <div className="user-bidding__annoucement-heading">
            {SlideProps[activeSlide]?.title}
          </div>
          <div className="user-bidding__annoucement-content">
            {SlideProps[activeSlide]?.caption}
          </div>
          <div className="user-bidding__annoucement-slider">
            {SlideProps.map((_, v) => (
              <div
                key={v}
                className={`user-bidding__annoucement-slide ${v <= activeSlide
                  ? "user-bidding__annoucement-slide--active"
                  : ""
                  }`}
              ></div>
            ))}
          </div>
        </div>
        <div className="user-bidding__annoucement-right">
          <img
            src={SlideProps[activeSlide]?.img}
            alt=""
            className="user-bidding__annoucement-right--img"
          />
        </div>
      </div>
      <div className="user-bidding__navbar">
        <div className="user-bidding__tabs">
          <div className="user-bidding__menu">
            {/* <!-- Reserve Price --> */}
            <div className="user-bidding__form-group">
              <input
                type="number"
                name="min_price"
                value={formInputs.min_price}
                placeholder="Min Price"
                className="user-bidding__form-select user-bidding__form-groups"
                onChange={handleInputChange}
              />
              <input
                type="number"
                name="max_price"
                value={formInputs.max_price}
                placeholder="Max Price"
                className="user-bidding__form-select user-bidding__form-groups"
                onChange={handleInputChange}
              />
            </div>

            {/* <!-- Closing Date --> */}
            <div className="user-bidding__select-wrapper">
              <input
                type="date"
                name="closing_date"
                value={formInputs.closing_date}
                className="user-bidding__form-select"
                onChange={handleInputChange}
              />
            </div>

            {/* <!-- Condition --> */}
            <div className="user-bidding__select-wrapper">
              <select
                name="condition"
                value={formInputs.condition}
                className="user-bidding__form-select"
                onChange={handleInputChange}
              >
                <option value="">Condition</option>
                <option value="new">New</option>
                <option value="like new">Like New</option>
                <option value="used">Used</option>
                <option value="refurbished">Refurbished</option>
                <option value="in need of repair">In Need of Repair</option>
              </select>
            </div>
            <div className="user-bidding__select-wrapper">
              <select
                name="category"
                value={formInputs.category}
                className="user-bidding__form-select"
                onChange={handleInputChange}
              >
                <option value="">Category</option>
                {categoryStore?.data?.length > 0 &&
                  categoryStore.data.map((v: CategoryType, index) => (
                    <option
                      value={v.slug}
                      key={index}
                    >
                      {v.name}
                    </option>
                  ))}
              </select>
            </div>
            <div
              // className="user-bidding__select-wrapper"

              onClick={Search}
            >
              <button className="user-bidding__search-btn">Search</button>
            </div>
            <div onClick={ClearFilters} className="user-bidding__search-clear"
            >
              <FcClearFilters />
            </div>
          </div>
          {/* {getToken("authToken") && decodedAuthToken()?.usertype !== "platform" && (
            <div className="general-page-nav__filter">
              <div className="general-page-nav-switch__label">User</div>
              {decodedAuthToken()?.usertype !== "platform" && (
                <>
                  {" "}
                  <div
                    className="general-page-nav-switch__tabs"
                    title="switch between accounts"
                  >
                    <div
                      className={`general-page-nav-switch__tab general-page-nav-switch__tab--user ${decodedAuthToken()?.usertype === "user"
                        ? "general-page-nav-switch__tab--active"
                        : ""
                        }`}
                      onClick={SwitchUserType}
                    ></div>
                    <div
                      className={`general-page-nav-switch__tab general-page-nav-switch__tab--business  ${decodedAuthToken()?.usertype === "business"
                        ? "general-page-nav-switch__tab--active"
                        : ""
                        }`}
                      onClick={SwitchUserType}
                    ></div>
                  </div>
                </>
              )}
              <div className="general-page-nav-switch__label">Business</div>
            </div>
          )} */}
        </div>
        <div className="bidding-page__filter-section">
          <button onClick={() => setIsFilterModalOpen(true)}>Filter <IoFilter /></button>
        </div>

      </div>
      {isSearch ? <SearchResultBidding /> : <Outlet />}
      {isSearch && searchResult.products?.data?.length > 0 && <div className="bidding-page__search-navigation"><ProductPagination {...searchResult.products} onPageChange={(v) => dispatch(BiddingSearchAction({ page: v }))} /></div>}

      <div className="user-bidding__content">


        <div className="bidding-page__popular-categories">
          <div className="bidding-page__popular-categories-heading">
            Popular Categories
          </div>
          <div className="bidding-page__popular-categories-box">
            <PopularCategory
              BgColor="#FBB763"
              image={image2}
              title="Art"
            />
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
            <PopularCategory
              BgColor="#D5D3E1"
              image={image5}
              title="Fashion"
            />
            <PopularCategory
              BgColor="#334FB4"
              image={image6}
              title="Home"
            />
            <PopularCategory
              BgColor="#2495C4"
              image={image1}
              title="Interiors & Decorations"
            />
          </div>
        </div>
        <FilterModal ClearFilters={ClearFilters} Search={Search} categoryStore={categoryStore} formInputs={formInputs} handleInputChange={handleInputChange} isOpen={isFilterModalOpen} onClose={CloseFilterModal} />
      </div>
      <SwitchUserTypeModal isModalOpen={isSwitchUserTypeModalOpen} isModalOpenFunc={setIsSwitchUserTypeModalOpen} />
    </div>
  );
}

export default Bidding;

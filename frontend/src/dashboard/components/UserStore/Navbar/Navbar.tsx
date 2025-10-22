import "./Navbar.css";
import searchicon from "@/assets/user_storefront/search_icon.svg";
// import carticon from "@/assets/user_storefront/cart_icon.png"
import carticonlarger from "@/assets/user_storefront/carticon_larger.png";
import { useAppSelector } from "@/store/hook";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { storeInfo, loading: storefrontLoading } = useAppSelector(
    (state) => state.userStore.storeData
  );

  const navigate = useNavigate();

  const cartIconClick = () => {
    navigate("/cart");
  };

  if (storefrontLoading) {
    return <div>Loading</div>;
  }

  return (
    <nav className="user-store-nav">
      <div className="user-store-nav__container">
        <div className="user-store-nav__sub-container">
          <div className="user-store-nav__top">
            <div className="user-store-nav-left">
              <div
                dangerouslySetInnerHTML={{
                  __html: storeInfo.store_customizations?.header_text,
                }}
              />
            </div>
            <div className="user-store-nav-right">
              <div className="user-store-nav__search-container">
                <input
                  type="text"
                  className="user-store-nav__search-input"
                  placeholder="Search Product"
                />
                <button
                  title="search"
                  className="user-store-nav__search-button"
                >
                  <img src={searchicon} alt="search icon" />
                </button>
              </div>
              <div className="user-store-nav__cart-container">
                <img src={carticonlarger} alt="" onClick={cartIconClick} />
              </div>
            </div>
          </div>
          <div className="user-store-nav__bottom">
            <div className="user-store-nav__search-mobile-container">
              <input
                type="text"
                className="user-store-nav__search-mobile-input"
                placeholder="Search Product"
              />
              <button
                title="search"
                className="user-store-nav__search-mobile-button"
              >
                <img src={searchicon} alt="search icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

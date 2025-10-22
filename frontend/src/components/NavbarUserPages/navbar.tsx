import { decodedAuthToken } from "@/store/helpers/authToken";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetAllNotificationsAction } from "@/store/slices/notification";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { BiMenu } from "react-icons/bi";
import { BsSearch } from "react-icons/bs";
import { IoIosSearch } from "react-icons/io";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

import coloredCart from "@/assets/icons/image 216.svg";
// import user from "@/assets/images/meto.png";
import CategoryDropdownMenu from "@/components/CategoryDropDown/CategoryDropDown";
import LanguageSelector from "@/components/LanguageSelect/languageSelect";
import DropdownMenu from "@/components/UserDropDown/userDropDown";
import { CgClose } from "react-icons/cg";
import { PiBellLight } from "react-icons/pi";
import NotificationModal from "../NotificationModal/NotificationModal";
import "./navbar.css";
import Logo from "../Logo/Logo";
import { useGetCart } from "@/states/cart";
import { useGetUser } from "@/states/user";

function UserNavbar() {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { data: user } = useGetUser();
  const { data: cart } = useGetCart();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [accountSettings, setAccountSettings] = useState<boolean>(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const notificationLength = useAppSelector(
    (store) => store.userNotification.allNotifications.notifications
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevent page reload on form submission
    if (searchQuery.trim()) {
      navigate(`/search?query=${searchQuery}`); // Redirect to search results page with query as URL parameter
    }
  };

  const handleEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearchSubmit(e);
    } // Prevent page reload on form submission
  };
  const handleAuctionSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevent page reload on form submission
    if (searchQuery.trim()) {
      navigate(`bidding?search=${searchQuery}`); // Redirect to search results page with query as URL parameter
    }
  };
  const handleAuctionSearchEnter = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      console.log("keydown");
      handleAuctionSearchSubmit(e);
    } // Prevent page reload on form submission
  };
  useEffect(() => {
    if (decodedAuthToken()?.usertype === "user") {
      dispatch(GetAllNotificationsAction());
    }
  }, [dispatch]);

  const toggleNotification = () => setIsNotificationOpen((v) => !v);

  return (
    <>
      {/* FOR TABLET AND LAPTOP SCREEN */}
      <div className="userNav--user" id="#">
        <div className="userNav__top">
          <Logo />
          {/^\/bidding/.test(location.pathname) ? (
            <div className="userNav__filter">
              <div className="userNav__filter-label"></div>
              <div className="userNav__filter-input-wrapper">
                <input
                  type="text"
                  placeholder="Search for auctions"
                  className="userNav__filter-input"
                  value={searchQuery}
                  onKeyDown={handleAuctionSearchEnter}
                  onChange={(e) => setSearchQuery(e.target.value)} // Update state on input change
                />
              </div>
              <button
                className="userNav__filter-icon"
                onClick={handleAuctionSearchSubmit}
              >
                <IoIosSearch />
              </button>
            </div>
          ) : (
            <div className="userNav__filter">
              <div className="userNav__filter-label">
                <CategoryDropdownMenu />
              </div>
              <div className="userNav__filter-input-wrapper">
                <input
                  type="text"
                  placeholder="Search Product"
                  className="userNav__filter-input"
                  value={searchQuery}
                  onKeyDown={handleEnter}
                  onChange={(e) => setSearchQuery(e.target.value)} // Update state on input change
                />
              </div>
              <button
                className="userNav__filter-icon"
                onClick={handleSearchSubmit}
              >
                <IoIosSearch />
              </button>
            </div>
          )}
          <LanguageSelector />
        </div>
        <div className="userNav__bottom">
          <div className="userNav__icon userNav__icon--cart">
            <div className="cart-icon-wrapper">
              <img
                src={coloredCart}
                alt="Cart"
                onClick={() => navigate("/cart")}
              />
              {cart?.items && cart?.items?.length > 0 && (
                <span className="cart-item-count">{cart?.items?.length}</span>
              )}
            </div>
          </div>
          <div
            className="usernav-hamsburger-icon"
            onClick={() => setAccountSettings((v) => !v)}
          >
            <BiMenu />
          </div>
          <div
            className="userNav__icon userNav__icon--bell"
            onClick={toggleNotification}
          >
            <PiBellLight />
            {notificationLength?.length > 0 && (
              <div className="userNav__dot">{notificationLength.length}</div>
            )}
            {isNotificationOpen && <NotificationModal />}
          </div>
          <div className="userNav__user-section">
            <div className="userNav__icon userNav__icon--user">
              <img
                src={user?.profile_image || user}
                alt=""
                onClick={() => setAccountSettings((v) => !v)}
              />
            </div>
            <div className="userNav__welcome-section">
              <div className="userNav__user-name">
                {user?.usertype && user?.usertype[0] ? (
                  user?.first_name ? (
                    `Hello ${user?.first_name}`
                  ) : (
                    `Hello`
                  )
                ) : (
                  <div className="userNav__user-section-name">
                    <NavLink to={"/auth/login"}>Sign in</NavLink>
                    <NavLink to={"/auth/signup"}> | Register</NavLink>
                  </div>
                )}
              </div>
              <div
                className="userNav__settings"
                onClick={() => setAccountSettings((v) => !v)}
              >
                Account Settings
              </div>
              {accountSettings && (
                <DropdownMenu
                  setVisibility={setAccountSettings}
                  visibility={accountSettings}
                />
              )}
            </div>
          </div>
        </div>
      </div>
      {/* FOR MOBILE SCREEN */}
      <div
        className={`user-navbar-sm ${
          accountSettings ? "user-navbar-sm__fixed-nav" : ""
        }`}
      >
        <div className="user-navbar-sm__top">
          <Logo />
          <div className="user-navbar-sm__navs">
            <LanguageSelector />
            <div className="userNav__icon userNav__icon--user">
              <img src={user?.profile_image || user} alt="" />
            </div>
            <div className="userNav__icon userNav__icon--cart">
              <div className="cart-icon-wrapper">
                <img
                  src={coloredCart}
                  alt="Cart"
                  onClick={() => navigate("/cart")}
                />
                {cart?.items && cart?.items?.length > 0 && (
                  <span className="cart-item-count">{cart?.items?.length}</span>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="user-navbar-sm__bottom">
          <div
            className="usernav-hamsburger-icon"
            onClick={() => setAccountSettings((v) => !v)}
          >
            {accountSettings ? <CgClose /> : <BiMenu />}
            {/* <BiMenu /> */}
          </div>
          {/^\/bidding/.test(location.pathname) ? (
            <div className="userNav__filter-input-wrapper">
              <span className="userNav__filter-label">
                <BsSearch />
              </span>
              <input
                type="text"
                placeholder="Search for auctions"
                className="userNav__filter-input_sm"
                value={searchQuery}
                onKeyDown={handleAuctionSearchEnter}
                onChange={(e) => setSearchQuery(e.target.value)} // Update state on input change
              />
            </div>
          ) : (
            <div className="userNav__filter-input-wrapper">
              <span className="userNav__filter-label">
                <BsSearch />
              </span>
              <input
                type="text"
                placeholder="Search Product"
                className="userNav__filter-input_sm"
                value={searchQuery}
                onKeyDown={handleEnter}
                onChange={(e) => setSearchQuery(e.target.value)} // Update state on input change
              />
            </div>
          )}
          <div
            className="userNav__icon userNav__icon--bell"
            onClick={toggleNotification}
          >
            <Icon icon="solar:bell-linear" />
            {notificationLength?.length > 0 && (
              <div className="userNav__dot">{notificationLength.length}</div>
            )}
            {isNotificationOpen && <NotificationModal />}
          </div>
        </div>
      </div>
    </>
  );
}

export default UserNavbar;

import { Icon } from "@iconify/react/dist/iconify.js";
import "./ReviewProduct.css";

import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  GetSingleProductForReview,
  resetMakeReview,
} from "@/store/slices/order";
import { NavLink, useLocation } from "react-router-dom";
import OthersForReview from "./sections/OthersForReview/OthersForReview";
import ReviewComponent from "./sections/ReviewComponent/ReviewComponent";
import Review from "./sections/Reviewed/UserReview";
import ReviewSuccessful from "./sections/ReviewSuccessful/ReviewSuccessful";
import SellerFeedback from "./sections/SellerFeedback/SellerFeedback";
import Notification from "./sections/Notification/Notification";
import { RiMenu2Line } from "react-icons/ri";

function ReviewProduct() {
  const [isReviewSuccessful, setIsReviewSuccessful] = useState(false);
  const [showMenu, setShowMenu] = useState("review");
  const [orderSubMenu, setOrderSubMenu] = useState(""); // All, Processing,  Shipped,Delivered,Returns
  const [showSubMenu, setShowSubMenu] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const location = useLocation();
  const ordersStore = useAppSelector((store) => store.userOrder);
  const dispatch = useAppDispatch();
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const query = queryParams.get("type") || "";
    const productId = queryParams.get("product-id") || "";
    const orderSlug = queryParams.get("order-slug") || "";
    if (query) {
      setShowMenu(query);
    }
    if (query && query === "review" && productId) {
      dispatch(GetSingleProductForReview({ productId, orderSlug }));
    }
  }, [location.search, dispatch]);

  useEffect(() => {
    if (ordersStore.makeReview.showSuccessful) {
      setIsReviewSuccessful(true);
      dispatch({ type: resetMakeReview.type });
    }

    return () => {};
  }, [ordersStore.makeReview.showSuccessful]);

  const ChangeOrderSubMenu = (param: string = "") => {
    if (param) {
      setOrderSubMenu(param);
    } else {
      setOrderSubMenu("");
    }
  };
  return (
    <div className="review-product">
      <div className="review-product__breadcrumb">
        Back to home page {">"} <NavLink to="/orders">Your orders</NavLink>{" "}
        {">"}{" "}
        <span className="review-product__breadcrumb-hightlight">
          Product review
        </span>
      </div>
      <div className="review-product__section">
        <div
          className={`review-product__sidebar ${showSidebar ? "active" : ""}`}
        >
          <RiMenu2Line
            size={20}
            onClick={() => setShowSidebar(!showSidebar)}
            className="review_menu_icon"
          />
          <div className="review-product__sidebar-item ">
            <Icon
              icon="lets-icons:order"
              className="review-product__sidebar-icon"
            />
            <span
              className="review-product__sidebar-text"
              onClick={() => setShowSubMenu((v) => !v)}
            >
              Your orders
            </span>
            <span>
              {showSubMenu ? (
                <Icon icon="ri:arrow-drop-down-line" />
              ) : (
                <Icon icon="ri:arrow-drop-up-line" />
              )}
            </span>
          </div>
          {showSubMenu && (
            <div className="review-product__order-status">
              <div
                className={`review-product__order-status-item ${
                  orderSubMenu === "all"
                    ? "review-product__order-status-item--active"
                    : ""
                }`}
                onClick={() => ChangeOrderSubMenu("all")}
              >
                All Orders
              </div>
              <div
                className={`review-product__order-status-item ${
                  orderSubMenu === "processing"
                    ? "review-product__order-status-item--active"
                    : ""
                }`}
                onClick={() => ChangeOrderSubMenu("processing")}
              >
                Processing
              </div>
              <div
                className={`review-product__order-status-item ${
                  orderSubMenu === "shipped"
                    ? "review-product__order-status-item--active"
                    : ""
                }`}
                onClick={() => ChangeOrderSubMenu("shipped")}
              >
                Shipped
              </div>
              <div
                className={`review-product__order-status-item ${
                  orderSubMenu === "delivered"
                    ? "review-product__order-status-item--active"
                    : ""
                }`}
                onClick={() => ChangeOrderSubMenu("delivered")}
              >
                Delivered
              </div>
              <div
                className={`review-product__order-status-item ${
                  orderSubMenu === "returns"
                    ? "review-product__order-status-item--active"
                    : ""
                }`}
                onClick={() => ChangeOrderSubMenu("returns")}
              >
                Returns
              </div>
            </div>
          )}
          <div className="review-product__sidebar-item">
            <Icon
              icon="carbon:review"
              className="review-product__sidebar-icon"
            />
            <span
              className="review-product__sidebar-text"
              onClick={() => setShowMenu("your-reviews")}
            >
              Your reviews
            </span>
          </div>
          <div className="review-product__sidebar-item">
            <Icon icon="f7:giftcard" className="review-product__sidebar-icon" />
            <span className="review-product__sidebar-text">Gift card</span>
          </div>

          <div className="review-product__sidebar-item">
            <Icon
              icon="codicon:feedback"
              className="review-product__sidebar-icon"
            />

            <span
              className="review-product__sidebar-text"
              onClick={() => setShowMenu("seller-feedback")}
            >
              Seller feedback
            </span>
          </div>
          <div className="review-product__sidebar-item">
            <Icon icon="solar:bell-linear" />
            <span
              onClick={() => setShowMenu("notification")}
              className="review-product__sidebar-text"
            >
              Notifications
            </span>
          </div>
        </div>
        {showMenu === "seller-feedback" && <SellerFeedback />}
        {showMenu === "notification" && <Notification />}
        {showMenu === "your-reviews" && <Review />}
        {showMenu === "review" &&
          (isReviewSuccessful ? (
            <ReviewSuccessful setShowMenu={setShowMenu} />
          ) : (
            <ReviewComponent />
          ))}
      </div>
      {isReviewSuccessful && showMenu === "orders" && <OthersForReview />}
    </div>
  );
}
export default ReviewProduct;

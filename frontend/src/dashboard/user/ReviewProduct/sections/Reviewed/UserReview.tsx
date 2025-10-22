import image from "@/assets/images/test/image 220.png";
import "./UserReview.css";
import Rating from "@/components/Rating/Rating";
import { useState } from "react";
import AwaitingReviews from "./AwaitingReviews/AwaitingReviews";
import Reviews from "./Reviews/Reviews";

function Review() {
  const [tab, setTab] = useState("awaiting-review");
  return (
    <div className="user-review">
      <div className="user-review__header">
        <div
          className={`user-review__title ${
            tab === "awaiting-review" ? "user-review__title--active" : ""
          } `}
          onClick={() => setTab("awaiting-review")}
        >
          Awaiting Review
        </div>
        <div
          className={`user-review__title ${
            tab === "reviewed-products" ? "user-review__title--active" : ""
          } `}
          onClick={() => setTab("reviewed-products")}
        >
          Reviewed
        </div>
      </div>
      <div className="user-review__content">
        {tab === "awaiting-review" && <AwaitingReviews />}
        {tab === "reviewed-products" && <Reviews />}
      </div>
    </div>
  );
}
export default Review;

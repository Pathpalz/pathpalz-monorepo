import { useState } from "react";

import "./Feedback.css";
import AdminProductReview from "./Sections/ProductReviews/ProductReview";
import AdminFeedbackOnSeller from "./Sections/FeedbackOnSeller/FeedbackOnSeller";
import SellerFeedback from "./Sections/SellerFeedback/SellerFeedback";

const AdminFeedback = () => {
  const [tab, setTab] = useState("product-review");

  return (
    <section className="admin-feedback__section">
      <div className="admin-feedback__container">
        <div className="admin-feedback__subcontainer">
          <div className="admin-feedback__header">
            <div className="admin-feedback__text">Feedback</div>
          </div>
          <div className="admin-feedback__table">
            <div className="admin-feedback__tab-navigations">
              <nav
                className={`admin-feedback__tab-navigation ${
                  tab === "product-review"
                    ? "admin-feedback__tab-navigation--active"
                    : ""
                }`}
                onClick={() => setTab("product-review")}
              >
                Product Reviews
              </nav>
              <nav
                className={`admin-feedback__tab-navigation ${
                  tab === "feedback-on-seller"
                    ? "admin-feedback__tab-navigation--active"
                    : ""
                }`}
                onClick={() => setTab("feedback-on-seller")}
              >
                User Feedback on Sellers{" "}
              </nav>
              <nav
                className={`admin-feedback__tab-navigation ${
                  tab === "seller's-feedback"
                    ? "admin-feedback__tab-navigation--active"
                    : ""
                }`}
                onClick={() => setTab("seller's-feedback")}
              >
                Seller's Feedback
              </nav>
            </div>
            {tab === "product-review" && <AdminProductReview />}
            {tab === "feedback-on-seller" && <AdminFeedbackOnSeller />}
            {tab === "seller's-feedback" && (
              <div className="business-feedback-overview__table">
                <SellerFeedback />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminFeedback;

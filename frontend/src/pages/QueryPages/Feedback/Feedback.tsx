import Rate from "@/components/Rate/Rate";
import { useState } from "react";
import BoxItem from "../Components/BoxItem/BoxItem";
import data from "../data";
import "./Feedback.css";
const Feedback = () => {
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");

  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };

  return (
    <div className="customer-feedback-container">
      <h2 className="customer-feedback__heading">Feedback</h2>
      <p className="customer-feedback__description">Submit feedback on their experience with Martzync to help us improve the platform.</p>

      <form className="customer-feedback__review-form">
        <div className="customer-feedback__form-item">
          <div className="customer-feedback__form-label">Name</div>
          <div className="customer-feedback__input">
            <input
              type="text"
              className="customer-feedback-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>
        <div className="customer-feedback__form-item">
          <div className="customer-feedback__form-label">Rating *</div>
          <div className="customer-feedback__rating">
            <Rate
              number={rating}
              onRate={handleRatingChange}
            />
          </div>
        </div>
        {/* Comment */}
        <div className="customer-feedback__form-item">
          <div className="customer-feedback__form-label">Comment *</div>
          <div className="customer-feedback__textarea">
            <textarea
              className="customer-feedback__comment-input"
              rows={6}
              placeholder="Share your comment about your experience with martzync"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>
        </div>

        <div className="customer-feedback__submit-button">
          <button
            type="submit"
            className="customer-feedback__submit-btn"
          >
            Submit
          </button>
        </div>
      </form>
      <div className="customer-feedback-customer-grid">
        {data.filter((c) => (c.title !== "Others" && c.title !== "Feedback")).map((item, index) => (
          <BoxItem description={item.description} img={item.img} additional={item.additional} link={item.link} title={item.title} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Feedback;
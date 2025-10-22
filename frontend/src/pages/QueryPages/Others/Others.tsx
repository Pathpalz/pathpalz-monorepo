
import BoxItem from "../Components/BoxItem/BoxItem";
import "./Others.css";
import Rate from "@/components/Rate/Rate";
import { useState } from "react";
import data from "../data";
const CustomerServiceOthers = () => {
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");



  // Handle rating change
  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };

  return (
    <div className="customer-others-container">
      <h2 className="customer-others__heading">Others</h2>
      <p className="customer-others__description">Please take few minute to complete this form and we will get back to you as soon as we can.</p>

      <form className="customer-others__review-form">
        <div className="customer-others__form-group">
          <div className="customer-others__input">
            <input
              type="text"
              placeholder="First Name"
              className="customer-others-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="customer-others__input">
            <input
              type="text"
              placeholder="Last Name"
              className="customer-others-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>
        <div className="customer-others__form-group">
          <div className="customer-others__input">
            <input
              type="email"
              placeholder="Email Address"
              className="customer-others-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="customer-others__input">
            <input
              type="text"
              placeholder="Phone Number"
              className="customer-others-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>
  


        {/* Comment */}
        <div className="customer-others__form-item">
        
          <div className="customer-others__textarea">
            <textarea
              className="customer-others__comment-input"
              rows={6}
              placeholder="Type Your Message Here"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>
        </div>

        <div className="customer-others__submit-button">
          <button
            type="submit"
            className="customer-others__submit-btn"
          >
            Submit
          </button>
        </div>

      </form>
      <div className="customer-others-customer-grid">
        {data.filter((c) => (c.title !== "Others" && c.title !== "Returns & Refund Assistance")).map((item, index) => (
          <BoxItem description={item.description} img={item.img} additional={item.additional} link={item.link} title={item.title} key={index} />
        ))}
      </div>
    </div>
  );
};

export default CustomerServiceOthers;
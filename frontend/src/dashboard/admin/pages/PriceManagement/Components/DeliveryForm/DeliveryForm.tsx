import React, { useState } from "react";
import "./DeliveryForm.css";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const DeliveryForm = () => {
  const navigate = useNavigate();
  const [type, setType] = useState("");
  const [days, setDays] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!type || !days) return;
    // onSubmit({ type, days: Number(days) });
    setType("");
    setDays("");
  };

  return (
    <div className="delivery-form-cont">
      <div className="delivery-title">
        <FaArrowLeft onClick={() => navigate(-1)} />
        Delivery
      </div>
      <form className="delivery-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Select Type</option>
            <option value="Local">Local</option>
            <option value="Global">Global</option>
          </select>
        </div>

        <div className="form-group">
          <label>Days of Delivery</label>
          <input
            type="number"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            placeholder="Enter number of days"
          />
        </div>

        <button type="submit" className="submit-btn">
          Create Delivery
        </button>
      </form>
    </div>
  );
};

export default DeliveryForm;

import React, { useState } from "react";
import "./UpdateSettings.css";

const UpdateContactInfo: React.FC = () => {
  const [formData, setFormData] = useState({
    oldEmail: "",
    newEmail: "",
    oldPhoneNumber: "",
    newPhoneNumber: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    // Add logic for submission, such as an API call
    setFormData({
      oldEmail: "",
      newEmail: "",
      oldPhoneNumber: "",
      newPhoneNumber: "",
    });
  };

  return (
    <div className="contact-info">
      <form className="contact-info__form" onSubmit={handleSubmit}>
        <div className="contact-info__form-group">
          <div className="contact-info__field">
            <label htmlFor="oldEmail" className="contact-info__label">
              Old Email
            </label>
            <input
              type="email"
              id="oldEmail"
              className="contact-info__input"
              value={formData.oldEmail}
              onChange={handleChange}
              required
            />
          </div>
          <div className="contact-info__field">
            <label htmlFor="newEmail" className="contact-info__label">
              Enter New Email
            </label>
            <input
              type="email"
              id="newEmail"
              className="contact-info__input"
              value={formData.newEmail}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="contact-info__form-group">
          <div className="contact-info__field">
            <label htmlFor="oldPhoneNumber" className="contact-info__label">
              Old Phone Number
            </label>
            <input
              type="text"
              id="oldPhoneNumber"
              className="contact-info__input"
              value={formData.oldPhoneNumber}
              onChange={handleChange}
              required
            />
          </div>
          <div className="contact-info__field">
            <label htmlFor="newPhoneNumber" className="contact-info__label">
              Enter New Phone Number
            </label>
            <input
              type="text"
              id="newPhoneNumber"
              className="contact-info__input"
              value={formData.newPhoneNumber}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </form>
        <div className="contact-info__button-wrap">
          <button type="submit" className="contact-info__button">
            Save
          </button>
        </div>
    </div>
  );
};

export default UpdateContactInfo;

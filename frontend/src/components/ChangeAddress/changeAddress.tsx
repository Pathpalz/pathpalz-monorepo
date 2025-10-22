import countries from "@/constants/countries.json";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import "./changeAddress.css";

import { getToken } from "@/store/helpers/authToken";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  CreateNewShippingAddress,
  guestSelectShippingAddress,
  resetShippingAddressRedirect,
} from "@/store/slices/shipping";
import AsyncButton from "../AsyncButton/AsyncButton";
import { ShippingAddress } from "@/interfaces/shipping";

function ChangeAddress({
  toggleSetAddress,
}: {
  toggleSetAddress: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const dispatch = useAppDispatch();
  const shippingStore = useAppSelector((store) => store.userShipping);
  const [formData, setFormData] = useState<ShippingAddress>({
    country: "",
    state: "",
    postal_code: "",
    city: "",
    address_line1: "",
    address_line2: "",
    is_default: false,
    landmark: null,
    additional_info: null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.address_line1 ||
      !formData.country ||
      !formData.state ||
      !formData.postal_code ||
      !formData.city
    ) {
      return toast.error("All field is required");
    }
    if (getToken("authToken")) {
      dispatch(CreateNewShippingAddress(formData));
    } else {
      dispatch({ type: guestSelectShippingAddress.type, payload: formData });
      toggleSetAddress(false);
    }
  };

  useEffect(() => {
    if (shippingStore.newShippingAddress.redirect) {
      toggleSetAddress(false);
      dispatch({ type: resetShippingAddressRedirect.type });
      // dispatch(LoadUserShippingAddresses());
    }
    return () => {};
  }, [shippingStore.newShippingAddress.redirect]);

  return (
    <div className="change-address__container">
      <h2 className="change-address__title">Add Delivery Address</h2>
      <form className="guest-checkout__form-section">
        <div className="guest-checkout__twin-field">
          <div className="guest-checkout__field guest-checkout__input-field">
            <label htmlFor="country" className="guest-checkout__label">
              Country{" "}
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <div className="guest-checkout__select-wrapper">
              <select
                id="country"
                className="guest-checkout__input"
                value={formData.country}
                onChange={handleChange}
                required
              >
                <option value=""></option>
                {countries.countries.map((value) => (
                  <option key={value.name} value={value.name}>
                    {value.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="guest-checkout__field guest-checkout__input-field">
            <label htmlFor="postal_code" className="guest-checkout__label">
              Postcode{" "}
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <input
              type="text"
              id="postal_code"
              className="guest-checkout__input"
              value={formData.postal_code}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="guest-checkout__field">
          <label htmlFor="address_line1" className="guest-checkout__label">
            Address Line 1{" "}
            <span className="personal-doc_info__fied-required">*</span>
          </label>
          <input
            type="text"
            id="address_line1"
            className="guest-checkout__input"
            value={formData.address_line1}
            onChange={handleChange}
            required
          />
        </div>
        <div className="guest-checkout__field">
          <label htmlFor="address_line2" className="guest-checkout__label">
            Address Line 2{" "}
            <span className="personal-doc_info__fied-required">*</span>
          </label>
          <input
            type="text"
            id="address_line2"
            className="guest-checkout__input"
            value={formData.address_line2}
            onChange={handleChange}
            required
          />
        </div>
        <div className="guest-checkout__field">
          <label htmlFor="city" className="guest-checkout__label">
            City <span className="personal-doc_info__fied-required">*</span>
          </label>
          <input
            type="text"
            id="city"
            className="guest-checkout__input"
            value={formData.city}
            onChange={handleChange}
            required
          />
        </div>
        <div className="guest-checkout__field">
          <label htmlFor="state" className="guest-checkout__label">
            State <span className="personal-doc_info__fied-required">*</span>
          </label>
          <input
            type="text"
            id="state"
            className="guest-checkout__input"
            value={formData.state}
            onChange={handleChange}
            required
          />
        </div>

        <div className="guest-checkout__submit">
          <button
            disabled={shippingStore.newShippingAddress.loading}
            onClick={() => toggleSetAddress(false)}
            className="guest-checkout__submit-btn--cancel"
          >
            {" "}
            Cancel
          </button>
          <AsyncButton
            isLoading={shippingStore.newShippingAddress.loading}
            label={getToken("authToken") ? "Create" : "Continue"}
          >
            <button
              onClick={handleSubmit}
              className="guest-checkout__submit-btn--continue"
            ></button>
          </AsyncButton>
        </div>
      </form>
    </div>
  );
}

export default ChangeAddress;

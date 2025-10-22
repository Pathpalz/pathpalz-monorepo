import "./FormCustomiseStore.css";
import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import countries from "@/constants/countries.json";
import { CreateStorefrontForm } from "@/interfaces/customisestorefront";
import { CreateStorefrontAction } from "@/store/slices/customisestore";
import { BiArrowToLeft } from "react-icons/bi";
import { GetUserLatLon } from "@/utils/geolocator";
import { useNavigate } from "react-router-dom";

const FormCustomiseStore: React.FC = () => {
  const [createStorefrontForm, setCreateStorefrontForm] =
    useState<CreateStorefrontForm>({
      // name: "",
      country: "",
      state: "",
      // owner_name: "",
      store_name: "",
      store_description: "",
      city: "",
      store_email: "",
      store_address: "",
      store_phone_number: "",
    });

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { loading } = useAppSelector(
    (state) => state.customiseStore.createStorefront
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const locationParams = await GetUserLatLon();
    const payload = { ...locationParams, ...createStorefrontForm };
    dispatch(CreateStorefrontAction(payload));
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { id, value } = e.target;

    if (id === "store_description" && value.length <= maxChars) {
      setCreateStorefrontForm((prev) => ({
        ...prev,
        [id]: value,
      }));
      return;
    }
    setCreateStorefrontForm((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };
  const ChangeActiveMenu = () => {
    navigate(-1);
  };

  const minChars = 50;
  const maxChars = 250;

  return (
    <div className="formcustomisestore">
      <div className="formcustomisestore-back-arrow" onClick={ChangeActiveMenu}>
        <BiArrowToLeft />
        <span>Back</span>
      </div>
      <div className="formcustomisestore-container">
        <div className="formcustomisestore-subcontainer">
          <div className="formcustomisestores__formsandsteps">
            <div className="formcustomisestores__form__container">
              <div className="formcustomisestores__form__subcontainer">
                <form
                  className="formcustomisestores__form"
                  onSubmit={handleSubmit}
                >
                  {/* <div className="formcustomisestores__input__group">
										<label htmlFor="name">Name</label>
										<input
											type="text"
											id="name"
											value={createStorefrontForm.name}
											onChange={handleChange}
											required
										/>
									</div>
									<div className="formcustomisestores__input__group">
										<label htmlFor="owner_name">Owner Name</label>
										<input
											type="text"
											id="owner_name"
											value={createStorefrontForm.owner_name}
											onChange={handleChange}
											required
										/>
									</div> */}
                  <div className="formcustomisestores__input__group">
                    <label htmlFor="store_name">Store Name</label>
                    <input
                      type="text"
                      id="store_name"
                      value={createStorefrontForm.store_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="formcustomisestores__input__group">
                    <label htmlFor="store_email">Store Email</label>
                    <input
                      type="text"
                      id="store_email"
                      value={createStorefrontForm.store_email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="formcustomisestores__input__group">
                    <label htmlFor="store_address">Store Address</label>
                    <input
                      type="text"
                      id="store_address"
                      value={createStorefrontForm.store_address}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="formcustomisestores__input__group">
                    <label htmlFor="city">City</label>
                    <input
                      type="text"
                      id="city"
                      value={createStorefrontForm.city}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="formcustomisestores__input__group">
                    <label htmlFor="state">State</label>
                    <input
                      type="text"
                      id="state"
                      value={createStorefrontForm.state}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="formcustomisestores__input__group">
                    <label htmlFor="country">Country</label>

                    <select
                      id="country"
                      value={createStorefrontForm.country}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choose Country</option>
                      {countries.countries.map((value, index) => (
                        <option key={index} value={value.name}>
                          {value.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="formcustomisestores__input__group">
                    <label htmlFor="store_name">Store Phone Number</label>
                    <input
                      type="text"
                      id="store_phone_number"
                      value={createStorefrontForm.store_phone_number}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="formcustomisestores__input__group">
                    <label htmlFor="">Store Description</label>
                    <textarea
                      placeholder="Detailed description of your store"
                      id="store_description"
                      value={createStorefrontForm.store_description}
                      onChange={handleChange}
                      required
                    ></textarea>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "0.9rem",
                        marginTop: "0.3rem",
                        color:
                          createStorefrontForm.store_description.length > 0 &&
                          createStorefrontForm.store_description.length <
                            minChars
                            ? "red"
                            : createStorefrontForm.store_description.length >=
                              maxChars * 0.9
                            ? "orange"
                            : "#666",
                      }}
                    >
                      <span>
                        {createStorefrontForm.store_description.length > 0 &&
                        createStorefrontForm.store_description.length < minChars
                          ? `Minimum ${minChars} characters required`
                          : ""}
                      </span>
                      <span>
                        {createStorefrontForm.store_description.length}/
                        {maxChars}
                      </span>
                    </div>
                  </div>

                  <div className="formcustomisestores__button__container">
                    <button
                      type="submit"
                      disabled={loading}
                      className="formcustomisestores__button"
                    >
                      {loading ? "generating..." : "Generate Url"}
                      {/* Generate URL */}
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="formcustomisestores__steps__container">
              <div className="formcustomisestores__steps__subcontainer">
                <div className="formcustomisestores__singlestep">
                  Step 1: Create Store Name
                </div>
                <div className="formcustomisestores__singlestep">
                  Step 2: Generate Storefront URL
                </div>
                <div className="formcustomisestores__singlestep">
                  Step 3: Add Header
                </div>
                <div className="formcustomisestores__singlestep">
                  Step 4: Set up Hero Section
                </div>
                <div className="formcustomisestores__singlestep">
                  Step 5: Add Address, Email & Mobile Number to Footer
                </div>
                <div className="formcustomisestores__singlestep">
                  Step 6: Preview and Launch Your Store
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormCustomiseStore;

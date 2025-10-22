import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { switchUpdateTab } from "@/interfaces/auth";
import { personalInfo } from "@/interfaces/user";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { UpdateProfile } from "@/store/slices/auth";
import { isAgeGreaterThan18 } from "@/utils/agevalidator";
import { hasProvidedRequiredInfo } from "@/utils/enquiry";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import "./profile-information.css";
import { useGetUser } from "@/states/user";
import { useGetCities, useGetCountries, useGetStates } from "@/states/location";
const PersonalInformation: React.FC<switchUpdateTab> = ({ profile_img }) => {
  const { data: user } = useGetUser();
  const { data: countries } = useGetCountries();
  const dispatch = useAppDispatch();
  const auth = useAppSelector((store) => store.auth);

  const [formData, setFormData] = useState<personalInfo>({
    first_name: "",
    last_name: "",
    gender: "",
    dob: "",
    country: "",
    house_number: "",
    marital_status: "",
    phone_number: "",
    postcode: "",
    city: "",
    street: "",
    profile_image: "",
    NI: "",
  });

  const { data: states } = useGetStates(formData.country || "");
  const { data: cities } = useGetCities(
    formData.country || "",
    formData.state || ""
  );

  useEffect(() => {
    if (user) {
      setFormData({
        first_name: user?.first_name || "",
        last_name: user?.last_name || "",
        gender: user?.gender || "",
        dob: user?.dob || "",
        country: user?.country || "",
        house_number: user?.house_number || "",
        phone_number: user?.phone_number || "",
        postcode: user?.postcode || "",
        city: user?.city || "",
        street: user?.street || "",
        state: user?.state || "",
        profile_image: user?.profile_image || "",
        NI: user?.NI || "",
      });
    }
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));

    if (id === "country" && value !== formData.country) {
      setFormData((prevData) => ({
        ...prevData,
        state: "",
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formInfo = new FormData();
    console.log("formData", formData);
    if (
      !hasProvidedRequiredInfo(
        {
          ...formData,
          profile_image: profile_img || user?.profile_image,
        },
        false
      )
    ) {
      return toast.error("All field is required");
    }

    if (!isAgeGreaterThan18(formData.dob)) {
      return toast.error("User must be geater than 18 years");
    }

    Object.entries(formData).forEach(([key, value]) => {
      if (key !== "profile_image") {
        formInfo.append(
          key,
          value !== undefined && value !== null ? value.toString() : ""
        );
      }
    });

    if (profile_img && typeof profile_img !== null) {
      formInfo.append("profile_image", profile_img);
    }
    dispatch(UpdateProfile(formInfo));
    // switch tab after profile update
  };

  return (
    <div className="personal-info">
      <form className="personal-info__form">
        <div className="personal-info__form-group">
          <div className="personal-info__field">
            <label htmlFor="first_name" className="personal-info__label">
              First Name{" "}
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <input
              type="text"
              id="first_name"
              className="personal-info__input"
              value={formData.first_name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="personal-info__field">
            <label htmlFor="last_name" className="personal-info__label">
              Last Name{" "}
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <input
              type="text"
              id="last_name"
              className="personal-info__input"
              value={formData.last_name}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="personal-info__form-group">
          <div className="personal-info__form-radio">
            <label htmlFor="gender" className="personal-info__label">
              Gender <span className="personal-doc_info__fied-required">*</span>
            </label>
            <div className="personal-info--flex">
              <div className=" personal-info__radio-container">
                <input
                  type="radio"
                  id="gender"
                  name="gender"
                  className="personal-info__input__radio"
                  value={"male"}
                  checked={formData.gender === "male"}
                  onChange={handleChange}
                />
                <label htmlFor="" className="personal-info__radio-label">
                  Male
                </label>
              </div>
              <div className=" personal-info__radio-container">
                <input
                  type="radio"
                  id="gender"
                  name="gender"
                  className="personal-info__input__radio"
                  value={"female"}
                  onChange={handleChange}
                  checked={formData.gender === "female"}
                />
                <label htmlFor="" className="personal-info__radio-label">
                  Female
                </label>
              </div>
            </div>
          </div>
          <div className="personal-info__field">
            <label htmlFor="marital_status" className="personal-info__label">
              Marital Status{" "}
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <select
              id="marital_status"
              className="personal-doc_info__input"
              value={formData.marital_status}
              onChange={handleChange}
              required
            >
              <option value=""></option>
              <option value="single">Single</option>
              <option value="married">Married</option>
              <option value="divorced">Divorced</option>
            </select>
          </div>
        </div>
        <div className="personal-info__form-group">
          <div className="personal-info__field">
            <label htmlFor="postcode" className="personal-info__label">
              Postcode/Zipcode{" "}
              <span style={{ fontSize: "14px", color: "blue" }}>
                (enter manually)
              </span>
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <input
              type="text"
              id="postcode"
              className="personal-info__input"
              value={formData.postcode}
              onChange={handleChange}
              required
            />
          </div>
          <div className="personal-info__field">
            <label htmlFor="street" className="personal-info__label">
              Street <span className="personal-doc_info__fied-required">*</span>
            </label>
            <input
              type="text"
              id="street"
              className="personal-info__input"
              value={formData.street}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="personal-info__form-group">
          <div className="personal-info__field">
            <label htmlFor="password" className="personal-info__label">
              Date of Birth{" "}
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <div className="personal-info-position--relative">
              <input
                type="date"
                id="dob"
                className="personal-info__input personal-info_date-icon"
                value={formData.dob}
                onChange={handleChange}
                required
              />
              {/* <div className="personal-info__date-icon">
								<img
									src={image107}
									className=""
									alt=""
								/>
							</div> */}
            </div>
          </div>

          <div className="personal-info__field">
            <label htmlFor="country" className="personal-info__label">
              Country{" "}
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <div className="personal-info__select-wrapper">
              <select
                id="country"
                className="personal-info__input"
                value={formData.country}
                onChange={handleChange}
                required
                // disabled={true}
              >
                <option value="" disabled>
                  Select country
                </option>
                {countries &&
                  countries?.map((value, index) => (
                    <option data-id={value.id} value={value.name} key={index}>
                      {value.name}
                    </option>
                  ))}
              </select>
              <div className="personal-info__dropdown-icon"></div>
            </div>
          </div>
        </div>
        <div className="personal-info__form-group">
          <div className="personal-info__field">
            <label htmlFor="country" className="personal-info__label">
              State <span className="personal-doc_info__fied-required">*</span>
            </label>
            <div className="personal-info__select-wrapper">
              <select
                id="state"
                className="personal-info__input"
                value={formData.state}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select state
                </option>
                {states &&
                  states?.map((value, index) => (
                    <option data-id={value.id} value={value.name} key={index}>
                      {value.name}
                    </option>
                  ))}
              </select>
              <div className="personal-info__dropdown-icon"></div>
            </div>
          </div>
          <div className="personal-info__field">
            <label htmlFor="city" className="personal-info__label">
              City <span className="personal-doc_info__fied-required">*</span>
            </label>
            <div className="personal-info__select-wrapper">
              <select
                id="city"
                className="personal-info__input"
                value={formData.city}
                onChange={handleChange}
                required
                // disabled={true}
              >
                <option value="" disabled>
                  Select city
                </option>
                {cities &&
                  cities?.map((value, index) => (
                    <option data-id={value.id} value={value.name} key={index}>
                      {value.name}
                    </option>
                  ))}
              </select>
              <div className="personal-info__dropdown-icon"></div>
            </div>
          </div>
        </div>
        <div className="personal-info__form-group">
          <div className="personal-info__field">
            <label htmlFor="house_number" className="personal-info__label">
              House Number{" "}
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <input
              type="number"
              id="house_number"
              className="personal-info__input"
              value={formData.house_number}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </form>
      <div className="personal-doc_info__fileUpload-button-wrap-2">
        <AsyncButton isLoading={auth.update_profile.loading} label="Save">
          <button
            onClick={handleSubmit}
            className="personal-doc_info__fileUpload-button"
          ></button>
        </AsyncButton>
      </div>
      {/* updateProfileError */}
      {auth.update_profile.errors.profile_image?.length > 0 &&
        auth.update_profile.errors.profile_image.map((v: string, index) => (
          <p className="register_error" key={index}>
            {v}
          </p>
        ))}
    </div>
  );
};

export default PersonalInformation;

import eye from "@/assets/icons/eye icon.png";
import illustration from "@/assets/images/image 91.png";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { FormData } from "@/interfaces/auth";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { UserSignup } from "@/store/slices/auth";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { IoMdHelpCircle } from "react-icons/io";
import { NavLink, useNavigate } from "react-router-dom";
import TermsConditionModal from "../pop-ups/TermsConditions/TermsConditions";
import "./register.css";

const Register: React.FC = () => {
  const [showTC, setShowTC] = useState<true | false>(false);
  const [showUsertypeInfo, setShowUsertypeInfo] = useState<true | false>(false);
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const navigate = useNavigate();

  // const origin = window.location.origin;
  // const service = origin.replace(/^https?:\/\/|\.com$/g, "");
  const [formData, setFormData] = useState<FormData>({
    // before deployment to PROD change martzync to service variable
    service: "martzync",
    email: "",
    phone_number: "",
    password: "",
    tel_code: "+234",
    password_confirmation: "",
  });
  const [usertype, setUsertype] = useState<{ usertype: string[] }>({
    usertype: [],
  });
  const phonePlaceholders: any = {
    "+234": "e.g 8012345678",
    "+44": "e.g 7123456789",
  };
  const possibleCountries: Record<string, string> = {
    "+234": "Nigeria",
    "+44": "United Kingdom",
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;
    setUsertype((prev) => {
      const usertype = checked
        ? [...prev.usertype, value]
        : prev.usertype.filter((v) => v !== value);
      return { ...prev, usertype };
    });
  };
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const ProceedToTermsAndCondition = (e: React.FormEvent) => {
    e.preventDefault();

    if (usertype.usertype.length === 0) return toast.error("Select usertype");

    // check if password meets criteria without using regex
    const password = formData.password;

    if (!password) {
      toast.error("Password is required");
      return;
    }
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }
    if (!/[A-Za-z]/.test(password)) {
      toast.error("Password must contain at least one letter");
      return;
    }
    if (!/\d/.test(password)) {
      toast.error("Password must contain at least one number");
      return;
    }
    if (!/[^A-Za-z\d]/.test(password)) {
      toast.error("Password must contain at least one special character");
      return;
    }

    if (formData.password !== formData.password_confirmation) {
      toast.error("Passwords do not match");
      return;
    }

    setShowTC(true);
  };
  const handleSubmit = () => {
    const newFormData = {
      ...formData,
      usertype: usertype.usertype,
      country: possibleCountries[formData.tel_code],
    };
    setShowTC(false);
    console.log(newFormData, "newform");
    dispatch(UserSignup(newFormData));
  };
  useEffect(() => {
    if (auth.signup.shouldRedirect) {
      navigate("/auth/login");

      // Reset form data
      setFormData((values: FormData) => {
        return {
          ...values,
          email: "",
          phone_number: "",
          tel_code: "",
          password: "",
          password_confirmation: "",
        };
      });
      setUsertype({ usertype: [] });
    }

    return () => {};
  }, [auth.signup.shouldRedirect, navigate]);

  return (
    <div className="register">
      <div className="register__illustration">
        <img src={illustration} alt="" />
      </div>
      <div className="register__form">
        <h2 className="register__title">Create Account</h2>
        <form
          className="register__form-fields"
          onSubmit={ProceedToTermsAndCondition}
        >
          <div className="register__form-group">
            <label htmlFor="email" className="register__label">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="register__input"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          {auth.signup?.errors?.errors["email"]?.length > 0 &&
            auth.signup.errors.errors["email"].map((v: string, index) => (
              <p className="register_error" key={index}>
                {v}
              </p>
            ))}
          <div className="register__form-group">
            <label htmlFor="phone_number" className="register__label">
              Phone Number
            </label>

            <div className="register__phone-wrapper ">
              {/* Country Code Dropdown */}
              <select
                id="tel_code"
                className="register__country-code"
                value={formData.tel_code}
                onChange={handleChange}
                required
              >
                <option value="+234">🇳🇬 +234</option>
                <option value="+44">🇬🇧 +44</option>
              </select>

              {/* Phone Number Input */}
              <input
                type="tel"
                id="phone_number"
                className="register__input register__number-input"
                value={formData.phone_number}
                onChange={(e) => {
                  const regex = /^[0-9\b]+$/;
                  if (e.target.value === "" || regex.test(e.target.value)) {
                    handleChange(e);
                  }
                }}
                pattern="[0-9]{6,14}"
                placeholder={
                  phonePlaceholders[formData.tel_code] || "Enter phone number"
                }
                required
              />
            </div>
          </div>
          {auth.signup?.errors?.errors["phone_number"]?.length > 0 &&
            auth.signup.errors.errors["phone_number"].map(
              (v: string, index) => (
                <p className="register_error  " key={index}>
                  {v}
                </p>
              )
            )}
          <div className="register__form-group register__form-group--usertype">
            <div className="register__label register__label--help">
              Usertype
              <span className="register__label-help-icon-wrapper">
                <IoMdHelpCircle
                  onClick={() => setShowUsertypeInfo((v) => !v)}
                  className="register__label-help-icon"
                  size={15}
                />
                <BusinessNote show={showUsertypeInfo} />
              </span>
            </div>

            <div className="register__checkbox-group">
              <label className="register__checkbox-label">
                <input
                  type="checkbox"
                  name="usertype"
                  value="user"
                  checked={usertype.usertype.includes("user")}
                  onChange={handleCheckboxChange}
                />
                User
              </label>
              <label className="register__checkbox-label">
                <input
                  type="checkbox"
                  name="usertype"
                  value="business"
                  checked={usertype.usertype.includes("business")}
                  onChange={handleCheckboxChange}
                />
                Business
              </label>
            </div>
          </div>

          {auth.signup?.errors?.errors["usertype"]?.length > 0 &&
            auth.signup.errors.errors["usertype"].map((v: string, index) => (
              <p className="register_error" key={index}>
                {v}
              </p>
            ))}
          <div className="register__form-group">
            <label htmlFor="password" className="register__label">
              Password
            </label>
            <div className="register-position--relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="register__input"
                value={formData.password}
                onChange={handleChange}
                // pattern="^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d[^A-Za-z\d]]{8,}$"
                // title="Password must be at least 8 characters and contain letters, numbers, and at least one special character."
                required
              />
              <div className="register-icon">
                <img src={eye} alt="" onClick={togglePasswordVisibility} />
              </div>
            </div>
          </div>
          {auth.signup?.errors?.errors["password"]?.length > 0 &&
            auth.signup.errors.errors["password"].map((v: string, index) => (
              <p className="register_error" key={index}>
                {v}
              </p>
            ))}
          <div className="register__form-group">
            <label htmlFor="confirmPassword" className="register__label">
              Confirm Password
            </label>
            <div className="register-position--relative">
              <input
                type="password"
                id="password_confirmation"
                className="register__input"
                value={formData.password_confirmation}
                onChange={handleChange}
                required
              />
              {/* <div className="register-icon">
								<img
									src={eye}
									alt=""
								/>
							</div> */}
            </div>
          </div>
          {auth.signup?.errors?.errors["password_confirmation"]?.length > 0 &&
            auth.signup.errors.errors["password_confirmation"].map(
              (v: string, index) => (
                <p key={index} className="register_error">
                  {v}
                </p>
              )
            )}
          <AsyncButton label="Sign up" isLoading={auth.signup.loading}>
            <button className="register__submit">Sign Up</button>
          </AsyncButton>
        </form>
        <p className="register__have-account">
          Already have an account? <NavLink to={"/auth/login"}>Sign in</NavLink>
        </p>
      </div>
      <TermsConditionModal
        handleSubmit={handleSubmit}
        showTermsConditionModal={setShowTC}
        isModalOpen={showTC}
      />
    </div>
  );
};

export default Register;

const BusinessNote: React.FC<{ show: boolean }> = ({ show }) => (
  <div
    className={`register__account_note${
      show ? " register__account_note__show" : ""
    }`}
  >
    If you plan to sell or operate a business, we recommend selecting both user
    types. Please note that KYC is required for the business user type, and you
    will need to provide documents for verification
  </div>
);

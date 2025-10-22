import React, { useState } from "react";
import { LoginFormData } from "@/interfaces/auth";
import "./login.css";
import illustration from "@/assets/images/image 91.png";
import eye from "@/assets/icons/eye icon.png";

import ChangePaswd from "../pop-ups/change-password/ChangePswd";

const EscrowLogin: React.FC = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",

    password: "",
  });
  const [rememberMe, setRememberMe] = useState(true);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };
  const RememberMe = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { checked } = e.target;
    console.log(checked, "checkde");
    setRememberMe(checked);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Clear the form after submission if needed
    setFormData({
      email: "",
      password: "",
    });
  };

  return (
    <div className="login">
      <div className="login__illustration">
        <img src={illustration} alt="" />
      </div>
      <div className="login__form">
        <h2 className="login__title">Login To Escrow Account</h2>
        <form className="login__form-fields" onSubmit={handleSubmit}>
          <div className="login__form-group">
            <label htmlFor="email" className="login__label">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="login__input"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="login__form-group">
            <label htmlFor="password" className="login__label">
              Password
            </label>
            <div className="login-position--relative">
              <input
                type="password"
                id="password"
                className="login__input"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <div className="login-icon">
                <img src={eye} alt="" />
              </div>
            </div>
          </div>

          <div className="login__form-checkbox">
            <div className="checkbox-container">
              <input
                type="checkbox"
                className="login__input__checkbox"
                onChange={RememberMe}
                checked={rememberMe}
                required
              />
              <span className="checkmark"></span>
            </div>
            <label htmlFor="" className="checkbox-label">
              Remember me
            </label>
          </div>
          <button type="submit" className="login__submit">
            Login
          </button>
        </form>
        <p className="login__have-account">Forgot Password</p>
      </div>

      <ChangePaswd />
    </div>
  );
};

export default EscrowLogin;

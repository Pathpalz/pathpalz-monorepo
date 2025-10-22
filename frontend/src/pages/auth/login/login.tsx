import React, { useEffect, useState } from "react";
import { LoginFormData } from "@/interfaces/auth";
import "./login.css";
import illustration from "@/assets/images/image 91.png";
import eye from "@/assets/icons/eye icon.png";
import VerifyEmail from "../pop-ups/verify-email/VerifyEmail";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { resetVerifyEmail, UserLogin } from "@/store/slices/auth";
import ForgotPswd from "../pop-ups/forgot-password/ForgotPswd";
import ChangePswd from "../pop-ups/change-password/ChangePswd";
import { DotLoader } from "react-spinners";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [otpCountdown, setOtpCountdown] = useState<number | null>(null);
  const [forgotPswd, setForgotPswd] = useState(false);
  const [changePswd, setChangePswd] = useState(false);
  const [verifyEmail, setVerifyEmail] = useState(false);
  const dispatch = useAppDispatch();
  const auth = useAppSelector((value) => value.auth);
  const navigate = useNavigate();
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
    setRememberMe(checked);
  };
  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(UserLogin(formData));
  };

  useEffect(() => {
    if (auth.login.showVerifyEmail) {
      setOtpCountdown(5 * 60);
      setVerifyEmail(true);
      dispatch({ type: resetVerifyEmail.type });
    }

  }, [auth.login.showVerifyEmail]);

  useEffect(() => {
    let interval = null;

    if (otpCountdown !== null && otpCountdown > 0) {
      interval = setInterval(() => {
        setOtpCountdown((prev) => (prev !== null ? prev - 1 : null));
      }, 1000);
    }

    if (otpCountdown === 0) {
      clearInterval(interval!);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [otpCountdown]);

  return (
    <div className="login">
      <div className="login__illustration">
        <img
          src={illustration}
          alt=""
        />
      </div>
      <div className="login__form">
        <h2 className="login__title">Login to Account</h2>
        <form
          className="login__form-fields"
          onSubmit={handleSubmit}
        >
          <div className="login__form-group">
            <label
              htmlFor="email"
              className="login__label"
            >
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
            <label
              htmlFor="password"
              className="login__label"
            >
              Password
            </label>
            <div className="login-position--relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="login__input"
                value={formData.password}
                onChange={handleChange}
                pattern="^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d[^A-Za-z\d]]{8,}$"
                title="Password must be at least 8 characters and contain letters, numbers, and at least one special character."
                required

              />
              <div className="login-icon">
                <img
                  src={eye}
                  alt=""
                  onClick={togglePasswordVisibility}
                />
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
              />
              <span className="checkmark"></span>
            </div>
            <label
              htmlFor=""
              className="checkbox-label"
            >
              Remember me
            </label>
          </div>

          <AsyncButton
            isLoading={auth.login.loading}
            label="Login"
          >
            <button
              type="submit"
              className="login__submit"
            >

            </button>
          </AsyncButton>
        </form>
        {auth.login?.errors?.message && (
          <p className="register_error register_error_centralize">
            {auth.login?.errors.message}
          </p>
        )}
        <p
          className="login__have-account"
          onClick={() => {
            navigate("/auth/signup");
          }}
        >
          Don't have an account? <span className="login__login-text">
            Create account
          </span>
        </p>
        <p
          className="login__forgot-pwsd"
          onClick={() => {
            setForgotPswd(true);
            setChangePswd(false);
          }}
        >
          Forgot Password?
        </p>
      </div>


      <VerifyEmail
        countdown={otpCountdown}
        email={formData.email}
        value={verifyEmail}
        resetVerifyEmail={setVerifyEmail}
      />


      {forgotPswd && (
        <ForgotPswd
          value={forgotPswd}
          showChangePswd={setChangePswd}
          showForgotpswd={setForgotPswd}
        />
      )}
      {changePswd && (
        <ChangePswd
          value={changePswd}
          showChangePswd={setChangePswd}
        />
      )}
    </div>
  );
};

export default Login;

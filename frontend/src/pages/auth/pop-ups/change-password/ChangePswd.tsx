import React, { useEffect, useState } from "react";
import "./ChangePswd.css";
import { ChangePswdFormData } from "@/interfaces/auth";
import eye from "@/assets/icons/eye icon.png";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { ChangePassword, resetChangePswdRedirect } from "@/store/slices/auth";
import toast from "react-hot-toast";
import Modal from "react-modal";
import Cancel from "@/components/Cancel/Cancel";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
interface ChangePswdProps {
  showChangePswd: (show: boolean) => void;


  value: boolean;
}

const ChangePswd: React.FC<ChangePswdProps> = ({ showChangePswd, value }) => {
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<ChangePswdFormData>({
    token: "",
    password: "",
    confirmPassword: "",
  });
  const auth = useAppSelector((store) => store.auth);
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };
  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };
  const SubmitNewPassword = (event: React.FormEvent) => {
    event.preventDefault();
    const verifyInputs = Object.values(formData).every((v) => v !== "");
    if (!verifyInputs) return toast.error("All fields are required");
    if (formData.password !== formData.confirmPassword)
      return toast.error("password does not match confirm password");

    dispatch(ChangePassword(formData));
  };

  useEffect(() => {
    if (auth.changePswd.redirect) {
      if (showChangePswd) showChangePswd(false);
      dispatch(resetChangePswdRedirect());
    }

    return () => { };
  }, [auth.changePswd.redirect, showChangePswd]);

  return (
    <Modal
      isOpen={value}
      onRequestClose={() => showChangePswd(false)}
      contentLabel="Change Password"
      style={{
        overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 1000 },
        content: {
          maxWidth: "627px",
          height: "auto",
          padding: 0,
          inset: "20px",
          margin: "auto",
          maxHeight: "max-content",
          borderRadius: "8px",
          background: "#fff",
        },
      }}
    >
      <div className="changepswd-popup__content">
        <Cancel cancelFuncsBoolean={showChangePswd} />
        <div className="changepswd-popup__message">Change Password</div>
        <form className="changepswd-popup__icon" onSubmit={SubmitNewPassword}>
          <div className="changepswd__form-group">
            <label
              htmlFor="email"
              className="changepswd__label"
            >
              Token
            </label>
            <input
              type="text"
              id="token"
              className="changepswd__input"
              value={formData.token}
              onChange={handleChange}
              required
            />
          </div>
          <div className="changepswd__form-group">
            <label
              htmlFor="password"
              className="changepswd__label"
            >
              Password
            </label>
            <div className="changepswd-position--relative">
              <input
                type={`${showPassword ? "text" : "password"}`}
                id="password"
                className="changepswd__input"
                onChange={handleChange}
                value={formData.password}
                pattern="^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d[^A-Za-z\d]]{8,}$"
                title="Password must be at least 8 characters and contain letters, numbers, and at least one special character."
                required
              />
              <div className="changepswd-icon">
                <img
                  src={eye}
                  alt=""
                  onClick={togglePasswordVisibility}
                />
              </div>
            </div>
          </div>
          <div className="changepswd__form-group">
            <label
              htmlFor="confirmPassword"
              className="changepswd__label"
            >
              Confirm Password
            </label>
            <div className="changepswd-position--relative">
              <input
                type="password"
                id="confirmPassword"
                className="changepswd__input"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
            {/* <p className="changepswd_error"></p> */}
          </div>

          <AsyncButton isLoading={auth.changePswd.loading} label="Submit">
            <button
              type="submit"
              className="changepswd__submit"

            >
            </button>
          </AsyncButton>

        </form>
      </div>
    </Modal>
  );
};

export default ChangePswd;

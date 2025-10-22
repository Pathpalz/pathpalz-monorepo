import React, { useEffect, useState } from "react";
import "./ForgotPswd.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { ForgotPassword, resetForgotEmailRedirect } from "@/store/slices/auth";
import { ForgotPswdType } from "@/interfaces/auth";
import { DotLoader } from "react-spinners";
import Modal from "react-modal";
import Cancel from "@/components/Cancel/Cancel";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
const ForgotPswd: React.FC<ForgotPswdType> = ({
  showForgotpswd,
  showChangePswd,
  value,
}) => {
  const [email2, setEmail] = useState<string>("");
  const dispatch = useAppDispatch();
  const auth = useAppSelector((value) => value.auth);
  const errorMessage = auth.forgot_pswd.error;
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { value } = e.target;
    setEmail(() => value);
  };
  useEffect(() => {
    if (auth.forgot_pswd.showChangePswd) {
      showForgotpswd(false);
      showChangePswd(true);
      dispatch({ type: resetForgotEmailRedirect.type });
    }
  }, [auth.forgot_pswd.showChangePswd, showForgotpswd, showChangePswd]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(ForgotPassword({ email: email2 }));
  };

  return (
    <Modal
      isOpen={value}
      onRequestClose={() => showForgotpswd(false)}
      contentLabel="Forgot Password Popup"
      style={{
        overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 1000 },
        content: {
          maxWidth: "627px",
          height: "auto",
          padding: 0,
          margin: "auto",
          maxHeight: "max-content",
          borderRadius: "8px",
          background: "#fff",
          inset: "20px",
        },
      }}
    >
      <form className="forgotpswd-popup__content" onSubmit={handleSubmit}>
        <Cancel cancelFuncsBoolean={showForgotpswd} />
        <div className="forgotpswd-popup__message">Forgot Password</div>
        <div className="forgotpswd-popup__icon">
          <div className="login__form-group">
            <label
              htmlFor="email"
              className="forgotpswd__label"
            >
              Email
            </label>
            <input
              type="email"
              id="email2"
              className="forgotpwd__input"
              value={email2}
              onChange={handleChange}
              required

            />
          </div>
          <AsyncButton isLoading={auth.forgot_pswd.loading} label="Submit">
            <button
              type="submit"
              className="forgotpwd__submit"

            >
            </button>
          </AsyncButton>
        </div>
        {errorMessage && (
          <p className="register_error register_error_centralize">
            {errorMessage}
          </p>
        )}
      </form>
    </Modal>
  );
};

export default ForgotPswd;

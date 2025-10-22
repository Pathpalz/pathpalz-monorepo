import React, { useEffect, useRef, useState } from "react";
import "./VerifyEmail.css";
import { VerifyEmailProps } from "@/interfaces/auth";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { UserLogin_viaOtp, UserProfileData } from "@/store/slices/auth";
import { useNavigate } from "react-router-dom";
import { formatCountdown } from "@/utils/formatters";
import toast from "react-hot-toast";
import { DotLoader } from "react-spinners";
import { decodedAuthToken } from "@/store/helpers/authToken";
import Modal from "react-modal";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { getFromLocalStorage, saveToLocalStorage } from "@/utils/localStorageHandler";
import Cancel from "@/components/Cancel/Cancel";
Modal.setAppElement('#root');
const VerifyEmail: React.FC<VerifyEmailProps> = ({ email, countdown, resetVerifyEmail, value }) => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [otp, setOtp] = useState<string>("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector((value) => value.auth);

  const handleInputChange = (
    index: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value.replace(/\D/g, ""); // Allow only digits
    const updatedOtp = otp.split("");
    updatedOtp[index] = value;
    setOtp(updatedOtp.join(""));

    if (value.length === 1 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    } else if (value.length === 0 && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    const pasteData = event.clipboardData.getData("text").trim();
    if (/^\d{6}$/.test(pasteData)) {
      setOtp(pasteData);
      pasteData.split("").forEach((num, index) => {
        if (inputRefs.current[index]) {
          inputRefs.current[index]!.value = num;
        }
      });
      handleSubmit(pasteData);
    }
    event.preventDefault();
  };

  const handleSubmit = (overrideOtp?: string) => {
    const finalOtp = overrideOtp || otp;
    if (finalOtp.length !== 6) {
      return toast.error("Please enter a complete 6-digit OTP.");
    }
    dispatch(UserLogin_viaOtp({ email, otp: finalOtp }));
  };


  const handleEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };


  useEffect(() => {
    let timeoutId: NodeJS.Timeout | undefined;
    let normal_user_ft = getFromLocalStorage<boolean>("n_user_first-time?");
    let business_user = getFromLocalStorage<boolean>("b_user_first-time?");

    let route = "/";
    if (!normal_user_ft) {
      route = "/user/update-profile";
      saveToLocalStorage("n_user_first-time?", true);
    }
    if (auth.login_viaOtp.shouldRedirect) {
      const usertype = decodedAuthToken()?.usertype;
      dispatch(UserProfileData());
      if (usertype === "business") {
        route = "/business/dashboard/update-profile";
      }
      if (usertype === "platform") {
        route = "/admin/dashboard/overview";
      }
      timeoutId = setTimeout(() => {
        navigate(`${route}`);
      }, 2000);
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [auth.login_viaOtp.shouldRedirect, dispatch]);

  
  const CloseModal = () => {
    console.log("Hello world"); resetVerifyEmail(false);
  };

  return (
    <Modal
      isOpen={value}
      onRequestClose={CloseModal}
      contentLabel="Verify Email"
      shouldCloseOnOverlayClick={true}
      overlayClassName="verify-email--popup__overlay"
      className="verify-email--popup__overlay-content"
    >
      <div className="verify-email--popup__content">
      <Cancel callbackFuncAction={CloseModal} />
        <div className="verify-email--popup__message">Verify your email</div>
        <div className="popup__custom-message">
          A 6-digit code has been sent to your email address{" "}
          {email.slice(0, 3) + "***@" + email.split("@")[1]}
        </div>
        <div className="popup__custom-message__timer">
          Enter the OTP code within{" "}
          <b>{countdown !== null ? formatCountdown(countdown) : ""}</b> mins
        </div>
        <div className="verify-email--popup__icon">
          {Array.from({ length: 6 }).map((_, index) => (
            <input
              onKeyDown={handleEnter}
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              maxLength={1}
              className="verify-email--popup__icon__box"
              onChange={(e) => handleInputChange(index, e)}
              onPaste={handlePaste}
            />
          ))}
        </div>

        <AsyncButton
          isLoading={auth.login_viaOtp.loading}
          label="Submit"
        >
          <button
            className="verify-email--popup__submit-button"
            onClick={() => handleSubmit()}
          ></button>
        </AsyncButton>
      </div>
    </Modal>
  );
};

export default VerifyEmail;

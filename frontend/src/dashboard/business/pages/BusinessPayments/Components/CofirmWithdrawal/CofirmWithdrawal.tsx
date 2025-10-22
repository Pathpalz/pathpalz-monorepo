import Cancel from "@/components/Cancel/Cancel";
import React from "react";
import "./CofirmWithdrawal.css";


interface ConfirmWithdrawModalType {
  gobackFunc: (param: string) => void;
  goFunc: (param: string) => void;
  goBackTo: string;
  to: string;



}

const ConfirmWithdrawal: React.FC<ConfirmWithdrawModalType> = ({ gobackFunc, goBackTo, to, goFunc }) => {

  const nextComponent = () => {
    goFunc(to);
  };
  return (
    <div>
      <Cancel cancelFuncs={gobackFunc} cancelText={goBackTo} />
      <h2 className="business-withdrawal-modal__title business-withdrawal-modal__title--navybluecolor">Confirm Withdrawal</h2>
      <input placeholder="Enter your martzync account password" type="text" className="business-withdrawal-modal__input-field business-withdrawal-modal__input-field--confirm-withdrawal" />
      <button className="business-withdrawal-modal__withdraw-button business-withdrawal-modal__withdraw-button--confirm-withdrawal" onClick={nextComponent}>Confirm</button>
    </div>
  );
};

export default ConfirmWithdrawal;

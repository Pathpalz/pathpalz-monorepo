import React from 'react';
import { IoMdCheckmarkCircle } from 'react-icons/io';
import "./WithdrawalSuccessful.css";
import Cancel from '@/components/Cancel/Cancel';
interface WithdrawalSuccessfulType {
  close: () => void;
  goBackTo: string;

}
function WithdrawalSuccessful({ close }: WithdrawalSuccessfulType) {

  return (
    <div>
      <Cancel callbackFuncAction={close} />
      <h2 className="business-withdrawal-modal__title business-withdrawal-modal__title--navybluecolor">Your £20 Withdrawal is <br /> successfully!</h2>
      <div className="business-withdrawal-modal__suceessful-withdrawal-icon">
        <IoMdCheckmarkCircle />
      </div>
    </div>
  );
}

export default WithdrawalSuccessful;
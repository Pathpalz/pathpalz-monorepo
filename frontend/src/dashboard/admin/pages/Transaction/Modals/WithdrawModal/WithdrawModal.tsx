import React, { useState } from "react";
import Modal from "react-modal";
import "./WithdrawModal.css";
import WithdrawalComponent from "../../Components/Withdrawal/Withdrawal";
import WithdrawalSuccessful from "../../Components/WithdrawalSuccessful/WithdrawalSuccessful";
import ConfirmWithdrawal from "../../Components/CofirmWithdrawal/CofirmWithdrawal";

interface SuccessfulWithdrawModal {
  itemPreviewModalOpen: boolean;
  togglePreviewModal: (param: boolean) => void;
}

const SuccessfulWithdrawModal: React.FC<SuccessfulWithdrawModal> = ({ itemPreviewModalOpen, togglePreviewModal }) => {

  // withdraw | confirm-withdraw |  withdraw-successful
  const [show, setShow] = useState("withdraw");
  const closeBusinessWithdrawalModal = () => {
    togglePreviewModal(false);
    setShow("withdraw");
  };

  const ModalStyleOne = {
    overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
    content: {
      maxWidth: "600px",
      width: "100%",
      height: "max-content",
      margin: "auto",
      padding: "20px 30px",
      border: "none",
      outline: "none",
      fontSize: "17px",
      fontFamily: "Inter",
      borderRadius: "8px",
      background: "#fff",
    },
  };

  const render = () => {
    switch (show) {
      case "withdraw":
        return <WithdrawalComponent goFunc={setShow} to="confirm-withdraw" close={togglePreviewModal} />;
      case "confirm-withdraw":
        return <ConfirmWithdrawal goFunc={setShow} to="withdraw-successful" gobackFunc={setShow} goBackTo={"withdraw"} />;
      case "withdraw-successful":
        return <WithdrawalSuccessful close={closeBusinessWithdrawalModal} goBackTo={"withdraw"} />;
      default:
        return <WithdrawalComponent goFunc={setShow} to="confirm-withdraw" close={togglePreviewModal} />;

    }
  };

  return (
    <Modal
      isOpen={itemPreviewModalOpen}
      onRequestClose={closeBusinessWithdrawalModal}
      contentLabel="Withdrawal Modal"
      style={ModalStyleOne}
    >
      {render()}

    </Modal>

  );
};

export default SuccessfulWithdrawModal;





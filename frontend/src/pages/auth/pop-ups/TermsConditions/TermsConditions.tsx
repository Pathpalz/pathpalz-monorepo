import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import "./TermsConditions.css" 
import { termsHtml } from "@/pages/Policies/TermsAndConditions/TermsAndConditions";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
interface TermsConditionModalType {
  showTermsConditionModal: (show: boolean) => void;
  handleSubmit: () => void;
  isModalOpen: boolean;
}

const TermsConditionModal: React.FC<TermsConditionModalType> = ({ showTermsConditionModal, handleSubmit, isModalOpen }) => {
  const [isTermsAccepted, setIsTermsAccepted] = useState<true | false>(false);
  const navigate = useNavigate();
  const GoToTermsCondition = (param: string) => {
    navigate(param);
  };
  const checkTerms = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { checked } = e.target;
    setIsTermsAccepted(checked);
  };
  const ProceedWithSignup = () => {
    if (!isTermsAccepted) return toast.error("Please accept terms and condition");
    handleSubmit();

  };
  return (
    <Modal
      isOpen={isModalOpen}
      onRequestClose={() => showTermsConditionModal(false)}
      contentLabel="Terms and Condition"
      style={{
        overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 1000, },
        content: {
          maxWidth: "800px",
          height: "auto",
          padding: 0,
          inset:"20px",
          margin: "auto",
          maxHeight: "100%",
          borderRadius: "0",
          background: "#fff",
  
        },
      }}
    >
      <div className="terms-condition__modal">

        <div dangerouslySetInnerHTML={termsHtml}>

        </div>
        <div className="register__form-checkbox">
          <input
            type="checkbox"
            id="termsconditions"
            className="register__input__checkbox"
            checked={isTermsAccepted}
            onChange={checkTerms}
            required
          />
          <label
            htmlFor=""
            className="checkbox-label checkbox-label__terms-condition"
          >
            I agree to the{" "}
            <u className="privacy-blue__rmv-underline"

              onClick={() => GoToTermsCondition("/policies/terms-conditions")}

            > terms & conditions </u>
            and <u className="privacy-blue"

              onClick={() => GoToTermsCondition("/policies/privacy-policy")}

            >privacy policy</u>
          </label>
        </div>
        <button className="register__submit" onClick={ProceedWithSignup}>Continue</button>
      </div>

    </Modal>
  );
};

export default TermsConditionModal;

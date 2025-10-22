import "./PremiumAlertModal.css";
import Modal from "react-modal";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { openActiveModal, setActiveModal } from "@/store/slices/customisestore";

Modal.setAppElement("#root");

const PremiumAlertModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const { activeModal, isActiveModalOpen } = useAppSelector(
    (state) => state.customiseStore
  );

  const calculateModalLeft = () => {
    const totalWidth = window.innerWidth;
    const sideNavWidth = 250;
    const modalLeftValue = sideNavWidth + 0.5 * (totalWidth - sideNavWidth);
    return modalLeftValue;
  };

  const closePremiumAlertModal = () => {
    dispatch(openActiveModal(false));
  };

  const proceedPremiumAlert = () => {
    console.log("proceed premium");
    dispatch(setActiveModal("paymentModal"));
  };
  return (
    <div>
      <Modal
        isOpen={activeModal === "premiumAlertModal" ? isActiveModalOpen : false}
        onRequestClose={closePremiumAlertModal}
        contentLabel="Confirm Delete"
        className="customisestore__premiumalert__modal"
        style={{
          overlay: {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 3,
          },
          content: {
            width: "90%",
            margin: "auto",
            padding: "15px",
            borderRadius: "8px",
            background: "#fff",
            position: "absolute",
            top: "50%",
            left: "50%",
            right: "auto",
            bottom: "auto",
            marginRight: "-50%",
            transform: "translate(-50%, -50%)",
          },
        }}
      >
        {/* {deleteLoading ? <div>Deleting...</div> : <div>yes or no</div>} */}
        <div className="customisestore__premiumalert__modal__subcontainer">
          <div>
            <h3>Premium Service Alert!</h3>
            <p>
              This feature provides a customizable business card for your
              storefront, available as a premium service. A payment of
              <span> £10 </span>
              is required to proceed.{" "}
            </p>
            <p>Would you like to continue?</p>
            <div className="customisestore__premiumalert__modal__buttons">
              <button
                className="customisestore__premiumalert__modal__yes__button"
                onClick={proceedPremiumAlert}
              >
                Yes, Proceed
              </button>
              <button
                className="customisestore__premiumalert__modal__no__button"
                onClick={closePremiumAlertModal}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default PremiumAlertModal;

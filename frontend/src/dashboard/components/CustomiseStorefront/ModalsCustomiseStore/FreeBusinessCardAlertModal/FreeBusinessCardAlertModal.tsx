import { useAppDispatch, useAppSelector } from "@/store/hook";
import { openActiveModal, setActiveModal } from "@/store/slices/customisestore";
import Modal from "react-modal";
import "./FreeBusinessCardAlertModal.css";

Modal.setAppElement("#root");

const FreeBusinessCardAlertModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const { activeModal, isActiveModalOpen } = useAppSelector(
    (state) => state.customiseStore
  );

  const closePremiumAlertModal = () => {
    dispatch(openActiveModal(false));
  };

  const ProceedToBusinessCreateCards = () => {
    dispatch({ type: setActiveModal.type, payload: "businessInfoModal" });
    dispatch({ type: openActiveModal.type, payload: true });
  };
  return (
    <div>
      <Modal
        isOpen={activeModal === "freeAlertModal" ? isActiveModalOpen : false}
        onRequestClose={closePremiumAlertModal}
        contentLabel="Confirm Delete"
        className="customisestore__freealert__modal"
        style={{
          overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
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
        <div className="customisestore__freealert__modal__subcontainer">
          <div>
            <h3>🎉Your First Digital Business Card is Free!</h3>
            <p>
              Create your first Martzync digital business card at no cost — it's
              on us! Want to create more? Additional cards are part of our
              premium service and available for just £10 each.
            </p>
            <div className="customisestore__freealert__modal__buttons">
              <button
                className="customisestore__freealert__modal__yes__button"
                onClick={ProceedToBusinessCreateCards}
              >
                Create First Digital Card
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default FreeBusinessCardAlertModal;

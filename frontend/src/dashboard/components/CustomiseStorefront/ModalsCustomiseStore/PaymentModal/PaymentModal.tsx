import "./PaymentModal.css";
import Modal from "react-modal";
import {
  // setActiveModal,

  openActiveModal,
  setActiveModal,
} from "@/store/slices/customisestore";
import { useAppDispatch, useAppSelector } from "@/store/hook";

import PaymentMethods from "@/components/PaymentMethods/PaymentMethods";

const PaymentModal: React.FC = () => {
  const dispatch = useAppDispatch();

  const { activeModal, isActiveModalOpen } = useAppSelector(
    (state) => state.customiseStore
  );

  const closePaymentModal = () => {
    dispatch(openActiveModal(false));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    dispatch({
      type: setActiveModal.type,
      payload: "businessTransactionSuccessful",
    });
    dispatch({ type: openActiveModal.type, payload: true });
  };

  return (
    <div>
      <div>
        <Modal
          isOpen={activeModal === "paymentModal" ? isActiveModalOpen : false}
          onRequestClose={closePaymentModal}
          contentLabel="Confirm Delete"
          className="customisestore__payment__modal"
          style={{
            overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
            content: {
              margin: "auto",
              padding: "20px",
              borderRadius: "8px",
              background: "#fff",
              position: "absolute",
              left: `50%`,
              top: "50%",
              transform: " translate(-50%, -50%)",
              width: "90%",
            },
          }}
        >
          <PaymentMethods paymentType={"business-card"} />
        </Modal>
      </div>
    </div>
  );
};

export default PaymentModal;

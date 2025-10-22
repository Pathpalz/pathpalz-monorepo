import { IoMdCheckmarkCircle } from "react-icons/io";
import { NavLink } from "react-router-dom";
import "./TransactionSuccessful.css";
import Modal from "react-modal";
import {
	// setActiveModal,
	setActivePaymentMenu,
	openActiveModal,
	setActiveModal,
} from "@/store/slices/customisestore";
import { useAppDispatch, useAppSelector } from "@/store/hook";
function BusinessCardPaymentSuccessful() {
	const dispatch = useAppDispatch();
	const { activeModal, isActiveModalOpen, activePaymentMenu } = useAppSelector(
		(state) => state.customiseStore
	);
	const closeModal = () => {
		dispatch(openActiveModal(false));
	};
	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		dispatch({ type: setActiveModal.type, payload: "businessInfoModal" });
		dispatch({ type: openActiveModal.type, payload: true });
	};
	return (
		<Modal
			isOpen={
				activeModal === "businessTransactionSuccessful"
					? isActiveModalOpen
					: false
			}
			onRequestClose={closeModal}
			contentLabel="Business Transaction"
			className="Business_card_payment__popup"
			style={{
				overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
				content: {
					margin: "auto",
					padding: "20px",
					borderRadius: "8px",
					background: "#fff",
					// width: "50%",
					width: "500px",
				},
			}}
		>
			<div className="Business_card_payment_successful-success">
				<div className="Business_card_payment__message">
					Your payment of £10 for a Business card is successfully
				</div>
				<div className="Business_card_payment__icon">
					<IoMdCheckmarkCircle
						height={40}
						width={40}
					/>
				</div>
				{/* <div className="Business_card_payment__order-number">
					Your order number is{" "}
					<span className="Business_card_payment__order-id">You</span>
				</div> */}
				<div className="Business_card_payment__actions">
					<button onClick={handleSubmit}>Continue</button>
				</div>
			</div>
		</Modal>
	);
}

export default BusinessCardPaymentSuccessful;

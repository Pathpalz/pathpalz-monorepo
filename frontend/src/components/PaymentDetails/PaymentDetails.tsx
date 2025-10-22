// import { CreditCard, Bank, X } from "lucide-react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useState } from "react";
import "./PaymentDetails.css";

interface PaymentDetailsProps {
	close: (value: boolean) => void;
}

function PaymentDetails({ close }: PaymentDetailsProps) {
	const [paymentMethod, setPaymentMethod] = useState("card");

	return (
		<div className="payment-overlay">
			<div className="payment-popup">
				<div className="payment-header">
					<div className="payment-title">Payment to Payzync</div>
					<button
						className="payment-close-btn"
						onClick={() => close(false)}
					>
						x
					</button>
				</div>

				<div className="payment-types">
					<div
						onClick={() => setPaymentMethod("card")}
						className={`payment-type ${
							paymentMethod == "card" ? "payment-type__active" : ""
						}`}
					>
						<span className="payment-type__icon">
							<Icon icon="hugeicons:credit-card-pos" />
						</span>
						<span>Card</span>
					</div>
					<div
						onClick={() => setPaymentMethod("transfer")}
						className={`payment-type ${
							paymentMethod == "transfer" ? "payment-type__active" : ""
						}`}
					>
						<span className="payment-type__icon">
							<Icon icon="material-symbols:arrow-insert" />
						</span>
						<span>Transfer</span>
					</div>
				</div>

				{paymentMethod === "card" ? (
					<form className="payment-form">
						<div className="form-group">
							<label htmlFor="cardDetails">Enter your card details</label>
							<input
								type="text"
								id="cardDetails"
								placeholder="Name on Card"
							/>
						</div>

						<div className="form-row">
							<div className="form-group">
								<label htmlFor="expiryDate">Expiry Date</label>
								<input
									type="text"
									id="expiryDate"
									placeholder="mm/yy"
								/>
							</div>
							<div className="form-group">
								<label htmlFor="cvv">CVV</label>
								<input
									type="text"
									placeholder="123"
									id="cvv"
									maxLength={3}
								/>
							</div>
						</div>

						<div className="form-group">
							<label htmlFor="cardNumber">Card Number</label>
							<input
								type="text"
								id="cardNumber"
								placeholder="0000 0000 0000 0000"
							/>
						</div>

						<div className="card-options">
							<div className="save-card">
								<input
									type="checkbox"
									id="saveCard"
								/>
								<label htmlFor="saveCard">Save as default card</label>
							</div>
							<div className="card-type">
								<Icon
									height={25}
									width={40}
									icon="uim:master-card"
								/>
							</div>
						</div>

						<button
							type="submit"
							className="payment-submit-btn"
						>
							Add Card
						</button>
					</form>
				) : (
					<div className="PaymentTranfer-container">
						<div className="PaymentTranfer-title">
							Transfer E1,020 to Martzync Checkout
						</div>
						<div className="PaymentTranfer-container-heading">Bank Name</div>
						<div className="PaymentTranfer-container-value">Martzync Azatme</div>
						<div className="PaymentTranfer-container-heading">
							Account Number
						</div>
						<div className="PaymentTranfer-container-value">123456789</div>
						<div className="PaymentTranfer-container-heading">Amount</div>
						<div className="PaymentTranfer-container-value">E1,020</div>
						<div className="PaymentTranfer__bottom-title ">
							Please close this page after transfer is completed
						</div>
						<div className="PaymentTranfer__okay-thumb">
							<Icon
								height={45}
								width={45}
								icon="icon-park-solid:good-two"
							/>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}

export default PaymentDetails;

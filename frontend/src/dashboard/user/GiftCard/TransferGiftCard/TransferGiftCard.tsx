import { NavLink } from "react-router-dom";
import "./TransferGiftCard.css";
function TransferGiftCard() {
	return (
		<div className="transfer-gift-card">
			<div className="transfer-gift-card__top-banner"></div>
			<div className="transfer-gift-card__container">
				<div className="transfer-gift-card__input-form">
					<div className="transfer-gift-card__balance-info">
						<span className="transfer-gift-card__label-text">
							Transfer Gift Card
						</span>
						<span className="transfer-gift-card__shopping">
							<NavLink to="/gift-cards">
								<span className="transfer-gift-card__shopping-text">
									Start shopping
								</span>
							</NavLink>
						</span>
					</div>
					<div className="transfer-gift-card__form-fields">
						<div className="transfer-gift-card__form-field">
							<label
								htmlFor="amount"
								className="transfer-gift-card__label"
							>
								Gift Card Amount
							</label>
							<input
								type="number"
								name="amount"
								id="amount"
								className="transfer-gift-card__input"
							/>
						</div>
						<div className="transfer-gift-card__form-field">
							<label
								htmlFor="gift-card-code"
								className="transfer-gift-card__label"
							>
								Gift Card Code
							</label>
							<input
								type="text"
								name="gift-card-code"
								id="gift-card-code"
								className="transfer-gift-card__input"
							/>
						</div>
						<div className="transfer-gift-card__delivery-options">
							<span className="transfer-gift-card__label">Delivery</span>
							<span className="transfer-gift-card__delivery-option">Email</span>
							<div className="transfer-gift-card__delivery-option transfer-gift-card__delivery-option--active">
								Text Message
							</div>
						</div>
						<div className="transfer-gift-card__form-field">
							<label
								htmlFor="receiver-name"
								className="transfer-gift-card__label"
							>
								Receiver's Name
							</label>
							<input
								type="text"
								name="receiver-name"
								id="receiver-name"
								className="transfer-gift-card__input"
							/>
						</div>
						<div className="transfer-gift-card__form-field">
							<label
								htmlFor="receiver-phone"
								className="transfer-gift-card__label"
							>
								Receiver's Phone Number
							</label>
							<input
								type="text"
								name="receiver-phone"
								id="receiver-phone"
								className="transfer-gift-card__input"
							/>
						</div>
						<div className="transfer-gift-card__form-field">
							<label
								htmlFor="gift-message"
								className="transfer-gift-card__label"
							>
								Gift Message
							</label>
							<input
								type="text"
								name="gift-message"
								id="gift-message"
								className="transfer-gift-card__input"
								placeholder="Hope you enjoy this Martzync Gift Card!"
							/>
						</div>
						<div className="transfer-gift-card__form-field">
							<label
								htmlFor="delivery-date"
								className="transfer-gift-card__label"
							>
								Delivery Date
							</label>
							<input
								type="date"
								name="delivery-date"
								id="delivery-date"
								className="transfer-gift-card__input"
							/>
						</div>
						<div className="transfer-gift-card__form-button-field">
							<div className="transfer-gift-card__label"></div>
							<button className="transfer-gift-card__submit-button">
								Transfer Gift card
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default TransferGiftCard;

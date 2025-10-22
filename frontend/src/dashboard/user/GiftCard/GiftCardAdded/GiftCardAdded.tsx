import { Icon } from "@iconify/react/dist/iconify.js";
import "./GiftCardAdded.css";
function GiftCardAdded() {
	return (
		<div className="gift-card-added">

				<div className="gift-card-added__greeting">Hello, James Matthew</div>
				<div className="gift-card-added__message">
					<div className="gift-card-added__check-icon">
						<Icon
							icon="fluent-mdl2:check-mark"
							className="gift-card-added__doughnut-complete-icon"
						/>
					</div>
					<div className="gift-card-added__info-text">
						£40 has been successfully added to your account. You can view your
						balance at any time in your account settings.
					</div>
				</div>
				<div className="gift-card-added__balance">
					<div className="gift-card-added__balance-label">Previous Balance</div>
					<div className="gift-card-added__balance-amount">£0.00</div>
				</div>
				<div className="gift-card-added__balance">
					<div className="gift-card-added__balance-label">
						Gift Card Redeemed
					</div>
					<div className="gift-card-added__balance-amount">£0.00</div>
				</div>
				<div className="gift-card-added__balance">
					<div className="gift-card-added__balance-label">Previous Balance</div>
					<div className="gift-card-added__balance-amount">£0.00</div>
				</div>
				<div className="gift-card-added__balance">
					<div className="gift-card-added__balance-label">New Balance</div>
					<div className="gift-card-added__balance-amount">£0.00</div>
				</div>
				<div className="gift-card-added__thank-you-button">
					<button className="gift-card-added__button">Send a Thank you</button>
				</div>
				<div className="gift-card-added__actions">
					<div className="gift-card-added__action">
						<div className="gift-card-added__action-label">
							Redeem another Gift Card
						</div>
						<div className="gift-card-added__action-icon">
							<Icon icon="fontisto:angle-right" />
						</div>
					</div>
					<div className="gift-card-added__action">
						<div className="gift-card-added__action-label">Start shopping</div>
						<div className="gift-card-added__action-icon">
							<Icon icon="fontisto:angle-right" />
						</div>
					</div>
			</div>
		</div>
	);
}

export default GiftCardAdded;

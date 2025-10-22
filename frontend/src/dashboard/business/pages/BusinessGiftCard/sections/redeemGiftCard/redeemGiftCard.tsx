import { Icon } from "@iconify/react/dist/iconify.js";
import "./redeemGiftCard.css";
import { useState } from "react";

interface RedeemGiftCardProps {
	ChangeTab: (tab: string) => void;
	paymentFunc: (tab: boolean) => void;
}

const RedeemGiftCard: React.FC<RedeemGiftCardProps> = ({
	ChangeTab,
	paymentFunc,
}) => {
	// const [
	// 	formData,
	// 	//  setFormData
	// ] = useState({
	// 	gift_card_name: "",
	// 	number_of_item: "",
	// 	condition: "",
	// 	brand_name: "",
	// 	description: "",
	// 	material: "",
	// 	color: "",
	// 	set_expiry: "false",
	// });
	// const handleChange = () => {};
  // interface FormData {
  //   gift_card_name: string;
  //   number_of_item: string;
  //   condition: string;
  //   brand_name: string;
  //   description: string;
  //   material: string;
  //   color: string;
  //   set_expiry: string;
  // }
const [isGiftCardDataLoaded,setIsGiftCardDataLoaded] = useState(false)
  const handleSubmit = (event: React.FormEvent<HTMLButtonElement>): void => {
    event.preventDefault();
    setIsGiftCardDataLoaded(true)
  };
	return (
		<div className="redeemGiftCard">
			<div className="redeemGiftCard-left">
				<div
					className="redeem-giftCard__title"
					onClick={() => {
						ChangeTab("Overview");
					}}
				>
					<span className="redeem-giftCard__back-icon">
						<Icon icon="ic:outline-arrow-back" />
					</span>{" "}
					Reload Gift Card
				</div>
				<div className="redeem-giftCard__text">Gift card details</div>
				<div className="redeem-giftCard__form">
					<div className="redeem-giftCard__form-group">
						<div className="redeem-giftCard__field">
							<label
								htmlFor="item_name"
								className="redeem-giftCard__label"
							>
								Enter gift card code{" "}
								<span className="redeem-giftCard__input-required">*</span>
							</label>
							<input
								type="text"
								id="item_name"
								className="redeem-giftCard__input"
								// value={formData.gift_card_name}
								// onChange={handleChange}
							/>
						</div>
					</div>
					<div className="redeem-giftCard__fileUpload-button-wrap">
						<button
							onClick={handleSubmit}
							className="redeem-giftCard__fileUpload-button"
						>
							View Card Details
						</button>
					</div>
					{isGiftCardDataLoaded && (
						<div>
							<div className="redeem-giftCard__result">
								<div className="redeem-giftCard__result-left">
									<div className="redeem-giftCard__result-left-item">
										Gift Card Name
									</div>
									<div className="redeem-giftCard__result-left-item">
										Description
									</div>
									<div className="redeem-giftCard__result-left-item">Store</div>
									<div className="redeem-giftCard__result-left-item">
										Amount to Load
									</div>
								</div>
								<div className="redeem-giftCard__result-right">
									<div className="redeem-giftCard__result-right-item">
										Tomi Machado
									</div>
									<div className="redeem-giftCard__result-right-item">
										Birthday Gift
									</div>
									<div className="redeem-giftCard__result-right-item">
										Tema Clothing
									</div>
									<div className="redeem-giftCard__result-right-item redeem-giftCard__result-amount">
										<input
											type="number"
											name=""
											placeholder="50.00"
											id=""
											className="redeem-giftCard__result-input"
										/>
									</div>
									<div></div>
								</div>
							</div>
							<div className="redeem-giftCard__load-card">
								<button
									onClick={() => paymentFunc(true)}
								>
									Load Gift Card
								</button>
							</div>
						</div>
					)}
				</div>
			</div>
			<div className="redeemGiftCard-right">
				<div className="redeem-giftCard__balance">
					<div className="redeem-giftCard__balance-info">
						<div className="redeem-giftCard__balance-label">
							Current Gift Card Balance
						</div>
						<div className="redeem-giftCard__balance-amount">E 0.00</div>
					</div>
				</div>
				<div
					className="redeem-giftCard__card-history"
					onClick={() => ChangeTab("Overview")}
				>
					View card history
				</div>
			</div>
		</div>
	);
};

export default RedeemGiftCard;

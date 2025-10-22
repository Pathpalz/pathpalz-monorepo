import Rating from "@/components/Rating/Rating";
import "./SellerFeedback.css";
import image2 from "@/assets/images/test/image 220.png";
import { useState } from "react";
const SellerFeedback = () => {
	const [tab, setTab] = useState("send-feedback");
	return (
		<div className="seller-feedback">
			<div className="seller-feedback__header">
				<div
					className={`seller-feedback__title ${
						tab === "send-feedback" ? "seller-feedback__title--active" : ""
					} `}
					onClick={() => setTab("send-feedback")}
				>
					Seller Feedback
				</div>
				<div
					className={`seller-feedback__title ${
						tab === "view-feedback" ? "seller-feedback__title--active" : ""
					} `}
					onClick={() => setTab("view-feedback")}
				>
					Completed Feedback
				</div>
			</div>
			{tab === "view-feedback" && (
				<>
					<CompletedFeedback />
					<CompletedFeedback />
				</>
			)}
			{tab === "send-feedback" && (
				<>
					<SubmitFeedback />
				</>
			)}
		</div>
	);
};

export default SellerFeedback;

function SubmitFeedback() {
	return (
		<div>
			<div className="seller-feedback__content">
				<div className="seller-feedback__seller-info">
					<div className="seller-feedback__label">Seller</div>
					<div className="seller-feedback__name">Tema Store</div>
					<div className="seller-feedback__visit-store">
						<a
							href="#"
							className="seller-feedback__store-link"
						>
							Visit Seller's Store
						</a>
					</div>
				</div>
				<div className="seller-feedback__product-info">
					<div className="seller-feedback__label">PRODUCT SOLD</div>
					<div className="seller-feedback__product">
						<div className="seller-feedback__product-image">
							<img
								src={image2}
								alt=""
							/>
						</div>
						<div className="seller-feedback__product-name">
							Shein 2 Pack Shirt for Woman
						</div>
					</div>
				</div>
				<div className="seller-feedback__order-info">
					<div className="seller-feedback__label">ORDER INFO</div>
					<div className="seller-feedback__order-date">9th December, 2024</div>
					<div className="seller-feedback__order-number">
						Order No: 00012784
					</div>
				</div>
			</div>

			<div className="seller-feedback__form-item">
				<div className="seller-feedback__form-label">Rating *</div>
				<div className="seller-feedback__rating">
					<Rating number={3} />
				</div>
			</div>
			<div className="seller-feedback__form-item">
				<div className="seller-feedback__form-label">Comment</div>
				<div className="seller-feedback__textarea">
					<textarea
						className="seller-feedback__comment-input"
						rows={6}
						placeholder="Share your thoughts about the product you purchased"
					></textarea>
				</div>
			</div>
			<div className="seller-feedback__form-item">
				<div className="seller-feedback__form-label">Item match*</div>
				<div className="seller-feedback__fit-options">
					<div className="seller-feedback__fit-option">
						<input
							type="radio"
							name="fit"
							id="true-size"
						/>
						<label
							htmlFor="true-size"
							className="seller-feedback__fit-label"
						>
							Yes
						</label>
					</div>
					<div className="seller-feedback__fit-option">
						<input
							type="radio"
							name="fit"
							id="large"
						/>
						<label
							htmlFor="large"
							className="seller-feedback__fit-label"
						>
							No
						</label>
					</div>
				</div>
			</div>
			<div className="seller-feedback__form-item">
				<div className="seller-feedback__form-label"></div>
				<div className="seller-feedback__profile-visibility">
					<input
						type="radio"
						name="profile-visibility"
						id="hide-photo"
						className="seller-feedback__profile-visibility-input"
					/>
					<label
						htmlFor="hide-photo"
						className="seller-feedback__profile-visibility-label"
					>
						Hide your profile photo from public view
					</label>
				</div>
			</div>
			<div className="seller-feedback__form-item">
				<div className="seller-feedback__submit-button">
					<button className="seller-feedback__submit-btn">Submit</button>
				</div>
			</div>
		</div>
	);
}

function CompletedFeedback() {
	return (
		<div>
			<div className="seller-feedback__content">
				<div className="seller-feedback__seller-info">
					<div className="seller-feedback__label">Seller</div>
					<div className="seller-feedback__name">Tema Store</div>
					<div className="seller-feedback__visit-store">
						<a
							href="#"
							className="seller-feedback__store-link"
						>
							Visit Seller's Store
						</a>
					</div>
					<div className="seller-feedback__rating">
						<Rating number={3} />
					</div>
					<div className="seller-feedback__rating-text">Very Satisfied</div>
				</div>
				<div className="seller-feedback__product-info">
					<div className="seller-feedback__label">PRODUCT SOLD</div>
					<div className="seller-feedback__product">
						<div className="seller-feedback__product-image">
							<img
								src={image2}
								alt=""
							/>
						</div>
						<div className="seller-feedback__product-name">
							Shein 2 Pack Shirt for Woman
						</div>
					</div>
				</div>
				<div className="seller-feedback__order-info">
					<div className="seller-feedback__label">ORDER INFO</div>
					<div className="seller-feedback__order-date">9th December, 2024</div>
					<div className="seller-feedback__order-number">
						Order No: 00012784
					</div>
				</div>
			</div>
		</div>
	);
}

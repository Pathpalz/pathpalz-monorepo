import Modal from "react-modal";
import "./ProductReviewModal.css";

Modal.setAppElement("#root");

import { personalInfo } from "@/interfaces/user";
import React, { useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import image from "@/assets/images/test/image 220.png";
import { reviewType } from "@/interfaces/review";
interface ProductPreviewModalProps {
	itemPreviewModalOpen: boolean;
	Item: reviewType | null;
	verifyFunction: (param: string) => void;

	togglePreviewModal: (param: boolean) => void;
	productIndex?: string | number;
}

const ProductPreviewModal: React.FC<ProductPreviewModalProps> = ({
	itemPreviewModalOpen,
	Item,
	togglePreviewModal,
	verifyFunction,
}) => {
	const [activeComponent, setActiveComponent] = useState("show-product");
	const ModalStyleOne = {
		overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)",zIndex: 3 },
		content: {
			maxWidth: "600px",
			width: "100%",
			maxHeight: activeComponent === "show-product" ? "700px" : "470px",
			height: "90%",
			margin: "auto",
			padding: "20px 30px",
			border: "none",
			outline: "none",
			fontSize: "17px",
			fontFamily: "Inter",
			borderRadius: "8px",
			background: "#fff",
		},
	};
	const CloseModal = () => {
		togglePreviewModal(false);
		setActiveComponent("show-product");
	};
	return (
		<div>
			<Modal
				isOpen={itemPreviewModalOpen}
				onRequestClose={CloseModal}
				contentLabel="Preview your first product"
				style={ModalStyleOne}
			>
				{activeComponent === "show-product" && (
					<ProductData Item={Item} toggleReply={setActiveComponent} />
				)}
				{activeComponent === "reply-to-review" && (
					<ReplyToProductReview closeModal={CloseModal} />
				)}
			</Modal>
		</div>
	);
};

export default ProductPreviewModal;

function ProductData({
	toggleReply,
  Item
}: {
	toggleReply: React.Dispatch<React.SetStateAction<string>>;
  Item: reviewType
}) {
	return (
		<div className="admin-review__previewmodal__content__container">
			<div className="admin-review__previewmodal__product">
				<div className="admin-review__previewmodal__product__info">
					<div className="admin-review__previewmodal__product__name">
						{"missing"}
					</div>
					<div className="admin-review__previewmodal__product__image">
						<img
							src={image}
							alt="Product"
							className="admin-review__previewmodal__product__img"
						/>
					</div>
				</div>
			</div>

			<h3 className="admin-review__previewmodal__section-title">
				Product Information
			</h3>
			<div className="admin-review__previewmodal__details">
				<div className="admin-review__previewmodal__details__row">
					<div className="admin-review__previewmodal__details__label">
						Colour
					</div>
					<div className="admin-review__previewmodal__details__value">
						Orange
					</div>
				</div>
				<div className="admin-review__previewmodal__details__row">
					<div className="admin-review__previewmodal__details__label">
						Overall Fit
					</div>
					<div className="admin-review__previewmodal__details__value">
						True Size
					</div>
				</div>
				<div className="admin-review__previewmodal__details__row">
					<div className="admin-review__previewmodal__details__label">Size</div>
					<div className="admin-review__previewmodal__details__value">M</div>
				</div>
				<div className="admin-review__previewmodal__details__row">
					<div className="admin-review__previewmodal__details__label">
						Submitted by
					</div>
					<div className="admin-review__previewmodal__details__value">
						missing
					</div>
				</div>
				<div className="admin-review__previewmodal__details__row">
					<div className="admin-review__previewmodal__details__label">
						Seller
					</div>
					<div className="admin-review__previewmodal__details__value">
						Tema Store
					</div>
				</div>
			</div>

			<h3 className="admin-review__previewmodal__section-title">
				Order Information
			</h3>
			<div className="admin-review__previewmodal__details">
				<div className="admin-review__previewmodal__details__row">
					<div className="admin-review__previewmodal__details__label">
						Order ID
					</div>
					<div className="admin-review__previewmodal__details__value">
						108984748
					</div>
				</div>
				<div className="admin-review__previewmodal__details__row">
					<div className="admin-review__previewmodal__details__label">
						Delivered by
					</div>
					<div className="admin-review__previewmodal__details__value">Evri</div>
				</div>
				<div className="admin-review__previewmodal__details__row">
					<div className="admin-review__previewmodal__details__label">
						Tracking ID
					</div>
					<div className="admin-review__previewmodal__details__value">
						<div className="admin-review__previewmodal__details__tracking-id">
							EVRI087778
						</div>
						<div className="admin-review__previewmodal__details__link">
							View More Order Info
						</div>
					</div>
				</div>
			</div>

			<h3 className="admin-review__previewmodal__section-title">
				Media Upload
			</h3>
			<div className="admin-review__previewmodal__media">
				<div className="admin-review__previewmodal__media__label">Image</div>
				<div className="admin-review__previewmodal__media__icon">
					<Icon icon="mingcute:attachment-fill" />
				</div>
			</div>

			<h3 className="admin-review__previewmodal__section-title">
				Reviewer's Comment
			</h3>
			<p className="admin-review__previewmodal__comment">
				I've been using these Bluetooth Wireless Earbuds for about two weeks
				now, and I'm really impressed with the sound quality! The bass is deep,
				and the connection is stable even when I’m moving around. Battery life
				is solid—lasts me about 5-6 hours on a single charge.
			</p>

			<div className="admin-review__previewmodal__actions">
				<button
					className="admin-review__previewmodal__action-button"
					onClick={() => toggleReply("reply-to-review")}
				>
					<Icon icon="carbon:reply" />
					<span>Reply</span>
				</button>
				<button className="admin-review__previewmodal__action-button">
					<Icon icon="material-symbols:flag-outline" />
					<span>Mark as Reviewed</span>
				</button>
				<button className="admin-review__previewmodal__action-button">
					<Icon icon="material-symbols:flag-outline" />
					<span>Flag</span>
				</button>
			</div>
		</div>
	);
}
function ReplyToProductReview({ closeModal }: { closeModal: () => void }) {
	return (
		<div className="reply-to-review">
			<h3 className="reply-to-review__title">Reply to Product Review</h3>

			<div className="reply-to-review__form-group">
				<label
					className="reply-to-review__label"
					htmlFor="usertype"
				>
					Select usertype to reply to
				</label>
				<div className="reply-to-review__input-container">
					<select
						name=""
						id="usertype"
						className="reply-to-review__input"
					>
						<option value="Buyer/User">Buyer/User</option>
						<option value="Seller/Business">Seller/Business</option>
					</select> 
				</div>
			</div>

			<div className="reply-to-review__form-group">
				<label
					className="reply-to-review__label"
					htmlFor="comment"
				>
					Comment
				</label>
				<div className="reply-to-review__textarea-container">
					<textarea
						name="comment"
						id="comment"
						className="reply-to-review__textarea"
					></textarea>
				</div>
			</div>

			<div className="reply-to-review__actions">
				<button className="reply-to-review__button reply-to-review__button--send">
					Yes, send email
				</button>
				<button
					className="reply-to-review__button reply-to-review__button--cancel"
					onClick={closeModal}
				>
					Cancel
				</button>
			</div>
		</div>
	);
}

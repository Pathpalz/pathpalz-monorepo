import Modal from "react-modal";
import "./TransactionReviewModal.css";
Modal.setAppElement("#root");
import React, { useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import image from "@/assets/images/test/image 220.png";
import { reviewType } from "@/interfaces/review";
import siteinfo from "@/siteInfo.json";
import Cancel from "@/components/Cancel/Cancel";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { useNavigate } from "react-router-dom";
import { correctImgPath } from "@/utils/correctImagePath";
interface TransactionReviewModalProps {
  itemPreviewModalOpen: boolean;
  Item: any;

  togglePreviewModal: (param: boolean) => void;
  productIndex?: string | number;
}

const TransactionReviewModal: React.FC<TransactionReviewModalProps> = ({
  itemPreviewModalOpen,
  Item,
  togglePreviewModal,
}) => {
  const [activeComponent, setActiveComponent] = useState("transaction-preview");
  const ModalStyleOne = {
    overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
    content: {
      maxWidth: "600px",
      width: "95%",
      height: "95%",
      border: "none",
      outline: "none",
      fontSize: "17px",
      fontFamily: "Inter",
      borderRadius: "8px",
      background: "#fff",
      left: " 50%",
      top: "50%",
      transform: "translate(-50%, -50%)",
    },
  };
  const CloseModal = () => {
    togglePreviewModal(false);
    setActiveComponent("transaction-preview");
  };
  const BackFunc = (params: string | boolean) => {
    if (typeof params === "boolean") return;
    setActiveComponent(params);
  };
  return (
    <div>
      <Modal
        isOpen={itemPreviewModalOpen}
        onRequestClose={CloseModal}
        contentLabel="Preview your first product"
        style={ModalStyleOne}
      >
        {activeComponent === "transaction-preview" && (
          <TransactionPreview
            Item={Item}
            closeModal={CloseModal}
            toggleReply={setActiveComponent}
          />
        )}
        {activeComponent === "complaint" && (
          <BusinessComplaintModal
            goBack={BackFunc}
            // Item={Item}
            closeModal={CloseModal}
            // toggleReply={setActiveComponent}
          />
        )}
        {activeComponent === "refund" && (
          <BusinessRefundModal goBack={BackFunc} closeModal={CloseModal} />
        )}
        {activeComponent === "delete-transaction" && (
          <BusinessDeleteTransactionModal
            goBack={BackFunc}
            closeModal={CloseModal}
          />
        )}
      </Modal>
    </div>
  );
};

export default TransactionReviewModal;

function TransactionPreview({
  toggleReply,
  closeModal,
  Item,
}: {
  toggleReply: React.Dispatch<React.SetStateAction<string>>;
  Item: any;
  closeModal: () => void;
}) {
  const navigate = useNavigate();
  const navigateToComplaint = () => {
    navigate("/business/dashboard/feedback");
  };
  return (
    <div className="business-payment-review__previewmodal__content__container">
      <Cancel callbackFuncAction={closeModal} />
      <div className="business-payment-review__previewmodal__product">
        <div className="business-payment-review__previewmodal__product__info">
          <div className="business-payment-review__previewmodal__product__name">
            {Item?.product?.name}
          </div>
          <div className="business-payment-review__previewmodal__product__image">
            <img
              src={correctImgPath(Item.product?.image[0]?.url)}
              alt="Product"
              className="business-payment-review__previewmodal__product__img"
            />
          </div>
        </div>
      </div>

      <h3 className="business-payment-review__previewmodal__section-title">
        Product Information
      </h3>
      <div className="business-payment-review__previewmodal__details">
        <div className="business-payment-review__previewmodal__details__row">
          <div className="business-payment-review__previewmodal__details__label">
            Order ID
          </div>
          <div className="business-payment-review__previewmodal__details__value">
            {Item.order_id}
          </div>
        </div>
        <div className="business-payment-review__previewmodal__details__row">
          <div className="business-payment-review__previewmodal__details__label">
            Delivered by
          </div>
          <div className="business-payment-review__previewmodal__details__value">
            --
          </div>
        </div>
        <div className="business-payment-review__previewmodal__details__row">
          <div className="business-payment-review__previewmodal__details__label">
            Tracking ID
          </div>
          <div className="business-payment-review__previewmodal__details__value">
            --
          </div>
        </div>
        <div className="business-payment-review__previewmodal__details__row">
          <div className="business-payment-review__previewmodal__details__label">
            Buyer
          </div>
          <div className="business-payment-review__previewmodal__details__value">
            --
          </div>
        </div>
        <div className="business-payment-review__previewmodal__details__row">
          <div className="business-payment-review__previewmodal__details__label">
            Description
          </div>
          <div className="business-payment-review__previewmodal__details__value">
            {Item.product?.description}
          </div>
        </div>
      </div>

      <h3 className="business-payment-review__previewmodal__section-title">
        Payment Information
      </h3>
      <div className="business-payment-review__previewmodal__details">
        <div className="business-payment-review__previewmodal__details__row">
          <div className="business-payment-review__previewmodal__details__label">
            Amount paid by Buyer
          </div>
          <div className="business-payment-review__previewmodal__details__value">
            {Item.currency}
            {Item.price}
          </div>
        </div>
        <div className="business-payment-review__previewmodal__details__row">
          <div className="business-payment-review__previewmodal__details__label">
            Platform Fee
          </div>
          <div className="business-payment-review__previewmodal__details__value">
            --
          </div>
        </div>
        <div className="business-payment-review__previewmodal__details__row">
          <div className="business-payment-review__previewmodal__details__label">
            Amount Remitted to Seller
          </div>
          <div className="business-payment-review__previewmodal__details__value">
            --
          </div>
        </div>
      </div>
      <div className="business-payment-review__previewmodal__actions">
        <button
          className="business-payment-review__previewmodal__action-button"
          onClick={() => toggleReply("refund")}
        >
          <Icon icon="carbon:reply" />
          <span>Refund</span>
        </button>
        <button
          className="business-payment-review__previewmodal__action-button"
          onClick={() => navigateToComplaint}
        >
          <Icon icon="hugeicons:complaint" />
          <span>Complaints</span>
        </button>
        <button
          className="business-payment-review__previewmodal__action-button"
          onClick={() => toggleReply("delete-transaction")}
        >
          <Icon icon="proicons:delete" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
}

function BusinessRefundModal({
  closeModal,
  goBack,
}: {
  closeModal: () => void;
  goBack: (param: string | boolean) => void;
}) {
  return (
    <div className="reply-to-transaction">
      <Cancel cancelFuncs={goBack} cancelText="transaction-preview" />
      <h3 className="reply-to-transaction__title">Refund</h3>

      <div className="reply-to-transaction__form-group">
        <label className="reply-to-transaction__label" htmlFor="usertype">
          Select usertype to reply to
        </label>
        <div className="reply-to-transaction__input-container">
          <select name="" id="usertype" className="reply-to-transaction__input">
            <option value="Buyer/User" selected>
              {siteinfo.website_name} Admin
            </option>
          </select>
        </div>
      </div>

      <div className="reply-to-transaction__form-group">
        <label className="reply-to-transaction__label" htmlFor="comment">
          Comment
        </label>
        <div className="reply-to-transaction__textarea-container">
          <textarea
            name="comment"
            id="comment"
            className="reply-to-transaction__textarea"
          ></textarea>
        </div>
      </div>

      <div className="reply-to-transaction__actions">
        <button className="reply-to-transaction__button reply-to-transaction__button--send">
          Refund £90
        </button>
        <button
          className="reply-to-transaction__button reply-to-transaction__button--cancel"
          onClick={() => goBack("transaction-preview")}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function BusinessComplaintModal({
  closeModal,
  goBack,
}: {
  closeModal: () => void;
  goBack: (param: string | boolean) => void;
}) {
  return (
    <div className="reply-to-transaction">
      <Cancel cancelFuncs={goBack} cancelText="transaction-preview" />
      <h3 className="reply-to-transaction__title">Complaint</h3>

      <div className="reply-to-transaction__form-group">
        <label className="reply-to-transaction__label" htmlFor="usertype">
          Subject/Title
        </label>
        <div className="reply-to-transaction__input-container">
          <input
            name=""
            id="usertype"
            className="reply-to-transaction__input"
          />
        </div>
      </div>

      <div className="reply-to-transaction__form-group">
        <label className="reply-to-transaction__label" htmlFor="comment">
          Body
        </label>
        <div className="reply-to-transaction__textarea-container">
          <textarea
            name="comment"
            id="comment"
            placeholder="Tell us about it"
            className="reply-to-transaction__textarea"
          ></textarea>
        </div>
      </div>

      <div className="reply-to-transaction__actions">
        <button className="reply-to-transaction__button reply-to-transaction__button--submit">
          Submit
        </button>
      </div>
    </div>
  );
}

function BusinessDeleteTransactionModal({
  closeModal,
  goBack,
}: {
  closeModal: () => void;
  goBack: (param: string | boolean) => void;
}) {
  return (
    <div className="reply-to-transaction">
      <Cancel cancelFuncs={goBack} cancelText="transaction-preview" />
      <h3 className="reply-to-transaction__title reply-to-transaction__title--delete">
        Delete Transaction
      </h3>
      <p className="reply-to-transaction__description">
        Are you sure you want to delete this transaction?
      </p>
      <div className="reply-to-transaction__actions">
        <AsyncButton label="Yes" isLoading={false}>
          <button
            className="reply-to-transaction__button__delete reply-to-transaction__button__delete-delete--btn"
            // onClick={proceedDelete}
          ></button>
        </AsyncButton>
        {true && (
          <button
            className="reply-to-transaction__button__delete reply-to-transaction__button__delete-close--btn "
            onClick={closeModal}
          >
            No
          </button>
        )}
      </div>
    </div>
  );
}

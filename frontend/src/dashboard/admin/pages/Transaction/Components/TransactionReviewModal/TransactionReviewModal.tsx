import Modal from "react-modal";
import "./TransactionReviewModal.css";
Modal.setAppElement("#root");
import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import image from "@/assets/images/test/image 220.png";
import { reviewType } from "@/interfaces/review";
import siteinfo from "@/siteInfo.json";
import Cancel from "@/components/Cancel/Cancel";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { RiMarkPenLine } from "react-icons/ri";
import { BsMarkerTip } from "react-icons/bs";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetSingleTransactionAction } from "@/store/slices/adminSlice/transaction";
import { DotLoader } from "react-spinners";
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
      width: "100%",
      height: "max-content",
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
        contentLabel="Preview Transaction"
        style={ModalStyleOne}
      >
        {activeComponent === "transaction-preview" && (
          <TransactionPreview
            Item={Item}
            closeModal={CloseModal}
            toggleReply={setActiveComponent}
          />
        )}

        {activeComponent === "delete-transaction" && (
          <AdminDeleteTransactionModal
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
  Item,
  closeModal,
}: {
  toggleReply: React.Dispatch<React.SetStateAction<string>>;
  Item: reviewType;
  closeModal: () => void;
}) {
  const dispatch = useAppDispatch();

  const store = useAppSelector(
    (store) => store.adminTransactions.singleTransaction
  );

  useEffect(() => {
    dispatch(GetSingleTransactionAction(Item.slug || ""));
    return () => {};
  }, [dispatch]);

  if (store.loading)
    return (
      <div className="site-loading">
        <DotLoader size={30} color="var(--mid_dark-gray)" />
      </div>
    );

  console.log(store);

  return (
    <div className="admin-payment-review__previewmodal__content__container">
      <Cancel callbackFuncAction={closeModal} />
      <div className="admin-payment-review__previewmodal__product">
        <div className="admin-payment-review__previewmodal__product__info">
          <div className="admin-payment-review__previewmodal__product__name">
            {store.data?.description}
          </div>
          <div className="admin-payment-review__previewmodal__product__image">
            <img
              src={correctImgPath(
                store.data?.payable?.items[0]?.product?.image[0]?.url
              )}
              alt="Product"
              className="admin-payment-review__previewmodal__product__img"
            />
          </div>
        </div>
      </div>

      <h3 className="admin-payment-review__previewmodal__section-title">
        Product Information
      </h3>
      <div className="admin-payment-review__previewmodal__details">
        <div className="admin-payment-review__previewmodal__details__row">
          <div className="admin-payment-review__previewmodal__details__label">
            Order ID
          </div>
          <div className="admin-payment-review__previewmodal__details__value">
            {store.data?.payable?.order_number}
          </div>
        </div>
        <div className="admin-payment-review__previewmodal__details__row">
          <div className="admin-payment-review__previewmodal__details__label">
            Delivered by
          </div>
          <div className="admin-payment-review__previewmodal__details__value"></div>
        </div>
        <div className="admin-payment-review__previewmodal__details__row">
          <div className="admin-payment-review__previewmodal__details__label">
            Tracking ID
          </div>
          <div className="admin-payment-review__previewmodal__details__value"></div>
        </div>
        <div className="admin-payment-review__previewmodal__details__row">
          <div className="admin-payment-review__previewmodal__details__label">
            Buyer
          </div>
          <div className="admin-payment-review__previewmodal__details__value">
            {store.data.user?.first_name || store.data.user?.email}
          </div>
        </div>
        <div className="admin-payment-review__previewmodal__details__row">
          <div className="admin-payment-review__previewmodal__details__label">
            Buyer's ID
          </div>
          <div className="admin-payment-review__previewmodal__details__value">
            {store.data.user?.id}
          </div>
        </div>
      </div>

      <h3 className="admin-payment-review__previewmodal__section-title">
        Order Information
      </h3>
      <div className="admin-payment-review__previewmodal__details">
        <div className="admin-payment-review__previewmodal__details__row">
          <div className="admin-payment-review__previewmodal__details__label">
            Payment Platform
          </div>
          <div className="admin-payment-review__previewmodal__details__value">
            {store.data.payment_gateway_option?.name}
          </div>
        </div>
        <div className="admin-payment-review__previewmodal__details__row">
          <div className="admin-payment-review__previewmodal__details__label">
            Amount paid
          </div>
          <div className="admin-payment-review__previewmodal__details__value">
            {store.data.currency}
            {store.data.amount_paid}
          </div>
        </div>
        <div className="admin-payment-review__previewmodal__details__row">
          <div className="admin-payment-review__previewmodal__details__label">
            Processing Fee
          </div>
          <div className="admin-payment-review__previewmodal__details__value"></div>
        </div>
        <div className="admin-payment-review__previewmodal__details__row">
          <div className="admin-payment-review__previewmodal__details__label">
            Card Details Ending
          </div>
          <div className="admin-payment-review__previewmodal__details__value">
            1234
          </div>
        </div>
      </div>
      <div className="admin-payment-review__previewmodal__actions">
        <button
          className="admin-payment-review__previewmodal__action-button"
          // onClick={() => }
        >
          <BsMarkerTip />
          <span>Mark as Reviewed</span>
        </button>
        <button
          className="admin-payment-review__previewmodal__action-button"
          onClick={() => toggleReply("delete-transaction")}
        >
          <Icon icon="proicons:delete" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
}

function AdminRefundModal({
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
              Buyer/User
            </option>
            <option value="Seller/Business">Seller/Business</option>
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

function AdminComplaintModal({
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

function AdminDeleteTransactionModal({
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

import Modal from "react-modal";
import "./GiftcardPreviewModal.css";
Modal.setAppElement("#root");

import React from "react";

import { MoneyFormat } from "@/utils/oraganiseDigit";
import { useUpdateGiftcard } from "@/states/giftcard";
import toast from "react-hot-toast";
import { IGiftCard } from "@/types/giftcard";
import { correctImgPath } from "@/utils/correctImagePath";

interface ProductPreviewModalProps {
  itemPreviewModalOpen: boolean;
  Item: IGiftCard | null;

  togglePreviewModal: () => void;
  productIndex?: string | number;
}

const GiftcardPreviewModal: React.FC<ProductPreviewModalProps> = ({
  itemPreviewModalOpen,
  Item,
  togglePreviewModal,
}) => {
  const { mutate: updateGiftcard, isPending } = useUpdateGiftcard();

  const handleUpdate = (value: number) => {
    if (!Item) return;

    const payload = new FormData();

    payload.append("name", Item.name);
    payload.append("amount", Item.amount);
    payload.append("occasion_id", Item.occasion.id as unknown as string);
    payload.append("is_platform_wide", true as unknown as string);
    payload.append("description", Item.description || "");
    payload.append("is_active", value as unknown as string);
    if (Array.isArray(Item.image)) {
      Item.image.forEach((file: any, index) => {
        payload.append(`images[${index}]`, file);
      });
    } else if (Item.image) {
      payload.append("image", Item.image);
    }

    updateGiftcard(
      { id: Item?.id, data: payload },
      {
        onSuccess: (data) => {
          togglePreviewModal();
          toast.success(data.message);
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.message || error.message);
        },
      }
    );
  };
  return (
    <div>
      <Modal
        isOpen={itemPreviewModalOpen}
        onRequestClose={() => togglePreviewModal()}
        contentLabel="Gift card Preview"
        style={{
          overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
          content: {
            maxWidth: "600px",
            margin: "auto",
            padding: "24px",
            borderRadius: "12px",
            background: "#fff",
            width: "90%",
            border: "none",
            boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          },
        }}
      >
        <div className="giftcard-preview">
          {/* Close */}
          <button
            className="giftcard-preview__close"
            onClick={() => togglePreviewModal()}
          >
            ×
          </button>

          {/* Header */}
          <h2 className="giftcard-preview__title">Gift Card Details</h2>

          {/* Info Grid */}
          <div className="giftcard-preview__grid">
            <span>Date Created:</span>
            <span>
              {Item?.created_at
                ? new Date(Item.created_at).toLocaleDateString()
                : "NIL"}
            </span>

            <span>Gift Card Code:</span>
            <span>{Item?.code || "NIL"}</span>

            <span>Occasion:</span>
            <span>{Item?.occasion.occasion || "NIL"}</span>

            <span>Delivery Type:</span>
            <span>Not set</span>

            <span>Expiry Date:</span>
            <span>
              {Item?.expiration_date
                ? new Date(Item.expiration_date).toLocaleDateString()
                : "NIL"}
            </span>

            <span>Amount:</span>
            <span className="giftcard-preview__amount">
              {Item?.currency}
              {Item?.amount ? MoneyFormat(Item.amount) : "0"}
            </span>
          </div>

          {/* Uploads */}
          <h3 className="giftcard-preview__subtitle">Uploads</h3>
          <div className="giftcard-preview__uploads">
            {Item?.images && Item?.images?.length > 0 ? (
              Item?.images.map((image) => (
                <img src={correctImgPath(image)} alt="Giftcard" />
              ))
            ) : (
              <div className="giftcard-preview__uploads--placeholder">
                No Image
              </div>
            )}
          </div>

          {/* Status */}
          <h3 className="giftcard-preview__subtitle">Update Status</h3>
          {isPending ? (
            <div>Updating...</div>
          ) : (
            <div className="giftcard-preview__status">
              <button
                className={`status-btn ${status === "active" ? "active" : ""}`}
                onClick={() => handleUpdate(1)}
              >
                Active
              </button>
              <button
                className={`status-btn ${
                  status === "inactive" ? "inactive" : ""
                }`}
                onClick={() => handleUpdate(0)}
              >
                Inactive
              </button>
            </div>
          )}

          {/* Footer */}
          <div className="giftcard-preview__footer">
            <button
              className="btn-secondary"
              onClick={() => togglePreviewModal()}
            >
              Cancel
            </button>
            <button className="btn-primary">Save</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default GiftcardPreviewModal;

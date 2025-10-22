import "./ProductPreviewModal.css";
import Modal from "react-modal";
import React, { useEffect, useState } from "react";
import { storefrontType } from "@/interfaces/storefront";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { useAppSelector, useAppDispatch } from "@/store/hook";
import toast from "react-hot-toast";
import {
  setUpdateStorefrontReset,
  UpdateStoreDataAction,
} from "@/store/slices/customisestore";

interface ProductPreviewModalProps {
  itemPreviewModalOpen: boolean;
  Item: storefrontType | null;
  togglePreviewModal: (param: boolean) => void;
  productIndex?: string | number;
}

const ProductPreviewModal: React.FC<ProductPreviewModalProps> = ({
  itemPreviewModalOpen,
  Item,
  togglePreviewModal,
}) => {
  const [formData, setFormData] = useState<storefrontType>();
  const dispatch = useAppDispatch();
  const updateStore = useAppSelector(
    (store) => store.customiseStore.updateStorefront
  );
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "store_description" && value.length <= maxChars) {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
      return;
    }
    setFormData((values) => ({ ...values, [name]: value }));
  };

  const UpdateStoreInfo = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(Item);
    if (!Item?.slug) return toast.error("Store id is missing");
    dispatch(
      UpdateStoreDataAction({
        data: formData,
        storefrontSlug: Item?.slug,
      })
    );
  };

  useEffect(() => {
    if (Item) {
      setFormData(Item);
    }
  }, [Item]);

  useEffect(() => {
    if (updateStore.reset) {
      togglePreviewModal(false);
      dispatch({ type: setUpdateStorefrontReset.type });
    }

    return () => {};
  }, [updateStore.reset]);

  const minChars = 50;
  const maxChars = 250;

  return (
    <div>
      <Modal
        isOpen={itemPreviewModalOpen}
        onRequestClose={() => togglePreviewModal(false)}
        contentLabel="Preview your first product"
        // className="csvimportmodal"
        style={{
          overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
          content: {
            // maxWidth: "600px",
            // maxHeight: "200px",
            margin: "auto",
            padding: "20px",
            borderRadius: "8px",
            background: "#fff",
            width: "50%",
          },
        }}
      >
        <h2 className="update-store-detail__form-head">Update Store</h2>
        <form className="update-store-detail__form" onSubmit={UpdateStoreInfo}>
          <div className="update-store-detail__field">
            <label htmlFor="name" className="update-store-detail__label">
              Name{" "}
              <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="update-store-detail__input"
              value={formData?.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="update-store-detail__field">
            <label htmlFor="Owner name" className="update-store-detail__label">
              Owner Name{" "}
              <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              name="owner_name"
              className="update-store-detail__input"
              value={formData?.owner_name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="update-store-detail__field">
            <label htmlFor="store name" className="update-store-detail__label">
              Store Name{" "}
              <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              name="store_name"
              className="update-store-detail__input"
              value={formData?.store_name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="update-store-detail__field">
            <label htmlFor="store email" className="update-store-detail__label">
              Store Email{" "}
            </label>
            <input
              type="text"
              name="store_email"
              className="update-store-detail__input update-store-details--disabled"
              value={formData?.store_email}
              onChange={handleChange}

              // disabled
            />
          </div>
          <div className="update-store-detail__field">
            <label
              htmlFor="store address"
              className="update-store-detail__label"
            >
              Store Address{" "}
              <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              name="store_address"
              className="update-store-detail__input"
              value={formData?.store_address}
              onChange={handleChange}
              required
            />
          </div>
          <div className="update-store-detail__field">
            <label htmlFor="city" className="update-store-detail__label">
              City{" "}
              <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              className="update-store-detail__input"
              value={formData?.city}
              name="city"
              onChange={handleChange}
              required
            />
          </div>
          <div className="update-store-detail__field">
            <label htmlFor="store state" className="update-store-detail__label">
              State
              <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              name="state"
              className="update-store-detail__input"
              value={formData?.state}
              onChange={handleChange}
              required
            />
          </div>
          <div className="update-store-detail__field">
            <label htmlFor="Country" className="update-store-detail__label">
              Country{" "}
              <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              name="country"
              className="update-store-detail__input"
              value={formData?.country}
              onChange={handleChange}
              required
            />
          </div>
          <div className="update-store-detail__field">
            <label
              htmlFor="Store Phone Number"
              className="update-store-detail__label"
            >
              Store Phone Number{" "}
              <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              className="update-store-detail__input"
              name="store_phone_number"
              value={formData?.store_phone_number}
              onChange={handleChange}
              required
            />
          </div>
          <div className="update-store-detail__field">
            <label
              htmlFor="Store Phone Number"
              className="update-store-detail__label"
            >
              Store Description{" "}
              <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              className="update-store-detail__input"
              name="store_description"
              value={formData?.store_description}
              onChange={handleChange}
              required
            />

            {formData?.store_description && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.9rem",
                  marginTop: "0.3rem",
                  color:
                    formData?.store_description.length > 0 &&
                    formData?.store_description.length < minChars
                      ? "red"
                      : formData?.store_description.length >= maxChars * 0.9
                      ? "orange"
                      : "#666",
                }}
              >
                <span>
                  {formData?.store_description.length > 0 &&
                  formData?.store_description.length < minChars
                    ? `Minimum ${minChars} characters required`
                    : ""}
                </span>
                <span>
                  {formData?.store_description.length}/{maxChars}
                </span>
              </div>
            )}
          </div>
          <div className="update-store-detail__fileUpload-button-wrap-2">
            <AsyncButton isLoading={updateStore.loading} label={"save"}>
              <button
                type="submit"
                className="update-store-detail__fileUpload-button"
              ></button>
            </AsyncButton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProductPreviewModal;

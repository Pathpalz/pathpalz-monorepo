import Modal from "react-modal";
import React, { useEffect, useState } from "react";
import { storefrontType } from "@/interfaces/storefront";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { useAppSelector, useAppDispatch } from "@/store/hook";
import toast from "react-hot-toast";
import {
  setUpdateBusinessCardRedirct,
  UpdateBusinessCardDataAction
} from "@/store/slices/customisestore";
import { BusinessCardType } from "@/interfaces/businessCard";
import "./EditBusinessCard.css";

interface UpdateBusinessCardModalProps {
  itemPreviewModalOpen: boolean;
  cardID: string;
  Item?: storefrontType | null;
  togglePreviewModal: (param: boolean) => void;
}

const UpdateBusinessCardModal: React.FC<UpdateBusinessCardModalProps> = ({
  itemPreviewModalOpen,
  togglePreviewModal,
  cardID
}) => {
  const [formData, setFormData] = useState<storefrontType>();
  const businessCardstore = useAppSelector(
    (state) => state.customiseStore.allBusinessCard
  );


  const dispatch = useAppDispatch();
  const updateStore = useAppSelector(
    (store) => store.customiseStore.updateBusinessCard
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((values) => ({ ...values, [name]: value }));
  };

  const updateBusinessCardInfo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData?.slug || !formData.store_id_id) return toast.error("Store ID is missing");
    dispatch(
      UpdateBusinessCardDataAction({
        form: formData,
        cardSlug: formData.slug,
        storeId: formData.store_id_id,
      })
    );
  };

  useEffect(() => {
    const getStore = businessCardstore.data.find(
      (v: BusinessCardType) => v.id.toString() === cardID
    );
    if (getStore && getStore !== undefined) setFormData(getStore);

  }, [dispatch, cardID]);


  useEffect(() => {
    if (updateStore.redirect) {
      togglePreviewModal(false);
      dispatch(setUpdateBusinessCardRedirct());
    }
  }, [updateStore.redirect]);

  return (
    <div>
      <Modal
        isOpen={itemPreviewModalOpen}
        onRequestClose={() => togglePreviewModal(false)}
        contentLabel="Update Business Card"
        style={{
          overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
          content: {
            margin: "auto",
            padding: "20px",
            borderRadius: "8px",
            background: "#fff",
            width: "50%",
          },
        }}
      >
        <h2 className="update-store-detail__form-head">Update Business Card</h2>
        <form className="update-store-detail__form" onSubmit={updateBusinessCardInfo}>
          <div className="update-store-detail__field">
            <label htmlFor="owner_name" className="update-store-detail__label">
              Owner Name <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              name="owner_name"
              className="update-store-detail__input"
              value={formData?.owner_name || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="update-store-detail__field">
            <label htmlFor="store_name" className="update-store-detail__label">
              Store Name <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              name="store_name"
              className="update-store-detail__input"
              value={formData?.store_name || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="update-store-detail__field">
            <label htmlFor="store_address" className="update-store-detail__label">
              Store Address <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              name="store_address"
              className="update-store-detail__input"
              value={formData?.store_address || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="update-store-detail__field">
            <label htmlFor="store_email" className="update-store-detail__label">
              Store Email
            </label>
            <input
              type="email"
              name="store_email"
              className="update-store-detail__input"
              value={formData?.store_email || ""}
              onChange={handleChange}
            />
          </div>

          <div className="update-store-detail__field">
            <label htmlFor="store_phone_number" className="update-store-detail__label">
              Store Phone Number <span className="update-store-detail__input-required">*</span>
            </label>
            <input
              type="text"
              name="store_phone_number"
              className="update-store-detail__input"
              value={formData?.store_phone_number || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="update-store-detail__field">
            <label htmlFor="store_website" className="update-store-detail__label">
              Store Website
            </label>
            <input
              type="text"
              name="store_website"
              disabled
              className="update-store-detail__input"
              value={formData?.store_website || ""}
              onChange={handleChange}
            />
          </div>

          <div className="update-store-detail__fileUpload-button-wrap-2">
            <AsyncButton isLoading={updateStore.loading} label={"Save"}>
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

export default UpdateBusinessCardModal;

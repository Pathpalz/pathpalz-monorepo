import "./BusinessInfoModal.css";
import Modal from "react-modal";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { openActiveModal, setActiveModal } from "@/store/slices/customisestore";
import { useEffect, useState } from "react";
import { storefrontType } from "@/interfaces/storefront";

Modal.setAppElement("#root");

const BusinessInfoModal = () => {
  const dispatch = useAppDispatch();
  const [storeInfo, setStoreInfo] = useState<storefrontType>();
  const { activeModal, isActiveModalOpen, businessCard } = useAppSelector(
    (state) => state.customiseStore
  );
  const getStores = useAppSelector(
    (store) => store.storefront.storeData.availableStores
  );

  const closeBusinessInfoModal = () => {
    dispatch(openActiveModal(false));
  };

  const proceedBusinessInfoPreview = () => {
    dispatch(setActiveModal("customiseCardModal"));
  };

  useEffect(() => {
    if (!getStores) return;
    const getStore = getStores.find(
      (v: storefrontType) => v.slug === businessCard.store_slug
    );

    if (getStore) setStoreInfo(getStore);
    return () => {};
  }, [dispatch, businessCard.store_slug]);

  return (
    <div>
      <div>
        <Modal
          isOpen={
            activeModal === "businessInfoModal" ? isActiveModalOpen : false
          }
          onRequestClose={closeBusinessInfoModal}
          contentLabel="Confirm Delete"
          className="customisestore__businessinfo__modal"
          style={{
            overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
            content: {
              margin: "auto",
              padding: "20px",
              borderRadius: "8px",
              background: "#fff",
              position: "absolute",
              left: `50%`,
              top: "50%",

              transform: " translate(-50%, -50%)",
              width: "450px",
            },
          }}
        >
          <div className="customisestore__businessinfo__modal__container">
            <button
              className="customisestore__payment__modal__close__button"
              onClick={closeBusinessInfoModal}
            >
              &times;
            </button>
            <h3>Business Card</h3>
            <div className="customisestore__businessinfo__modal__content">
              <div>
                Store Name: <span>{storeInfo?.store_name || "No name"}</span>
              </div>
              <div>
                Store Owner: <span>{storeInfo?.owner_name || "No name"}</span>
              </div>
              <div>
                Phone Number:{" "}
                <span>{storeInfo?.store_phone_number || "No number"}</span>
              </div>
              <div>
                Email: <span>{storeInfo?.store_email || "No email"}</span>
              </div>
              <div>
                Website: <span>{storeInfo?.store_link || "No website"}</span>
              </div>
              <div>
                Address: <span>{storeInfo?.store_address || "No address"}</span>
              </div>
            </div>
            <div
              className="customisestore__businessinfo__modal__preview"
              onClick={proceedBusinessInfoPreview}
            >
              Preview
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default BusinessInfoModal;

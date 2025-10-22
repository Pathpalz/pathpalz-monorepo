import React from "react";
import "./SpecificStoreAdmin.css";
import Modal from "react-modal";

interface StoreDetailsProps {
  store?: {
    name: string;
    store_description: string;
    value: string;
    totalProducts: number;
    store_link: string;
    image: string;
  };
  isOpen: boolean;
  onClose: () => void;
}

const SpecificStoreAdmin: React.FC<StoreDetailsProps> = ({
  store,
  isOpen,
  onClose,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Order Tracking"
      style={{
        overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 1000 },
        content: {
          maxWidth: "700px",
          maxHeight: "65%",
          margin: "auto",
          padding: "30px",
          borderRadius: "12px",
          background: "#fff",
          border: "none",
        },
      }}
    >
      <div className="store-card">
        <div className="store-info">
          <div className="row">
            <div className="admin-store-label">Store Name:</div>{" "}
            <div>{store?.name}</div>
          </div>
          <div className="row">
            <div className="admin-store-label">Store Description:</div>
            <div>{store?.store_description}</div>
          </div>
          <div className="row">
            <div className="admin-store-label">Total Product Value:</div>
            <div> {store?.value}</div>
          </div>
          <div className="row">
            <div className="admin-store-label">Total Product:</div>
            <div>{store?.totalProducts}</div>
          </div>
          <div className="row">
            <div className="admin-store-label">Store URL:</div>
            <div>
              <a
                href={`https://${store?.store_link}`}
                target="_blank"
                rel="noreferrer"
              >
                {store?.store_link}
              </a>
            </div>
          </div>
          <div className="row">
            <div className="admin-store-label">Store Image</div>
            <div>
              <img
                src={store?.image}
                alt="Store Logo"
                className="store-image"
              />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default SpecificStoreAdmin;

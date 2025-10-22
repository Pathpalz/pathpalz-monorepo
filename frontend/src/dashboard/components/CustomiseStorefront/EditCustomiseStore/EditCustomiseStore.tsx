import "./EditCustomiseStore.css";
import { useNavigate, useParams } from "react-router-dom";
import { FaChevronLeft, FaPaintBrush } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { useGetStore } from "@/states/storefront";
import { NavLink } from "react-router-dom";
import ProductPreviewModal from "../ContentCustomiseStore/TableCustomiseStore/Modals/ItemPreviewModal/ProductPreviewModal";
import { useState } from "react";

const EditCustomiseStore = () => {
  const navigate = useNavigate();
  const { storeId } = useParams();
  const [isItemPreviewModalOpen, setIsItemPreviewModalOpen] = useState(false);

  if (!storeId) {
    return <div>Store ID is required</div>;
  }

  const { data: storefront, isLoading } = useGetStore(storeId);

  const toggleItemPreviewModal = () => {
    setIsItemPreviewModalOpen((v) => !v);
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="store-container">
      <button
        onClick={() => navigate(-1)}
        className="store-container-store-back"
      >
        <FaChevronLeft />
        Back
      </button>
      <div className="store-card">
        <div className="store-header">
          <img
            src={
              storefront?.store_image ||
              "https://via.placeholder.com/150x150?text=No+Image"
            }
            alt={storefront?.store_name}
            className="store-image"
          />
          <div className="store-title">
            <h1>{storefront?.store_name}</h1>
            <p className="owner">Owned by {storefront?.owner_name}</p>
          </div>
          <FiEdit
            onClick={() => {
              toggleItemPreviewModal();
            }}
            color="white"
            size={25}
            style={{ marginLeft: "auto", cursor: "pointer" }}
          />
        </div>

        <div className="store-body">
          <p className="description">{storefront?.store_description}</p>

          <div className="info-grid">
            <div>
              <span className="info-grid-label">Email</span>
              <p>{storefront?.store_email}</p>
            </div>
            <div>
              <span className="info-grid-label">Phone</span>
              <p>{storefront?.store_phone_number}</p>
            </div>
            <div>
              <span className="info-grid-label">Address</span>
              <p>{storefront?.store_address}</p>
            </div>
            <div>
              <span className="info-grid-label">Location</span>
              <p>
                {storefront?.city}, {storefront?.state}, {storefront?.country}
              </p>
            </div>
          </div>

          <div className="design-store-link-container">
            <NavLink to="design" className="design-store-link">
              <FaPaintBrush />
              Design Store
            </NavLink>
            <a
              href={storefront?.store_link}
              target="_blank"
              rel="noopener noreferrer"
              className="store-link"
            >
              Visit Store
            </a>
          </div>
        </div>

        <div className="store-footer">
          <small>Created: {storefront?.created_at}</small>
          <small>Last Updated: {storefront?.updated_at}</small>
        </div>
      </div>
      <ProductPreviewModal
        togglePreviewModal={toggleItemPreviewModal}
        itemPreviewModalOpen={isItemPreviewModalOpen}
        Item={storefront || null}
      />
    </div>
  );
};

export default EditCustomiseStore;

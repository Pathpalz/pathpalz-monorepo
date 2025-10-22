import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { switchUpdateTab } from "@/interfaces/auth";
import { ShippingAddress } from "@/interfaces/shipping";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  CreateNewShippingAddress,
  DeleteShippingAddress,
  LoadUserShippingAddresses,
  SetDefaultShippingAddress,
  UpdateShippingAddress,
  resetShippingAddressRedirect,
  resetUpdateAddress,
} from "@/store/slices/shipping";
import React, { ChangeEvent, useEffect, useState } from "react";
import { FaEdit, FaPlus, FaStar, FaTrash } from "react-icons/fa";
import { MdStarBorder } from "react-icons/md";
import "./AddressBook.css";
import { useGetUser } from "@/states/user";
interface Address {
  address_line1: string;
  address_line2: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  landmark: string | null;
  additional_info: string | null;
  is_default: boolean;
}

const AddressBook: React.FC<switchUpdateTab> = () => {
  const { data: user } = useGetUser();
  const [unacceptedprops] = useState([
    "slug",
    "updated_at",
    "created_at",
    "user_id",
  ]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedAddress, setSelectedAddress] =
    useState<ShippingAddress | null>(null);
  const dispatch = useAppDispatch();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const addressStore = useAppSelector(
    (store) => store.userShipping.shippingAddresses
  );
  const emptyAddress: Address = {
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    postal_code: "",
    country: user?.country,
    landmark: "",
    additional_info: "",
    is_default: false,
  };
  const [newAddress, setNewAddress] = useState<Address>(emptyAddress);
  const { deleteShippingAddress, updateShippingAddress, newShippingAddress } =
    useAppSelector((store) => store.userShipping);
  const handleSetDefault = (slug: string | undefined) => {
    if (slug) dispatch(SetDefaultShippingAddress(slug));
  };

  const handleDelete = () => {
    if (selectedAddress && selectedAddress.slug) {
      dispatch(DeleteShippingAddress(selectedAddress.slug));
    }
  };

  const handleEditChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!selectedAddress) return;
    const { name, value } = e.target;
    setSelectedAddress({ ...selectedAddress, [name]: value });
  };

  const handleEditSubmit = () => {
    if (selectedAddress && selectedAddress.slug) {
      dispatch(UpdateShippingAddress(selectedAddress, selectedAddress.slug));
    }
  };
  const handleNewChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handleNewSubmit = () => {
    dispatch(CreateNewShippingAddress(newAddress));
  };
  useEffect(() => {
    dispatch(LoadUserShippingAddresses());
    return () => {};
  }, []);
  // Redirect handler
  useEffect(() => {
    if (updateShippingAddress.closeModal) {
      setShowEditModal(false);
    }
    if (deleteShippingAddress.closeModal) {
      setShowDeleteModal(false);
    }
    if (newShippingAddress.redirect) {
      setShowCreateModal(false);
      setNewAddress(emptyAddress);
    }
    dispatch(resetShippingAddressRedirect());
    dispatch(resetUpdateAddress());

    return () => {};
  }, [
    updateShippingAddress.closeModal,
    deleteShippingAddress.closeModal,
    newShippingAddress.redirect,
  ]);

  return (
    <div className="addressbook__address-page">
      <div className="addressbook__header-bar">
        <h1 className="addressbook__page-title">Your Addresses</h1>{" "}
        <button
          className="addressbook__add-btn"
          onClick={() => setShowCreateModal(true)}
        >
          <FaPlus /> Add Address
        </button>
      </div>
      <div className="addressbook__address-list">
        {addressStore?.data?.data.length > 0 ? (
          addressStore?.data?.data.map((address) => (
            <div key={address.id} className="addressbook__address-card">
              <div className="addressbook__address-content">
                <p>
                  <strong>Address Line 1:</strong> {address.address_line1}
                </p>
                <p>
                  <strong>Address Line 2:</strong> {address.address_line2}
                </p>
                <p>
                  <strong>City:</strong> {address.city}
                </p>
                <p>
                  <strong>State:</strong> {address.state}
                </p>
                <p>
                  <strong>Postal Code:</strong> {address.postal_code}
                </p>
                <p>
                  <strong>Country:</strong> {address.country}
                </p>
                {address.landmark && (
                  <p>
                    <strong>Landmark:</strong> {address.landmark}
                  </p>
                )}
                {address.additional_info && (
                  <p>
                    <strong>Info:</strong> {address.additional_info}
                  </p>
                )}
                <p className="addressbook__default-status">
                  {address.is_default ? (
                    <span className="addressbook__default-label">
                      Default Address
                    </span>
                  ) : (
                    <span className="addressbook__non-default">
                      Not default
                    </span>
                  )}
                </p>
              </div>

              <div className="addressbook__icon-bar">
                {address.is_default ? (
                  <FaStar
                    className="addressbook__icon addressbook__default-icon"
                    onClick={() => handleSetDefault(address.slug)}
                  />
                ) : (
                  <MdStarBorder
                    className="addressbook__icon"
                    onClick={() => handleSetDefault(address.slug)}
                  />
                )}
                <FaEdit
                  className="addressbook__icon addressbook__edit-icon"
                  onClick={() => {
                    setSelectedAddress(address);
                    setShowEditModal(true);
                  }}
                />
                <FaTrash
                  className="addressbook__icon addressbook__delete-icon"
                  onClick={() => {
                    setSelectedAddress(address);
                    setShowDeleteModal(true);
                  }}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="not-available">Address book empty</div>
        )}
      </div>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="addressbook__modal-backdrop">
          <div className="addressbook__modal">
            <h2>Confirm Deletion</h2>
            <p>Are you sure you want to delete this address?</p>
            <div className="addressbook__modal-actions">
              <button
                className="addressbook__btn addressbook__cancel"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>
              <AsyncButton
                isLoading={deleteShippingAddress.loading}
                label="Delete"
              >
                <button
                  className="addressbook__btn addressbook__delete"
                  onClick={handleDelete}
                ></button>
              </AsyncButton>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedAddress && (
        <div className="addressbook__modal-backdrop">
          <div className="addressbook__modal">
            <h2>Edit Address</h2>
            <div className="addressbook__form-grid">
              {(
                Object.entries(selectedAddress) as [
                  keyof ShippingAddress,
                  any
                ][]
              )
                .filter(([key, _]) => !unacceptedprops.includes(key))
                .filter(([_, val]) => typeof val === "string")
                .map(([key, value]) => (
                  <div key={key} className="addressbook__form-field">
                    <label>
                      {key.slice(0, 1).toUpperCase()}
                      {key.slice(1).replace(/_/g, " ")}
                    </label>
                    <input
                      name={key}
                      value={value}
                      readOnly={key === "country" ? true : false}
                      disabled={key === "country" ? true : false}
                      onChange={handleEditChange}
                    />
                  </div>
                ))}
            </div>
            <div className="addressbook__modal-actions">
              <button
                className="addressbook__btn cancel"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
              <AsyncButton
                label="Save"
                isLoading={updateShippingAddress.loading}
              >
                <button
                  className="addressbook__btn addressbook__save"
                  onClick={handleEditSubmit}
                ></button>
              </AsyncButton>
            </div>
          </div>
        </div>
      )}
      {/* New address Modal */}
      {showCreateModal && (
        <div className="addressbook__modal-backdrop">
          <div className="addressbook__modal">
            <h2>Add New Address</h2>
            <div className="addressbook__form-grid">
              {(Object.entries(newAddress) as [keyof Address, any][])
                .filter(([_, val]) => typeof val === "string")
                .map(([key, value]) => (
                  <div key={key} className="addressbook__form-field">
                    <label>
                      {key.slice(0, 1).toUpperCase()}
                      {key.slice(1).replace(/_/g, " ")}
                    </label>
                    <input
                      name={key}
                      readOnly={key === "country" ? true : false}
                      value={value}
                      onChange={handleNewChange}
                    />
                  </div>
                ))}
            </div>
            <div className="addressbook__modal-actions">
              <button
                className="addressbook__btn addressbook__cancel"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </button>
              <AsyncButton isLoading={newShippingAddress.loading} label="Add">
                <button
                  className="addressbook__btn addressbook__save"
                  onClick={handleNewSubmit}
                ></button>
              </AsyncButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddressBook;

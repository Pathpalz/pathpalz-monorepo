import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import {
  UpdateVatAction,
  redirectUpdateVatState,
} from "@/store/slices/adminSlice/vat";
import "./UpdateVatModal.css";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import data from "@/pages/QueryPages/data";
import { VatType } from "@/interfaces/Vat";

interface UpdateVatModalProps {
  vatModalOpen: boolean;
  vatData: any;
  toggleVatModal: (val: boolean) => void;
}

const UpdateVatModal: React.FC<UpdateVatModalProps> = ({
  vatModalOpen,
  vatData,
  toggleVatModal,
}) => {
  const dispatch = useAppDispatch();
  const updateVat = useAppSelector((state) => state.adminVat.updateVat);

  const [formData, setFormData] = useState({
    country: "",
    currency: "",
    percentage: "",
    amount: "",
    expires_at: "",
    type: "",
  });

  useEffect(() => {
    if (vatData) {
      setFormData({
        country: vatData.country || "",
        currency: vatData.currency || "",
        percentage: MoneyFormat(vatData.percentage) || "",
        amount: MoneyFormat(vatData.amount) || "",
        expires_at: vatData.expires_at || "",
        type: Number(vatData.percentage) ? "percentage" : "amount"
      });
    }
  }, [vatData]);

  useEffect(() => {
    if (updateVat.redirect) {
      toggleVatModal(false);
      dispatch(redirectUpdateVatState());
    }
  }, [updateVat.redirect]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!vatData?.slug) return toast.error("VAT ID is missing");

    const { country, currency, percentage, amount, type, expires_at } = formData;
    if (!country || !type) {
      return toast.error("Please fill all required fields");
    }

    let payload: Partial<VatType> = {
      type,
      country,
      currency,
      expires_at
    };

    if (type === "percentage") payload = { ...payload, percentage };
    if (type === "amount") payload = { ...payload, amount };
    ;
    dispatch(UpdateVatAction(vatData.slug, payload));
  };


  return (
    <Modal
      isOpen={vatModalOpen}
      onRequestClose={() => toggleVatModal(false)}
      contentLabel="Update VAT"
      style={{
        overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
        content: {
          margin: "auto",
          fontFamily: "Inter",
          padding: "20px",
          inset:"20px",
          borderRadius: "8px",
          background: "#fff",
          maxWidth: "500px",
          height: "80%",
          maxHeight:"710px"

        },
      }}
    >
      <h2 className="update-vat__form-head">Update VAT</h2>
      <form className="update-vat__form" onSubmit={handleSubmit}>
        <div className="update-vat__field">
          <label className="update-vat__label" htmlFor="country">
            Country
          </label>
          <input
            type="text"
            name="country"
            className="update-vat__input"
            value={formData.country}
            onChange={handleChange}
            required
          />
        </div>

        <div className="update-vat__field">
          <label className="update-vat__label">
            Currency
          </label>
          <input
            type="text"
            name="currency"
            className="update-vat__input"
            value={formData.currency}
            onChange={handleChange}
            required
          />
        </div>


        <div className="update-vat__field">
          <label className="update-vat__label">
            Type
          </label>
          <select

            name="type"
            className="update-vat__input"
            value={formData.type}
            onChange={handleChange}
            required
          >
            <option value="percentage">Percentage</option>
            <option value="amount">Amount</option>
          </select>
        </div>
        {formData.type === "percentage" ?
          <div className="update-vat__field">
            <label className="update-vat__label">
              Percentage
            </label>
            <input
              type="text"
              name="percentage"
              className="update-vat__input"
              value={formData.percentage}
              onChange={handleChange}
              required
            />
          </div> :

          <div className="update-vat__field">
            <label className="update-vat__label">
              Amount
            </label>
            <input
              type="text"
              name="amount"
              className="update-vat__input"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>}

        <div className="update-vat__field">
          <label className="update-vat__label">
            Expiry Date
          </label>
          <input
            type="datetime-local"
            name="expires_at"
            className="update-vat__input"
            value={formData.expires_at || ""}
            onChange={handleChange}
          />
        </div>

        <div className="update-vat__button-wrap">
          <AsyncButton isLoading={updateVat.loading} label="Save">
            <button type="submit" className="update-vat__button" />
          </AsyncButton>
        </div>
      </form>
    </Modal>
  );
};

export default UpdateVatModal;

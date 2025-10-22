import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  CreateVatAction,
  redirectCreateVatState,
} from "@/store/slices/adminSlice/vat";
import toast from "react-hot-toast";
import "./CreateNewVat.css";
import { useNavigate } from "react-router-dom";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { VatType } from "@/interfaces/Vat";

const CreateVat: React.FC = () => {
  const dispatch = useAppDispatch();
  const vatStore = useAppSelector((store) => store.adminVat);
  const createVatStore = useAppSelector((store) => store.adminVat.createVat);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    country: "",
    currency: "",
    percentage: "",
    amount: "",
    expires_at: "",
    type: 'percentage',
  });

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
    const { country, type } = formData;
    if (!country || !type) {
      toast.error("Please fill all required fields");
      return;
    }

    let payload: Partial<VatType> = {
      country: formData.country,
      currency: formData.currency,
      expires_at: formData.expires_at || null,
      type: formData.type,
    };
    if (type === "percentage") payload = {
      ...payload,
      percentage: formData.percentage,

    };
    if (type === "amount") payload = {
      ...payload,
      amount: formData.amount,

    };


    dispatch(CreateVatAction(payload));
  };

  useEffect(() => {
    if (vatStore.createVat.redirect) {
      navigate(-1);
      dispatch(redirectCreateVatState());
    }
  }, [vatStore.createVat.redirect]);

  return (
    <div className="admin-create-vat">
      {/* <div className="admin-create-vat__title">
        <span>VAT</span>
      </div> */}
      <div className="admin-create-vat__text">Create a new VAT entry</div>

      <form className="admin-create-vat__form" onSubmit={handleSubmit}>
        <div className="admin-create-vat__form-section">
          <div className="admin-create-vat__form-group">
            <div className="admin-create-vat__field">
              <label className="admin-create-vat__label">
                Country <span className="admin-create-vat__input-required">*</span>
              </label>
              <select
                name="country"
                className="admin-create-vat__input"
                value={formData.country}
                onChange={handleChange}
                required
              >
                <option value="">Select country</option>
                <option value="Nigeria">Nigeria</option>
                <option value="United Kingdom">United Kingdom</option>
              </select>
            </div>

            <div className="admin-create-vat__field">
              <label className="admin-create-vat__label">
                Currency
              </label>
              <input
                type="text"
                name="currency"
                placeholder="Currency"
                className="admin-create-vat__input"
                value={formData.currency}
                onChange={handleChange}
              />
            </div>
            <div className="admin-create-vat__field">
              <label className="admin-create-vat__label">
                Type <span className="admin-create-vat__input-required">*</span>
              </label>
              <select
                name="type"
                className="admin-create-vat__input"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="percentage">Percentage</option>
                <option value="amount">Amount</option>
              </select>
            </div>

            {formData.type === "percentage" ? <div className="admin-create-vat__field">
              <label className="admin-create-vat__label">
                Percentage <span className="admin-create-vat__input-required">*</span>
              </label>
              <input
                type="text"
                name="percentage"
                placeholder="VAT Percentage"
                className="admin-create-vat__input"
                value={formData.percentage}
                onChange={handleChange}
                required
              />
            </div> : <div className="admin-create-vat__field">
              <label className="admin-create-vat__label">
                Amount <span className="admin-create-vat__input-required">*</span>
              </label>
              <input
                type="text"
                name="amount"
                placeholder="Amount"
                className="admin-create-vat__input"
                value={formData.amount}
                onChange={handleChange}
                required
              />
            </div>}

            <div className="admin-create-vat__field">
              <label className="admin-create-vat__label">
                Expiry Date
              </label>
              <input
                type="datetime-local"
                name="expires_at"
                className="admin-create-vat__input"
                value={formData.expires_at || ""}
                onChange={handleChange}
              />
            </div>


          </div>
        </div>

        <div className="admin-create-vat__button-wrap">
          <AsyncButton isLoading={createVatStore.loading} label="Submit">
            <button type="submit" className="admin-create-vat__button">

            </button>
          </AsyncButton>

        </div>
      </form>
    </div>
  );
};

export default CreateVat;

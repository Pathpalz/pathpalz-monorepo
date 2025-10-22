import React, { useEffect, useState } from "react";
import "./AddBank.css";
import { CreateBankDetailsType } from "@/interfaces/auth";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { AddUserBank, resetAddBankRedirect } from "@/store/slices/auth";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { useSetting } from "@/states/setting";

interface AddBankDetailsType {
  SwitchLayoutFun: (param: string) => void;
}
function AddBankDetails({ SwitchLayoutFun }: AddBankDetailsType) {
  const dispatch = useAppDispatch();
  const bankStore = useAppSelector((store) => store.auth.addBank);
  const country = useSetting((state) => state.country);

  const [formData, setFormData] = useState<CreateBankDetailsType>({
    name: "",
    account_name: "",
    account_number: "",
    sort_code: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prevData: CreateBankDetailsType) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = () => {
    dispatch(AddUserBank(formData));
  };
  useEffect(() => {
    if (bankStore.redirect) {
      SwitchLayoutFun("overview");
      setFormData({
        name: "",
        account_name: "",
        account_number: "",
      });
      dispatch(resetAddBankRedirect());
    }

    return () => {};
  }, [dispatch, bankStore.redirect]);

  const africanCountries = ["NG", "ZA", "KE", "EG", "GH", "UG"];
  const isAfrican = () => {
    if (country.code && africanCountries.includes(country.code)) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <div className="add_bank_info">
      <form
        className="add_bank_info__form"
        // onSubmit={handleSubmit}
      >
        <h2 className="add_bank_info__heading">Enter your Bank Details</h2>
        <p className="add_bank_info__intro">
          Enter an active bank account to receive payment
        </p>
        {isAfrican() && (
          <div className="add_bank_info__field">
            <label htmlFor="first_name" className="add_bank_info__label">
              Bank Name
            </label>

            <select
              id="name"
              className="add_bank_info__input"
              value={formData.name}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Select bank
              </option>
              <option value="Moniepoint">Moniepoint</option>
              <option value="Opay">Opay</option>
              <option value="Kuda">Kuda</option>
              <option value="Palmpay">Palmpay</option>
              <option value="First Bank">First Bank</option>
              <option value="Zenith Bank">Zenith Bank</option>
              <option value="United Bank of Africa">
                United Bank of Africa
              </option>
            </select>
          </div>
        )}
        <div className="add_bank_info__field">
          <label htmlFor="last_name" className="add_bank_info__label">
            Account Name
          </label>
          <input
            type="text"
            id="account_name"
            className="add_bank_info__input"
            value={formData.account_name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="add_bank_info__field">
          <label htmlFor="city" className="add_bank_info__label">
            Account Number
          </label>
          <input
            type="text"
            id="account_number"
            className="add_bank_info__input"
            value={formData.account_number}
            placeholder="Enter 10 digit account number"
            onChange={handleChange}
            required
          />
        </div>

        {!isAfrican() && (
          <div className="add_bank_info__field">
            <label htmlFor="sort_code" className="add_bank_info__label">
              Sort Code
            </label>
            <input
              type="text"
              id="sort_code"
              className="add_bank_info__input"
              value={formData.sort_code}
              placeholder="Enter 10 digit account number"
              onChange={handleChange}
              required
            />
          </div>
        )}
      </form>
      <div className="add_bank_info__fileUpload-button-wrap">
        <button
          className="add_bank_info__fileUpload-button add_bank_info__fileUpload-button--cancel"
          onClick={() => SwitchLayoutFun("overview")}
        >
          back
        </button>
        <AsyncButton label="Save" isLoading={bankStore.loading}>
          <button
            className="add_bank_info__fileUpload-button"
            onClick={handleSubmit}
          ></button>
        </AsyncButton>
      </div>
    </div>
  );
}

export default AddBankDetails;

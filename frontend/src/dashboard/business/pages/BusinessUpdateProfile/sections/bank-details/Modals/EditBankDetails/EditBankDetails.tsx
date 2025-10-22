import { useEffect, useState } from "react";
import Modal from "react-modal";
import "./EditBankDetails.css";
import { CreateBankDetailsType } from "@/interfaces/auth";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { resetUpdateBankRedirect, UpdateUserBank } from "@/store/slices/auth";
import toast from "react-hot-toast";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { useSetting } from "@/states/setting";
interface SwitchUserTypeModalType {
  isModalOpen: boolean;
  isModalOpenFunc: (param: boolean) => void;
  data: CreateBankDetailsType | null;
  bankId: number | null;
}
function EditBankDetails({
  isModalOpen,
  isModalOpenFunc,
  data,
  bankId,
}: SwitchUserTypeModalType) {
  const dispatch = useAppDispatch();
  const bankStore = useAppSelector((store) => store.auth.updateBank);
  const country = useSetting((state) => state.country);

  const [formData, setFormData] = useState<CreateBankDetailsType>({
    bankName: "",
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bankId) dispatch(UpdateUserBank({ data: formData, bankId }));
  };

  const content = {
    maxWidth: "max-content",
    width: "auto",
    maxHeight: "min-content",
    margin: "auto",
    padding: "30px",
    border: "none",
    outline: "none",
    fontSize: "17px",
    fontFamily: "Inter",
    overflow: "hidden",
    alignItems: "center",
    borderRadius: "0px",
    background: "#fff",
  };

  const overlay = { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 };
  const ModalStyleOne = {
    overlay,
    content,
  };
  const CloseModal = () => {
    isModalOpenFunc(false);
  };

  useEffect(() => {
    if (data && bankId) {
      setFormData(data);
    } else {
      toast.error("Something went wrong!");
    }

    return () => {};
  }, [data]);

  useEffect(() => {
    if (bankStore.redirect) {
      CloseModal();
      setFormData({
        bankName: "",
        account_name: "",
        account_number: "",
      });
      dispatch(resetUpdateBankRedirect());
    }

    return () => {};
  }, [bankStore.redirect]);

  const africanCountries = ["NG", "ZA", "KE", "EG", "GH", "UG"];
  const isAfrican = () => {
    if (country.code && africanCountries.includes(country.code)) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <Modal
      isOpen={isModalOpen}
      onRequestClose={CloseModal}
      contentLabel={"Switch UserType Modal"}
      style={ModalStyleOne}
    >
      <div className="edit_bank_info">
        <div className="edit_bank_info__cancel">
          <span onClick={CloseModal} className="edit_bank_info__cancel-x">
            x
          </span>
        </div>
        <form className="edit_bank_info__form" onSubmit={handleSubmit}>
          <h2 className="edit_bank_info__heading">Edit Bank Details</h2>
          {isAfrican() && (
            <div className="edit_bank_info__field">
              <label htmlFor="name" className="edit_bank_info__label">
                Bank Name
              </label>
              <select
                id="bankName"
                className="edit_bank_info__input"
                value={formData.bankName}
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
          <div className="edit_bank_info__field">
            <label htmlFor="account_name" className="edit_bank_info__label">
              Account Name
            </label>
            <input
              type="text"
              id="account_name"
              className="edit_bank_info__input"
              value={formData.account_name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="edit_bank_info__field">
            <label htmlFor="account_number" className="edit_bank_info__label">
              Account Number
            </label>
            <input
              type="text"
              id="account_number"
              className="edit_bank_info__input"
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
                placeholder="Enter sort code"
                onChange={handleChange}
                required
              />
            </div>
          )}
        </form>
        <div className="edit_bank_info__fileUpload-button-wrap">
          <AsyncButton label="Update" isLoading={bankStore.loading}>
            <button
              className="edit_bank_info__fileUpload-button"
              onClick={handleSubmit}
            >
              Update
            </button>
          </AsyncButton>
        </div>
      </div>
    </Modal>
  );
}

export default EditBankDetails;

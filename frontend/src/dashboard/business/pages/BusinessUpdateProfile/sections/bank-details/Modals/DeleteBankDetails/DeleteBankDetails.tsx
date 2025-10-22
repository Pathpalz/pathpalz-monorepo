import Modal from "react-modal";
import "./DeleteBankDetails.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { DeleteUserBank, filterOutBank, resetDeleteBankRedirect } from "@/store/slices/auth";
import { useEffect } from "react";
import AsyncButton from "@/components/AsyncButton/AsyncButton";

interface DeleteBankDetailsType {
  isModalOpen: boolean; setIsModalOpen: (param: boolean) => void;
  selectedRow: number[];
  setSelectedRow: (param:[])=> void
}
function DeleteBankDetails({ isModalOpen, setIsModalOpen, selectedRow,setSelectedRow }: DeleteBankDetailsType) {
  const dispatch = useAppDispatch();
  const bankStore = useAppSelector(store => store.auth.deleteBank);
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const proceedDelete = () => {
    dispatch(DeleteUserBank(selectedRow[0]));
  };

  const modalStyle = {
    maxWidth: "329px",
    width: "100%",
    margin: "auto",
    padding: "20px",
    border: "none",
    outline: "none",
    fontSize: "17px",
    fontFamily: "Inter",
    borderRadius: "8px",
    background: "#fff",
  };
  const modalOverlay = { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 };


  useEffect(() => {
    if (bankStore.redirect) {
      dispatch({ type: filterOutBank.type, payload: selectedRow[0] });
      dispatch(resetDeleteBankRedirect());
      setSelectedRow([])
      closeModal();
    }
    return () => {

    };
  }, [dispatch, bankStore.redirect, selectedRow[0]]);

  return (
    <Modal
      isOpen={isModalOpen}
      onRequestClose={closeModal}
      contentLabel="Confirm Delete"
      className="bank-details__confirmdelete__modal"
      style={{
        overlay: modalOverlay,
        content: modalStyle

      }}
    >
      <div className="bank-details__confirmdelete__modal__subcontainer">
        <h3>Delete Bank Details</h3>
        <p>Are you sure you want
          to delete this bank details??</p>
        <div className="bank-details__confirmdelete__modal__buttons">
          <AsyncButton label="Yes"
            isLoading={bankStore.loading}
          >
            <button
              className="bank-details__confirmdelete__modal__yes__button"
              onClick={proceedDelete}
            >
            </button>
          </AsyncButton>
          {!bankStore.loading && <button
            className="bank-details__confirmdelete__modal__no__button"
            onClick={closeModal}
          >
            No
          </button>}
        </div>
      </div>
    </Modal>
  );
}
export default DeleteBankDetails;
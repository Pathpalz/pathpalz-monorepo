import Modal from "react-modal";
import "./DeleteVatModal.css";
import { useAppSelector } from "@/store/hook";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
interface DeleteVatModalType {
  isModalOpen: boolean,
  closeModal: () => void;
  proceedDelete: () => void;
}
function DeleteVatModal({ isModalOpen, closeModal, proceedDelete }: DeleteVatModalType) {
  const deleteVatLoading = useAppSelector(store => store.adminVat.deleteVat.loading);

  return (
    <Modal
      isOpen={isModalOpen}
      onRequestClose={closeModal}
      contentLabel="Confirm Delete"
      className="admin-delete-vat-modal"
      style={{
        overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 2 },
      }}
    >
      <div className="admin-delete-vat-modal__subcontainer">
        <h3>Delete VAT</h3>
        <p>Are you sure you want to delete this VAT configuration?</p>
        <div className="admin-delete-vat-modal__buttons">
          <AsyncButton isLoading={deleteVatLoading} label="Yes">
            <button
              className="admin-delete-vat-modal__yes__button"
              onClick={proceedDelete}
            >
            </button>
          </AsyncButton>
          <button
            className="admin-delete-vat-modal__no__button"
            onClick={closeModal}
          >
            No
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default DeleteVatModal;
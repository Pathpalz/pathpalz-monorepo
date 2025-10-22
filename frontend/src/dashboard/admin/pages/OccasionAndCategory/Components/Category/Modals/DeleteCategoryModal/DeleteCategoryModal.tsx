import Modal from "react-modal";
import "./DeleteCategoryModal.css";
import { useAppSelector } from "@/store/hook";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
interface DeleteCategoryModalType {
  isModalOpen: boolean,
  closeModal: () => void;
  proceedDelete: () => void;
}
function DeleteCategoryModal({ isModalOpen, closeModal, proceedDelete }: DeleteCategoryModalType) {
  const deleteCategoryLoading = useAppSelector(store => store.category.deleteCategory.loading);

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
        <h3>Delete Category</h3>
        <p>Are you sure you want to delete this category and corresponding sub-categories?</p>
        <div className="admin-delete-vat-modal__buttons">
          <AsyncButton isLoading={deleteCategoryLoading} label="Yes">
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

export default DeleteCategoryModal;
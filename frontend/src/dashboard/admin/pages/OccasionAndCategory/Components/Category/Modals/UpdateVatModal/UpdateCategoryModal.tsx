import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { CategoryType } from "@/interfaces/category";
import {
  redirectUpdateCategoryState,
  UpdateCategoryAction,
} from "@/store/slices/categories";
import "./UpdateCategoryModal.css";

interface UpdateCategoryModalProps {
  categoryModalOpen: boolean;
  categoryData: CategoryType | null;
  toggleCategoryModal: (val: boolean) => void;
}

const UpdateCategoryModal: React.FC<UpdateCategoryModalProps> = ({
  categoryModalOpen,
  categoryData,
  toggleCategoryModal,
}) => {
  const dispatch = useAppDispatch();
  const updateCategory = useAppSelector(
    (state) => state.category.updateCategory
  );

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    subCategories: "",
  });

  useEffect(() => {
    if (categoryData) {
      setFormData({
        name: categoryData.name || "",
        description: categoryData.description || "",
        subCategories: categoryData.subCategories || "",
      });
    }
  }, [categoryData]);

  useEffect(() => {
    if (updateCategory.redirect) {
      toggleCategoryModal(false);

      dispatch(redirectUpdateCategoryState());
    }
  }, [updateCategory.redirect]);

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

    if (!categoryData?.slug) return toast.error("Category slug is missing");

    const { name, description } = formData;
    if (!name || !description) {
      return toast.error("Please fill all required fields");
    }

    dispatch(UpdateCategoryAction(categoryData.slug, formData));
  };

  return (
    <Modal
      isOpen={categoryModalOpen}
      onRequestClose={() => toggleCategoryModal(false)}
      contentLabel="Update VAT"
      style={{
        overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
        content: {
          margin: "auto",
          fontFamily: "Inter",
          padding: "20px",
          inset: "20px",
          borderRadius: "8px",
          background: "#fff",
          maxWidth: "500px",
          height: "400px",
          maxHeight: "710px",
        },
      }}
    >
      <h2 className="update-vat__form-head">Update Category</h2>
      <form className="update-vat__form" onSubmit={handleSubmit}>
        <div className="update-vat__field">
          <label className="update-vat__label" htmlFor="country">
            name
          </label>
          <input
            type="text"
            name="name"
            className="update-vat__input"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="update-vat__field">
          <label className="update-vat__label" htmlFor="country">
            Sub Categories
          </label>
          <input
            type="text"
            name="subCategories"
            className="update-vat__input"
            value={formData.subCategories}
            onChange={handleChange}
            required
          />
        </div>

        <div className="update-vat__field">
          <label className="update-vat__label">description</label>
          <input
            type="text"
            name="description"
            className="update-vat__input"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="update-vat__button-wrap">
          <AsyncButton isLoading={updateCategory.loading} label="Save">
            <button type="submit" className="update-vat__button" />
          </AsyncButton>
        </div>
      </form>
    </Modal>
  );
};

export default UpdateCategoryModal;

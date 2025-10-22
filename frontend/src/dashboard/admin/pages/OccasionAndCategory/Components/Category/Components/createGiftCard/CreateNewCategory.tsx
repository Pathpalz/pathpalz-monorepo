import { useAppDispatch, useAppSelector } from "@/store/hook";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  CreateCategoryAction,
  redirectCreateCategoryState,
} from "@/store/slices/categories";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import "./CreateNewCategory.css";

const CreateCategory: React.FC = () => {
  const dispatch = useAppDispatch();
  const categoryStore = useAppSelector((store) => store.category);
  const createCategoryStore = useAppSelector(
    (store) => store.category.createCategory
  );
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    subCategories: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name } = formData;
    if (!name) {
      toast.error("Please fill all required fields");
      return;
    }
    dispatch(CreateCategoryAction(formData));
  };

  useEffect(() => {
    if (categoryStore.createCategory.redirect) {
      navigate("/admin/dashboard/category-occasion?type=categories");
      dispatch(redirectCreateCategoryState());
    }
  }, [categoryStore.createCategory.redirect]);

  return (
    <div className="admin-create-vat">
      {/* <div className="admin-create-vat__title">
        <span>VAT</span>
      </div> */}
      <div className="admin-create-vat__text">Create new Category</div>

      <form className="admin-create-vat__form" onSubmit={handleSubmit}>
        <div className="admin-create-vat__form-section">
          <div className="admin-create-vat__form-group">
            <div className="admin-create-vat__field">
              <label className="admin-create-vat__label">
                Name <span className="admin-create-vat__input-required">*</span>
              </label>
              <input
                name="name"
                className="admin-create-vat__input"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-create-vat__field">
              <label className="admin-create-vat__label">
                Sub Categories{" "}
                <span className="admin-create-vat__input-required">*</span>
              </label>
              <input
                name="subCategories"
                className="admin-create-vat__input"
                value={formData.subCategories}
                placeholder="e.g Sneakers,Shorts"
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-create-vat__field">
              <label className="admin-create-vat__label">Description</label>
              <textarea
                name="description"
                placeholder="write a brief description"
                className="admin-create-vat__input"
                value={formData.description}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="admin-create-vat__button-wrap">
          <div className="admin-create-cancel" onClick={() => navigate(-1)}>
            Cancel
          </div>
          <AsyncButton isLoading={createCategoryStore.loading} label="Create">
            <button
              type="submit"
              className="admin-create-vat__button_cat"
            ></button>
          </AsyncButton>
        </div>
      </form>
    </div>
  );
};

export default CreateCategory;

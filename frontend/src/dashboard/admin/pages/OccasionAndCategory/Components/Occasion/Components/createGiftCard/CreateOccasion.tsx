import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import "./CreateOccasion.css";
import {
  CreateOccasionAction,
  redirectCreateOccasionState,
} from "@/store/slices/categories";

const CreateOccasion: React.FC = () => {
  const dispatch = useAppDispatch();
  const occasionStore = useAppSelector((store) => store.category);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    occasion: "",
    image: null as File | null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, files } = e.target as HTMLInputElement;

    if (name === "image" && files && files[0]) {
      setFormData((prev) => ({
        ...prev,
        image: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { occasion, image } = formData;

    if (!occasion) {
      toast.error("Name field is required");
      return;
    }

    const payload = new FormData();
    payload.append("occasion", occasion);
    if (image) {
      payload.append("image", image);
    }

    dispatch(CreateOccasionAction(payload));
  };

  useEffect(() => {
    if (occasionStore.createOccasion.redirect) {
      navigate(-1);
      dispatch(redirectCreateOccasionState());
    }
  }, [occasionStore.createOccasion.redirect]);

  return (
    <div className="admin-create-vat">
      <div className="admin-create-vat__text">Create new Occasion</div>

      <form className="admin-create-vat__form" onSubmit={handleSubmit}>
        <div className="admin-create-vat__form-section">
          <div className="admin-create-vat__form-group">
            <div className="admin-create-vat__field">
              <label className="admin-create-vat__label">
                Occasion{" "}
                <span className="admin-create-vat__input-required">*</span>
              </label>
              <input
                name="occasion"
                className="admin-create-vat__input"
                value={formData.occasion}
                placeholder="e.g Birthday"
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-create-vat__field">
              <label className="admin-create-vat__label">Image</label>
              <input
                type="file"
                name="image"
                accept="image/*"
                className="admin-create-vat__input"
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="admin-create-vat__button-wrap">
          <div className="admin-create-cancel" onClick={() => navigate(-1)}>
            Cancel
          </div>
          <AsyncButton
            isLoading={occasionStore.createOccasion.loading}
            label="Create"
          >
            <button
              type="submit"
              style={{ marginTop: 0 }}
              className="admin-create-vat__button"
            ></button>
          </AsyncButton>
        </div>
      </form>
    </div>
  );
};

export default CreateOccasion;

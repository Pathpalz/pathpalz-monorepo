import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  CreateProductTag,
  GetAllTagActions,
  redirectCreateTagState,
} from "@/store/slices/adminSlice/tag";
import toast from "react-hot-toast";
import "./CreateNewTag.css";
import { useNavigate } from "react-router-dom";

const CreateNewTag: React.FC = () => {
  const dispatch = useAppDispatch();
  const tagStoreListActions = useAppSelector(store => store.adminTag.listTagActions);
  const tagStore = useAppSelector(store => store.adminTag);
  const actionOptions = tagStoreListActions.data;
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    is_active: null,
    action_data: {} as Record<string, any>,
  });
  const navigate = useNavigate();

  // Maintain selected options
  const [selectedActions, setSelectedActions] = useState<string[]>([]);

  const toggleAction = (actionName: string) => {
    setSelectedActions((prev) =>
      prev.includes(actionName)
        ? prev.filter((a) => a !== actionName)
        : [...prev, actionName]
    );
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (selectedActions.includes(name)) {
      setFormData((prev) => ({
        ...prev,
        action_data: {
          ...(prev as any).action_data,
          [name]: value,
        },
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
    const {
      name,
      description,
      is_active,
    } = formData;

    // Basic validation
    if (!name || !description || !is_active || is_active === null) {
      toast.error("Please fill all required fields");
      return;
    }

    // Prepare payload
    const payload = {
      name: formData.name,
      description: formData.description,
      action_type: null,
      action_data: selectedActions.reduce((acc, key) => {
        acc[key] = null;
        return acc;
      }, {} as Record<string, any>),
      is_active: formData.is_active,
    };

    dispatch(CreateProductTag(payload));
  };
  useEffect(() => {
    dispatch(GetAllTagActions());
  }, [dispatch]);


  useEffect(() => {
    if (tagStore.createTag.redirect) {

      navigate(-1);
      dispatch(redirectCreateTagState());
    }

    return () => {

    };
  }, [tagStore.createTag.redirect]);



  return (
    <div className="admin-create-tag-attr">
      <div className="admin-create-tag-attr__title">
        <span>Product tag</span>
      </div>
      <div className="admin-create-tag-attr__text">Create a product tag</div>

      <form className="admin-create-tag-attr__form" onSubmit={handleSubmit}>
        <div className="admin-create-tag-attr__form-section-one">
          <div className="admin-create-tag-attr__form-group">
            <div className="admin-create-tag-attr__field">
              <label className="admin-create-tag-attr__label">
                Name <span className="admin-create-tag-attr__input-required">*</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Tag Name"
                className="admin-create-tag-attr__input"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-create-tag-attr__field">
              <label className="admin-create-tag-attr__label">
                Description <span className="admin-create-tag-attr__input-required">*</span>
              </label>
              <textarea
                name="description"
                placeholder="Tag description"
                className="admin-create-tag-attr__input"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="admin-create-tag-attr__form-group">
            <div className="admin-create-tag-attr__field">
              <label
                htmlFor="Converted Currency"
                className="admin-create-tag-attr__label"
              >
                Status{" "}
                <span className="admin-create-tag-attr__input-required">*</span>
              </label>
              <div className="admin-create-tag-attr__select-wrapper">
                <select
                  id="is_active"
                  name="is_active"
                  className="admin-create-tag-attr__input"

                  required
                  value={formData.is_active ?? ""}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Select status
                  </option>

                  <option value={1}>
                    active
                  </option>
                  <option value={0}>
                    inactive
                  </option>
                </select>
              </div>
            </div>



          </div>
          <div className="admin-create-tag-attr__field">
            <label className="admin-create-tag-attr__label">
              Choose Tag Actions
            </label>

            <div className="admin-create-tag-attr__multi-select-wrapper">
              {tagStoreListActions?.data?.length > 0 ? actionOptions.map((option: any) => {
                const selected = selectedActions.includes(option.name);
                return (
                  <div
                    key={option.name}
                    className={`admin-create-tag-attr__multi-select-option ${selected ? "selected" : ""
                      }`}
                    onClick={() => toggleAction(option.name)}
                    title={option.description}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        toggleAction(option.name);
                      }
                    }}
                  >
                    {option.name}
                  </div>
                );
              }) : "No Tag actions found"}
            </div>
          </div>

        </div>
        {selectedActions.length > 0 && (
          <div className="admin-create-tag-attr__dynamic-fields">
            {selectedActions.map((actionName) => (
              <div key={actionName} className="admin-create-tag-attr__field">
                <label className="admin-create-tag-attr__label">
                  {actionName.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                </label>
                <input
                  type={actionName.includes("time") ? "datetime-local" : "text"}
                  name={actionName}
                  placeholder={`Enter value for ${actionName}`}
                  className="admin-create-tag-attr__input"
                  value={formData.action_data[actionName] || ""}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}
          </div>
        )}

        <div className="admin-create-tag-attr__fileUpload-button-wrap-2">
          <button type="submit" className="admin-create-tag-attr__fileUpload-button">
            Continue
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateNewTag;

import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import {
  UpdateProductTag,
  redirectUpdateTagState,
} from "@/store/slices/adminSlice/tag";
import "./UpdateTagModal.css";



interface UpdateTagModalProps {
  tagModalOpen: boolean;
  tagData: any;
  toggleTagModal: (val: boolean) => void;
}

const UpdateTagModal: React.FC<UpdateTagModalProps> = ({
  tagModalOpen,
  tagData,
  toggleTagModal,
}) => {
  const actionOptions = useAppSelector(store => store.adminTag.listTagActions.data);
  const dispatch = useAppDispatch();
  const updateTag = useAppSelector((state) => state.adminTag.updateTag);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    is_active: "",
    action_data: {} as Record<string, any>,
  });

  const [selectedActions, setSelectedActions] = useState<string[]>([]);

  useEffect(() => {
    if (tagData) {
      const keys = Object.keys(tagData.action_data || {});
      setSelectedActions(keys);
      setFormData({
        name: tagData.name || "",
        description: tagData.description || "",
        is_active: String(tagData.is_active ?? ""),
        action_data: tagData.action_data || {},
      });
    }
  }, [tagData]);

  useEffect(() => {
    if (updateTag.redirect) {
      toggleTagModal(false);
      dispatch(redirectUpdateTagState());
    }
  }, [updateTag.redirect]);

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
          ...prev.action_data,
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

    if (!tagData?.slug) return toast.error("Tag ID is missing");
    if (!formData.name || !formData.description || !formData.is_active) {
      return toast.error("Please fill all required fields");
    }

    const payload = {
      slug: tagData.slug,
      data: {
        name: formData.name,
        description: formData.description,
        is_active: formData.is_active,
        action_data: formData.action_data,
      },
    };

    dispatch(UpdateProductTag(tagData.slug, payload));
  };

  return (
    <Modal
      isOpen={tagModalOpen}
      onRequestClose={() => toggleTagModal(false)}
      // className="update-tag-modal"
      contentLabel="Update Product Tag"
      style={{
        overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
        content: {
          margin: "auto",
          fontFamily: "Inter",
          padding: "20px",
          borderRadius: "8px",
          background: "#fff",
          width: "50%",
          height: "auto"
        },
      }}
    >
      <h2 className="update-tag__form-head">Update Product Tag</h2>
      <form className="update-tag__form" onSubmit={handleSubmit}>
        <div className="update-tag__field">
          <label className="update-tag__label">
            Name <span className="update-tag__input-required">*</span>
          </label>
          <input
            type="text"
            name="name"
            className="update-tag__input"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="update-tag__field">
          <label className="update-tag__label">
            Description <span className="update-tag__input-required">*</span>
          </label>
          <textarea
            name="description"
            className="update-tag__input"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="update-tag__field">
          <label className="update-tag__label">
            Status <span className="update-tag__input-required">*</span>
          </label>
          <select
            name="is_active"
            className="update-tag__input"
            value={formData.is_active}
            onChange={handleChange}
            required
          >
            <option value="">Select status</option>
            <option value="1">Active</option>
            <option value="0">Inactive</option>
          </select>
        </div>

        <div className="update-tag__field">
          <label className="update-tag__label">
            Choose Tag Actions <span className="update-tag__input-required">*</span>
          </label>
          <div className="update-tag__multi-select-wrapper">
            {actionOptions.map((option: any) => {
              const selected = selectedActions.includes(option.name);
              return (
                <div
                  key={option.name}
                  className={`update-tag__multi-select-option ${selected ? "selected" : ""}`}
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
            })}
          </div>
        </div>

        {actionOptions.length > 0 ? selectedActions.length > 0 && (
          <div className="update-tag__dynamic-fields">
            {selectedActions.map((actionName) => (
              <div key={actionName} className="update-tag__field">
                <label className="update-tag__label">
                  {actionName.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                </label>
                <input
                  type={actionName.includes("time") ? "datetime-local" : "text"}
                  name={actionName}
                  placeholder={`Enter value for ${actionName}`}
                  className="update-tag__input"
                  value={formData.action_data[actionName] || ""}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}
          </div>
        ) : "No Tag action found"}

        <div className="update-tag__button-wrap">
          <AsyncButton isLoading={updateTag.loading} label="Save">
            <button type="submit" className="update-tag__button" />
          </AsyncButton>
        </div>
      </form>
    </Modal>
  );
};

export default UpdateTagModal;

import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import "./NewFeedback.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import uploadIcon from "@/assets/icons/image 108.png";
import Rate from "@/components/Rate/Rate";
import {
  CreateFeedbackAction,
  ResetFeedbackClearInput,
} from "@/store/slices/feedback";
import AsyncButton from "@/components/AsyncButton/AsyncButton";

Modal.setAppElement("#root");

interface NewFeedbackMoodalProps {
  isOpen: boolean;
  close: (param: boolean) => void;
}

const NewFeedbackMoodal: React.FC<NewFeedbackMoodalProps> = ({
  isOpen,

  close,
}) => {
  const [activeComponent, setActiveComponent] = useState("show-product");
  const ModalStyleOne = {
    overlay: {
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      zIndex: 3,
      padding: 0,
    },
    content: {
      width: "95%",
      maxWidth: "600px",
      maxHeight: activeComponent === "show-product" ? "700px" : "470px",
      height: "90%",
      border: "none",
      outline: "none",
      fontSize: "17px",
      fontFamily: "Inter",
      borderRadius: "8px",
      background: "#fff",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
    },
  };
  const CloseModal = () => {
    close(false);
    setActiveComponent("show-product");
  };
  return (
    <div>
      <Modal
        isOpen={isOpen}
        onRequestClose={CloseModal}
        contentLabel="Preview your first product"
        style={ModalStyleOne}
      >
        <BusinessCreateFeedback closeModal={CloseModal} />
      </Modal>
    </div>
  );
};

function BusinessCreateFeedback({ closeModal }: { closeModal: () => void }) {
  const [images, setImages] = useState<string[]>([]);
  const [unprocessedImage, setUnprocessedImage] = useState<(File | FileList)[]>(
    []
  );
  const feedbackStore = useAppSelector(
    (store) => store.feedback.createFeedback
  );
  const [rating, setRating] = useState<number>(5);
  const [severity, setSeverity] = useState("low");
  const [description, setDescription] = useState<string>("");
  const dispatch = useAppDispatch();

  // Handle when files are dragged over the drop area
  const handleDragOver = (event: React.DragEvent<HTMLDivElement>): void => {
    event.preventDefault(); // Allow drop
    event.stopPropagation();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    event.stopPropagation();

    const droppedFiles = event.dataTransfer.files;
    const newImages: string[] = [];

    // Loop through dropped files and process only images
    for (let i = 0; i < droppedFiles.length; i++) {
      const file = droppedFiles[i];
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (reader.result && typeof reader.result === "string") {
            newImages.push(reader.result); // Add base64 image data
          }
          if (newImages.length === droppedFiles.length) {
            setImages((prevImages) => [...prevImages, ...newImages]); // Update state
          }
        };
        reader.readAsDataURL(file);
      } else {
        alert(`File ${file.name} is not an image.`);
      }
    }
  };

  const ClickToUpload = (): void => {
    document.getElementById("businessfeedbackFileUpload")?.click();
  };
  // Handle file selection via input field
  const handleFileInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const files = event.target.files;
    if (!files) return; // If there are no files selected, return early.
    setUnprocessedImage((prevImages) => [...prevImages, ...files]);
    const newImages: string[] = [];

    // Loop through selected files and process only images
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (reader.result && typeof reader.result === "string") {
            newImages.push(reader.result); // Add base64 image data
          }
          if (newImages.length === files.length) {
            setImages((prevImages) => [...prevImages, ...newImages]); // Update state
          }
        };
        reader.readAsDataURL(file);
      } else {
        alert(`File ${file.name} is not an image.`);
      }
    }
  };
  const CreateFeedback = (event: React.ChangeEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newFormData = new FormData();
    newFormData.append(`description`, description);
    newFormData.append(`severity`, severity);
    newFormData.append(`rating`, rating.toString());
    unprocessedImage.forEach((img) => {
      newFormData.append("images[]", img);
    });
    dispatch(CreateFeedbackAction(newFormData));
  };
  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };
  useEffect(() => {
    if (feedbackStore.clearInput) {
      closeModal();
      setImages([]);
      setSeverity("");
      setDescription("");
      dispatch({ type: ResetFeedbackClearInput.type });
    }

    return () => {};
  }, [feedbackStore.clearInput]);

  return (
    <div className="business-create-feedback">
      <form onSubmit={CreateFeedback}>
        <h3 className="business-create-feedback__title">New Feedback</h3>

        <div className="business-create-feedback__form-group">
          <label className="business-create-feedback__label" htmlFor="usertype">
            Severity
          </label>
          <div className="business-create-feedback__input-container">
            <select
              name=""
              id="severity"
              value={severity}
              onChange={(v) => setSeverity(v.target.value)}
              className="business-create-feedback__input"
              required
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>
        <div className="business-create-feedback__form-group">
          <label className="business-create-feedback__label" htmlFor="usertype">
            Rating
          </label>
          <div className="business-create-feedback__input-container">
            <Rate number={rating} onRate={handleRatingChange} />
          </div>
        </div>

        <div className="business-create-feedback__form-group">
          <label
            className="business-create-feedback__label"
            htmlFor="description"
          >
            Description
          </label>
          <div className="business-create-feedback__textarea-container">
            <textarea
              name="description"
              id="description"
              value={description}
              onChange={(v) => setDescription(v.target.value)}
              className="business-create-feedback__textarea"
              required
            ></textarea>
          </div>
        </div>
        <div className="">
          {images.length > 0 && (
            <div className="business-create-feedback__uploaded-img-container">
              {images.map((image, index) => (
                <img
                  className="business-create-feedback__uploaded-img-uploaded"
                  key={index}
                  src={image}
                  alt={`Uploaded ${index}`}
                />
              ))}
            </div>
          )}
          <label className="business-create-feedback__label" htmlFor="comment">
            Image
          </label>
          <div
            className="business-create-feedback__fileUpload"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <img
              onClick={ClickToUpload}
              src={uploadIcon}
              alt="Upload"
              className="business-create-feedback__fileUpload-img"
            />
            <input
              type="file"
              accept="image/*"
              multiple
              id="businessfeedbackFileUpload"
              className="business-create-feedback__fileUpload-input"
              onChange={handleFileInputChange}
            />

            <p className="business-create-feedback__fileUpload-note">
              Upload the product image here
            </p>
            {/* <p className="business-create-feedback__fileUpload-note">Maximum of 10 photos</p> */}
            <p className="business-create-feedback__fileUpload-accepts">
              <i>Accepts .jpg /.jpeg /.png /.webp</i>
            </p>
          </div>
        </div>

        <div className="business-create-feedback__actions">
          <AsyncButton
            isLoading={feedbackStore.loading}
            label={"Yes, send email"}
          >
            <button className="business-create-feedback__button business-create-feedback__button--send"></button>
          </AsyncButton>
          <button
            className="business-create-feedback__button business-create-feedback__button--cancel"
            onClick={closeModal}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
export default NewFeedbackMoodal;

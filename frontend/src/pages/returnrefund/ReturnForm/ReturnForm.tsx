import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { resetReturnItemRedirect, ReturnItemAction } from "@/store/slices/order";
import { Icon } from "@iconify/react";
import React, { useEffect, useRef, useState } from "react";
import "./ReturnForm.css";
import { useNavigate } from "react-router-dom";

const ReturnForm = () => {
  const dispatch = useAppDispatch();
  const returnStore = useAppSelector(store => store.userOrder.createReturnItem);
  const ordertItemId = useAppSelector(store => store.userOrder.singleOrder.singleItem);
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [images, setImages] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);
const navigate = useNavigate() 
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages([...images, ...Array.from(e.target.files)]);
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setVideos([...videos, ...Array.from(e.target.files)]);
    }
  };

  const handleRemoveImage = (index: number) => {
    const updated = [...images];
    updated.splice(index, 1);
    setImages(updated);
  };

  const handleRemoveVideo = (index: number) => {
    const updated = [...videos];
    updated.splice(index, 1);
    setVideos(updated);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData();
    if (ordertItemId) formData.append("order_item", ordertItemId.id.toString());
    formData.append("reason", reason);
    formData.append("comment", details); // assuming `details` maps to `comment`

    images.forEach((image: File, index: number) => {
      formData.append(`images[${index}]`, image);
    });

    videos.forEach((video: File, index: number) => {
      formData.append(`videos[${index}]`, video);
    });
    dispatch(ReturnItemAction(formData));


  };
  useEffect(() => {
    if(returnStore.redirect){
      navigate(-1)
      dispatch(resetReturnItemRedirect())
    }
  
    return () => {
      
    }
  }, [returnStore.redirect])
  

  return (
    <div className="return-form">
      <h3 className="return-form__title">Return or replacement</h3>
      <form onSubmit={handleSubmit}>
        <select
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          required
          className="return-form__form-select"
        >
          <option value="" disabled>
            Reason for return
          </option>
          <option value="Damaged">Damaged Product</option>
          <option value="wrong-item">Wrong Item Sent</option>
          <option value="not-as-described">Not as Described</option>
          <option value="other">Others</option>
        </select>

        <textarea
          placeholder="Provide more detail about it"
          value={details}
          className="return-form__form-textarea"
          onChange={(e) => setDetails(e.target.value)}
          required
        ></textarea>

        <div className="return-form__form-item">
          <div className="return-form__form-label">Upload Image/Video</div>
          <div className="return-form__file-inputs">
            <input
              type="file"
              accept="image/*"
              ref={imageInputRef}
              hidden
              multiple
              onChange={handleImageUpload}
            />
            <input
              type="file"
              accept="video/*"
              ref={videoInputRef}
              hidden
              multiple
              onChange={handleVideoUpload}
            />

            <div
              className="return-form__file--upload-box"
              onClick={() => imageInputRef.current?.click()}
            >
              <Icon
                icon="hugeicons:ai-image"
                className="return-form__file--upload-icon"
              />
              <span>Image</span>
            </div>
            <div
              className="return-form__file--upload-box"
              onClick={() => videoInputRef.current?.click()}
            >
              <Icon
                icon="hugeicons:ai-video"
                className="return-form__file--upload-icon"
              />
              <span>Video</span>
            </div>
          </div>

          {/* Image Preview */}
          <div className="return-form__preview">
            {images.map((img, index) => (
              <div key={index} className="return-form__preview-item">
                <img
                  src={URL.createObjectURL(img)}
                  alt={`preview-${index}`}
                  className="return-form__preview-img"
                />
                <button
                  type="button"
                  className="return-form__remove-btn"
                  onClick={() => handleRemoveImage(index)}
                >
                  ❌
                </button>
              </div>
            ))}
          </div>

          {/* Video Preview */}
          <div className="return-form__preview">
            {videos.map((vid, index) => (
              <div key={index} className="return-form__preview-item">
                <video
                  controls
                  src={URL.createObjectURL(vid)}
                  className="return-form__preview-video"
                />
                <button
                  type="button"
                  className="return-form__remove-btn"
                  onClick={() => handleRemoveVideo(index)}
                >
                  ❌
                </button>
              </div>
            ))}
          </div>
        </div>
        <AsyncButton isLoading={returnStore.loading} label="Submit">
          <button type="submit" className="return-form__submit-btn">

          </button>
        </AsyncButton>

      </form>
    </div>
  );
};

export default ReturnForm;

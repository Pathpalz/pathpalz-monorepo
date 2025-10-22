import Rate from "@/components/Rate/Rate";
import "./EditReview.css";
import { FormEvent, useEffect, useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { FaTimes } from "react-icons/fa";
import { correctImgPath } from "@/utils/correctImagePath";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { UpdateReviewAction } from "@/store/slices/review";

interface EditReviewProps {
  isOpen: boolean;
  onClose: () => void;
  review: any;
}

interface Files {
  image?: File | null;
  video?: File | null;
}

function EditReview({ isOpen, onClose, review }: EditReviewProps) {
  const dispatch = useAppDispatch();
  const updateReview = useAppSelector((store) => store.reviews.updateReview);
  const [files, setFiles] = useState<Files>({ image: null, video: null });
  const [preview, setPreview] = useState<{ image: string; video: string }>({
    image: "",
    video: "",
  });
  const [rating, setRating] = useState<number>(3);
  const [comment, setComment] = useState("");
  const [title, setTitle] = useState("");
  const [fit, setFit] = useState("true-size");
  const [isProfileVisible, setIsProfileVisible] = useState(true);

  // Handle file uploads
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target?.files;
    if (!files) return;
    const file = files[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    if (e.target.accept === "image/*") {
      setFiles((prev) => ({ ...prev, image: file }));
      setPreview((prev) => ({ ...prev, image: previewUrl }));
    } else if (e.target.accept === "video/*") {
      setFiles((prev) => ({ ...prev, video: file }));
      setPreview((prev) => ({ ...prev, video: previewUrl }));
    }
  };
  // Handle rating change
  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };

  const UploadImage = () => {
    document.getElementById("review-component__file-inputs--image")?.click();
  };

  console.log(review);

  useEffect(() => {
    if (review) {
      setRating(review.rating || 3);
      setTitle(review.title || "");
      setComment(review.message || "");
      setFit(review.fit || "true-size");
      setIsProfileVisible(!review.isAnonymous);
      setPreview((prev) => ({
        ...prev,
        image: review.image.length > 0 ? correctImgPath(review.image[0]) : "",
      }));
      setFiles((prev) => ({ ...prev, image: null }));
    }
  }, [review]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = {
      rating: rating.toString(),
      message: comment,
      title,
      fit,
      product: review.productSlug,
      show_profile: isProfileVisible ? "1" : "0",
      images: files.image,
      videos: files.video,
    };
    if (!rating) return toast.error("Rating is required");
    if (!title) return toast.error("Title is required");
    if (!comment) return toast.error("Comment is required");
    if (!review.productSlug)
      return toast.error("No product is being review, select a product");

    const payload = new FormData();
    payload.append("rating", formData.rating);
    if (Array.isArray(formData.images)) {
      formData.images.forEach((file: any) => {
        payload.append("images", file);
      });
    }
    if (formData.videos) {
      payload.append("videos", formData.videos);
    }
    payload.append("message", formData.message);
    payload.append("title", formData.title);
    payload.append("fit", formData.fit);
    payload.append("product", formData.product);
    payload.append("show_profile", formData.show_profile || "");
    dispatch(UpdateReviewAction(review.slug, payload));
  };

  return isOpen ? (
    <div className="edit-review-modal-overlay">
      <div className="edit-review-modal">
        <FaTimes className="edit-review-close-icon" onClick={onClose} />
        <div className="edit_review_title">Edit Review</div>
        <form className="" onSubmit={handleSubmit}>
          <div
            className="review-component__file-inputs"
            style={{ marginBottom: "20px" }}
          >
            <input
              type="file"
              accept="image/*"
              id="review-component__file-inputs--image"
              className="review-component__file-input"
              hidden
              onChange={handleFileChange}
            />
            {preview.image ? (
              <div>
                <img
                  src={preview.image}
                  className="review-component__file--upload-box"
                />
                <div
                  onClick={() => setPreview((prev) => ({ ...prev, image: "" }))}
                  style={{ cursor: "pointer" }}
                >
                  Clear
                </div>
              </div>
            ) : (
              <div
                className="review-component__file--upload-box"
                onClick={UploadImage}
              >
                <Icon
                  icon="hugeicons:ai-image"
                  className="review-component__file--upload-icon"
                />{" "}
                <span>Image</span>
              </div>
            )}
          </div>
          {/* Rating */}
          <div className="review-component__form-item">
            <div className="review-component__form-label">Rating *</div>
            <div className="review-component__rating">
              <Rate number={rating} onRate={handleRatingChange} />
            </div>
          </div>
          <div className="review-component__form-item">
            <div className="review-component__form-label">Title</div>
            <div className="review-component__input">
              <input
                type="text"
                className="review-component-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
          </div>

          {/* Comment */}
          <div className="review-component__form-item">
            <div className="review-component__form-label">Comment</div>
            <div className="review-component__textarea">
              <textarea
                className="review-component__comment-input"
                rows={6}
                placeholder="Share your thoughts about the product you purchased"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </div>
          </div>

          {/* Fit Options */}
          <div className="review-component__form-item">
            <div className="review-component__form-label">Overall fit*</div>
            <div className="review-component__fit-options">
              <div className="review-component__fit-option">
                <input
                  type="radio"
                  name="fit"
                  id="true-size"
                  checked={fit === "true-size"}
                  onChange={() => setFit("true-size")}
                />
                <label
                  htmlFor="true-size"
                  className="review-component__fit-label"
                >
                  True Size
                </label>
              </div>
              <div className="review-component__fit-option">
                <input
                  type="radio"
                  name="fit"
                  id="large"
                  checked={fit === "large"}
                  onChange={() => setFit("large")}
                />
                <label htmlFor="large" className="review-component__fit-label">
                  Large
                </label>
              </div>
              <div className="review-component__fit-option">
                <input
                  type="radio"
                  name="fit"
                  id="small"
                  checked={fit === "small"}
                  onChange={() => setFit("small")}
                />
                <label htmlFor="small" className="review-component__fit-label">
                  Small
                </label>
              </div>
            </div>
          </div>

          {/* Profile Visibility */}
          <div className="review-component__form-item">
            <div className="review-component__form-label"></div>
            <div className="review-component__profile-visibility">
              <input
                type="radio"
                name="profile-visibility"
                id="hide-photo"
                checked={!isProfileVisible}
                onChange={() => setIsProfileVisible(false)}
                className="review-component__profile-visibility-input"
              />
              <label
                htmlFor="hide-photo"
                className="review-component__profile-visibility-label"
              >
                Hide your profile photo from public view
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="review-component__form-item">
            <div className="review-component__submit-button">
              <button type="submit" className="review-component__submit-btn">
                {updateReview.loading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  ) : null;
}

export default EditReview;

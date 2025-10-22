import { useState } from "react";
// import "./image.css";
import uploadIcon from "@/assets/icons/image 108.png";
// import { useAppDispatch, useAppSelector } from "@/store/hook";

interface BiddingImagesProps {
  switchTab: (tab: string) => void;
}

const GiftCardImage: React.FC<BiddingImagesProps> = ({ switchTab }) => {
  // State to store images (base64 string array)
  const [images, setImages] = useState<string[]>([]);
  const [
    ,
    // unprocessedImage
    setUnprocessedImage,
  ] = useState<(File | FileList)[]>([]);
  // const dispatch = useAppDispatch();
  // const storeNewGiftCard = useAppSelector((store) => {
  // 	store.adminGiftCard.storeNewGiftCard;
  // });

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
  const SaveImageToStore = () => {
    // if (images.length === 0) return toast.error("Upload atleast one image");

    switchTab("Overview");
  };

  const ClickToUpload = (): void => {
    document.getElementById("biddingFileUpload")?.click();
  };

  return (
    <div className="bidding__Images">
      <div className="bidding__Images-heading">Gift Card Image</div>
      <div className="bidding__Images-search">
        {images.length === 0 && (
          <p className="bidding__Images-search-description">
            Buyers appreciate images that highlight the unique details of your
            special item
          </p>
        )}
        {images.length > 0 && (
          <div className="bidding__uploaded-img-container">
            {images.map((image, index) => (
              <img
                className="bidding__uploaded-img-uploaded"
                key={index}
                src={image}
                alt={`Uploaded ${index}`}
              />
            ))}
          </div>
        )}
        <div
          className="bidding__fileUpload"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <img
            onClick={ClickToUpload}
            src={uploadIcon}
            alt="Upload"
            className="bidding__fileUpload-img"
          />
          <input
            type="file"
            accept="image/*"
            multiple
            id="biddingFileUpload"
            className="bidding__fileUpload-input"
            onChange={handleFileInputChange}
          />

          <p className="bidding__fileUpload-note">
            Drag and drop your images here
          </p>
          <p className="bidding__fileUpload-note">Maximum of 10 photos</p>
          <p className="bidding__fileUpload-accepts">
            <i>Accepts .jpg /.jpeg /.png /.webp</i>
          </p>
        </div>
      </div>
      <div>
        <button className="bidding__images-button" onClick={SaveImageToStore}>
          Create Card
        </button>
      </div>
    </div>
  );
};

export default GiftCardImage;

import { useEffect, useState } from "react";
import "./image.css";
import uploadIcon from "@/assets/icons/image 108.png";
import toast from "react-hot-toast";
import { NewBidInfo } from "@/store/slices/bidding";
import { useAppDispatch, useAppSelector } from "@/store/hook";

interface BiddingImagesProps {
  switchTab: (tab: string) => void;
}

const BiddingImages: React.FC<BiddingImagesProps> = ({ switchTab }) => {
  // State to store images (base64 string array)
  const [images, setImages] = useState<string[]>([]);

  const dispatch = useAppDispatch();
  const newAuctionData = useAppSelector((store) => store.bidding.createAuction);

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
    const fileForm: File[] = [];
    const maxFileSize = 1 * 1024 * 1024;
    let validImageCount = 0;

    // Loop through dropped files and process only images
    for (let i = 0; i < droppedFiles.length; i++) {
      const file = droppedFiles[i];

      if (file.type.startsWith("image/")) {
        if (file.size > maxFileSize) {
          toast.error(`${file.name} should be less than 1mb`);
          continue;
        }
        validImageCount++;
        const reader = new FileReader();
        reader.onloadend = () => {
          if (reader.result && typeof reader.result === "string") {
            newImages.push(reader.result);
            fileForm.push(file); // Add base64 image data
          }
          if (newImages.length === validImageCount) {
            setImages(() => [...newAuctionData.images, ...newImages]);
            dispatch(
              NewBidInfo({ images: [...newAuctionData.images, ...fileForm] })
            );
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
    const newImages: string[] = [];
    const maxFileSize = 1 * 1024 * 1024;
    const fileForm: File[] = [];
    let validImageCount = 0;
    const files = event.target.files;
    if (!files) return; // If there are no files selected, return early.

    // Loop through selected files and process only images
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type.startsWith("image/")) {
        if (file.size > maxFileSize) {
          toast.error(`${file.name} should be less than 1mb`);
          continue;
        }
        validImageCount++;

        const reader = new FileReader();
        reader.onloadend = () => {
          if (reader.result && typeof reader.result === "string") {
            newImages.push(reader.result);
            fileForm.push(file);
            // Add base64 image data
          }
          if (newImages.length === validImageCount) {
            setImages(() => [...newAuctionData.images, ...newImages]);
            dispatch(
              NewBidInfo({ images: [...newAuctionData.images, ...fileForm] })
            );
          }
        };
        reader.readAsDataURL(file);
      } else {
        alert(`File ${file.name} is not an image.`);
      }
    }
  };
  const SaveImageToStore = () => {
    if (newAuctionData.images.length < 3)
      return toast.error("Upload atleast three images");

    switchTab("Detail");
  };

  const ClickToUpload = (): void => {
    document.getElementById("biddingFileUpload")?.click();
  };
  useEffect(() => {
    if (newAuctionData.images.length > 0) {
      const newImages: string[] = [];

      const fileForm: File[] = [];
      let validImageCount = 0;
      const files: File[] = newAuctionData.images;
      if (!files) return; // If there are no files selected, return early.

      // Loop through selected files and process only images
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.type.startsWith("image/")) {
          validImageCount++;

          const reader = new FileReader();
          reader.onloadend = () => {
            if (reader.result && typeof reader.result === "string") {
              newImages.push(reader.result);
              fileForm.push(file);
              // Add base64 image data
            }
            if (newImages.length === validImageCount) {
              setImages(newImages);
            }
          };
          reader.readAsDataURL(file);
        } else {
          alert(`File ${file.name} is not an image.`);
        }
      }
    }
    return () => { };
  }, []);
  const handleRemoveImage = (index: number) => {
    const updatedImagesPreview = images?.filter((_, i) => i !== index);
    const updatedAuctionImage = newAuctionData.images?.filter((_, i) => i !== index);
    dispatch(
      NewBidInfo({ images: updatedAuctionImage })
    );
    setImages(updatedImagesPreview);
  };

  return (
    <div className="bidding__Images">
      <div className="bidding__Images-heading">Images</div>
      <div className="bidding__Images-search">
        {images.length === 0 && (
          <p className="bidding__Images-search-description">
            Buyers appreciate images that highlight the unique details of your
            special item
          </p>
        )}
        {newAuctionData.images.length > 0 && (
          <div className="bidding__uploaded-img-container">
            {images.map((image, index) => (

              <div className="bidding__uploaded-img-parent" key={index}>

                <img
                  className="bidding__uploaded-img-uploaded"

                  src={image}
                  alt={`Uploaded ${index}`}
                />
                <div
                  className="bidding__uploaded-img__remove-icon"
                  onClick={() => handleRemoveImage(index)}
                >
                  &#10005; {/* This is the 'X' character (cross) */}
                </div>
              </div>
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
          <p className="bidding__fileUpload-note">
            Maximum of 10 photos (max of 1mb per photo)
          </p>
          <p className="bidding__fileUpload-accepts">
            <i>Accepts .jpg /.jpeg /.png /.webp</i>
          </p>
        </div>
      </div>
      <div>
        <button
          className="bidding__images-button"
          onClick={SaveImageToStore}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default BiddingImages;

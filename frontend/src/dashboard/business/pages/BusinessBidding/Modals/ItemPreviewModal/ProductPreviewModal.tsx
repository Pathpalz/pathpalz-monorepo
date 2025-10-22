import {
  Auction_BiddingType,
  Auction_BiddingType2,
} from "@/interfaces/bidding";
import { CategorysType, CategoryType } from "@/interfaces/category";
import { GetAuctionCategories } from "@/store/slices/categories";
import _ from "lodash";
import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import "./ProductPreviewModal.css";
Modal.setAppElement("#root");

import uploadIcon from "@/assets/icons/image 108.png";
import { storefrontType } from "@/interfaces/storefront";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  AddProductImages,
  ListBusinessAuction,
  RemoveProductImages,
  resetIsAddProductImageSuccessful,
  resetIsDeleteImageSuccessful,
  resetUpdateAuctionSuccessful,
  UpdateAuction,
} from "@/store/slices/bidding";
import { GetBusinessStorefronts } from "@/store/slices/storefront";
import { convertDateToLocalInputFormat } from "@/utils/dateConverter";
import toast from "react-hot-toast";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
interface ProductPreviewModalProps {
  itemPreviewModalOpen: boolean;
  Item: Auction_BiddingType | null;

  togglePreviewModal: (param: boolean) => void;
  productIndex?: string | number;
}

const ProductPreviewModal: React.FC<ProductPreviewModalProps> = ({
  itemPreviewModalOpen,
  Item,
  togglePreviewModal,
}) => {
  const [images, setImages] = useState<
    { name?: string; url: string; slug?: string }[]
  >([]);
  const [unprocessedImage, setUnprocessedImage] = useState<(File | FileList)[]>(
    []
  );
  const dispatch = useAppDispatch();
  const [deleteImageIndex, setDeleteImageIndex] = useState<number>(-1);
  const [newAuctionData, setNewAuctionData] = useState<Auction_BiddingType2>({
    name: "",
    category: { name: "", id: "" },
    condition: "",
    estimated_value: 0,
    number_of_items: 0,
    brand_name: "",
    description: "",
    product: "",
    material: "",
    storefront: { id: "", name: "", slug: "" },
    colour: "",
    reserve_price: 0,
    start_time: "",
    start_price: 0,
    end_time: "",
    images: [],
  });
  const bidUpdateStore = useAppSelector((store) => store.bidding.updateAuction);

  // Handle when files are dragged over the drop area
  const handleDragOver = (event: React.DragEvent<HTMLDivElement>): void => {
    event.preventDefault(); // Allow drop
    event.stopPropagation();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    event.stopPropagation();

    const droppedFiles = event.dataTransfer.files;
    const newImages: { name: string; url: string; slug: string }[] = [];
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
            newImages.push({
              url: reader.result,
              name: file.name,
              slug: "",
            });
            fileForm.push(file); // Add base64 image data
          }
          if (newImages.length === validImageCount) {
            setImages((v) => [...v, ...newImages]);
            setUnprocessedImage((v) => [...v, ...fileForm]);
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
    const newImages: { name: string; url: string; slug: string }[] = [];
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
            newImages.push({
              url: reader.result,
              name: file.name,
              slug: "",
            });
            fileForm.push(file); // Add base64 image data
            // Add base64 image data
          }
          if (newImages.length === validImageCount) {
            setImages((prev) => [...prev, ...newImages]);
            setUnprocessedImage((prev) => [...prev, ...fileForm]);
          }
        };
        reader.readAsDataURL(file);
      } else {
        toast.error(`File ${file.name} is not an image.`);
      }
    }
  };
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { id, value } = e.target;
    setNewAuctionData((values) => ({ ...values, [id]: value }));
  };
  const [showReserve, setShowReserve] = useState(false);
  const storefront = useAppSelector(
    (store) => store.storefront.storeData.availableStores
  );
  const auctionStore = useAppSelector((store) => store.bidding);
  const categoryStore = useAppSelector(
    (store) => store.category.auctionCategory.data
  ) as unknown as CategorysType;
  // Handle input change
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (unprocessedImage.length > 0) {
      const newImage = new FormData();
      unprocessedImage.forEach((image) => {
        newImage.append(`images[]`, image);
      });

      dispatch(
        AddProductImages({
          form: newImage,
          productSlug: newAuctionData.slug,
        })
      );
    } else {
      SubmitFormData();
    }
  };

  const SubmitFormData = () => {
    // Proceed to the next tab (Value tab)
    const selectedCat = categoryStore.data.find(
      (v) => v.id === newAuctionData.category.id
    );
    if (typeof selectedCat !== undefined) {
      let cleaned_data = _.omit(newAuctionData, [
        "images",
        "storefront_id",
        "product",
        "media",
        "id",
        "category_id",
        "created_at",
        "updated_at",
        "status",
      ]);
      if (!showReserve) cleaned_data.reserve_price = null;
      cleaned_data.category = selectedCat?.slug;
      cleaned_data.storefront = newAuctionData.storefront.slug;
      dispatch(
        UpdateAuction({
          auctionSlug: cleaned_data.slug,
          form: cleaned_data,
        })
      );
    }
  };
  const handleCheckboxChange = () => {
    setShowReserve((prev) => !prev); // Toggle the showReserve state
  };
  const handleRemoveImage = (index: number) => {
    if (!newAuctionData.slug) return toast.error("Product slug is missing");
    setDeleteImageIndex(index);
    if (images?.[index] && images[index]?.slug) {
      dispatch(
        RemoveProductImages({
          imageSlug: newAuctionData.images[index].slug,
          productSlug: newAuctionData.slug,
        })
      );
    } else {
      const countImagesWithSlug = images.filter((_) => _.slug);
      const newIndexSize = images.length - countImagesWithSlug.length - 1;
      const filterUnprocessedFile = unprocessedImage.filter(
        (_, i) => i != newIndexSize
      );
      setUnprocessedImage(filterUnprocessedFile);
    }

    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
  };

  const ClickToUpload = (): void => {
    document.getElementById("edit-bid-detailsFileUpload2")?.click();
  };

  useEffect(() => {
    if (Item)
      setNewAuctionData(() => {
        return {
          ...Item,
          start_time: convertDateToLocalInputFormat(Item.start_time),
          end_time: convertDateToLocalInputFormat(Item.end_time),
        };
      });

    if (Item?.reserve_price) setShowReserve(true);
    if (Item?.images && Item.images.length > 0) {
      setImages(Item?.images);
    } else {
      setImages([]);
    }
    return () => {};
  }, [Item]);

  useEffect(() => {
    dispatch(GetAuctionCategories({ per_page: 1000 }));
    dispatch(GetBusinessStorefronts());
  }, []);

  useEffect(() => {
    if (auctionStore.deleteProductImage.isSuccessful) {
      if (deleteImageIndex === -1) return;
      const updatedAuctionImage = newAuctionData.images?.filter(
        (_, i) => i !== deleteImageIndex
      );

      setNewAuctionData((data) => ({ ...data, images: updatedAuctionImage }));
      dispatch({ type: resetIsDeleteImageSuccessful.type });
    }
    return () => {};
  }, [auctionStore.deleteProductImage.isSuccessful]);

  useEffect(() => {
    if (auctionStore.addBiddingProductImage.isSuccessful) {
      dispatch({ type: resetIsAddProductImageSuccessful.type });
      SubmitFormData();
    }
    if (bidUpdateStore.isSuccessful) {
      setTimeout(() => {
        setImages([]);
        setUnprocessedImage([]);
        dispatch({ type: resetUpdateAuctionSuccessful.type });
        togglePreviewModal(false);
      }, 1000);
    }
  }, [
    bidUpdateStore.isSuccessful,
    auctionStore.addBiddingProductImage.isSuccessful,
  ]);

  return (
    <div>
      <Modal
        isOpen={itemPreviewModalOpen}
        onRequestClose={() => togglePreviewModal(false)}
        contentLabel="Preview your first product"
        // className="csvimportmodal"
        style={{
          overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
          content: {
            // maxWidth: "600px",
            // maxHeight: "200px",
            height: "96%",
            margin: "auto",
            padding: "20px",
            borderRadius: "8px",
            background: "#fff",
            width: "60%",
          },
        }}
      >
        <form className="edit-bid-detail__form" onSubmit={handleSubmit}>
          <h2 className="edit-bid-detail__form-head">Update your bid</h2>
          <div className="edit-bid-detail__form-group">
            <div className="edit-bid-detail__field">
              <label htmlFor="storefront" className="edit-bid-detail__label">
                Auction category{" "}
                <span className="edit-bid-detail__input-required">*</span>
              </label>
              <div className="edit-bid-detail__select-wrapper">
                <select
                  id="category"
                  className="edit-bid-detail__input"
                  value={newAuctionData.category.id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  {categoryStore?.data?.length > 0 &&
                    categoryStore.data.map((v: CategoryType, index) => (
                      <option
                        value={v.id}
                        key={index}
                        selected={
                          newAuctionData.category.id == v.id ? true : false
                        }
                      >
                        {v.name}
                      </option>
                    ))}
                </select>
                <div className="giftcard-create__dropdown-icon">
                  {/* dropdown icon */}
                </div>
              </div>
            </div>
            <div className="edit-bid-detail__field">
              <label htmlFor="storefront" className="edit-bid-detail__label">
                Select storefront{" "}
                <span className="edit-bid-detail__input-required">*</span>
              </label>
              <div className="bidding__select-wrapper">
                <select
                  id="storefront"
                  className="edit-bid-detail__input"
                  value={newAuctionData?.storefront?.slug}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select store to link bid</option>
                  {storefront?.map((v: storefrontType, index) => (
                    <option
                      key={index}
                      value={v.slug}
                      selected={
                        newAuctionData.storefront?.slug === v.slug
                          ? true
                          : false
                      }
                    >
                      {v.store_name}
                    </option>
                  ))}
                </select>
                <div className="giftcard-create__dropdown-icon">
                  {/* dropdown icon */}
                </div>
              </div>
            </div>
          </div>
          <div className="edit-bid-detail__form-group">
            <div className="edit-bid-detail__field">
              <label htmlFor="name" className="edit-bid-detail__label">
                Item Name{" "}
                <span className="edit-bid-detail__input-required">*</span>
              </label>
              <input
                type="text"
                id="name"
                placeholder="E.g. 2020 Tesla Model 3"
                className="edit-bid-detail__input"
                value={newAuctionData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="edit-bid-detail__field">
              <label
                htmlFor="number_of_item"
                className="edit-bid-detail__label"
              >
                Number of Items{" "}
                <span className="edit-bid-detail__input-optional">
                  (optional)
                </span>
              </label>
              <input
                type="number"
                min={1}
                id="number_of_items"
                placeholder="E.g. 1, 2, 3 etc"
                className="edit-bid-detail__input"
                value={newAuctionData.number_of_items}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="edit-bid-detail__form-group">
            <div className="edit-bid-detail__field">
              <label htmlFor="condition" className="edit-bid-detail__label">
                Condition{" "}
                <span className="edit-bid-detail__input-required">*</span>
              </label>
              <div className="edit-bid-detail__select-wrapper">
                <select
                  id="condition"
                  className="edit-bid-detail__input"
                  value={newAuctionData.condition}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    E.g. new, like new, used or refurbished
                  </option>
                  <option value="new">New</option>
                  <option value="like new">Like New</option>
                  <option value="used">Used</option>
                  <option value="refurbished">Refurbished</option>
                  <option value="in need of repair">In Need of Repair</option>
                </select>
              </div>
            </div>
            <div className="edit-bid-detail__field">
              <label htmlFor="brand" className="edit-bid-detail__label">
                Brand Name or Manufacturer{" "}
                <span className="edit-bid-detail__input-required">*</span>
              </label>
              <input
                type="text"
                id="brand"
                className="edit-bid-detail__input"
                value={newAuctionData.brand_name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="edit-bid-detail__field">
            <label htmlFor="description" className="edit-bid-detail__label">
              Description{" "}
              <span className="edit-bid-detail__input-required">*</span>
            </label>
            <textarea
              id="description"
              rows={6}
              className="edit-bid-detail__textarea"
              value={newAuctionData.description}
              onChange={handleChange}
              required
              placeholder={`Provide a detailed description of the item. \n Highlight any unique features or benefits.\n Mention the item's purpose or use.`}
            />
          </div>

          <div className="edit-bid-detail__field-row">
            <div className="edit-bid-detail__field">
              <label htmlFor="material" className="edit-bid-detail__label">
                Material{" "}
                <span className="edit-bid-detail__input-required">*</span>
              </label>
              <input
                type="text"
                id="material"
                className="edit-bid-detail__input"
                value={newAuctionData.material}
                onChange={handleChange}
                required
              />
            </div>
            <div className="edit-bid-detail__field">
              <label htmlFor="colour" className="edit-bid-detail__label">
                Colour{" "}
                <span className="edit-bid-detail__input-required">*</span>
              </label>
              <input
                type="color"
                id="colour"
                className="edit-bid-detail__input edit-bid-detail__input-color"
                value={newAuctionData.colour}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="edit-bid-detail__form-group">
            <div className="edit-bid-detail__field">
              <label
                htmlFor="estimated_value"
                className="edit-bid-detail__label"
              >
                Estimated Value{" "}
                <span className="edit-bid-detail__input-required">*</span>
              </label>
              <input
                min={0}
                type="text"
                id="estimated_value"
                name="estimated_value"
                className="edit-bid-detail__input"
                value={newAuctionData.estimated_value}
                onChange={handleChange}
                required
              />
            </div>
            <div className="edit-bid-detail__field">
              <label
                htmlFor="estimated_value"
                className="edit-bid-detail__label"
              >
                Start Price{" "}
                <span className="edit-bid-detail__input-required">*</span>
              </label>
              <input
                type="number"
                min={0}
                id="start_price"
                name="start_price"
                className="edit-bid-detail__input"
                value={newAuctionData.start_price}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="edit-bid-detail__field">
            <label htmlFor="reserve_price" className="edit-bid-detail__label">
              Reserve Price{" "}
              <span className="edit-bid-detail__input-optional">
                (optional)
              </span>
            </label>
            <p className="edit-bid-detail__reserve-note">
              The reserve price is the minimum amount you're willing to accept
              for your item. However, studies show that auctions without a
              reserve price often result in higher final selling prices.
            </p>

            {/* Cylinder toggle checkbox */}
            <label className="bidding-value__cylinder-toggle">
              <input
                type="checkbox"
                id="bidding-value__toggle-checkbox"
                checked={showReserve}
                onChange={handleCheckboxChange} // Handle checkbox state change
              />
              <span className="slider"></span>
            </label>

            {/* Conditionally show the reserve price input */}
            {showReserve && (
              <input
                type="text"
                name="reserve_price"
                id="reserve_price"
                className="edit-bid-detail__input"
                value={newAuctionData.reserve_price ?? ""}
                onChange={handleChange}
              />
            )}
          </div>
          <div className="edit-bid-detail__form-group">
            <div className="edit-bid-detail__field">
              <label
                htmlFor="estimated_value"
                className="edit-bid-detail__label"
              >
                Start Date{" "}
                <span className="edit-bid-detail__input-required">*</span>
              </label>
              <input
                type="datetime-local"
                id="start_time"
                name="start_time"
                className="edit-bid-detail__input"
                value={newAuctionData.start_time}
                onChange={handleChange}
                required
              />
            </div>
            <div className="edit-bid-detail__field">
              <label
                htmlFor="estimated_value"
                className="edit-bid-detail__label"
              >
                End Date{" "}
                <span className="edit-bid-detail__input-required">*</span>
              </label>
              <input
                type="datetime-local"
                id="end_time"
                name="end_time"
                className="edit-bid-detail__input"
                value={newAuctionData.end_time}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="bidding__Images-search">
            {images.length > 0 && (
              <div className="edit-bid-details__uploaded-img-container">
                {images.map((image: any, index) => (
                  <div
                    key={index}
                    className="edit-bid-details__uploaded-img-parent"
                  >
                    <img
                      className="edit-bid-details__uploaded-img-uploaded"
                      src={image.url}
                      alt={image.name}
                    />
                    <div
                      className="edit-bid-details__uploaded-img__remove-icon"
                      onClick={() => handleRemoveImage(index)}
                    >
                      &#10005; {/* This is the 'X' character (cross) */}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div
              className="edit-bid-details__fileUpload"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <img
                onClick={ClickToUpload}
                src={uploadIcon}
                alt="Upload"
                className="edit-bid-details__fileUpload-img"
              />
              <input
                type="file"
                accept="image/*"
                multiple
                id="edit-bid-detailsFileUpload2"
                className="edit-bid-details__fileUpload-input"
                onChange={handleFileInputChange}
              />

              <p className="edit-bid-details__fileUpload-note">
                Drag and drop your images here
              </p>
              <p className="edit-bid-details__fileUpload-note">
                Maximum of 10 photos (max of 1mb per photo)
              </p>
              <p className="edit-bid-details__fileUpload-accepts">
                <i>Accepts .jpg /.jpeg /.png /.webp</i>
              </p>
            </div>
          </div>

          <div className="edit-bid-detail__fileUpload-button-wrap-2">
            <AsyncButton
              isLoading={auctionStore.updateAuction.loading}
              label={"Continue"}
            >
              <button
                type="submit"
                className="edit-bid-detail__fileUpload-button"
              ></button>
            </AsyncButton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProductPreviewModal;

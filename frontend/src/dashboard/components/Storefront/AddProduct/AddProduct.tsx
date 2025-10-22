import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import "./AddProduct.css";
// import { Link } from "react-router-dom";
import backbutton from "@/assets/dashboardscreen/storefront/dashboard_storefront_backbutton_desktop.png";
import banner from "@/assets/dashboardscreen/storefront/dashboard_storefront_hero_banner_desktop.png";
import uploadimage from "@/assets/dashboardscreen/storefront/dashboard_storefront_uploadimage_timestwo.png";
import {
  ICategoryData,
  ISubCategoryData,
  ProductType,
} from "@/interfaces/storefront";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { useNavigate } from "react-router-dom";

import {
  AddProductAction,
  GetBusinessStorefronts,
  GetCategoryDataAction,
  GetSubCategoryDataAction,
  resetAddProductRedirect,
} from "@/store/slices/storefront";
import toast from "react-hot-toast";
import { BiUpload } from "react-icons/bi";
import { FiRotateCcw, FiTrash2 } from "react-icons/fi";
import { IoAttach } from "react-icons/io5";
import { FaPen } from "react-icons/fa";

interface varieties {
  id: string;
  size: string;
  price: number;
  images: File | null;
  color: string;
  stock_quantity: number;
}
const AddProduct: React.FC = () => {
  const dispatch = useAppDispatch();
  const [selectedSubCategory, setSelectedSubCategory] = useState<File[]>([]);
  const [previewVarieties, setPreviewVarieties] = useState<string[]>([]);
  const navigate = useNavigate();
  const [hasVarieties, setHasVarieties] = useState(false);
  const [isGlobal, setIsGlobal] = useState(false);

  const { getCategory, getSubCategory, addProduct } = useAppSelector(
    (state) => state.storefront
  );

  const store = useAppSelector((state) => state.storefront.storeData);

  useEffect(() => {
    if (addProduct.redirect) {
      setTimeout(() => {
        navigate("/business/dashboard/storefront/products");
      }, 2000);
      dispatch({ type: resetAddProductRedirect.type });
    }
  }, [addProduct.redirect, navigate]);

  useEffect(() => {
    dispatch(GetBusinessStorefronts());
  }, [dispatch]);

  useEffect(() => {
    dispatch(GetSubCategoryDataAction() as unknown as any);
    dispatch(GetCategoryDataAction() as unknown as any);
  }, []);
  const [addProductFormData, setProductType] = useState<ProductType>({
    productName: "",
    name: "",
    description: "",
    price: "",
    comparePrice: "",
    stock_quantity: "",
    size: "",
    colour: "",
    category: "",
    country: "",
    sub_category: "",
    brand: "",
    tagsOrAttributes: "",
    currency: "",
    is_global: 0,
    local_delivery_estimate: "",
    global_delivery_estimate: "",
    variations: [],
    store: "",
  });
  const [varietiesForm, setVarietiesForm] = useState<varieties>({
    id: Math.random().toString(36).substring(2, 15),
    size: "",
    price: 0,
    images: null,
    color: "#000",
    stock_quantity: 0,
  });
  const [addProductImage, setAddProductImage] = useState<File[]>([]);
  const [preview, setPreview] = useState<string[]>([]);

  const handleVarietiesChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { id, value } = e.target;
    if (id === "createProductUploadVarieties") {
      const files = (e.target as HTMLInputElement).files;
      if (files && files[0] !== null) {
        if (files[0].size > 1 * 1024 * 1024)
          return toast.error("Image should be less than 1MB");
        setVarietiesForm((prevData) => ({
          ...prevData,
          images: files[0],
        }));
      }
    } else {
      setVarietiesForm((prevData) => ({
        ...prevData,
        [id]: value,
      }));
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { id, value } = e.target;

    if (id === "description" && value.length <= maxChars) {
      setProductType((prev) => ({
        ...prev,
        [id]: value,
      }));
      return;
    }
    setProductType((prevData) => ({
      ...prevData,
      [id]: value,
    }));
    if (id === "category") {
      const subCategory2: any = getCategory.data.data.find(
        (c: { slug?: string }) => c.slug === value
      );
      if (!subCategory2) return setSelectedSubCategory([]);

      const subcategories = getSubCategory.data.filter(
        (c: any) => c.category_id === subCategory2.id
      );

      setSelectedSubCategory(subcategories);
    }
  };

  const handleRemoveImage = (index: number) => {
    const updatedImages = addProductImage?.filter((_, i) => i !== index);
    const updatedPreviews = preview?.filter((_, i) => i !== index);

    setAddProductImage(updatedImages);
    setPreview(updatedPreviews);
  };

  const RemoveVarieties = (indexToRemove: number) => {
    setProductType((prevData) => {
      if (prevData.variations) {
        return {
          ...prevData,
          variations: prevData.variations.filter(
            (_, index) => index !== indexToRemove
          ),
        };
      } else {
        return prevData;
      }
    });

    // setVarietiesArray(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const [selectedVariation, setSelectedVariation] = useState<varieties>();

  const editVarieties = (item: varieties) => {
    setSelectedVariation(item);
    setHasVarieties(true);
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files; // Get all selected files

    if (selectedFiles) {
      const filesArray = Array.from(selectedFiles); // Convert FileList to Array
      setAddProductImage((values) => {
        return [...values, ...filesArray];
      }); // Store files array in state

      filesArray.map((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview((prev) => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
        return null; // Placeholder for now
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    const formData = { ...addProductFormData, is_global: isGlobal ? 1 : 0 };
    e.preventDefault();
    if (addProductImage.length === 0)
      return toast.error("Upload  atleast a picture");
    if (!addProductFormData.store) return toast.error("Store is required");

    const submissionData = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      if (key !== "variations" && key !== "images") {
        submissionData.append(key, value?.toString() || "");
      }
    });

    addProductImage.forEach((image) => {
      submissionData.append(`images[]`, image);
    });
    if (addProductFormData.variations)
      addProductFormData.variations.forEach((variation, index) => {
        submissionData.append(`variations[${index}][size]`, variation.size);
        submissionData.append(
          `variations[${index}][price]`,
          variation.price.toString()
        );
        submissionData.append(`variations[${index}][color]`, variation.color);
        submissionData.append(
          `variations[${index}][stock_quantity]`,
          variation.stock_quantity.toString()
        );

        if (variation.images) {
          submissionData.append(
            `variations[${index}][images]`,
            variation.images
          );
        }
      });

    dispatch(AddProductAction(submissionData));
  };

  const handleBack = () => {
    navigate(-1);
  };

  const minChars = 50;
  const maxChars = 250;

  return (
    <section className="addproduct__section">
      <div className="addproduct__contianer">
        <div className="addproduct__subcontainer">
          <div className="storefront__banner">
            <img src={banner} alt="" />
          </div>
          <div className="addproduct__content__container">
            <div className="addproduct__content__subcontainer">
              <div className="addproduct__backbutton" onClick={handleBack}>
                {" "}
                <img src={backbutton} alt="back"></img> <span>Add Product</span>
              </div>
              <div className="addproduct__formsandsteps">
                <div className="addproduct__form__container">
                  <div className="addproduct__form__subcontainer">
                    <form className="addproduct__form" onSubmit={handleSubmit}>
                      <div className="addproduct__input__group">
                        <label htmlFor="name">Product Name</label>

                        <input
                          type="text"
                          id="name"
                          value={addProductFormData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="addproduct__input__group">
                        <label htmlFor="description">Description</label>
                        <textarea
                          id="description"
                          value={addProductFormData.description}
                          onChange={handleChange}
                          required
                        ></textarea>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: "0.9rem",
                            marginTop: "0.3rem",
                            color:
                              addProductFormData.description.length > 0 &&
                              addProductFormData.description.length < minChars
                                ? "red"
                                : addProductFormData.description.length >=
                                  maxChars * 0.9
                                ? "orange"
                                : "#666",
                          }}
                        >
                          <span>
                            {addProductFormData.description.length > 0 &&
                            addProductFormData.description.length < minChars
                              ? `Minimum ${minChars} characters required`
                              : ""}
                          </span>
                          <span>
                            {addProductFormData.description.length}/{maxChars}
                          </span>
                        </div>
                      </div>

                      <div className="addproduct__price__group">
                        <div className="addproduct__input__group addproduct__input__subgroup">
                          <label htmlFor="price">Price</label>
                          <input
                            type="number"
                            id="price"
                            min={1}
                            className="addproduct__input__subgroup_item"
                            value={addProductFormData.price}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="addproduct__input__group  addproduct__input__subgroup">
                          <label htmlFor="comparePrice">
                            Compare - at price
                          </label>
                          <input
                            type="number"
                            id="comparePrice"
                            min={1}
                            value={addProductFormData.comparePrice}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="addproduct__input__group">
                        <label htmlFor="stock_quantity">Stock Quantity</label>
                        <input
                          type="number"
                          id="stock_quantity"
                          min={0}
                          value={addProductFormData.stock_quantity}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="addproduct__price__group">
                        <div className="addproduct__input__group addproduct__input__subgroup">
                          <label
                            htmlFor="category"
                            className="addproduct__category__label"
                          >
                            <span>Category</span>
                          </label>

                          {getCategory.loading ? (
                            <p>Loading categories...</p>
                          ) : getCategory.errors ? (
                            <p>Error loading Categories</p>
                          ) : (
                            getCategory.data.data.length > 0 && (
                              <select
                                name=""
                                id="category"
                                required
                                onChange={handleChange}
                                value={addProductFormData.category}
                              >
                                <option value="" disabled selected>
                                  Select a category
                                </option>

                                {getCategory.data.data.map(
                                  (category: ICategoryData) => (
                                    <option
                                      key={category?.slug}
                                      value={category?.slug}
                                    >
                                      {category?.name}
                                    </option>
                                  )
                                )}
                              </select>
                            )
                          )}
                        </div>

                        <div className="addproduct__input__group addproduct__input__subgroup">
                          <label
                            htmlFor="subCategory"
                            className="addproduct__category__label"
                          >
                            <span>Sub-category</span>
                          </label>

                          {getSubCategory.loading ? (
                            <p>Loading sub-categories...</p>
                          ) : getSubCategory.errors ? (
                            <p>Error loading sub-categories</p>
                          ) : (
                            selectedSubCategory.length > 0 && (
                              <select
                                name="sub_category"
                                id="sub_category"
                                onChange={handleChange}
                                required
                                value={addProductFormData.sub_category}
                              >
                                <option value="" disabled selected>
                                  Select a sub-category
                                </option>

                                {selectedSubCategory.map(
                                  (subCategory: ISubCategoryData) => (
                                    <option
                                      key={subCategory?.slug}
                                      value={subCategory?.slug}
                                    >
                                      {subCategory?.name}
                                    </option>
                                  )
                                )}
                              </select>
                            )
                          )}
                        </div>
                      </div>

                      <div className="addproduct__price__group">
                        <div className="addproduct__input__group addproduct__input__subgroup">
                          <label
                            htmlFor="category"
                            className="addproduct__category__label"
                          >
                            <span>Size</span>
                          </label>

                          <select
                            name="size"
                            id="size"
                            onChange={handleChange}
                            value={addProductFormData.size}
                            required
                          >
                            <option value="" disabled selected>
                              Select Size
                            </option>
                            <option value="S">S</option>
                            <option value="M">M</option>
                            <option value="L">L</option>
                            <option value="XL">XL</option>
                            <option value="XXL">XXL</option>
                          </select>
                        </div>

                        <div className="addproduct__input__group addproduct__input__subgroup">
                          <label
                            htmlFor="subCategory"
                            className="addproduct__category__label"
                          >
                            <span>Colour</span>
                          </label>
                          <input
                            type="color"
                            id="colour"
                            value={addProductFormData.colour}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div>
                        {addProductFormData?.variations &&
                        addProductFormData.variations?.length > 0 ? (
                          <label
                            htmlFor="varieties"
                            className="addproduct__category__label product-variations__container"
                          >
                            <span className="addproduct__varieties-heading">
                              Variations{" "}
                            </span>
                            <span
                              onClick={() => setHasVarieties(true)}
                              className="product-variations__add-more"
                            >
                              Add more
                            </span>
                          </label>
                        ) : (
                          <label
                            htmlFor="varieties"
                            className="addproduct__category__label"
                          >
                            <span className="addproduct__varieties-heading">
                              Does this item has varieties?{" "}
                            </span>
                            <ToggleSwitch setHasVarieties={setHasVarieties} />
                          </label>
                        )}
                        {addProductFormData?.variations &&
                          addProductFormData.variations?.length > 0 &&
                          VarietiesSection({
                            varietiesArray: addProductFormData.variations,
                            handleEdit: editVarieties,
                            handleRemove: RemoveVarieties,
                          })}
                        <div className="addproduct__price__group__varieties"></div>
                      </div>

                      {/* end */}

                      <div className="addproduct__input__group">
                        <label htmlFor="brand">Brand</label>
                        <input
                          type="text"
                          id="brand"
                          value={addProductFormData.brand}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="addproduct__input__group">
                        <label htmlFor="tagsOrAttributes">
                          Tags/Attributes
                        </label>
                        <input
                          type="text"
                          id="tagsOrAttributes"
                          value={addProductFormData.tagsOrAttributes}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="addproduct__price__group">
                        <div className="addproduct__input__group">
                          <label htmlFor="state">
                            Available in which country?
                          </label>

                          <select
                            id="country"
                            value={addProductFormData.country}
                            onChange={handleChange}
                            required
                          >
                            <option value=""> Select Country</option>
                            {[
                              {
                                code: "GB",
                                name: "United Kingdom",
                                callingCode: "+44",
                              },
                              {
                                code: "NG",
                                name: "Nigeria",
                                callingCode: "+234",
                              },
                            ].map((value, index) => (
                              <option value={value.name} key={index}>
                                {value.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="addproduct__input__group">
                          <label htmlFor="state">Locally</label>

                          <input
                            type="number"
                            id="local_delivery_estimate"
                            placeholder="enter no. of days for delivery"
                            min={1}
                            data-no-of-delivery
                            max={3}
                            value={addProductFormData.local_delivery_estimate}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="addproduct__price__group">
                        <div className="addproduct__input__group">
                          <label htmlFor="state">
                            Is product globally available?
                          </label>

                          <ToggleSwitch ignore setHasVarieties={setIsGlobal} />
                        </div>
                        {isGlobal && (
                          <div className="addproduct__input__group">
                            <label htmlFor="state">Globally</label>

                            <input
                              type="number"
                              id="global_delivery_estimate"
                              placeholder="enter no. of days for delivery"
                              min={1}
                              max={10}
                              data-no-of-delivery
                              value={
                                addProductFormData.global_delivery_estimate
                              }
                              onChange={handleChange}
                              required
                            />
                          </div>
                        )}
                      </div>

                      <div className="addproduct__input__group addproduct__input__subgroup">
                        <label
                          htmlFor="subCategory"
                          className="addproduct__category__label"
                        >
                          <span>Store</span>
                          <a
                            href="/business/dashboard/customise-store"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="addproduct__category__link"
                          >
                            Add Store
                          </a>
                        </label>
                        {store.availableStoreLoading ? (
                          <p>Loading stores...</p>
                        ) : store.availableStoreError ? (
                          <p>Error loading store</p>
                        ) : store.availableStores?.length > 0 ? (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                              cursor: "pointer",
                            }}
                          >
                            <select
                              name="store"
                              id="store"
                              onChange={handleChange}
                              required
                              value={addProductFormData.store}
                            >
                              <option value="" disabled selected>
                                Select a store
                              </option>

                              {store.availableStores.map(
                                (availableStore: any) => (
                                  <option
                                    key={availableStore?.id}
                                    value={availableStore?.id}
                                  >
                                    {availableStore?.store_name ||
                                      availableStore?.name}
                                  </option>
                                )
                              )}
                            </select>
                            <FiRotateCcw
                              onClick={() => dispatch(GetBusinessStorefronts())}
                            />
                          </div>
                        ) : (
                          <div style={{ color: "red" }}>
                            No store available.{" "}
                            <span style={{ cursor: "pointer", color: "black" }}>
                              <FiRotateCcw
                                onClick={() =>
                                  dispatch(GetBusinessStorefronts())
                                }
                              />
                            </span>
                          </div>
                        )}
                      </div>

                      {/* end */}
                      <div className="addproduct__file-upload">
                        <label className="addproduct__label">
                          Images:
                          <input
                            type="file"
                            accept="image/*"
                            id="createProductUpload"
                            onChange={handleImageFileChange}
                            multiple // Allow multiple file selection
                            className="addproduct__input"
                          />
                        </label>
                        <div className="addproduct__image-preview">
                          {preview?.map((imagePreview, index) => (
                            <div key={index} className="addproduct__image-item">
                              <img
                                src={imagePreview}
                                alt={`Selected Preview ${index}`}
                                className="addproduct__image"
                              />
                              <div
                                className="addproduct__remove-icon"
                                onClick={() => handleRemoveImage(index)}
                              >
                                &#10005;{" "}
                                {/* This is the 'X' character (cross) */}
                              </div>
                            </div>
                          ))}
                        </div>
                        <img
                          src={uploadimage}
                          alt="Upload Placeholder"
                          className="addproduct__placeholder-image"
                          onClick={() =>
                            document
                              .getElementById("createProductUpload")
                              ?.click()
                          }
                        />
                      </div>

                      <div className="addproduct__button__container">
                        <button
                          type="submit"
                          className="addproduct__button"
                          disabled={addProduct.loading}
                        >
                          {/* Save */}
                          {addProduct.loading ? "saving..." : "Save"}
                        </button>
                      </div>
                      {/* </Link> */}
                    </form>
                  </div>
                </div>
                <div className="addproduct__steps__container">
                  <div className="addproduct__steps__subcontainer">
                    <div className="addproduct__singlestep">
                      Step 1: Add Your Products
                    </div>
                    <div className="addproduct__singlestep">
                      Step 2: Organise Categories and Subcategories
                    </div>
                    <div className="addproduct__singlestep">
                      Step 3: Configure Payment and Shipping
                    </div>
                    <div className="addproduct__singlestep">
                      Step 4: Sell online
                    </div>
                    <div className="addproduct__singlestep">
                      Step 5: Preview and Launch Your Store
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {hasVarieties && (
        <CreateVariationModal
          setPreviewVarieties={setPreviewVarieties}
          setProductType={setProductType}
          isModalOpen={hasVarieties}
          isModalOpenFunc={setHasVarieties}
          initialState={selectedVariation}
          setInitialState={setSelectedVariation}
        />
      )}
    </section>
  );
};

export default AddProduct;

function VarietiesSection({
  varietiesArray,
  handleRemove,
  handleEdit,
}: {
  varietiesArray: varieties[];
  handleRemove: (param: number) => void;
  handleEdit: (param: varieties) => void;
}) {
  return (
    <section className="varieties-container">
      {varietiesArray.map((variety, index) => (
        <div className="variety-card" key={index}>
          <div className="variety-info">
            <p>
              <strong>Size:</strong> {variety.size}
            </p>
            <p>
              <strong>Price:</strong>
              {variety.price}
            </p>
          </div>
          <div className="variety-info">
            <p>
              <strong>stock_quantity:</strong> {variety.stock_quantity}
            </p>
            <p>
              <strong>Color: </strong>
              <span
                className="color-swatch"
                style={{ backgroundColor: variety.color }}
              ></span>
            </p>
          </div>

          <div className="variety-actions">
            {variety.images && (
              <div className="variety-image">
                <img src={URL.createObjectURL(variety.images)} alt="Variety" />
              </div>
            )}
          </div>
          <span>
            <span
              className="edit-icon"
              onClick={() => handleEdit(variety)}
              title="Edit Variety"
            >
              <FaPen size={20} />
            </span>
            <span
              className="remove-icon"
              onClick={() => handleRemove(index)}
              title="Remove Variety"
            >
              <FiTrash2 size={20} />
            </span>
          </span>
        </div>
      ))}
    </section>
  );
}
interface ToggleSwitchProps {
  setHasVarieties: (value: boolean) => void;
  initialState?: boolean;
  ignore?: boolean;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  setHasVarieties,
  initialState = false,
  ignore,
}) => {
  const [toggled, setToggled] = useState(initialState);

  const handleToggle = () => {
    const newValue = !toggled;
    setToggled(newValue);
    setHasVarieties(newValue);
  };

  return (
    <label className="toggle-switch">
      <input
        type="checkbox"
        checked={ignore ? toggled : false}
        onChange={handleToggle}
      />
      <span className="slider" />
    </label>
  );
};

const CreateVariationModal = ({
  isModalOpen,
  isModalOpenFunc,
  setProductType,
  initialState,
  setInitialState,
  setPreviewVarieties,
}: {
  initialState?: varieties;
  isModalOpen: boolean;
  isModalOpenFunc: (param: boolean) => void;
  setInitialState?: (item: varieties | undefined) => void;
  setProductType: any;
  setPreviewVarieties: any;
}) => {
  const [varietiesForm, setVarietiesForm] = useState<varieties>(
    initialState || {
      id: Math.random().toString(36).substring(2, 15),
      size: "",
      price: 0,
      images: null,
      color: "#000",
      stock_quantity: 0,
    }
  );
  const closeModal = () => {
    isModalOpenFunc(false);
  };

  const handleVarietiesChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { id, value } = e.target;
    if (id === "createProductUploadVarieties") {
      const files = (e.target as HTMLInputElement).files;
      if (files && files[0] !== null) {
        if (files[0].size > 1 * 1024 * 1024)
          return toast.error("Image should be less than 1MB");
        setVarietiesForm((prevData) => ({
          ...prevData,
          images: files[0],
        }));
      }
    } else {
      setVarietiesForm((prevData) => ({
        ...prevData,
        [id]: value,
      }));
    }
  };

  const AddVarieties = () => {
    if (!varietiesForm.color) return toast.error("Color is required");
    if (!varietiesForm.size) return toast.error("Size is required");
    if (!varietiesForm.price) return toast.error("Price is required");
    // if (!varietiesForm.images) return toast.error("An image is required");

    if (varietiesForm.images) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewVarieties((prev: any) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(varietiesForm.images);
    }

    setProductType((prevData: any) => {
      if (initialState) {
        const updatedVariations = prevData.variations.map(
          (variation: varieties) =>
            variation.id === initialState.id ? varietiesForm : variation
        );
        return {
          ...prevData,
          variations: updatedVariations,
        };
      }
      if (prevData.variations) {
        return {
          ...prevData,
          variations: [...prevData.variations, varietiesForm],
        };
      } else {
        return {
          ...prevData,
          varieties: [varietiesForm],
        };
      }
    });
    closeModal();
    setVarietiesForm({
      id: Math.random().toString(36).substring(2, 15),
      size: "",
      price: 0,
      images: null,
      color: "#000",
      stock_quantity: 0,
    });
    setInitialState && setInitialState(undefined);
  };

  return (
    <Modal
      isOpen={isModalOpen}
      onRequestClose={closeModal}
      contentLabel="Confirm Delete"
      className="products-overview__confirmdelete__modal"
      style={{
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 3,
          display: "flex",
        },
        content: {
          maxWidth: "400px",
          width: "100%",
          margin: "auto",
          padding: "20px",
          border: "none",

          outline: "none",
          fontSize: "17px",
          fontFamily: "Inter",
          borderRadius: "8px",
          background: "#fff",
        },
      }}
    >
      <div className="addproduct__price__group__create-varieties__subcontainer">
        <div className=" addproduct__price__group__create-varieties">
          <div className="addproduct__price__group addproduct_variation_container">
            <div className="addproduct__input__group  addproduct__input__subgroup-varieties">
              <label htmlFor="category" className="addproduct__category__label">
                <span>Size</span>
              </label>

              <select
                name="size"
                id="size"
                onChange={handleVarietiesChange}
                value={varietiesForm.size}
              >
                <option value="" disabled selected>
                  Select Size
                </option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="XXL">XXL</option>
              </select>
            </div>

            <div className="addproduct__input__group addproduct__input__subgroup-varieties">
              <label htmlFor="price">Price</label>
              <input
                type="number"
                id="price"
                min={0}
                value={varietiesForm.price}
                onChange={handleVarietiesChange}
              />
            </div>
          </div>
          <div className="addproduct__price__group addproduct_variation_container">
            <div className="addproduct__input__group addproduct__input__subgroup-varieties">
              <label htmlFor="price">Quantity</label>
              <input
                type="number"
                id="stock_quantity"
                min={0}
                value={varietiesForm.stock_quantity}
                onChange={handleVarietiesChange}
              />
            </div>
            <div className="addproduct__input__group">
              <label
                htmlFor="subCategory"
                className="addproduct__category__label"
              >
                <span>Colour</span>
              </label>
              <input
                type="color"
                id="color"
                value={varietiesForm.color}
                onChange={handleVarietiesChange}
              />
            </div>
          </div>
          <div className="addproduct__price__group addproduct_variation_container">
            <div
              className="addproduct__upload"
              onClick={() =>
                document.getElementById("createProductUploadVarieties")?.click()
              }
            >
              {varietiesForm.images ? (
                <div className="addproduct__upload--icon">
                  Uploaded
                  <IoAttach size={25} color="green" />
                </div>
              ) : (
                <div className="addproduct__upload--icon">
                  Upload image
                  <BiUpload size={25} />
                </div>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              id="createProductUploadVarieties"
              onChange={handleVarietiesChange}
              className="addproduct__input"
            />
            <div className="addproduct__plus">
              <span onClick={AddVarieties} className="addproduct__plus--button">
                {initialState ? "Update" : "Add"}
              </span>
            </div>
          </div>
        </div>
        {/* <h3>Delete Product</h3>
      <p>Are you sure you want to delete this product ?</p>
      <div className="products-overview__confirmdelete__modal__buttons">
        <button
          className="products-overview__confirmdelete__modal__yes__button"
        // onClick={proceedDelete}
        >
          Yes
        </button>
        <button
          className="products-overview__confirmdelete__modal__no__button"
          onClick={closeModal}
        >
          No
        </button>
      </div> */}
      </div>
    </Modal>
  );
};

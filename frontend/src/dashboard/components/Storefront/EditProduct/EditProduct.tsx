import React, { useEffect, useState } from "react";
import "./EditProduct.css";
// import { Link } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/store/hook";
import uploadimage from "@/assets/dashboardscreen/storefront/dashboard_storefront_uploadimage_timestwo.png";
import { useNavigate, useParams } from "react-router-dom";

import backbutton from "@/assets/dashboardscreen/storefront/dashboard_storefront_backbutton_desktop.png";
import banner from "@/assets/dashboardscreen/storefront/dashboard_storefront_hero_banner_desktop.png";
import {
  ICategoryData,
  ISubCategoryData,
  ProductType,
} from "@/interfaces/storefront";
import {
  EditProductAction,
  resetEditProductRedirect,
} from "@/store/slices/storefront";
import toast from "react-hot-toast";
import { correctImgPath } from "@/utils/correctImagePath";
import {
  addProductImageService,
  deleteProductImage,
} from "@/services/products";
const EditProduct: React.FC = () => {
  const dispatch = useAppDispatch();
  const [selectedSubCategory, setSelectedSubCategory] = useState([]);
  const navigate = useNavigate();
  const { slug } = useParams();

  const { getCategory, getSubCategory, editProduct } = useAppSelector(
    (state) => state.storefront
  );

  const productStore = useAppSelector(
    (store) => store.storefront.productData.data.data
  );
  const [editProductFormData, setEditProduct] = useState<ProductType>();
  const [addProductImage, setAddProductImage] = useState<File[]>([]);
  const [preview, setPreview] = useState<
    { name: string; slug: string; url: string }[]
  >([]);

  useEffect(() => {
    if (slug) {
      const product = productStore.find(
        (v: ProductType) => v.slug === slug
      ) as unknown as ProductType;

      if (product && product !== undefined) {
        setEditProduct((item) => {
          return {
            ...item,
            stock_quantity: product.qty,
            name: product.name,
            slug: product.slug,
            description: product.description,
            price: product.price,
            comparePrice: "",
            size: product.size,
            colour: product.colour,
            category: product.category,
            sub_category: product.sub_category,
            brand: product.brand,
            country: product.country,
            currency: product.currency,
          };
        });

        if (product?.image && product.image.length > 0) {
          setPreview(product.image);
        }
      }
    }
  }, [slug]);

  useEffect(() => {
    if (editProduct.redirect) {
      navigate(-1);
      dispatch({ type: resetEditProductRedirect.type });
    }

    return () => {};
  }, [editProduct.redirect]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { id, value } = e.target;

    if (id === "description" && value.length <= maxChars) {
      setEditProduct((prev) => {
        if (!prev) return undefined;
        return {
          ...prev,
          [id]: value ?? "",
        };
      });
      return;
    }
    setEditProduct((prevData) => {
      if (!prevData) return undefined;
      return {
        ...prevData,
        [id]: value,
      };
    });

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
    if (!editProductFormData?.slug)
      return toast.error("Product slug is missing");

    if (preview?.[index] && preview?.[index]?.slug) {
      deleteProductImage(preview[index]?.slug as string);
    } else {
      const countImagesWithSlug = preview.filter((_) => _.slug);
      const newIndexSize = preview.length - countImagesWithSlug.length - 1;
      const filterUnprocessedFile = addProductImage.filter(
        (_, i) => i != newIndexSize
      );
      setAddProductImage(filterUnprocessedFile);
    }
    const updatedPreviews = preview?.filter((_, i) => i !== index);
    setPreview(updatedPreviews);
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (
      !editProductFormData?.slug &&
      typeof editProductFormData?.slug !== undefined &&
      !editProductFormData?.slug &&
      typeof editProductFormData?.slug !== undefined
    )
      return toast.error("Product not found, reload");
    const selectedFiles = e.target.files; // Get all selected files
    const maxFileSize = 1 * 1024 * 1024;
    let validImageCount = 0;
    const fileForm: File[] = [];
    const newImages: { name: string; url: string; slug: string }[] = [];
    if (!selectedFiles) return;
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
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
              url: reader.result as string,
              name: file.name,
              slug: "",
            });
          }
          if (newImages.length === validImageCount) {
            setPreview((prev) => [...prev, ...newImages]);
            setAddProductImage((prev) => {
              return [...prev, ...fileForm];
            });
          }
        };
        reader.readAsDataURL(file);
      } else {
        toast.error(`File ${file.name} is not an image.`);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const submissionData = new FormData();
    if (editProductFormData) {
      Object.entries(editProductFormData).forEach(([key, value]) => {
        submissionData.append(key, value as string | Blob);
      });
    }

    if (addProductImage.length > 0) {
      const newImage = new FormData();
      addProductImage.forEach((image) => {
        newImage.append(`images[]`, image);
      });
      addProductImageService({
        form: newImage,
        slug: editProductFormData?.slug || "",
      });
    }
    if (!editProductFormData?.slug) return;
    dispatch(
      EditProductAction({
        formData: editProductFormData,
        productSlug: editProductFormData?.slug,
      })
    );
  };

  const handleBack = () => {
    navigate(-1);
  };

  const minChars = 50;
  const maxChars = 250;

  return (
    <section className="edit-product__section">
      <div className="edit-product__contianer">
        <div className="edit-product__subcontainer">
          <div className="storefront__banner">
            <img src={banner} alt="" />
          </div>
          <div className="edit-product__content__container">
            <div className="edit-product__content__subcontainer">
              <div className="edit-product__backbutton" onClick={handleBack}>
                {" "}
                <img src={backbutton} alt="back"></img>{" "}
                <span>Edit Product</span>
              </div>
              <div className="edit-product__formsandsteps">
                <div className="edit-product__form__container">
                  <div className="edit-product__form__subcontainer">
                    <form
                      className="edit-product__form"
                      onSubmit={handleSubmit}
                    >
                      <div className="edit-product__input__group">
                        <label htmlFor="name">Product Name</label>

                        <input
                          type="text"
                          id="name"
                          value={editProductFormData?.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="edit-product__input__group">
                        <label htmlFor="description">Description</label>
                        <textarea
                          id="description"
                          value={editProductFormData?.description}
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
                              editProductFormData?.description &&
                              editProductFormData.description.length > 0 &&
                              editProductFormData.description.length < minChars
                                ? "red"
                                : editProductFormData?.description &&
                                  editProductFormData.description.length >=
                                    maxChars * 0.9
                                ? "orange"
                                : "#666",
                          }}
                        >
                          <span>
                            {editProductFormData?.description &&
                            editProductFormData?.description.length > 0 &&
                            editProductFormData?.description.length < minChars
                              ? `Minimum ${minChars} characters required`
                              : ""}
                          </span>
                          <span>
                            {editProductFormData?.description.length}/{maxChars}
                          </span>
                        </div>
                      </div>

                      <div className="edit-product__price__group">
                        <div className="edit-product__input__group edit-product__input__subgroup">
                          <label htmlFor="price">Price</label>
                          <input
                            type="number"
                            id="price"
                            min={1}
                            value={editProductFormData?.price}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="edit-product__input__group  edit-product__input__subgroup">
                          <label htmlFor="comparePrice">
                            Compare - at price
                          </label>
                          <input
                            type="number"
                            id="comparePrice"
                            min={1}
                            value={editProductFormData?.comparePrice}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="edit-product__input__group">
                        <label htmlFor="stock_quantity">Stock Quantity</label>
                        <input
                          type="number"
                          required
                          id="stock_quantity"
                          min={1}
                          value={editProductFormData?.stock_quantity}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="edit-product__price__group">
                        <div className="edit-product__input__group edit-product__input__subgroup">
                          <label
                            htmlFor="category"
                            className="edit-product__category__label"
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
                                value={editProductFormData?.category}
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

                        <div className="edit-product__input__group edit-product__input__subgroup">
                          <label
                            htmlFor="subCategory"
                            className="edit-product__category__label"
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
                                value={editProductFormData?.sub_category}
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

                      <div className="edit-product__price__group">
                        <div className="edit-product__input__group edit-product__input__subgroup">
                          <label
                            htmlFor="category"
                            className="edit-product__category__label"
                          >
                            <span>Size</span>
                          </label>

                          <select
                            name="size"
                            id="size"
                            onChange={handleChange}
                            value={editProductFormData?.size}
                            required
                          >
                            <option value="" disabled selected>
                              Select Size
                            </option>
                            <option value="S">S</option>
                            <option value="M">M</option>
                            <option value="X">X</option>
                            <option value="L">L</option>
                            <option value="XL">XL</option>
                            <option value="XXL">XXL</option>
                          </select>
                        </div>

                        <div className="edit-product__input__group edit-product__input__subgroup">
                          <label
                            htmlFor="subCategory"
                            className="edit-product__category__label"
                          >
                            <span>Colour</span>
                          </label>
                          <input
                            type="color"
                            id="colour"
                            value={editProductFormData?.colour}
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <div className="edit-product__input__group">
                        <label htmlFor="brand">Brand</label>
                        <input
                          type="text"
                          id="brand"
                          value={editProductFormData?.brand}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="edit-product__input__group">
                        <label htmlFor="tagsOrAttributes">
                          Tags/Attributes
                        </label>
                        <input
                          type="text"
                          id="tagsOrAttributes"
                          value={editProductFormData?.tagsOrAttributes}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="edit-product__input__group">
                        <label htmlFor="stock_quantity">Country</label>

                        <select
                          id="country"
                          value={editProductFormData?.country}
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
                      <div className="edit-product__file-upload">
                        <label className="edit-product__label">
                          Images:
                          <input
                            type="file"
                            accept="image/*"
                            id="createProductUpload"
                            onChange={handleImageFileChange}
                            multiple // Allow multiple file selection
                            className="edit-product__input"
                          />
                        </label>
                        <div className="edit-product__image-preview">
                          {preview?.map((imagePreview, index) => (
                            <div
                              key={index}
                              className="edit-product__image-item"
                            >
                              <img
                                src={correctImgPath(imagePreview.url)}
                                alt={`Selected Preview ${index}`}
                                className="edit-product__image"
                              />
                              <div
                                className="edit-product__remove-icon"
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
                          className="edit-product__placeholder-image"
                          onClick={() =>
                            document
                              .getElementById("createProductUpload")
                              ?.click()
                          }
                        />
                      </div>

                      <div className="edit-product__button__container">
                        <button
                          type="submit"
                          className="edit-product__button"
                          disabled={editProduct.loading}
                        >
                          {/* Save */}
                          {editProduct.loading ? "saving..." : "Save"}
                        </button>
                      </div>
                      {/* </Link> */}
                    </form>
                  </div>
                </div>
                <div className="edit-product__steps__container">
                  <div className="edit-product__steps__subcontainer">
                    <div className="edit-product__singlestep">
                      Step 1: Edit Your product's data
                    </div>
                    <div className="edit-product__singlestep">
                      Step 2: Update the product images
                    </div>

                    <div className="edit-product__singlestep">
                      Step 3: Submit the request
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditProduct;

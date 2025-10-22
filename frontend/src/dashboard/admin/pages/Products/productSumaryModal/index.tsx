import React, { useEffect } from "react";
import "./productSumaryModal.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetSingleProductAction } from "@/store/slices/adminSlice/product";
import { DotLoader } from "react-spinners";
import { correctImgPath } from "@/utils/correctImagePath";

const sampleProduct = {
  subCategory: "Men’s T-Shirt",
  comparePrice: "£85",
  size: "L",
  description: "Luxury Louise Vutton T-shirt for men",
  colour: "007BD9",
  brand: "Zara",
  tag: "Zara",
  variation: "No",
  images: [
    { id: 1, label: "Image 1", url: "/images/img1.jpg" },
    { id: 2, label: "Image 2", url: "/images/img2.jpg" },
    { id: 3, label: "Image 3", url: "/images/img3.jpg" },
  ],
  onApprove: () => alert("Approved"),
  onReject: () => alert("Rejected"),
};
interface ProductSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  productId: string | null;
}

const ProductSummaryModal: React.FC<ProductSummaryModalProps> = ({
  isOpen,
  onClose,
  productId,
}) => {
  const dispatch = useAppDispatch();
  const productStore = useAppSelector((store) => store.adminProducts.product);

  useEffect(() => {
    if (!productId) return;
    dispatch(GetSingleProductAction(productId));

    return () => {};
  }, [dispatch, productId]);

  console.log(productStore);

  if (!productId) return <div>Invalid product Id</div>;

  return (
    <div className={`modal-overlay ${isOpen ? "show" : ""}`}>
      <div className="close-section" onClick={onClose} />
      <div className={`modal-content ${isOpen ? "slide-in" : "slide-out"}`}>
        {productStore.loading ? (
          <DotLoader size={30} color="var(--mid_dark-gray)" />
        ) : (
          <div className="product-summary">
            <h3 className="title">Product Summary</h3>
            <hr />

            <div className="row">
              <span>Sub-category</span>
              <span>{productStore?.data?.category?.name}</span>
            </div>
            <hr />

            <div className="row">
              <span>Compare Price</span>
              <span>
                {productStore.data?.symbol}
                {productStore.data?.price}
              </span>
            </div>
            <hr />

            <div className="row">
              <span>Size</span>
              <span>{productStore.data?.size}</span>
            </div>
            <hr />

            <div className="row description">
              <span>Product Description:</span>
              <span>
                <em>{productStore.data?.description}</em>
              </span>
            </div>
            <hr />

            <div className="row">
              <span>Colour</span>
              <span className="colour">{productStore.data?.colour}</span>
            </div>

            <div className="row">
              <span>Brand</span>
              <span>{productStore.data?.brand}</span>
            </div>

            <div className="row">
              <span>Tag/Attribute</span>
              <span>
                {productStore.data.tags && productStore.data?.tags?.join(", ")}
              </span>
            </div>
            <hr />

            <div className="row">
              <span>Variation:</span>
              <span>{productStore.data?.variation}</span>
            </div>
            <hr />

            <div className="row">
              <span>Product Images</span>
            </div>
            <ul className="image-list">
              {productStore.data?.image &&
                productStore.data?.image.map((img, index) => (
                  <li key={img.id} className="images-list">
                    Image {index + 1}
                    <a
                      href={correctImgPath(img.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View
                    </a>
                  </li>
                ))}
            </ul>

            <div className="actions">
              <button className="approve">Approve</button>
              <button className="reject">Reject</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductSummaryModal;

import React, {
  useState,
  useCallback,
  ChangeEvent,
  DragEvent,
  useEffect,
} from 'react';
import uploadIcon from "@/assets/icons/image 108.png";
import { useAppDispatch, useAppSelector } from '@/store/hook';
import { useLocation } from 'react-router-dom';
import { OrderItem, OrdersType } from '@/interfaces/order';
import { getCurrencySymbolByCountryCode } from '@/utils/currency';
import { NavLink } from 'react-router-dom';
import { correctImgPath } from '@/utils/correctImagePath';
import "./ReturnDelivery.css";
import { MoneyFormat } from '@/utils/oraganiseDigit';
import { GetSingleOrderForReturn } from '@/store/slices/order';
import { DotLoader } from 'react-spinners';


const ReturnDelivery: React.FC = () => {

  const [images, setImages] = useState<string[]>([]);
  const [objectUrls, setObjectUrls] = useState<string[]>([]); // To track for cleanup
  const orderStore = useAppSelector((store) => store.userOrder.singleOrder);
  // const orderStoreLoading = useAppSelector((store) => store.userOrder.singleOrder);
  const [selectedOrder, setSelectedOrder] = useState<OrdersType>();
  const [product, setProduct] = useState<OrderItem>();
  const location = useLocation();
  const dispatch = useAppDispatch();
  // Handle valid image files
  const handleFiles = useCallback((files: FileList) => {
    const validImages = Array.from(files).filter(file =>
      ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'].includes(file.type)
    );

    const newObjectUrls = validImages.map(file => URL.createObjectURL(file));
    setImages(prev => [...prev, ...newObjectUrls]);
    setObjectUrls(prev => [...prev, ...newObjectUrls]);
  }, []);

  // Input change
  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  // Drag events
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  };

  // Remove image from preview
  const handleRemoveImage = (indexToRemove: number) => {
    const urlToRemove = images[indexToRemove];
    URL.revokeObjectURL(urlToRemove); // Cleanup specific URL
    setImages(prev => prev.filter((_, index) => index !== indexToRemove));
    setObjectUrls(prev => prev.filter(url => url !== urlToRemove));
  };
  // Click to Upload
  const ClickToUpload = (): void => {
    document.getElementById("user-return-delivery__FileUpload")?.click();
  };

  // Cleanup all URLs on unmount
  useEffect(() => {
    return () => {
      objectUrls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [objectUrls]);
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const productSlug = queryParams.get("productSlug") || "";
    const orderId = queryParams.get("orderId") || "";

    if (orderId && productSlug) {

      dispatch(GetSingleOrderForReturn({ orderSlug: orderId, productSlug }));
      // const order = orderStore.allOrders.data.data.find((v) => Number(v.id) === Number(orderId));

      // if (order && order?.items) {
      //   setSelectedOrder(order);
      //   const item = order?.items.find((v) => v.product.slug === productSlug);
      //   if (item) {
      //     setProduct(item);
      //   }
      // }
    }
    return () => {

    };
  }, []);


  return (
    <div className="user-return-delivery">
      <form className="user-return-delivery__form">
        <div className="user-return-delivery__form-group">

          <div className="user-return-delivery__form-field">
            {orderStore?.loading ?
              <div className=" site-loading">
                <DotLoader
                  size={30}
                  color="var(--mid_dark-gray)"
                />
              </div> : <div className="return-ordered-product__item">
                <div className="return-ordered-product__item-image">
                  <img
                    src={
                      orderStore?.singleItem?.product?.image && orderStore.singleItem.product.image.length > 0
                        ? orderStore.singleItem.product.image[0].url
                        : ""
                    }
                    alt=""
                  />
                </div>
                <div className="return-ordered-product__item-details">
                  <div className="return-ordered-product__item-title">
                    {orderStore?.singleItem?.product?.name}
                  </div>
                  <div className="return-ordered-product__item-price">
                    {getCurrencySymbolByCountryCode(orderStore?.singleItem?.currency)}{MoneyFormat(orderStore?.singleItem?.product?.price)}
                  </div>
                  <div className="return-ordered-product__item-order-number">
                    Order Number: {orderStore?.singleItem?.order_number}
                  </div>

                  <div className="return-ordered-product__item-status">
                    Status: {orderStore?.singleItem?.status}
                  </div>
                  {/* <div className="return-ordered-product__item-actions">
                  <NavLink to={`/orders?item=${orderStore?.singleItem?.data?.product?.slug}`}>
                    <button className="return-ordered-product__action-button">
                      View Order
                    </button>
                  </NavLink>

                </div> */}
                </div>
              </div>}
          </div>
          <div className="user-return-delivery__form-field">
            <label htmlFor="" className="user-return-delivery__form-label">Delivery Information</label>
            <input type="text" className="user-return-delivery__form-input" placeholder='how did you dispatch or send the product?' />
          </div>
        </div>
        <div className="user-return-delivery__form-group">
          <div className="user-return-delivery__form-field">
            <label htmlFor="" className="user-return-delivery__form-label">Dispatch Phone Number</label>
            <input type="text" className="user-return-delivery__form-input" />
          </div>
          <div className="user-return-delivery__form-field">
            <label htmlFor="" className="user-return-delivery__form-label">Vehicle Plate Number</label>
            <input type="text" className="user-return-delivery__form-input" />
          </div>
        </div>
        <div className="user-return-delivery__form-group">
          <div className="user-return-delivery__form-field">
            <label htmlFor="" className="user-return-delivery__form-label">Driver's Name</label>
            <input type="text" className="user-return-delivery__form-input" />
          </div>
          <div className="user-return-delivery__form-field">
            <label htmlFor="" className="user-return-delivery__form-label">Tracking Code (if available)</label>
            <input type="text" className="user-return-delivery__form-input" />
          </div>
        </div>


        <div className="user-return-delivery__form-file-upload">
          <div className="user-return-delivery__form-file-upload__heading">
            Upload evidence(s) of dispatch or delivery
          </div>

          <div
            className="user-return-delivery__fileUpload"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <img
              onClick={ClickToUpload}
              src={uploadIcon}
              alt="Upload"
              className="user-return-delivery__fileUpload-img"
            />
            <input
              type="file"
              accept="image/*"
              multiple
              id="user-return-delivery__FileUpload"
              className="user-return-delivery__fileUpload-input"
              onChange={handleFileInputChange}
            />
            <p className="user-return-delivery__fileUpload-note">
              Drag and drop your images here
            </p>
            <p className="user-return-delivery__fileUpload-accepts">
              <i>Accepts .jpg /.jpeg /.png /.webp</i>
            </p>
          </div>

          {/* Image Previews */}
          <div className="user-return-delivery-preview__uploaded-img-container">
            {images.map((image, index) => (
              <div key={index} className="user-return-delivery-preview__uploaded-img-parent">
                <img
                  className="user-return-delivery-preview__uploaded-img-uploaded"
                  src={image}
                  alt={`Uploaded ${index}`}
                />
                <div
                  className="user-return-delivery-preview__uploaded-img__remove-icon"
                  onClick={() => handleRemoveImage(index)}
                >
                  &#10005;
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="user-return-delivery__button-container">
          <button
            type="submit"
            className="user-return-delivery__button"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReturnDelivery;
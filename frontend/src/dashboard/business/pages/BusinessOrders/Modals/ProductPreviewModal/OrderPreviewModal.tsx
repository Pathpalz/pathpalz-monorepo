import uploadIcon from "@/assets/icons/image 108.png";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { businessOrderType } from "@/interfaces/order";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  AddDispatchAction,
  CompleteOrderAction,
  ConfirmOrderAction,
  GetSingleOrder,
  resetAddDispatchRedirect,
  ResetSingleOrder,
} from "@/store/slices/businessSlice/orders";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import moment from "moment";
import React, {
  ChangeEvent,
  DragEvent,
  FormEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import Modal from "react-modal";
import "./OrderPreviewModal.css";
import { correctImgPath } from "@/utils/correctImagePath";
Modal.setAppElement("#root");

interface OrderPreviewModalProps {
  itemPreviewModalOpen: boolean;
  Item: businessOrderType | null;
  togglePreviewModal: (param: boolean) => void;
}

const OrderPreviewModal: React.FC<OrderPreviewModalProps> = ({
  itemPreviewModalOpen,
  Item,
  togglePreviewModal,
}) => {
  const dispatch = useAppDispatch();
  const orderStore = useAppSelector((store) => store.businessOrder.singleOrder);
  const [decision, setDecision] = useState<null | string>(
    orderStore.data.status
  );
  const ModalStyle = {
    overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
    content: {
      margin: "auto",
      padding: "0",
      borderRadius: "8px",
      background: "#fff",
      width: "95%",
      maxHeight: "95%",
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
    },
  };
  const Decide = (param: string | null) => {
    setDecision(param);
  };
  // accepted or declined

  useEffect(() => {
    if (Item && Item?.slug) dispatch(GetSingleOrder(Item.slug));

    return () => {
      dispatch(ResetSingleOrder());
    };
  }, [Item]);
  useEffect(() => {
    setDecision(orderStore.data.status);
    return () => {};
  }, [orderStore.data.status]);

  const AcceptOrder = () => {
    dispatch(
      ConfirmOrderAction({ slug: orderStore?.data?.slug, is_confirmed: 1 })
    );
    Decide("accepted");
  };

  const CompleteOrder = () => {
    dispatch(CompleteOrderAction({ slug: orderStore?.data?.slug }));
    Decide("delivered");
  };

  return (
    <div className="business-order-preview-modal">
      <Modal
        isOpen={itemPreviewModalOpen}
        onRequestClose={() => togglePreviewModal(false)}
        contentLabel="Preview your first product"
        style={ModalStyle}
      >
        <div className="business-order-preview-modal__content">
          <div className="business-order-preview-modal__content__order-item">
            <div className="business-order-preview-modal__header">
              <div className="business-order-preview-modal__header-item">
                <div className="business-order-preview-modal__label">
                  Order placed
                </div>
                <div className="business-order-preview-modal__value">
                  {moment(orderStore?.data?.created_at).format("DD MMM YYYY")}
                </div>
              </div>
              <div className="business-order-preview-modal__header-item">
                <div className="business-order-preview-modal__label">Total</div>
                <div className="business-order-preview-modal__value">
                  {getCurrencySymbolByCountryCode(orderStore?.data?.currency)}
                  {MoneyFormat(orderStore?.data?.total_price)}
                </div>
              </div>
            </div>
            <div className="business-order-preview-modal__order-details">
              {/* <h2 className="business-order-preview-modal__title">Items</h2> */}

              {orderStore?.data?.items?.length > 0 &&
                orderStore.data.items.map((item, index) => (
                  <div
                    className="business-order-preview-modal__order-item"
                    key={index}
                  >
                    <div className="business-order-preview-modal__item-image">
                      <img
                        src={
                          item?.product?.image && item?.product?.image[index]
                            ? correctImgPath(item?.product?.image[index].url)
                            : ""
                        }
                        alt={item?.product?.image[index]?.name || ""}
                      />
                    </div>
                    <div>
                      <div className="business-order-preview-modal__item-name">
                        {item?.product?.name}
                      </div>
                      <div className="business-order-preview-modal__item-quantity">
                        {getCurrencySymbolByCountryCode(item?.currency)}
                        {item?.price && MoneyFormat(item?.price)}
                      </div>
                      <div className="business-order-preview-modal__item-order-number">
                        Order Number: {orderStore?.data?.order_number}
                      </div>
                      <div className="business-order-preview-modal__item-order-status">
                        Status: {item?.status}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="business-order-preview-modal__delivery-tracking">
            <div className="business-order-preview-modal__section-title">
              Delivery & Tracking
            </div>

            <div className="business-order-preview-modal__delivery-details">
              <div className="business-order-preview-modal__detail-item">
                <div className="business-order-preview-modal__label">
                  Buyer's Name
                </div>
                <div className="business-order-preview-modal__value">
                  {orderStore?.data?.user?.first_name +
                    " " +
                    orderStore?.data?.user?.last_name}
                </div>
              </div>
              <div className="business-order-preview-modal__detail-item">
                <div className="business-order-preview-modal__label">
                  Delivery Details
                </div>
                <div className="business-order-preview-modal__value">
                  {/* {Item?.shipping_details?.address_line1 &&
                    Item.shipping_details.address_line1} */}
                  Flat 6, 4 Yardley, Sevenage, Hertfordshire,
                  <br />
                  {/* {Item?.shipping_details?.address_line2 &&
                    Item.shipping_details.address_line2} */}
                  SG6 2SR, United Kingdom
                  <br />
                  {orderStore?.data?.user?.phone_number}
                  {/* {Item?.shipping_details?.city && Item.shipping_details.city}
                  {", "}
                  {Item?.shipping_details?.country &&
                    Item.shipping_details.country} */}
                </div>
              </div>
            </div>
          </div>
        </div>
        {decision === "paid" && (
          <div className="business-order-preview-modal__decison-section">
            <button
              className="business-order-preview-modal__decision-btn business-order-preview-modal__decision-btn--accept"
              onClick={AcceptOrder}
            >
              Accept
            </button>
            <button
              className="business-order-preview-modal__decision-btn business-order-preview-modal__decision-btn--decline"
              onClick={() => Decide("declined")}
            >
              Declined
            </button>
          </div>
        )}
        {(decision === "accepted" || decision === "confirmed") && (
          <OrderAccepted togglePreviewModal={togglePreviewModal} />
        )}
        {decision === "declined" && (
          <OrderDeclined togglePreviewModal={togglePreviewModal} />
        )}

        {decision === "shipped" && (
          <div className="business-order-mark-cont">
            <button
              onClick={CompleteOrder}
              className="business-order-mark-button"
            >
              Mark as Complete
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrderPreviewModal;

const OrderAccepted: React.FC<{
  togglePreviewModal: (param: boolean) => void;
}> = ({ togglePreviewModal }) => {
  const dispatch = useAppDispatch();
  const orderStore = useAppSelector((store) => store.businessOrder.singleOrder);
  const dispatchStore = useAppSelector(
    (store) => store.businessOrder.addDispatch
  );
  const [images, setImages] = useState<string[]>([]);
  const [objectUrls, setObjectUrls] = useState<string[]>([]); // To track for cleanup

  // Controlled form fields
  const [dispatch_phone_number, setDispatchPhone] = useState("");
  const [plate_number, setPlateNumber] = useState("");
  const [drivers_name, setDriversName] = useState("");
  const [trackingCode, setTrackingCode] = useState("");
  const [delivery_information, setDeliveryInformation] = useState("");
  const [website, setWebsite] = useState("");

  // To store actual File objects for upload
  const [files, setFiles] = useState<File[]>([]);

  // Handle valid image files
  const handleFiles = useCallback((newFiles: FileList) => {
    const validImages = Array.from(newFiles).filter((file) =>
      ["image/jpeg", "image/png", "image/webp", "image/jpg"].includes(file.type)
    );

    const newObjectUrls = validImages.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...newObjectUrls]);
    setObjectUrls((prev) => [...prev, ...newObjectUrls]);

    setFiles((prev) => [...prev, ...validImages]); // Keep File objects for submission
  }, []);

  // Input change for files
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

  // Remove image from preview and files list
  const handleRemoveImage = (indexToRemove: number) => {
    const urlToRemove = images[indexToRemove];
    URL.revokeObjectURL(urlToRemove); // Cleanup specific URL
    setImages((prev) => prev.filter((_, index) => index !== indexToRemove));
    setObjectUrls((prev) => prev.filter((url) => url !== urlToRemove));
    setFiles((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  // Click to Upload
  const ClickToUpload = (): void => {
    document
      .getElementById("business-order-preview-modal-accepted__FileUpload")
      ?.click();
  };

  // Cleanup all URLs on unmount
  useEffect(() => {
    return () => {
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [objectUrls]);

  // Handle form submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Simple validation example
    // if (
    //   !dispatch_phone_number ||
    //   !plate_number ||
    //   !drivers_name ||
    //   !delivery_information
    // ) {
    //   alert("Please fill in all required fields.");
    //   return;
    // }

    // Prepare form data
    const formData = new FormData();
    formData.append("dispatch_phone_number", dispatch_phone_number);
    formData.append("plate_number", plate_number);
    formData.append("drivers_name", drivers_name);
    formData.append("trackingCode", trackingCode);
    formData.append("website", website);
    formData.append("delivery_information", delivery_information);

    files.forEach((file) => {
      formData.append("images[]", file, file.name);
    });
    dispatch(AddDispatchAction(orderStore.data.slug, formData));
  };
  useEffect(() => {
    if (dispatchStore.redirect) {
      setDispatchPhone("");
      setPlateNumber("");
      setDriversName("");
      setTrackingCode("");
      setDeliveryInformation("");
      setWebsite("");
      setImages([]);
      setObjectUrls([]);
      setFiles([]);
      dispatch(resetAddDispatchRedirect());
      togglePreviewModal(false);
    }
    return () => {};
  }, [dispatchStore.redirect]);

  return (
    <div className="business-order-preview-modal-accepted">
      <form
        className="business-order-preview-modal-accepted__form"
        onSubmit={handleSubmit}
      >
        <div className="business-order-preview-modal-accepted__form-group">
          <div className="business-order-preview-modal-accepted__form-field">
            <label
              htmlFor="dispatch_phone_number"
              className="business-order-preview-modal-accepted__form-label"
            >
              Delivery Infomation
            </label>
            <select
              className="business-order-preview-modal-accepted__form-input"
              onChange={(e) => setDeliveryInformation(e.target.value)}
            >
              <option value={""} disabled selected>
                how did you dispatch or send the product?
              </option>
              <option value={"Post"}>Post</option>
              <option value={"Dispatch driver"}>Dispatch driver</option>
            </select>
          </div>
        </div>
        {delivery_information === "Dispatch driver" && (
          <>
            <div className="business-order-preview-modal-accepted__form-group">
              <div className="business-order-preview-modal-accepted__form-field">
                <label
                  htmlFor="dispatch_phone_number"
                  className="business-order-preview-modal-accepted__form-label"
                >
                  Dispatch Phone Number
                </label>
                <input
                  id="dispatch_phone_number"
                  type="text"
                  className="business-order-preview-modal-accepted__form-input"
                  value={dispatch_phone_number}
                  onChange={(e) => setDispatchPhone(e.target.value)}
                  required
                />
              </div>
              <div className="business-order-preview-modal-accepted__form-field">
                <label
                  htmlFor="plate_number"
                  className="business-order-preview-modal-accepted__form-label"
                >
                  Vehicle Plate Number
                </label>
                <input
                  id="plate_number"
                  type="text"
                  className="business-order-preview-modal-accepted__form-input"
                  value={plate_number}
                  onChange={(e) => setPlateNumber(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="business-order-preview-modal-accepted__form-group">
              <div className="business-order-preview-modal-accepted__form-field">
                <label
                  htmlFor="drivers_name"
                  className="business-order-preview-modal-accepted__form-label"
                >
                  Driver's Name
                </label>
                <input
                  id="drivers_name"
                  type="text"
                  className="business-order-preview-modal-accepted__form-input"
                  value={drivers_name}
                  onChange={(e) => setDriversName(e.target.value)}
                  required
                />
              </div>
            </div>
          </>
        )}
        {delivery_information === "Post" && (
          <div className="business-order-preview-modal-accepted__form-group">
            <div className="business-order-preview-modal-accepted__form-field">
              <label
                htmlFor="trackingCode"
                className="business-order-preview-modal-accepted__form-label"
              >
                Tracking Code
              </label>
              <input
                id="trackingCode"
                type="text"
                className="business-order-preview-modal-accepted__form-input"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
              />
            </div>
            <div className="business-order-preview-modal-accepted__form-field">
              <label
                htmlFor="website"
                className="business-order-preview-modal-accepted__form-label"
              >
                Logistics Website Link
              </label>
              <input
                id="website"
                type="text"
                className="business-order-preview-modal-accepted__form-input"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="business-order-preview-modal-accepted__form-file-upload">
          <div className="business-order-preview-modal-accepted__form-file-upload__heading">
            Upload evidence(s) of dispatch or delivery
          </div>

          <div
            className="business-order-preview-modal-accepted__fileUpload"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <img
              onClick={ClickToUpload}
              src={uploadIcon}
              alt="Upload"
              className="business-order-preview-modal-accepted__fileUpload-img"
            />
            <input
              type="file"
              accept="image/*"
              multiple
              id="business-order-preview-modal-accepted__FileUpload"
              className="business-order-preview-modal-accepted__fileUpload-input"
              onChange={handleFileInputChange}
            />
            <p className="business-order-preview-modal-accepted__fileUpload-note">
              Drag and drop your images here
            </p>
            <p className="business-order-preview-modal-accepted__fileUpload-accepts">
              <i>Accepts .jpg /.jpeg /.png /.webp</i>
            </p>
          </div>

          {/* Image Previews */}
          <div className="business-order-preview-modal-accepted-preview__uploaded-img-container">
            {images.map((image, index) => (
              <div
                key={index}
                className="business-order-preview-modal-accepted-preview__uploaded-img-parent"
              >
                <img
                  className="business-order-preview-modal-accepted-preview__uploaded-img-uploaded"
                  src={image}
                  alt={`Uploaded ${index}`}
                />
                <div
                  className="business-order-preview-modal-accepted-preview__uploaded-img__remove-icon"
                  onClick={() => handleRemoveImage(index)}
                >
                  &#10005;
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="business-order-preview-modal-accepted__button-container">
          <AsyncButton label="submit" isLoading={dispatchStore.loading}>
            <button
              type="submit"
              className="business-order-preview-modal-accepted__button"
            ></button>
          </AsyncButton>
        </div>
      </form>
    </div>
  );
};

const OrderDeclined: React.FC<{
  togglePreviewModal: (param: boolean) => void;
}> = ({ togglePreviewModal }) => {
  const dispatch = useAppDispatch();
  const [reason, setReason] = useState("");
  const orderStore = useAppSelector((store) => store.businessOrder.singleOrder);
  const confirmOrderStore = useAppSelector(
    (store) => store.businessOrder.confirmOrder
  );
  const RejectOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (reason)
      dispatch(
        ConfirmOrderAction({
          slug: orderStore?.data?.slug,
          is_confirmed: 0,
          reason,
        })
      );
    togglePreviewModal(false);
  };
  return (
    <div className="business-order-preview-modal-declined">
      <div className="business-order-preview-modal-declined__heading">
        Reason
      </div>
      <form
        className="business-order-preview-modal-declined__form"
        onSubmit={RejectOrder}
      >
        <div className="business-order-preview-modal-declined__form-field">
          <textarea
            className="business-order-preview-modal-declined__form-textarea"
            placeholder="please provide reasons for declining the order fulfilment"
            onChange={(v) => setReason(v.target.value)}
            required
          />
        </div>
        <div className="business-order-preview-modal-accepted__button-container">
          <AsyncButton isLoading={confirmOrderStore.loading} label="Save">
            <button
              type="submit"
              className="business-order-preview-modal-accepted__button"
            ></button>
          </AsyncButton>
        </div>
      </form>
    </div>
  );
};

import "./OrderPreviewModal.css";
import Modal from "react-modal";
import numberToWords from "number-to-words";
import image1 from "@/assets/images/test/image 220.png";
Modal.setAppElement("#root");

import React from "react";
import { correctImgPath } from "@/utils/correctImagePath";
import { BusinessProductType } from "@/interfaces/storefront";
import { BiCircle, BiEdit, BiPlus, BiPlusCircle } from "react-icons/bi";
import { MdDeleteOutline } from "react-icons/md";
import { OrdersType } from "@/interfaces/order";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import moment from "moment";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";

interface OrderPreviewModalProps {
  itemPreviewModalOpen: boolean;
  Item: OrdersType;
  togglePreviewModal: (param: boolean) => void;
}

const OrderPreviewModal: React.FC<OrderPreviewModalProps> = ({
  itemPreviewModalOpen,
  Item,

  togglePreviewModal,
}) => {
  return (
    <div className="order-preview-modal">
      <Modal
        isOpen={itemPreviewModalOpen}
        onRequestClose={() => togglePreviewModal(false)}
        contentLabel="Preview your first product"
        style={{
          overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
          content: {
            margin: "auto",
            padding: "0",
            borderRadius: "8px",
            background: "#fff",
            width: "700px",
            height: "min-content",
          },
        }}
      >
        <div className="order-preview-modal__content">
          <div className="order-preview-modal__content__order-item">
            <div className="order-preview-modal__header">
              <div className="order-preview-modal__header-item">
                <div className="order-preview-modal__label">Order placed</div>
                <div className="order-preview-modal__value">
                  {moment(Item?.created_at).format("DD MMM YYYY")}
                </div>
              </div>
              <div className="order-preview-modal__header-item">
                <div className="order-preview-modal__label">Total</div>
                <div className="order-preview-modal__value">
                  {getCurrencySymbolByCountryCode(Item.currency)}
                  {MoneyFormat(Item?.total_price)}
                </div>
              </div>
            </div>
            <div className="order-preview-modal__order-details">
              {/* <h2 className="order-preview-modal__title">Items</h2> */}

              {Item.items &&
                Item.items?.length > 0 &&
                Item.items &&
                Item.items?.map((it, index) => (
                  <div className="order-preview-modal__order-item">
                    <div className="order-preview-modal__item-image">
                      <img
                        src={
                          it?.product?.image && it?.product?.image[index]
                            ? correctImgPath(it?.product?.image[index].url)
                            : ""
                        }
                        alt={it?.product?.image[index].name || ""}
                      />
                    </div>
                    <div>
                      <div className="order-preview-modal__item-name">
                        {it?.product?.name}
                      </div>
                      <div className="order-preview-modal__item-quantity">
                        {" "}
                        {getCurrencySymbolByCountryCode(it?.product?.currency)}
                        {it?.price && MoneyFormat(it?.price)}
                      </div>
                      <div className="order-preview-modal__item-order-number">
                        Order Number: {Item?.order_number}
                      </div>
                      <div className="order-preview-modal__item-order-status">
                        Status: {Item?.status}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="order-preview-modal__delivery-tracking">
            <div className="order-preview-modal__section-title">
              Delivery & Tracking
            </div>

            <div className="order-preview-modal__delivery-details">
              <div className="order-preview-modal__detail-item">
                <div className="order-preview-modal__label">Buyer's Name</div>
                <div className="order-preview-modal__value">
                  {Item?.user?.first_name + " " + Item?.user?.last_name}
                </div>
              </div>
              <div className="order-preview-modal__detail-item">
                <div className="order-preview-modal__label">
                  Delivery Details
                </div>
                <div className="order-preview-modal__value">
                  {Item?.shipping_details?.address_line1 &&
                    Item.shipping_details.address_line1}
                  <br />
                  {Item?.shipping_details?.address_line2 &&
                    Item.shipping_details.address_line2}
                  <br />
                  {Item?.shipping_details?.city && Item.shipping_details.city}
                  {", "}
                  {Item?.shipping_details?.country &&
                    Item.shipping_details.country}
                </div>
              </div>
              <div className="order-preview-modal__detail-item">
                <div className="order-preview-modal__label">Tracking ID</div>
                <div className="order-preview-modal__value">
                  {Item?.shipping_details?.tracking_number}
                </div>
              </div>
              <div className="order-preview-modal__detail-item">
                <div className="order-preview-modal__label">
                  Shipping Company
                </div>
                <div className="order-preview-modal__value">null</div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default OrderPreviewModal;

import { OrderItem, OrdersType } from "@/interfaces/order";
import { correctImgPath } from "@/utils/correctImagePath";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { NavLink, useNavigate } from "react-router-dom";
import OrderTrackingModal from "./TrackingModal";

import { FaTruck } from "react-icons/fa";
import { MdOutlineLocalShipping } from "react-icons/md";
import { BsBoxSeam } from "react-icons/bs";
import { AiOutlineCheck } from "react-icons/ai";
import { useState } from "react";

const steps = [
  {
    label: "In progress",
    date: "02/09/2025",
    time: "10:30pm",
    icon: <FaTruck />,
    completed: true,
  },
  {
    label: "Dispatched",
    date: "03/09/2025",
    time: "08:30am",
    icon: <MdOutlineLocalShipping />,
    completed: true,
  },
  {
    label: "Delivered",
    icon: <BsBoxSeam />,
    completed: false,
  },
  {
    label: "Received",
    icon: <AiOutlineCheck />,
    completed: false,
  },
];

function OrderedProductDisplay({
  item,
  product,
}: {
  item: OrdersType;
  product: OrderItem;
}) {
  const navigate = useNavigate();
  const [showTracking, setShowTracking] = useState(false);
  return (
    <div className="ordered-product__order-details">
      <div className="ordered-product__item">
        <div
          className="ordered-product__item-image"
          onClick={() => navigate(`/product/${product.product.slug}`)}
        >
          <img
            src={
              product.product?.image?.length > 0
                ? correctImgPath(product.product.image[0].url)
                : ""
            }
            alt=""
          />
        </div>
        <div className="ordered-product__item-details">
          <div className="ordered-product__item-title">
            {product.product?.name}
          </div>
          <div className="ordered-product__item-price">
            {product?.price &&
              product?.price !== undefined &&
              getCurrencySymbolByCountryCode(item?.currency)}
            {MoneyFormat(product?.price || 0)}
          </div>
          <div className="ordered-product__item-order-number">
            Order Number: {item?.order_number}
          </div>
          <div className="ordered-product__item-status">
            Status: {item?.status}
          </div>
          <div className="ordered-product__item-actions">
            <NavLink to={`/product/${product?.product?.slug}`}>
              <button className="ordered-product__action-button">
                Buy again
              </button>
            </NavLink>
            <NavLink to="/product-review?type=seller-feedback">
              <button className="ordered-product__action-button">
                Seller Feedback
              </button>
            </NavLink>{" "}
          </div>
        </div>
      </div>
      <div className="ordered-product__additional-info">
        <div className="ordered-product__delivery-details-title">
          Delivery Details
        </div>
        <div className="ordered-product__delivery-address">
          {/* Flat 6, 4 Yardley, Sevenage, Hertfordshire, SG6 2SR, United Kingdom */}
          {item?.shipping_address?.address_line1}
        </div>
        <div className="ordered-product__payment-method-title">
          Payment Method
        </div>
        <div className="ordered-product__payment-method">
          {/* AMEX ending in 1234 */}
          {item?.payment_option}
        </div>
      </div>
      <div className="ordered-product__options">
        <div
          className="ordered-product__option"
          onClick={() => setShowTracking(true)}
        >
          Track Package
        </div>
        {/* enquiry/return-refund/c8df61b5-cdee-43fa-81cf-5f0e661c3d5d?orderSlug=6fbbbd74-a4b7-4054-8dc9-c8e5c0d407b3&productSlug=c8df61b5-cdee-43fa-81cf-5f0e661c3d5d */}
        <NavLink
          to={`/enquiry/return-refund/${product?.product?.slug}?orderSlug=${item?.slug}&productSlug=${product?.product?.slug}`}
        >
          <div className="ordered-product__option">Return/Replace Item</div>
        </NavLink>

        <NavLink
          to={`/product-review?type=review&product-id=${product.product_id}&order-slug=${item.slug}`}
        >
          <div className="ordered-product__option">Product Review</div>
        </NavLink>
      </div>
      <OrderTrackingModal
        isOpen={showTracking}
        onClose={() => setShowTracking(false)}
        orderNumber="LHFGSKFGNLKFGN"
        steps={steps}
      />
    </div>
  );
}

export default OrderedProductDisplay;

import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetSingleOrderForReturn } from "@/store/slices/order";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";
import moment from "moment";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./ReturnProductPreview.css";
import { DotLoader } from "react-spinners";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { correctImgPath } from "@/utils/correctImagePath";

const ReturnProductPreview = () => {
  const location = useLocation();
  const orderStore = useAppSelector((store) => store.userOrder);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const productSlug = queryParams.get("productSlug") || "";
    const orderSlug = queryParams.get("orderSlug") || "";

    if (orderSlug && productSlug) {
      dispatch(GetSingleOrderForReturn({ orderSlug, productSlug }));
    }
  }, []);

  return (
    <div className="return-product-preview">
      <div className="return-product-preview-card">
        {orderStore?.singleOrder?.loading ? (
          <div className=" site-loading">
            <DotLoader size={30} color="var(--mid_dark-gray)" />
          </div>
        ) : orderStore?.singleOrder?.singleItemError ? (
          <div>{orderStore?.singleOrder?.singleItemError}</div>
        ) : (
          <>
            <h2 className="return-product-preview-title">
              {orderStore?.singleOrder?.singleItem?.product?.name}
            </h2>
            <div className="return-product-preview-image-container">
              <img
                src={
                  orderStore?.singleOrder?.singleItem?.product?.image &&
                  orderStore.singleOrder.singleItem.product.image?.length > 0
                    ? correctImgPath(
                        orderStore?.singleOrder?.singleItem.product.image[0].url
                      )
                    : ""
                }
                alt={
                  orderStore?.singleOrder?.singleItem?.product?.image[0]?.name
                }
                className="return-product-preview-product-image"
              />
            </div>
          </>
        )}

        <div className="return-product-preview-details">
          <h2 className="return-product-preview-details__title">
            Delivery Details
          </h2>
          <p className="return-product-preview-details__description">
            Not specified
          </p>
          <p className="return-product-preview-details__description">
            Date delivered:{" "}
            <span className="return-product-preview-details__highlight">
              {orderStore?.singleOrder?.singleItem?.delivery_date
                ? moment(
                    orderStore?.singleOrder?.singleItem?.delivery_date
                  ).format("DD MMM YYYY")
                : "Not specified"}
            </span>
          </p>
          <p className="return-product-preview-details__description">
            Qty:{" "}
            <span className="return-product-preview-details__highlight">
              {orderStore?.singleOrder?.singleItem?.quantity}
            </span>
          </p>
          <p className="return-product-preview-details__description">
            Amount Paid:{" "}
            <span className="return-product-preview-details__highlight">
              {getCurrencySymbolByCountryCode(
                orderStore?.singleOrder?.singleItem?.currency
              )}
              {MoneyFormat(orderStore?.singleOrder?.singleItem?.price)}
            </span>
          </p>
        </div>
        {/* <div className="return-product-preview-details">
          <h2 className="return-product-preview-details__title">Payment Platform</h2>

          <p className="return-product-preview-details__description">
            Stripe...Card ending <span className="return-product-preview-details__highlight">1234</span>
          </p>

        </div> */}
      </div>
    </div>
  );
};

export default ReturnProductPreview;

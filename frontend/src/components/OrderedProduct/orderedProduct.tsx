import { NavLink } from "react-router-dom";
import OrderedProductDisplay from "@/components/OrderedProductDisplay/orderedProductDisplay";
import "./orderedProduct.css";

import { BsTrash } from "react-icons/bs";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useAppDispatch } from "@/store/hook";
import { useEffect, useState } from "react";
import { LoadSpecificOrdersFirstAction } from "@/store/slices/order";
import { OrdersType } from "@/interfaces/order";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import toast from "react-hot-toast";
import { DotLoader } from "react-spinners";
import { decodedAuthToken, getToken } from "@/store/helpers/authToken";
import { useGetOrders } from "@/states/order";

function OrderedProduct() {
  const queryParams = new URLSearchParams(location.search);
  const email = queryParams.get("email") || "";
  const [search, setSearch] = useState("");

  const { data: orders, isLoading } = useGetOrders({
    search: search ? search : undefined,
    email: email ? email : undefined,
  });

  const dispatch = useAppDispatch();

  const [inputValue, setInputValue] = useState("");
  const SearchOrder = () => {
    if (!inputValue.trim()) return toast.error("Search cannot be empty");
    setSearch(inputValue);
  };

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const orderSlug = queryParams.get("orderSlug") || "";

    if (getToken("authToken") && decodedAuthToken()?.usertype === "user") {
      if (orderSlug) {
        dispatch(LoadSpecificOrdersFirstAction(orderSlug));
      }
    }
  }, [location.search, decodedAuthToken()?.usertype, decodedAuthToken]);

  return (
    <div className="ordered-product">
      <div className="ordered-product__back-to-home">
        <NavLink to={"/"}>Back to home page</NavLink>
      </div>
      <div className="ordered-product__header">
        <div className="ordered-product__title">Orders</div>
        <div className="ordered-product__search">
          <div className="ordered-product__search-box">
            <Icon icon="mdi:magnify" />
            <input
              type="text"
              className="ordered-product__search-input"
              placeholder="Search all orders"
              value={inputValue}
              onChange={(v) => setInputValue(v.target.value)}
            />
          </div>
          <button
            className="ordered-product__search-button"
            onClick={SearchOrder}
          >
            Search Orders
          </button>
        </div>
      </div>
      {isLoading ? (
        <div className="site-loading">
          <DotLoader size={30} color="var(--mid_dark-gray)" />
        </div>
      ) : orders?.data && orders?.data.length > 0 ? (
        [...orders.data].reverse().map((item: OrdersType) => {
          const date = new Date(item.created_at);
          let deliveryDate;
          const formattedDate = date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          });
          if (item.delivery_date) {
            const date = new Date(item.delivery_date);
            deliveryDate = date.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            });
          }
          return (
            <div key={item.id}>
              <div className="ordered-product__summary">
                <div className="ordered-product__details">
                  <div className="ordered-product__info">
                    <div className="ordered-product__info-title">
                      Order Placed
                    </div>
                    <div className="ordered-product__info-value">
                      {formattedDate}
                    </div>
                  </div>
                  <div className="ordered-product__info">
                    <div className="ordered-product__info-title">Total</div>
                    <div className="ordered-product__info-value">
                      {item.currency} {MoneyFormat(item.total_price)}
                    </div>
                  </div>
                </div>
                <div className="ordered-product__delivery-payment">
                  Delivery & Payment
                </div>
                <div className="ordered-product__delete-icon">
                  <BsTrash />
                </div>
              </div>
              <div className="ordered-product__delivery-status">
                Delivery Date:
                <span className="ordered-product__delivery-status-date">
                  {deliveryDate || "not set"}
                </span>
              </div>
              {/* <div className="ordered-product__parcel-info">
							Parcel was left in a letterbox
						</div> */}
              {item.items?.length &&
                item?.items?.length > 0 &&
                item.items.map((product, index) => (
                  <OrderedProductDisplay
                    item={item}
                    product={product}
                    key={index}
                  />
                ))}
            </div>
          );
        })
      ) : (
        <div className="not-available">No order found</div>
      )}
    </div>
  );
}

export default OrderedProduct;

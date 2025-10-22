import { useLocation } from "react-router-dom";
import "./ListOrders.css";

import { OrderReturnType, OrdersType } from "@/interfaces/order";
import { decodedAuthToken, getToken } from "@/store/helpers/authToken";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetUserOrders, LoadReturnedItemAction } from "@/store/slices/order";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { DotLoader } from "react-spinners";
import OrderProductDisplay from "../../OrderedProductDisplay/OrderProductDisplay";

function ListOrders({ DirectToAddDelivery }: { DirectToAddDelivery: (param: string) => void; }) {
  const dispatch = useAppDispatch();
  const orderStore = useAppSelector((store) => store.userOrder.returnedProducts);
  const [search, setSearch] = useState("");
  const location = useLocation();
  const SearchOrder = () => {
    if (!search.trim()) return toast.error("Search cannot be empty");
    dispatch(GetUserOrders({ search }));
  };
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const query = queryParams.get("email") || "";

    if (query) {
      dispatch(GetUserOrders({ email: query }));
    } else if (
      getToken("authToken") &&
      decodedAuthToken()?.usertype === "user"
    ) {
      dispatch(LoadReturnedItemAction());
    }
  }, [location.search, decodedAuthToken()?.usertype, decodedAuthToken]);

  return (<>
    <div className="returns-refunds-search-bar">
      <input type="text" placeholder="Search for returned item" />
    </div>
    <div className="return-ordered-product">

      {/* Component starts */}
      {orderStore.loading && orderStore.data.data.length === 0 ? (
        <div className="site-loading">
          <DotLoader
            size={30}
            color="var(--mid_dark-gray)"
          />
        </div>
      ) : orderStore.data.data.length > 0 ? (
        orderStore.data.data.map((item: OrderReturnType,index) => {
          const date = new Date(item.created_at);
          let deliveryDate;
          const formattedDate = date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          });
          if (item?.order_item?.completed_date) {
            const date = new Date(item.order_item.completed_date);
            deliveryDate = date.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            });
          }
          return (
            <div key={index}>
              <div className="return-ordered-product__summary">
                <div className="return-ordered-product__details">
                  <div className="return-ordered-product__info">
                    <div className="return-ordered-product__info-title">
                      Order Returned
                    </div>
                    <div className="return-ordered-product__info-value">
                      {formattedDate}
                    </div>
                  </div>
                  <div className="return-ordered-product__info">
                    <div className="return-ordered-product__info-title">Price</div>
                    <div className="return-ordered-product__info-value">
                      {item?.order_item.currency} {MoneyFormat(item?.order_item?.product?.price)}
                    </div>
                  </div>
                </div>


              </div>

              <OrderProductDisplay
                item={item}
                order={item.order_item}
                DirectToAddDelivery={DirectToAddDelivery}
              />


            </div>
          );
        })
      ) : (
        <div className="not-available">No returned products</div>
      )}
    </div>
  </>
  );
}

export default ListOrders;

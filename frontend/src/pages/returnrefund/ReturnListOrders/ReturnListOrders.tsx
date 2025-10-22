import ProductPagination from "@/components/ProductPagination/ProductPagination";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetUserOrders, LoadSpecificOrdersFirstAction } from "@/store/slices/order";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DotLoader } from "react-spinners";
import ListOrders from "./Components/ListOrders/ListOrders/ListOrders";
import "./ReturnListOrders.css";

function ReturnListOrders() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [show, setShow] = useState<string>("");

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const view = queryParams.get("view") || "";
    const orderSlug = queryParams.get("orderSlug") || "";

    if (view) {
      setShow(view);
    }
    if (orderSlug) {
      dispatch(LoadSpecificOrdersFirstAction(orderSlug));
    } else {
      dispatch(GetUserOrders({}));
    }
  }, [location.search]);
  useEffect(() => {
  }, []);
  const DirectToOrderDetail = (productId: string) => {
    navigate(`./${productId}`);
  };

  return (
    <div>

      <ListOrders DirectToAddDelivery={DirectToOrderDetail} />

    </div>
  );
}
export default ReturnListOrders;


const OrderedProducts = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [search, setSearch] = useState("");
  const orders = useAppSelector((store) => store.userOrder);
  const DirectToOrderDetail = (productSlug: string, orderSlug: string) => {
    if (productSlug || orderSlug) navigate(`./${productSlug}?orderSlug=${orderSlug}&productSlug=${productSlug}`);
  };
  const SearchForOrders = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    dispatch(GetUserOrders({ search: e.target.value }));
  };
  return (<>
    <div className="returns-refunds-search-bar">
      <input type="text" placeholder="Search item ordered" value={search}
        onChange={SearchForOrders} />
    </div>
    <div className="returns-refunds-order-grid__container">
      <div className="returns-refunds-order-grid">
        {orders?.allOrders?.loading && orders?.allOrders?.data?.data?.length === 0 ? (
          <div className="site-loading">
            <DotLoader
              size={30}
              color="var(--mid_dark-gray)"
            />
          </div>
        ) : orders?.allOrders?.data?.data.length > 0 ? orders.allOrders.data.data.map((order) => {
          if (order.items) return order.items.map((item, index) => (<div key={index} className="returns-refunds-order-card">
            <img src={(item?.product?.image) ? item.product.image[0]?.url : ""} />
            <div className="returns-refunds-order-details">
              <div className="returns-refunds-order-name" onClick={() => DirectToOrderDetail(item.product.slug, order.slug)}>{item.product?.name}</div>
              <p className="returns-refunds-order-date">
                Date ordered: {order.created_at ? new Date(order.created_at).toLocaleDateString() : ""}
              </p>
            </div>
          </div>));
        }) : ""}
      </div>
      <ProductPagination {...orders.allOrders.data} onPageChange={(page) => dispatch(GetUserOrders({ page }))} />
    </div>
  </>
  );
};
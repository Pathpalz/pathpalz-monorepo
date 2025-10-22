import ProductPagination from "@/components/ProductPagination/ProductPagination";
import { useEffect, useState } from "react";
import "./Orders.css";

import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  ListBusinessAuction,
  ListBusinessAuctionWithFilters,
} from "@/store/slices/bidding";

import { BusinessProductType } from "@/interfaces/storefront";
import {
  DeleteSingleProductDataAction,
  GetBusinessProductsWithoutStore,
} from "@/store/slices/storefront";
import { Icon } from "@iconify/react/dist/iconify.js";
import Modal from "react-modal";
import OrderPreviewModal from "./Modals/ProductPreviewModal/OrderPreviewModal";

import { OrdersType } from "@/interfaces/order";
import { GetAllOrders } from "@/store/slices/adminSlice/orders";
import { useNavigate } from "react-router-dom";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";

Modal.setAppElement("#root");

const Orders = () => {
  // const store = useAppSelector((store) => store.bidding.businessListAuction);
  const store = useAppSelector((store) => store.storefront.productData);
  const orderStore = useAppSelector((store) => store.adminOrder);

  const categories = useAppSelector((store) => store.storefront.getCategory);
  const subCategories = useAppSelector(
    (store) => store.storefront.getSubCategory
  );

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [useFilter, setUseFilter] = useState(false);
  const dispatch = useAppDispatch();
  // Sample data for the table
  const [previewedItem, setPreviewedItem] = useState<OrdersType | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    const trimmedValue = e.target.value.trim();
    if (trimmedValue) {
      dispatch(
        GetBusinessProductsWithoutStore({
          search: trimmedValue,
        })
      );
    } else {
      GetBusinessProductsWithoutStore({});
    }
  };

  // Handle individual row checkbox change
  const handleRowCheckboxChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    slug: string
  ): void => {
    const isChecked = event.target.checked;
    setSelectedRows((prevSelected) =>
      isChecked
        ? [...prevSelected, slug]
        : prevSelected.filter((itemSlug) => itemSlug !== slug)
    );
  };

  // Handle select all checkbox change
  const handleSelectAllChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const isChecked = event.target.checked;
    setSelectAll(isChecked);
    if (isChecked) {
      setSelectedRows(
        store.data.data.map((item: BusinessProductType) => item.slug)
      );
    } else {
      setSelectedRows([]);
    }
  };

  // Update selectAll checkbox based on selected rows
  useEffect(() => {
    setSelectAll(selectedRows.length === store?.data?.data?.length);
  }, [selectedRows, store?.data?.data?.length]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string>("");
  const [isItemPreviewModalOpen, setIsItemPreviewModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [isbulkAssign, setIsBulkAssign] = useState(false);
  const [bulkAction, setBulkAction] = useState("");
  const navigate = useNavigate();

  const handleDelete = (id: string) => {
    openModal(id);
  };

  const proceedDelete = () => {
    dispatch(DeleteSingleProductDataAction(productToDelete));
    setIsModalOpen(false);
  };

  const openModal = (id: string) => {
    setProductToDelete(id);

    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);

    setProductToDelete("");
  };

  const toggleItemPreviewModal = () => {
    setIsItemPreviewModalOpen((v) => !v);
  };
  const FilterTableWithProp = (value: string) => {
    setActiveFilter(value);
    if (value === "all") return dispatch(GetAllOrders({}));
    dispatch(GetAllOrders({ status: value }));
  };

  useEffect(() => {
    dispatch(GetAllOrders({}));
    return () => {};
  }, [dispatch]);

  return (
    <div className="products-overview__subcontainer">
      <div className="products-overview__header">
        <div className="products-overview__text">Order</div>
      </div>
      <div className="products-overview__table">
        <div className="products-overview__nav">
          {!useFilter ? (
            <div className="products-overview__navs">
              {["All", "Confirmed", "Shipped", "Completed"].map(
                (value: string, index) => {
                  const valueLowerCase = value.toLocaleLowerCase();
                  return (
                    <div
                      key={index}
                      className={`products-overview__nav-item ${
                        activeFilter === valueLowerCase
                          ? "products-overview__navs--active"
                          : ""
                      }`}
                      onClick={() => FilterTableWithProp(valueLowerCase)}
                    >
                      {value}
                    </div>
                  );
                }
              )}
            </div>
          ) : (
            <div>
              <div className="products-overview__search-container">
                <div className="products-overview__search-box">
                  <Icon
                    icon="mdi:magnify"
                    className="products-overview__search-icon"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder="Search for  products "
                    className="products-overview__search-input"
                  />
                </div>
              </div>
              <div className="products-overview__search-options-wrap">
                <select
                  className="products-overview__search-options"
                  onChange={(e) => {
                    const value = e.target.value.trim();
                    if (value === "") {
                      return dispatch(GetBusinessProductsWithoutStore({}));
                    }
                    dispatch(
                      GetBusinessProductsWithoutStore({
                        sort_by: `${value}`,
                      })
                    );
                  }}
                >
                  <option selected value="">
                    Sort by
                  </option>{" "}
                  {["Brand", "Price", "Rating", "Name"].map((value, index) => (
                    <option key={index} value={value.toLowerCase()}>
                      {value}
                    </option>
                  ))}
                </select>
                <select
                  className="products-overview__search-options"
                  onChange={(e) => {
                    const value = e.target.value.trim().toLowerCase();
                    if (value === "") {
                      return dispatch(GetBusinessProductsWithoutStore({}));
                    }
                    dispatch(
                      GetBusinessProductsWithoutStore({
                        category: `${value}`,
                      })
                    );
                  }}
                >
                  <option value={""}>Category</option>{" "}
                  {categories?.data?.data?.map(
                    (
                      value: { id: string; slug: string; name: string },
                      index
                    ) => (
                      <option key={index} value={value.slug}>
                        {value.name}
                      </option>
                    )
                  )}
                </select>
                <select
                  className="products-overview__search-options"
                  onChange={(e) => {
                    const value = e.target.value.trim().toLowerCase();
                    if (value === "") {
                      return dispatch(GetBusinessProductsWithoutStore({}));
                    }
                    dispatch(
                      GetBusinessProductsWithoutStore({
                        sub_category: `${value}`,
                      })
                    );
                  }}
                >
                  <option value={""}>Sub category</option>{" "}
                  {subCategories?.data?.map(
                    (
                      value: { id: string; slug: string; name: string },
                      index
                    ) => (
                      <option key={index} value={value.slug}>
                        {value.name}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>
          )}
          <div className="products-overview__navs">
            <div className="products-overview__navs-flex">
              <Icon
                height={25}
                width={25}
                color="#0078D9"
                icon="tabler:message"
              />
            </div>
            <div
              className="products-overview__navs-flex"
              // onClick={() => setUseFilter((v) => !v)}
            >
              <Icon height={25} width={25} icon="ic:sharp-search" />
              <Icon height={25} width={25} icon="mage:filter" />
            </div>
            <div className="products-overview__navs-sort">
              <Icon height={25} width={25} icon="fluent:arrow-sort-20-filled" />
            </div>
          </div>
        </div>
        <div className="products-overview__table__subsection">
          <table>
            <thead>
              <tr>
                {/* Header checkbox to select/deselect all rows */}
                <th>
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAllChange}
                  />
                </th>
                <th>Order Number</th>
                <th>Number of item</th>
                <th>Store</th>
                <th>Buyer</th>
                <th>Order Amount</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orderStore?.orders?.data?.data?.length > 0 ? (
                orderStore.orders.data.data.map((order: OrdersType, index) => (
                  <tr key={index}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(order.slug)}
                        onChange={(e) => handleRowCheckboxChange(e, order.slug)}
                      />
                    </td>
                    <td>{order.order_number}</td>
                    <td>{order.items?.length}</td>

                    <td>{"No store"}</td>
                    <td>{order.user_id}</td>
                    <td>
                      {getCurrencySymbolByCountryCode(order?.currency)}
                      {MoneyFormat(order.total_price)}
                    </td>
                    <td>{order.status}</td>

                    <td>
                      <button
                        onClick={() => {
                          toggleItemPreviewModal();
                          setPreviewedItem(order);
                        }}
                        className="view-order-detail"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="not-available">
                    No order available
                  </td>
                </tr>
              )}
            </tbody>
            {store?.data?.data?.length > 0 && (
              <tfoot>
                <tr>
                  <td colSpan={8}>
                    <ProductPagination
                      {...store?.data}
                      onPageChange={(page) => {
                        dispatch(
                          GetBusinessProductsWithoutStore({ page: page })
                        );
                      }}
                    />
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {previewedItem !== null && (
        <OrderPreviewModal
          togglePreviewModal={toggleItemPreviewModal}
          itemPreviewModalOpen={isItemPreviewModalOpen}
          Item={previewedItem}
        />
      )}
    </div>
  );
};

export default Orders;

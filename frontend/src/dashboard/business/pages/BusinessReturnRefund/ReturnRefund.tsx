import ProductPagination from "@/components/ProductPagination/ProductPagination";
import { useEffect, useState } from "react";
import "./ReturnRefund.css";

import { useAppDispatch, useAppSelector } from "@/store/hook";

import { BusinessProductType } from "@/interfaces/storefront";
import { GetBusinessProductsWithoutStore } from "@/store/slices/storefront";
import { Icon } from "@iconify/react/dist/iconify.js";
import Modal from "react-modal";

import { businessOrderType } from "@/interfaces/order";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import EmptyTableRow from "@/components/EmptyTableRow/EmptyTableRow";
import { GetAllReturnsAction } from "@/store/slices/businessSlice/returnRefund";
import ReturnPreviewModal from "./Modals/ProductPreviewModal/ReturnPreviewModal";

Modal.setAppElement("#root");

const BusinessReturnRefund = () => {
  // const store = useAppSelector((store) => store.bidding.businessListAuction);
  const store = useAppSelector((store) => store.storefront.productData);
  const orderReturns = useAppSelector((store) => store.returnRefund.returns);

  const categories = useAppSelector((store) => store.storefront.getCategory);
  const subCategories = useAppSelector(
    (store) => store.storefront.getSubCategory
  );

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [useFilter, setUseFilter] = useState(false);
  const dispatch = useAppDispatch();
  // Sample data for the table
  const [previewedItem, setPreviewedItem] = useState<businessOrderType | null>(
    null
  );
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
    if (value === "all") return dispatch(GetAllReturnsAction({}));
    dispatch(GetAllReturnsAction({ status: value }));
  };

  useEffect(() => {
    dispatch(
      GetAllReturnsAction({
        status: activeFilter === "all" ? undefined : activeFilter,
      })
    );

    return () => {};
  }, [dispatch]);

  return (
    <div className="business-order-overview__subcontainer">
      <div className="business-order-overview__header">
        <div className="business-order-overview__text">Return & Refund</div>
      </div>
      <div className="business-order-overview__table">
        <div className="business-order-overview__nav">
          {!useFilter ? (
            <div className="business-order-overview__navs">
              {["All", "Pending", "Returned", "Deleted"].map(
                (value: string, index) => {
                  const valueLowerCase = value.toLocaleLowerCase();

                  return (
                    <div
                      key={index}
                      className={`business-order-overview__nav-item ${
                        activeFilter === valueLowerCase
                          ? "business-order-overview__navs--active"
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
              <div className="business-order-overview__search-container">
                <div className="business-order-overview__search-box">
                  <Icon
                    icon="mdi:magnify"
                    className="business-order-overview__search-icon"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder="Search for  products "
                    className="business-order-overview__search-input"
                  />
                </div>
              </div>
              <div className="business-order-overview__search-options-wrap">
                <select
                  className="business-order-overview__search-options"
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
                  className="business-order-overview__search-options"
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
                      <option value={value.slug} key={index}>
                        {value.name}
                      </option>
                    )
                  )}
                </select>
                <select
                  className="business-order-overview__search-options"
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
          <div className="business-order-overview__navs">
            {/* <div
              className="business-order-overview__navs-flex"
              onClick={() => EditProduct()}
            >
              <Icon
                height={25}
                width={25}
                color="#0078D9"
                icon="tabler:message"
              />
            </div> */}
            <div
              className="business-order-overview__navs-flex"
              // onClick={() => setUseFilter((v) => !v)}
            >
              <Icon height={25} width={25} icon="ic:sharp-search" />
              <Icon height={25} width={25} icon="mage:filter" />
            </div>
            <div className="business-order-overview__navs-sort">
              <Icon height={25} width={25} icon="fluent:arrow-sort-20-filled" />
            </div>
          </div>
        </div>
        <div className="business-order-overview__table__subsection">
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
                <th>Number of items</th>
                <th>Store</th>
                <th>Buyer</th>
                <th>Order Amount</th>
                <th>Update Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orderReturns?.data?.data?.length > 0 ? (
                orderReturns?.data?.data?.map(
                  (order: businessOrderType, index) => (
                    <tr key={index}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedRows.includes(order.slug)}
                          onChange={(e) =>
                            handleRowCheckboxChange(e, order.slug)
                          }
                        />
                      </td>
                      <td>{order?.order_number}</td>
                      <td>{order?.items_count}</td>

                      <td>{"No store"}</td>
                      <td>
                        {order?.user?.first_name + " " + order?.user?.last_name}
                      </td>
                      <td>
                        {order.currency}
                        {MoneyFormat(order.sub_total)}
                      </td>
                      <td>
                        <select
                          className="business-order-overview__table-select"
                          value={order.status}
                        >
                          <option className="business-order-overview__table-select--pending">
                            Pending
                          </option>
                          <option
                            value="processing"
                            className="business-order-overview__table-select--dispatched"
                          >
                            Processing
                          </option>
                          <option
                            value="under inspection"
                            className="business-order-overview__table-select--dispatched"
                          >
                            Under Inspection
                          </option>
                          <option
                            value="returned"
                            className="business-order-overview__table-select--delivered"
                          >
                            Returned
                          </option>
                        </select>
                      </td>

                      <td>
                        <button
                          onClick={() => {
                            toggleItemPreviewModal();
                            setPreviewedItem(order);
                          }}
                          className="business-return-overview__view-order"
                        >
                          View Order
                        </button>
                      </td>
                    </tr>
                  )
                )
              ) : (
                <EmptyTableRow colSpan={7} message="No return found" />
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

      <ReturnPreviewModal
        togglePreviewModal={toggleItemPreviewModal}
        itemPreviewModalOpen={isItemPreviewModalOpen}
        Item={previewedItem}
      />
    </div>
  );
};

export default BusinessReturnRefund;

import ProductPagination from "@/components/ProductPagination/ProductPagination";
import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  ListBusinessAuction,
  ListBusinessAuctionWithFilters,
} from "@/store/slices/bidding";

import { BusinessProductType } from "@/interfaces/storefront";
import { GetBusinessProductsWithoutStore } from "@/store/slices/storefront";
import { Icon } from "@iconify/react/dist/iconify.js";
import Modal from "react-modal";
import { OrdersType } from "@/interfaces/order";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { MoneyFormat } from "@/utils/oraganiseDigit";
// import OrderPreviewModal from "./Modals/ProductPreviewModal/OrderPreviewModal";
import "./PriceManagement.css";

Modal.setAppElement("#root");

const PriceManagementSetting = () => {
  // const store = useAppSelector((store) => store.bidding.businessListAuction);
  const store = useAppSelector((store) => store.storefront.productData);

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

  // Update selectAll checkbox based on selected rows
  useEffect(() => {
    setSelectAll(selectedRows.length === store?.data?.data?.length);
  }, [selectedRows, store?.data?.data?.length]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [, setProductToDelete] = useState<string>("");

  const [isItemPreviewModalOpen, setIsItemPreviewModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const navigate = useNavigate();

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
    if (value === "all") return dispatch(ListBusinessAuction({}));
    dispatch(
      ListBusinessAuctionWithFilters({
        filterParams: `status=${value}`,
      })
    );
  };
  const GoToNewPricePage = () => {
    navigate("/admin/dashboard/settings/new");
  };

  useEffect(() => {
    return () => {};
  }, [dispatch]);

  return (
    <div className="admin-price-management__table">
      <div className="admin-price-management__nav">
        {!useFilter ? (
          <div className="admin-price-management__navs">
            {["All", "Active", "Draft", "Deleted"].map(
              (value: string, index) => {
                const valueLowerCase = value.toLocaleLowerCase();

                return (
                  <div
                    key={index}
                    className={`admin-price-management__nav-item ${
                      activeFilter === valueLowerCase
                        ? "admin-price-management__navs--active"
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
            <div className="admin-price-management__search-container">
              <div className="admin-price-management__search-box">
                <Icon
                  icon="mdi:magnify"
                  className="admin-price-management__search-icon"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleInputChange}
                  placeholder="Search for  products "
                  className="admin-price-management__search-input"
                />
              </div>
            </div>
            <div className="admin-price-management__search-options-wrap">
              <select
                className="admin-price-management__search-options"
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
                className="admin-price-management__search-options"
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
                className="admin-price-management__search-options"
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
        <div className="admin-price-management__navs">
          <div
            className="admin-price-management__navs-flex"
            // onClick={() => setUseFilter((v) => !v)}
          >
            <Icon height={25} width={25} icon="ic:sharp-search" />
            <Icon height={25} width={25} icon="mage:filter" />
          </div>
          <div className="admin-price-management__navs-sort">
            <Icon height={25} width={25} icon="fluent:arrow-sort-20-filled" />
          </div>
          <button
            onClick={GoToNewPricePage}
            className="admin-giftcard-overview__header-button"
          >
            Create New Price
          </button>
        </div>
      </div>
      <div className="admin-price-management__table__subsection">
        <table>
          <thead>
            <tr>
              {/* Header checkbox to select/deselect all rows */}

              <th>Category</th>
              <th>Price Range</th>
              <th>Date</th>
              <th>Display Type</th>
              <th>Adjustime time</th>
              <th>Adjustime Price</th>

              <th></th>
            </tr>
          </thead>
          <tbody>
            {true ? (
              [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((text: any, index) => (
                <tr key={index}>
                  <td>{"Smart Phone"}</td>
                  <td>{"£1,000 - £10,000"}</td>

                  <td>{"10/01/2024"}</td>
                  <td>{"Global"}</td>
                  <td>Percentage</td>
                  <td>0.00005</td>

                  <td>
                    <button
                      // onClick={() => {
                      //   toggleItemPreviewModal();
                      //   setPreviewedItem(order);
                      // }}
                      className="admin-price-management-view-btn"
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <div className="not-available">No price available</div>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PriceManagementSetting;

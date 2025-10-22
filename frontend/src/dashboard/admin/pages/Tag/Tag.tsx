import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  ListBusinessAuction,
  ListBusinessAuctionWithFilters,
} from "@/store/slices/bidding";

import { BusinessProductType } from "@/interfaces/storefront";
import {
  GetBusinessProductsWithoutStore,
} from "@/store/slices/storefront";
import { Icon } from "@iconify/react/dist/iconify.js";
import Modal from "react-modal";
import { OrdersType } from "@/interfaces/order";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import UpdateTagModal from "./Modals/UpdateTagModal/UpdateTagModal";
import { GetAllTagActions, GetAllTags } from "@/store/slices/adminSlice/tag";
import "./Tag.css";
import { Tag as TagType } from "@/interfaces/tag";
import { BiTrash } from "react-icons/bi";


Modal.setAppElement("#root");
const Tag = () => {
  const tagStore = useAppSelector((store) => store.adminTag.tags);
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
    navigate("/admin/dashboard/tag/new");
  };

  useEffect(() => {

    dispatch(GetAllTags({}));
    dispatch(GetAllTagActions());
    return () => { };
  }, [dispatch]);

  return (
    <div className="admin-tag-overview__subcontainer">
      <div className="admin-tag-overview__header">
        <div className="admin-tag-overview__text">Product Tag</div>
        <button
          onClick={GoToNewPricePage}
          className="admin-tag-overview__header-button"
        >

          Create New Tag
        </button>
      </div>
      <div className="admin-tag-overview__table">
        <div className="admin-tag-overview__nav">
          {!useFilter ? (
            <div className="admin-tag-overview__navs">
              {["All", "Deleted"].map((value: string,index) => {
                const valueLowerCase = value.toLocaleLowerCase();

                return (
                  <div
                  key={index}
                    className={`admin-tag-overview__nav-item ${activeFilter === valueLowerCase
                      ? "admin-tag-overview__navs--active"
                      : ""
                      }`}
                    onClick={() => FilterTableWithProp(valueLowerCase)}
                  >
                    {value}
                  </div>
                );
              })}
            </div>
          ) : (
            <div>
              <div className="admin-tag-overview__search-container">
                <div className="admin-tag-overview__search-box">
                  <Icon
                    icon="mdi:magnify"
                    className="admin-tag-overview__search-icon"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder="Search for  products "
                    className="admin-tag-overview__search-input"
                  />
                </div>
              </div>
              <div className="admin-tag-overview__search-options-wrap">
                <select
                  className="admin-tag-overview__search-options"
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
                  <option
                    selected
                    value=""
                  >
                    Sort by
                  </option>{" "}
                  {["Brand", "Price", "Rating", "Name"].map((value,index) => (
                    <option value={value.toLowerCase()} key={index}>{value}</option>
                  ))}
                </select>
                <select
                  className="admin-tag-overview__search-options"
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
                    (value: { id: string; slug: string; name: string; },index) => (
                      <option key={index} value={value.slug}>{value.name}</option>
                    )
                  )}
                </select>
                <select
                  className="admin-tag-overview__search-options"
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
                    (value: { id: string; slug: string; name: string; },index) => (
                      <option key={index} value={value.slug}>{value.name}</option>
                    )
                  )}
                </select>
              </div>
            </div>
          )}
          <div className="admin-tag-overview__navs">
            <div className="admin-tag-overview__navs-sort">

              <BiTrash size={20} />
            </div>
            <div
              className="admin-tag-overview__navs-flex"
            // onClick={() => setUseFilter((v) => !v)}
            >
              <Icon
                height={25}
                width={25}
                icon="ic:sharp-search"
              />
              <Icon
                height={25}
                width={25}
                icon="mage:filter"
              />
            </div>
            <div className="admin-tag-overview__navs-sort">
              <Icon
                height={25}
                width={25}
                icon="fluent:arrow-sort-20-filled"
              />
            </div>
          </div>
        </div>
        <div className="admin-tag-overview__table__subsection">
          <table>
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAllChange}
                  />
                </th>

                <th>Name</th>
                <th>Tag Type</th>
                <th>Tag Action</th>
                <th>Created Date</th>
                <th>Expiry Date</th>
                <th>Amount or Percentage</th>
                <th>Product</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {tagStore.data?.data?.length > 0 ? (
                tagStore.data.data.map((data: TagType, index) => (
                  <tr key={index}>
                    <td>
                      <input
                        type="checkbox"
                      // checked={selectedRows.includes(order.slug)}
                      // onChange={(e) => handleRowCheckboxChange(e, order.slug)}
                      />
                    </td>

                    <td>{data.name}</td>
                    <td>{"object"}</td>

                    <td>{"object"}</td>
                    <td>{"10/01/2024"}</td>
                    <td>null</td>
                    <td>null</td>
                    <td>Fashion</td>
                    <td>
                      <button
                        onClick={() => {
                          toggleItemPreviewModal();
                          // setPreviewedItem(order);
                        }}
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <div className="not-available">No Tag Action created</div>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <UpdateTagModal
        toggleTagModal={toggleItemPreviewModal}
        tagModalOpen={isItemPreviewModalOpen}
        tagData={previewedItem}
      />
    </div>
  );
};

export default Tag;

import { useEffect, useState } from "react";
import moment from "moment";
import { Icon } from "@iconify/react/dist/iconify.js";
import Modal from "react-modal";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { useNavigate } from "react-router-dom";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import UpdateCategoryModal from "./Modals/UpdateVatModal/UpdateCategoryModal";
import { BiPlus, BiTrash } from "react-icons/bi";
import EmptyTableRow from "@/components/EmptyTableRow/EmptyTableRow";
import { VatType } from "@/interfaces/Vat";
import {
  DeleteVat,
  GetAllVats,
  resetDeleteVatRedirectState,
} from "@/store/slices/adminSlice/vat";
import DeleteCategoryModal from "./Modals/DeleteCategoryModal/DeleteCategoryModal";
import {
  ListBusinessAuction,
  ListBusinessAuctionWithFilters,
} from "@/store/slices/bidding";
import { GetBusinessProductsWithoutStore } from "@/store/slices/storefront";
import "./Category.css";
import { CategoryType } from "@/interfaces/category";
import {
  DeleteCategory,
  GetProductCategories,
  resetDeleteCategoryRedirectState,
} from "@/store/slices/categories";

Modal.setAppElement("#root");
const Category = () => {
  const CategoryStore = useAppSelector((store) => store.category.categories);
  const { redirect: DeleteCategoryRedirect } = useAppSelector(
    (store) => store.category.deleteCategory
  );

  const categories = useAppSelector((store) => store.storefront.getCategory);
  const subCategories = useAppSelector(
    (store) => store.storefront.getSubCategory
  );

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [useFilter, setUseFilter] = useState(false);
  const dispatch = useAppDispatch();
  // Sample data for the table
  const [previewedItem, setPreviewedItem] = useState<CategoryType | null>(null);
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
    setSelectedRows(isChecked ? [slug] : []);
  };

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [isItemPreviewModalOpen, setIsItemPreviewModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const navigate = useNavigate();

  const openDeleteModal = () => {
    if (selectedRows.length == 0) return toast.error("Select a row to delete");
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  const toggleItemPreviewModal = () => {
    setIsItemPreviewModalOpen((v) => !v);
  };
  const deleteVat = () => {
    if (selectedRows.length == 0) return toast.error("Select a row to delete");
    dispatch(DeleteCategory(selectedRows[0]));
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
    navigate("/admin/dashboard/category-occasion/new-category");
  };

  useEffect(() => {
    dispatch(GetProductCategories());
    return () => {};
  }, [dispatch]);
  useEffect(() => {
    if (DeleteCategoryRedirect) {
      setSelectedRows([]);
      closeDeleteModal();
      dispatch(resetDeleteCategoryRedirectState());
    }
  }, [DeleteCategoryRedirect]);

  return (
    <div>
      <div className="admin-vat-overview__table">
        <div className="admin-vat-overview__nav">
          {!useFilter ? (
            <div className="admin-vat-overview__navs">
              {["All"].map((value: string, index) => {
                const valueLowerCase = value.toLocaleLowerCase();

                return (
                  <div
                    key={index}
                    className={`admin-vat-overview__nav-item ${
                      activeFilter === valueLowerCase
                        ? "admin-vat-overview__navs--active"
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
              <div className="admin-vat-overview__search-container">
                <div className="admin-vat-overview__search-box">
                  <Icon
                    icon="mdi:magnify"
                    className="admin-vat-overview__search-icon"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder="Search for  products "
                    className="admin-vat-overview__search-input"
                  />
                </div>
              </div>
              <div className="admin-vat-overview__search-options-wrap">
                <select
                  className="admin-vat-overview__search-options"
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
                    <option value={value.toLowerCase()} key={index}>
                      {value}
                    </option>
                  ))}
                </select>
                <select
                  className="admin-vat-overview__search-options"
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
                  className="admin-vat-overview__search-options"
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
          <div className="admin-vat-overview__navs">
            <div
              className="admin-vat-overview__navs-sort"
              onClick={GoToNewPricePage}
            >
              <BiPlus size={20} />
            </div>
            <div
              className="admin-vat-overview__navs-sort"
              onClick={openDeleteModal}
            >
              <BiTrash size={20} />
            </div>
            <div
              className="admin-vat-overview__navs-flex"
              // onClick={() => setUseFilter((v) => !v)}
            >
              <Icon height={25} width={25} icon="ic:sharp-search" />
              <Icon height={25} width={25} icon="mage:filter" />
            </div>
            <div className="admin-vat-overview__navs-sort">
              <Icon height={25} width={25} icon="fluent:arrow-sort-20-filled" />
            </div>
          </div>
        </div>
        <div className="admin-vat-overview__table__subsection">
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Sub-Categories</th>
                <th>Description</th>
                <th>Date Created</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {CategoryStore.data?.length > 0 ? (
                CategoryStore.data.map((data: CategoryType, index) => (
                  <tr key={index}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(data.slug)}
                        onChange={(e) => handleRowCheckboxChange(e, data.slug)}
                      />
                    </td>

                    <td>{data.name}</td>
                    <td>{data.subCategories}</td>
                    <td>{data.description}</td>

                    <td>{moment(data.created_at).format("YYYY-MM-DD")}</td>
                    <td>
                      <button
                        onClick={() => {
                          toggleItemPreviewModal();
                          setPreviewedItem(data);
                        }}
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTableRow message="No category created" colSpan={5} />
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isItemPreviewModalOpen && (
        <UpdateCategoryModal
          toggleCategoryModal={toggleItemPreviewModal}
          categoryModalOpen={isItemPreviewModalOpen}
          categoryData={previewedItem}
        />
      )}
      {isDeleteModalOpen && (
        <DeleteCategoryModal
          isModalOpen={isDeleteModalOpen}
          proceedDelete={deleteVat}
          closeModal={closeDeleteModal}
        />
      )}
    </div>
  );
};

export default Category;

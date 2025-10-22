import plusicon from "@/assets/dashboardscreen/storefront/dashboard_storefront_plus_icon.png";
import { useEffect, useState } from "react";
import "./Products.css";
import _ from "lodash";
import ProductPagination from "@/components/ProductPagination/ProductPagination";

import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  ListBusinessAuction,
  ListBusinessAuctionWithFilters,
} from "@/store/slices/bidding";

import { Icon } from "@iconify/react/dist/iconify.js";
import Modal from "react-modal";
import ProductPreviewModal from "../Modals/ProductPreviewModal/ProductPreviewModal";
import {
  AssignProductToStoreDataAction,
  DeleteSingleProductDataAction,
  GetBusinessProductsWithoutStore,
  GetBusinessStorefronts,
  UpdateProductToStoreDataAction,
} from "@/store/slices/storefront";
import { BusinessProductType, storefrontType } from "@/interfaces/storefront";

import { RiDeleteBin2Line } from "react-icons/ri";
import { correctImgPath } from "@/utils/correctImagePath";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import CSVImportModal from "../Modals/CSVImportModal/CSVImportModal";

import { BiEdit } from "react-icons/bi";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";
import EmptyTableRow from "@/components/EmptyTableRow/EmptyTableRow";

Modal.setAppElement("#root");

const Products = () => {
  // const store = useAppSelector((store) => store.bidding.businessListAuction);
  const store = useAppSelector((store) => store.storefront.productData);
  const storefronts = useAppSelector(
    (store) => store.storefront.storeData.availableStores
  );
  const categories = useAppSelector((store) => store.storefront.getCategory);
  const subCategories = useAppSelector(
    (store) => store.storefront.getSubCategory
  );

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [useFilter, setUseFilter] = useState(false);
  const dispatch = useAppDispatch();
  // Sample data for the table
  const [previewedItem, setPreviewedItem] =
    useState<BusinessProductType | null>(null);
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
  const [isCSVModalOpen, setIsCSVModalOpen] = useState(false);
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
  const openBulkAssignModal = (action: string) => {
    if (selectedRows.length < 2) return toast.error("Select atleast 2 rows");
    setIsBulkAssign(true);
    setBulkAction(action);
  };

  const closeModal = () => {
    setIsModalOpen(false);

    setProductToDelete("");
  };
  const closeBulkActionModal = () => {
    setIsBulkAssign(false);
  };
  const changeProductStatus = (
    productSlug: string,
    newStatus: string,
    newProduct: BusinessProductType
  ) => {
    const Product = {
      ...newProduct,
      status: newStatus,
    };
    dispatch(UpdateProductToStoreDataAction({ productSlug, Product }));
  };

  const closeCSVModal = () => {
    setIsCSVModalOpen(false);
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
  const EditProduct = () => {
    if (selectedRows.length !== 1) return toast.error("Select a row to edit");

    navigate(`/business/dashboard/storefront/edit-product/${selectedRows[0]}`);
  };

  useEffect(() => {
    dispatch(GetBusinessStorefronts());
    dispatch(GetBusinessProductsWithoutStore({}));

    return () => {};
  }, [dispatch]);

  return (
    <div className="products-overview__subcontainer">
      <div className="products-overview__header">
        <div className="products-overview__text">Products</div>
        <div className="products-overview__buttons">
          {/* <div
            className="products-overview__bulkupload__button"
            onClick={() => setIsCSVModalOpen(true)}
          >
            Bulk Upload
          </div> */}
          <div
            className="products-overview__addproduct__button"
            onClick={() =>
              navigate("/business/dashboard/storefront/addproduct")
            }
          >
            <img src={plusicon} alt="plusicon" />
            <span>Add item</span>
          </div>
        </div>
      </div>
      <div className="products-overview__table">
        <div className="products-overview__nav">
          <div className="products-overview__navs">
            <select
              onChange={(e) => {
                dispatch(
                  GetBusinessProductsWithoutStore({
                    status: e.target.value,
                  })
                );
              }}
              className="products-overview__navs-select"
            >
              {["All", "Active", "Inactive", "Deleted"].map(
                (value: string, index) => {
                  const valueLowerCase = value.toLocaleLowerCase();

                  return (
                    <option key={index} value={valueLowerCase}>
                      {value}
                    </option>
                  );
                }
              )}
            </select>
            <div
              className={`products-overview__nav-item  products-overview__assign-store
										}`}
              onClick={() => openBulkAssignModal("assign")}
            >
              Bulk Assign Store
            </div>
            <div
              className={`products-overview__nav-item  products-overview__remove-store
										}`}
              onClick={() => openBulkAssignModal("remove")}
            >
              Bulk Remove Store
            </div>
          </div>

          <div className="products-overview__navs_icon">
            <div
              className="products-overview__navs-flex"
              onClick={() => EditProduct()}
            >
              <BiEdit />
            </div>
            <div
              className="products-overview__navs-flex"
              onClick={() => setUseFilter((v) => !v)}
            >
              <Icon height={25} width={25} icon="ic:sharp-search" />
              <Icon height={25} width={25} icon="mage:filter" />
            </div>
            <div className="products-overview__navs-sort">
              <Icon height={25} width={25} icon="fluent:arrow-sort-20-filled" />
            </div>
          </div>
        </div>

        {useFilter && (
          <div className="products-overview__search-main-container">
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
                <option selected value="" disabled>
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
                  const value = e.target.value.trim();
                  if (value === "") {
                    return dispatch(GetBusinessProductsWithoutStore({}));
                  }
                  dispatch(
                    GetBusinessProductsWithoutStore({
                      order: `${value}`,
                    })
                  );
                }}
              >
                <option selected value="" disabled>
                  Order
                </option>{" "}
                {["asc", "desc"].map((value, index) => (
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
                    <option value={value.slug} key={index}>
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
                    <option value={value.slug} key={index}>
                      {value.name}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
        )}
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
                <th>Products</th>
                <th>Status</th>
                <th>Quantity/Stock</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Store</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {store?.data?.data?.length > 0 ? (
                store.data.data.map((item: BusinessProductType, index) => (
                  <tr key={index}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(item.slug)}
                        onChange={(e) => handleRowCheckboxChange(e, item.slug)}
                      />
                    </td>
                    <td
                      // onClick={() => {
                      //   setIsItemPreviewModalOpen(true);
                      //   setPreviewedItem(item);
                      // }}
                      className="products-overview__table-name-img"
                    >
                      <img
                        className="products-overview__table-img"
                        src={correctImgPath(item?.image[0]?.url)}
                      />
                      <span className="products-overview__table-name">
                        {item.name}
                      </span>
                    </td>
                    <td>
                      <select
                        name=""
                        id=""
                        className="products-overview__table__select"
                        onChange={(v) =>
                          changeProductStatus(item.slug, v.target.value, item)
                        }
                      >
                        {["active", "inactive"].map((v: string, index) => (
                          <option
                            key={index}
                            value={v}
                            selected={
                              v === (item.status ? "active" : "inactive")
                            }
                          >
                            {v}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td>
                      {item.qty}/{item.remaining_qty}
                    </td>
                    <td>{item?.category?.name}</td>
                    <td>{item.brand}</td>
                    <td>
                      {getCurrencySymbolByCountryCode(item.currency)}
                      {MoneyFormat(item.price)}
                    </td>
                    <td>
                      <select
                        name="storefront"
                        id="storefront"
                        className="products-overview__table__select"
                        onChange={(v) => {
                          const value = v.target.value;
                          if (!value) return;
                          dispatch(
                            AssignProductToStoreDataAction({
                              productSlug: item.id,
                              storefrontSlug: value,
                            })
                          );
                        }}
                      >
                        <option value="" disabled>
                          Select
                        </option>
                        {storefronts?.map(
                          (v: storefrontType, index: number) => {
                            return (
                              <option
                                key={index}
                                value={v.id}
                                selected={
                                  item?.storefronts &&
                                  item.storefronts[0]?.id?.toString() === v.id
                                    ? true
                                    : false
                                }
                              >
                                {v.store_name}
                              </option>
                            );
                          }
                        )}
                      </select>
                    </td>
                    <td>
                      <RiDeleteBin2Line
                        height={30}
                        width={30}
                        onClick={() => {
                          handleDelete(item.slug);
                        }}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTableRow message="No product found" colSpan={8} />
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

      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Confirm Delete"
        className="products-overview__confirmdelete__modal"
        style={{
          overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
          content: {
            maxWidth: "329px",
            width: "100%",
            margin: "auto",
            padding: "20px",
            border: "none",
            outline: "none",
            fontSize: "17px",
            fontFamily: "Inter",
            borderRadius: "8px",
            background: "#fff",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
          },
        }}
      >
        <div className="products-overview__confirmdelete__modal__subcontainer">
          <h3>Delete Product</h3>
          <p>Are you sure you want to delete this product ?</p>
          <div className="products-overview__confirmdelete__modal__buttons">
            <button
              className="products-overview__confirmdelete__modal__yes__button"
              onClick={proceedDelete}
            >
              Yes
            </button>
            <button
              className="products-overview__confirmdelete__modal__no__button"
              onClick={closeModal}
            >
              No
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isbulkAssign}
        onRequestClose={() => setIsBulkAssign(false)}
        contentLabel="Bulk Action"
        className="products-overview__confirmdelete__modal"
        style={{
          overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
          content: {
            maxWidth: "400px",
            width: "100%",
            margin: "auto",
            padding: "20px",
            border: "none",
            outline: "none",
            fontSize: "17px",
            fontFamily: "Inter",
            borderRadius: "8px",
            background: "#fff",
          },
        }}
      >
        <div className="products-overview__confirmdelete__modal__subcontainer">
          <h3>Bulk {bulkAction === "assign" ? "Assign" : "Remove"} Action</h3>

          <p className="products-overview--header">
            {bulkAction === "assign"
              ? "Choose Store"
              : "Are you sure you want to remove stores?"}
          </p>

          <div>
            {bulkAction === "assign" && (
              <select
                name=""
                id=""
                className="products-overview__table__select"
                onChange={(v) => {
                  const value = v.target.value;
                  if (!value) return;
                }}
              >
                <option value="" disabled>
                  Select
                </option>
                {storefronts?.map((v: storefrontType, index: number) => (
                  <option key={index} value={v.slug}>
                    {v.store_name}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div className="products-overview__confirmdelete__modal__buttons">
            <button
              className="products-overview__confirmdelete__modal__yes__button"
              onClick={() => {}}
            >
              proceed
            </button>
            <button
              className="products-overview__confirmdelete__modal__no__button"
              onClick={closeBulkActionModal}
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      <CSVImportModal
        isCSVModalOpen={isCSVModalOpen}
        closeCSVModal={closeCSVModal}
        title="Upload item CSV"
      />

      <ProductPreviewModal
        togglePreviewModal={toggleItemPreviewModal}
        itemPreviewModalOpen={isItemPreviewModalOpen}
        Item={previewedItem}
      />
    </div>
  );
};

export default Products;

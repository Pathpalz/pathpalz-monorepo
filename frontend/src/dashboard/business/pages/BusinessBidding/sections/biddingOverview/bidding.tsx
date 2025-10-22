import plusicon from "@/assets/dashboardscreen/storefront/dashboard_storefront_plus_icon.png";
import trashicon from "@/assets/dashboardscreen/storefront/dashboard_storefront_traschicon.svg";
import { useEffect, useState } from "react";
import "./bidding.css";

import ProductPagination from "@/components/ProductPagination/ProductPagination";
import CSVImportModal from "../../Modals/CSVImportModal/CSVImportModal";
import { Auction_BiddingType } from "@/interfaces/bidding";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  BusinessDeleteAuction,
  getAuctionFilters,
  ListBusinessAuction,
  ListBusinessAuctionWithFilters,
} from "@/store/slices/bidding";
import { GetAuctionCategories } from "@/store/slices/categories";
import { Icon } from "@iconify/react/dist/iconify.js";
import Modal from "react-modal";
import ProductPreviewModal from "../../Modals/ItemPreviewModal/ProductPreviewModal";
import { RiDeleteBin2Line } from "react-icons/ri";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import EmptyTableRow from "@/components/EmptyTableRow/EmptyTableRow";

Modal.setAppElement("#root");

const BiddingOverview = ({
  switchTab,
}: {
  switchTab: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const store = useAppSelector((store) => store.bidding.businessListAuction);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [useFilter, setUseFilter] = useState(false);
  const dispatch = useAppDispatch();
  // Sample data for the table
  const [previewedItem, setPreviewedItem] =
    useState<Auction_BiddingType | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    const trimmedValue = e.target.value.trim();
    if (trimmedValue) {
      dispatch(
        ListBusinessAuctionWithFilters({
          filterParams: `search=${trimmedValue}`,
        })
      );
    } else {
      dispatch(ListBusinessAuction({}));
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
        : prevSelected.filter((itemId) => itemId !== slug)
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
        store.products.data.map((item: Auction_BiddingType) => item.slug)
      );
    } else {
      setSelectedRows([]);
    }
  };

  // Update selectAll checkbox based on selected rows
  useEffect(() => {
    setSelectAll(selectedRows.length === store.products.data.length);
  }, [selectedRows, store.products.data.length]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string>("");
  const [isCSVModalOpen, setIsCSVModalOpen] = useState(false);
  const [isItemPreviewModalOpen, setIsItemPreviewModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const auctionFilters = useAppSelector(
    (store) => store.bidding.businessListAuction.Filters
  );

  const handleDelete = (id: string) => {
    openModal(id);
  };

  const proceedDelete = () => {
    dispatch(BusinessDeleteAuction(productToDelete));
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

  const closeCSVModal = () => {
    console.log("trying to close CSV upload Modal");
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
  const categories = useAppSelector(
    (store) => store.category.auctionCategory.data
  );
  useEffect(() => {
    dispatch(ListBusinessAuction({}));
    dispatch(getAuctionFilters());
    dispatch(GetAuctionCategories({}));

    return () => {};
  }, [dispatch]);

  return (
    <section className="bidding-overview__section">
      <div className="bidding-overview__container">
        <div className="bidding-overview__subcontainer">
          <div className="bidding-overview__header">
            <div className="bidding-overview__text">Bidding items</div>
            <div className="bidding-overview__buttons">
              {/* <div
                className="bidding-overview__bulkupload__button"
                onClick={() => setIsCSVModalOpen(true)}
              >
                Bulk Upload
              </div> */}
              <div
                className="bidding-overview__addproduct__button"
                onClick={() => switchTab("Item")}
              >
                <img src={plusicon} alt="plusicon" />
                <span>Add item</span>
              </div>
            </div>
          </div>
          <div className="bidding-overview__table">
            <div className="bidding-overview__nav">
              {!useFilter ? (
                <div className="bidding-overview__navs">
                  <select
                    className="bidding-overview__search-options"
                    onChange={(e) => {
                      const value = e.target.value.trim();
                      if (value === "all") {
                        return dispatch(ListBusinessAuction({}));
                      }
                      dispatch(
                        ListBusinessAuctionWithFilters({
                          filterParams: `status=${value}`,
                        })
                      );
                    }}
                  >
                    <option>Status</option>{" "}
                    {["All", "Active", "Draft", "Deleted"].map(
                      (value, index) => (
                        <option key={index} value={value.toLowerCase()}>
                          {value}
                        </option>
                      )
                    )}
                  </select>
                </div>
              ) : (
                <div>
                  <div className="bidding-overview__search-container">
                    <div className="bidding-overview__search-box">
                      <Icon
                        icon="mdi:magnify"
                        className="bidding-overview__search-icon"
                      />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={handleInputChange}
                        placeholder="Search Product"
                        className="bidding-overview__search-input"
                      />
                    </div>
                  </div>
                  <div className="bidding-overview__search-options-wrap">
                    <select
                      className="bidding-overview__search-options"
                      onChange={(e) => {
                        const value = e.target.value.trim();
                        if (value === "all") {
                          return dispatch(ListBusinessAuction({}));
                        }
                        dispatch(
                          ListBusinessAuctionWithFilters({
                            filterParams: `category=${value}`,
                          })
                        );
                      }}
                    >
                      <option value={"all"}>Category</option>{" "}
                      {categories.data.map(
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

                    {Object.entries(auctionFilters.data).map(
                      ([key, value]: [string, string[]], index) => {
                        return (
                          <select
                            key={index}
                            className="bidding-overview__search-options"
                          >
                            <option>{key} </option>{" "}
                            {value.length > 0 &&
                              value.map((v: string, index) => (
                                <option
                                  key={index}
                                  onClick={() =>
                                    dispatch(
                                      ListBusinessAuctionWithFilters({
                                        filterParams: `${key}=${v}`,
                                      })
                                    )
                                  }
                                >
                                  {v}
                                </option>
                              ))}
                          </select>
                        );
                      }
                    )}
                  </div>
                </div>
              )}
              <div className="bidding-overview__navs">
                <div
                  className="bidding-overview__navs-flex"
                  onClick={() => setUseFilter((v) => !v)}
                >
                  <Icon height={25} width={25} icon="ic:sharp-search" />
                  <Icon height={25} width={25} icon="mage:filter" />
                </div>
                <div className="bidding-overview__navs-sort">
                  <Icon
                    height={25}
                    width={25}
                    icon="fluent:arrow-sort-20-filled"
                  />
                </div>
              </div>
            </div>
            <div className="bidding-overview__table__subsection">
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
                    <th>Item Title</th>
                    <th>Status</th>
                    <th>No. of Items</th>
                    <th>Categories</th>
                    <th>Start Price</th>
                    <th>Highest Bid so far</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {store?.products?.data?.length > 0 ? (
                    store.products.data.map(
                      (item: Auction_BiddingType, index) => (
                        <tr key={index}>
                          <td>
                            <input
                              type="checkbox"
                              checked={selectedRows.includes(item.slug)}
                              onChange={(e) =>
                                handleRowCheckboxChange(e, item.slug)
                              }
                            />
                          </td>
                          <td
                            onClick={() => {
                              setIsItemPreviewModalOpen(true);

                              setPreviewedItem(item);
                            }}
                          >
                            {item.name}
                          </td>
                          <td>{item.status}</td>
                          <td>{item.number_of_items}</td>
                          <td>{item.category.name}</td>
                          <td>£{MoneyFormat(item.start_price)}</td>
                          <td>£{MoneyFormat(item.highest_bid)}</td>
                          <td>
                            <RiDeleteBin2Line
                              onClick={() => {
                                handleDelete(item.slug);
                              }}
                            />
                          </td>
                        </tr>
                      )
                    )
                  ) : (
                    <EmptyTableRow message="No auction found" colSpan={8} />
                  )}
                </tbody>
                {store?.products?.data?.length > 0 && (
                  <tfoot>
                    <tr>
                      <td colSpan={8}>
                        <ProductPagination
                          {...store?.products}
                          onPageChange={(page) => {
                            dispatch(ListBusinessAuction({ page: page }));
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
            className="bidding-overview__confirmdelete__modal"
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
              },
            }}
          >
            <div className="bidding-overview__confirmdelete__modal__subcontainer">
              <h3>Delete Product</h3>
              <p>Are you sure you want to delete this product ?</p>
              <div className="bidding-overview__confirmdelete__modal__buttons">
                <button
                  className="bidding-overview__confirmdelete__modal__yes__button"
                  onClick={proceedDelete}
                >
                  Yes
                </button>
                <button
                  className="bidding-overview__confirmdelete__modal__no__button"
                  onClick={closeModal}
                >
                  No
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
      </div>
    </section>
  );
};

export default BiddingOverview;

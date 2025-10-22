import "./TableCustomiseStore.css";

// tablecustomisestore-tab-container

import plusicon from "@/assets/dashboardscreen/storefront/dashboard_storefront_plus_icon.png";
import trashicon from "@/assets/dashboardscreen/storefront/dashboard_storefront_traschicon.svg";
import { useEffect, useState } from "react";

import ProductPagination from "@/components/ProductPagination/ProductPagination";
import CSVImportModal from "./Modals/CSVImportModal/CSVImportModal";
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
import ProductPreviewModal from "./Modals/ItemPreviewModal/ProductPreviewModal";
import { RiDeleteBin2Line } from "react-icons/ri";
import { storefrontType } from "@/interfaces/storefront";
import { BiEdit } from "react-icons/bi";
import toast from "react-hot-toast";
import { GiCancel } from "react-icons/gi";
import {
  DeleteStoreDataAction,
  resetDeleteStorefront,
  UpdateStoreDataAction,
} from "@/store/slices/customisestore";
import { useNavigate, useParams } from "react-router-dom";

Modal.setAppElement("#root");

const TableCustomiseStore = () => {
  const store = useAppSelector(
    (store) => store.customiseStore.singleStorefront
  ) as {
    loading: boolean;
    errors: {};
    data: storefrontType;
  };
  const updateStore = useAppSelector(
    (store) => store.customiseStore.updateStorefront
  );
  const deleteStore = useAppSelector(
    (store) => store.customiseStore.deleteStorefront
  );

  const [useFilter, setUseFilter] = useState(false);
  const [edit, isEditing] = useState(false);
  const dispatch = useAppDispatch();
  // Sample data for the table
  const [previewedItem, setPreviewedItem] =
    useState<storefrontType | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [formData, setFormData] = useState<storefrontType>({
    name: "",
    store_name: "",
    store_description: "",
    store_email: "",
    store_phone_number: "",
    owner_name: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
  };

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
  const { storeId } = useParams();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string>("");
  const [isCSVModalOpen, setIsCSVModalOpen] = useState(false);
  const [isItemPreviewModalOpen, setIsItemPreviewModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("store");

  const handleDelete = (id: string) => {
    openModal(id);
  };

  const proceedDelete = () => {
    dispatch(DeleteStoreDataAction(productToDelete));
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
    setIsCSVModalOpen(false);
  };
  const toggleItemPreviewModal = () => {
    setIsItemPreviewModalOpen((v) => !v);
  };

  const VisitStore = (url: string | undefined) => {
    if (typeof url === undefined) return toast.error("No url found");
    window.open(url, "_blank");
  };


  useEffect(() => {
    setFormData(() => ({
      name: store.data.name,
      store_name: store.data.store_name,
      store_description: store.data.store_description,
      store_email: store.data.store_email,
      store_phone_number: store.data.store_phone_number,
      owner_name: store.data.owner_name,
    }));
    return () => { };
  }, [store.data]);
  useEffect(() => {
    if (deleteStore.isDeleted) {
      navigate(-1);
      dispatch({ type: resetDeleteStorefront.type });
    }

    return () => { };
  }, [deleteStore.isDeleted]);

  return (
    <section className="tablecustomisestore-tab__section">
      <div className="tablecustomisestore-tab__container">
        <div className="tablecustomisestore-tab__subcontainer">
          <div className="tablecustomisestore-tab__nav">
            {!useFilter ? (
              <div className="tablecustomisestore-tab__navs">
                {["Store", "Statistics"].map((value: string,index) => {
                  const valueLowerCase = value.toLocaleLowerCase();

                  return (
                    <div
                    key={index}
                      className={`tablecustomisestore-tab__nav-item ${activeFilter === valueLowerCase
                        ? "tablecustomisestore-tab__navs--active"
                        : ""
                        }`}
                    >
                      {value}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div>
                <div className="tablecustomisestore-tab__search-container">
                  <div className="tablecustomisestore-tab__search-box">
                    <Icon
                      icon="mdi:magnify"
                      className="tablecustomisestore-tab__search-icon"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={handleInputChange}
                      placeholder="Search Product"
                      className="tablecustomisestore-tab__search-input"
                    />
                  </div>
                </div>
              </div>
            )}
            <div className="tablecustomisestore-tab__navs">
              <div
                className="tablecustomisestore-tab__navs-flex"
                onClick={() => {
                  setPreviewedItem(store.data); toggleItemPreviewModal();
                }}
              >
                <BiEdit />
              </div>
              <div
                className="tablecustomisestore-tab__navs-flex"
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
              <div className="tablecustomisestore-tab__navs-sort">
                <Icon
                  height={25}
                  width={25}
                  icon="fluent:arrow-sort-20-filled"
                />
              </div>
            </div>
          </div>
          <div className="tablecustomisestore-tab__table__subsection">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Store name</th>
                  {/* <th>Status</th> */}
                  <th>Owner's name</th>
                  <th>Store description</th>
                  <th>Store address</th>
                  <th>Store email</th>
                  <th>Store phone num</th>
                  <th>Store url</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {store?.data ? (

                  <tr>
                    <td>{store.data?.name}</td>
                    <td>{store.data?.store_name}</td>
                    {/* <td>{"missing payload"}</td> */}
                    <td>{store.data?.owner_name}</td>
                    <td>{store.data?.store_description}</td>
                    <td>{store.data?.store_address}</td>
                    <td>{store.data?.store_email}</td>
                    <td>{store.data?.store_phone_number}</td>
                    <td>{store.data?.store_link}</td>

                    <td>
                      <RiDeleteBin2Line
                        height={35}
                        width={35}
                        onClick={() => {
                          if (store.data.id)
                            handleDelete(store.data?.id?.toString());
                        }}
                      />
                    </td>
                  </tr>
                ) : (
                  <div className="not-available">Store not found</div>
                )}
              </tbody>
            </table>
          </div>
          <div className="tablecustomisestore-tab__visit-store">

            <button
              className="tablecustomisestore-tab__visit-store-btn"
              onClick={() => VisitStore(store.data?.store_link)}
            >
              Visit store
            </button>

          </div>

          <Modal
            isOpen={isModalOpen}
            onRequestClose={closeModal}
            contentLabel="Confirm Delete"
            className="tablecustomisestore-tab__confirmdelete__modal"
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
            <div className="tablecustomisestore-tab__confirmdelete__modal__subcontainer">
              <h3>Delete store</h3>
              <p>Are you sure you want to delete this store?</p>
              <div className="tablecustomisestore-tab__confirmdelete__modal__buttons">
                <button
                  className="tablecustomisestore-tab__confirmdelete__modal__yes__button"
                  onClick={proceedDelete}
                >
                  Yes
                </button>
                <button
                  className="tablecustomisestore-tab__confirmdelete__modal__no__button"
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

export default TableCustomiseStore;

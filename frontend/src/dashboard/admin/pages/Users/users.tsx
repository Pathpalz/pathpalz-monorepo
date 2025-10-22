import { useEffect, useState } from "react";

import ProductPagination from "@/components/ProductPagination/ProductPagination";
import { personalInfo } from "@/interfaces/user";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  GetAllUsers,
  resetKycPopup,
  UpdateAccountStatusAction,
  VerifyUserKYC,
} from "@/store/slices/adminSlice/users";
import toast from "react-hot-toast";
import Modal from "react-modal";
import { DotLoader } from "react-spinners";
import ProductPreviewModal from "./popUp/ItemPreviewModal/ProductPreviewModal";
import "./users.css";
import EmptyTableRow from "@/components/EmptyTableRow/EmptyTableRow";
import { useRef } from "react";

Modal.setAppElement("#root");

const AdminUsers = () => {
  const store = useAppSelector((store) => store.adminUsers.users);
  const [selectedRows, setSelectedRows] = useState<(number | string)[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [selectAll, setSelectAll] = useState(false);
  const [useFilter, setUseFilter] = useState(false);
  const [showReject, setShowReject] = useState(false);
  const dispatch = useAppDispatch();
  const [previewedItem, setPreviewedItem] = useState<personalInfo | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isItemPreviewModalOpen, setIsItemPreviewModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [rejectionMessage, setRejectionMessage] = useState<string>("");
  const kycStore = useAppSelector((store) => store.adminUsers.verifyKyc);

  // Debounced search input handler

  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    const trimmedValue = e.target.value.trim();

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    debounceTimeout.current = setTimeout(() => {
      if (trimmedValue) {
        dispatch(GetAllUsers({ search: trimmedValue }));
      } else {
        dispatch(GetAllUsers({}));
      }
    }, 400);
  };

  // Handle individual row checkbox change
  const handleRowCheckboxChange = (
    event: React.ChangeEvent<HTMLInputElement> | React.MouseEvent,
    id: number | undefined | string
  ): void => {
    if (id === undefined) return;

    const isChecked = (event.target as HTMLInputElement).checked;

    setSelectedRows(isChecked ? [id] : []); // Keep only the current ID if checked, otherwise clear the array.
  };
  // Handle individual row checkbox change
  const handleCheckBoxOnKycClick = (
    id: number | undefined | string,
    index: number
  ): void => {
    if (id === undefined) return;
    setSelectedIndex(index);
    setSelectedRows([id]); // Keep only the current ID if checked, otherwise clear the array.
  };

  // Handle select all checkbox change
  const handleSelectAllChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const isChecked = event.target.checked;
    setSelectAll(isChecked);
    if (isChecked) {
      setSelectedRows(
        store.data.data
          .map((item: personalInfo) => item.id)
          .filter((id): id is number => id !== undefined)
      );
    } else {
      setSelectedRows([]);
    }
  };

  const VerifyUser = (params: string) => {
    if (!selectedRows[0]) return toast.error("Select a user");
    if (params === "reject") {
      setShowReject(true);
    } else {
      setShowReject(false);
    }
    openModal();
  };

  const ApproveKyc = () => {
    dispatch(
      VerifyUserKYC({
        userId: selectedRows[0],
        description: "",
        status: "active",
      })
    );
  };
  const RejectKyc = () => {
    if (!rejectionMessage.trim())
      return toast.success("Reason cannot be  empty!");
    dispatch(
      VerifyUserKYC({
        userId: selectedRows[0],
        description: rejectionMessage.trim(),
        status: "rejected",
      })
    );
  };
  const UpdateAccountStatus = (status: "inactive" | "suspended" | "active") => {
    dispatch(
      UpdateAccountStatusAction({
        userId: selectedRows[0],
        status: status,
      })
    );
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const toggleItemPreviewModal = () => {
    setIsItemPreviewModalOpen((v) => !v);
  };
  const FilterTableWithProp = (value: string) => {
    setActiveFilter(value);
    if (value === "all") return dispatch(GetAllUsers({}));
    dispatch(GetAllUsers({ status: value }));
  };

  useEffect(() => {
    setSelectAll(selectedRows.length === store.data.data.length);
  }, [selectedRows, store.data.data.length]);

  useEffect(() => {
    dispatch(GetAllUsers({}));
    return () => {};
  }, [dispatch]);
  useEffect(() => {
    if (kycStore.closePopUp) {
      setRejectionMessage("");
      dispatch({ type: resetKycPopup.type });
      setIsModalOpen(false);
    }
    return () => {};
  }, [kycStore.closePopUp]);

  return (
    <section className="admin-users__section">
      <div className="admin-users__container">
        <div className="admin-users__subcontainer">
          <div className="admin-users__header">
            <div className="admin-users__text">Users</div>
          </div>
          <div className="admin-users__table">
            <div className="admin-users__nav">
              <div className="filters">
                <input
                  type="text"
                  placeholder="Search User"
                  value={searchQuery}
                  onChange={handleInputChange}
                />

                <select
                  onChange={(e) => {
                    const value = e.target.value.trim();
                    if (value === "all") {
                      return dispatch(GetAllUsers({}));
                    }
                    dispatch(
                      GetAllUsers({
                        status: value === "All" ? undefined : value,
                      })
                    );
                  }}
                >
                  <option value="All">All Status</option>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="rejected">Rejected</option>
                </select>

                <div
                  className="admin-users__navs-sort"
                  onClick={() => VerifyUser("verify")}
                >
                  Verify
                </div>
                <div
                  className="admin-users__navs-sort"
                  onClick={() => VerifyUser("reject")}
                >
                  Reject
                </div>
              </div>
            </div>

            <div className="admin-users__table__subsection">
              <div
              // the Data Grid will fill the size of the parent container
              >
                <table>
                  <thead>
                    <tr>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Usertype</th>
                      <th>Phone Number</th>
                      <th>Acc. Status</th>

                      <th>KYC Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {store?.data?.data?.length > 0 ? (
                      store.data.data.map((item: personalInfo, index) => (
                        <tr key={index}>
                          <td>
                            <input
                              type="checkbox"
                              checked={selectedRows.includes(item?.id || "")}
                              onChange={(e) =>
                                handleRowCheckboxChange(e, item.id)
                              }
                              style={{ marginRight: "8px" }}
                            />
                            {item.first_name || "Nil"}
                          </td>
                          <td>{item.last_name || "Nil"}</td>
                          <td className="admin-users__usertype">
                            {item.usertype
                              ? item.usertype[item.usertype.length - 1]
                              : "Nil"}
                          </td>
                          <td>{item.phone_number}</td>
                          <td
                            className={`${
                              item.status === "inactive"
                                ? "admin-users__inactive-text"
                                : item.status === "suspended"
                                ? "admin-users__suspended-text"
                                : ""
                            }`}
                          >
                            {item.status || "Nil"}
                          </td>

                          <td>{item?.kyc?.status || "Pending"}</td>
                          <td>
                            <button
                              className="admin-users__view-kyc"
                              onClick={() => {
                                setIsItemPreviewModalOpen(true);
                                setPreviewedItem(item);
                                handleCheckBoxOnKycClick(item.id, index);
                              }}
                            >
                              View KYC
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <EmptyTableRow message="No user found" colSpan={7} />
                    )}
                  </tbody>
                  {store?.data?.data?.length > 0 && (
                    <tfoot>
                      <tr>
                        <td colSpan={7}>
                          <ProductPagination
                            {...store.data}
                            onPageChange={(page) => {
                              dispatch(GetAllUsers({ page: page }));
                            }}
                          />
                        </td>
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            </div>
          </div>

          <Modal
            isOpen={isModalOpen}
            onRequestClose={closeModal}
            contentLabel="Verify User Data"
            className="admin-users__confirmdelete__modal"
            style={{
              overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 5 },
              content: {
                maxWidth: "500px",
                width: "100%",
                height: "300px",
                margin: "auto",
                padding: "20px 30px",
                border: "none",
                outline: "none",
                fontSize: "17px",
                fontFamily: "Inter",
                borderRadius: "8px",
                background: "#fff",
              },
            }}
          >
            {!showReject ? (
              <div className="admin-users__confirmdelete__modal__subcontainer">
                <h3>Approve Verification</h3>
                <p>
                  Are you sure you want to approve this user's verification?
                </p>
                {kycStore.loading ? (
                  <div className="site-loading">
                    <DotLoader size={30} color="#0078D9" />
                  </div>
                ) : (
                  <>
                    <div className="admin-users__confirmdelete__modal__buttons">
                      <button
                        className="admin-users__confirmdelete__modal__yes__button"
                        onClick={ApproveKyc}
                      >
                        Yes, Proceed
                      </button>
                      <button
                        className="admin-users__confirmdelete__modal__no__button"
                        onClick={closeModal}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="admin-users__confirmdelete__modal__subcontainer">
                <h3>Reject Verification</h3>
                <p className="admin-users__confirmdelete__modal__subcontainer__reason">
                  Reason
                </p>
                <div>
                  <textarea
                    name=""
                    value={rejectionMessage}
                    onChange={(e) => setRejectionMessage(e.target.value)}
                    className="admin-users__confirmdelete__modal__subcontainer__textarea"
                    rows={7}
                    id=""
                  ></textarea>
                </div>

                {kycStore.loading ? (
                  <div className="site-loading">
                    <DotLoader size={30} color="#0078D9" />
                  </div>
                ) : (
                  <>
                    <div className="admin-users__confirmdelete__modal__buttons">
                      <button
                        className="admin-users__confirmdelete__modal__yes__button"
                        onClick={RejectKyc}
                      >
                        Yes, Send email
                      </button>
                      <button
                        className="admin-users__confirmdelete__modal__no__button"
                        onClick={() => {
                          closeModal();
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </Modal>
          {isItemPreviewModalOpen && selectedIndex !== null && (
            <ProductPreviewModal
              verifyFunction={VerifyUser}
              togglePreviewModal={toggleItemPreviewModal}
              itemPreviewModalOpen={isItemPreviewModalOpen}
              Item={store.data.data[selectedIndex]}
              updateAccountStatus={UpdateAccountStatus}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminUsers;

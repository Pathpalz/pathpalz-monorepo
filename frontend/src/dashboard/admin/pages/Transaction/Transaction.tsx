import { useEffect, useState } from "react";

import { personalInfo } from "@/interfaces/user";
import { useAppDispatch, useAppSelector } from "@/store/hook";

import { Icon } from "@iconify/react/dist/iconify.js";
import Modal from "react-modal";
import TransactionReviewModal from "./Components/TransactionReviewModal/TransactionReviewModal";
import toast from "react-hot-toast";
import { GetReviews } from "@/store/slices/adminSlice/feedback";
import { reviewType } from "@/interfaces/review";
import ProductPagination from "@/components/ProductPagination/ProductPagination";
import "./Transaction.css";
import SuccessfulWithdrawModal from "./Modals/WithdrawModal/WithdrawModal";
// import ConfirmWithdrawModal from "@/dashboard/admin/pages/transactions/modals/ConfirmWithdrawModal/ConfirmWithdrawModal";
import { useNavigate } from "react-router-dom";
import { GetAllTransactionsAction } from "@/store/slices/adminSlice/transaction";
import EmptyTableRow from "@/components/EmptyTableRow/EmptyTableRow";
import { TransactionType } from "@/interfaces/transaction";
import moment from "moment";
import { MoneyFormat } from "@/utils/oraganiseDigit";
Modal.setAppElement("#root");

const AdminTransaction = () => {
  const store = useAppSelector((store) => store.adminTransactions.transactions);
  const [selectedRows, setSelectedRows] = useState<(number | string)[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [useFilter, setUseFilter] = useState(false);
  const [showReject, setShowReject] = useState(false);
  const dispatch = useAppDispatch();
  const [previewedItem, setPreviewedItem] = useState<TransactionType | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isItemPreviewModalOpen, setIsItemPreviewModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [showWithdrawalModal, setShowWithdrawalModal] = useState(false);
  const feedbackReviewstore = useAppSelector(
    (store) => store.adminFeedback_Review
  );
  const navigate = useNavigate();

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    const trimmedValue = e.target.value.trim();
    if (trimmedValue) {
      // dispatch(GetAllUsers({ search: trimmedValue }));
    } else {
      // dispatch(GetAllUsers({}));
    }
  };
  const toggleItemPreviewModal = () => {
    setIsItemPreviewModalOpen((v) => !v);
  };
  const visitOverviewPage = () => {
    navigate("/admin/dashboard/overview");
  };

  const FilterTableWithProp = (value: string) => {
    setActiveFilter(value);
    if (value === "all") return; //dispatch(GetAllUsers({}));
    // dispatch(GetAllUsers({ status: value }));
  };

  useEffect(() => {
    setSelectAll(selectedRows.length === store.data.data.length);
  }, [selectedRows, store.data.data.length]);

  useEffect(() => {
    dispatch(GetAllTransactionsAction({}));
    return () => {};
  }, [dispatch]);

  return (
    <div className="admin-payment__section">
      <div className="admin-payment__section-head">
        <div className="admin-payment__title">Transaction</div>
        <div className="admin-payment__cond-buttons">
          <button
            className="admin-payment__action-btn admin-payment__action-btn--withdraw-btn"
            onClick={() => setShowWithdrawalModal(true)}
          >
            <Icon fontSize={25} icon="hugeicons:reverse-withdrawal-01" />{" "}
            Withdraw
          </button>
          <button
            className=" admin-payment__action-btn admin-payment__action-btn--balance-btn"
            onClick={visitOverviewPage}
          >
            View balance
          </button>
        </div>
      </div>
      <div className="admin-payment__search-payment-field">
        <input
          type="text"
          placeholder="Search"
          className="admin-payment__search-input"
        />
      </div>
      <div className="admin-payment__table">
        <div className="admin-payment__nav">
          {!useFilter ? (
            <div className="admin-payment__navs">
              {["All", "Active", "Delivered", "Deleted"].map(
                (value: string, index) => {
                  const valueLowerCase = value.toLocaleLowerCase();

                  return (
                    <div
                      key={index}
                      className={`admin-payment__nav-item ${
                        activeFilter === valueLowerCase
                          ? "admin-payment__navs--active"
                          : ""
                      }`}
                      // onClick={() => FilterTableWithProp(valueLowerCase)}
                    >
                      {value}
                    </div>
                  );
                }
              )}
            </div>
          ) : (
            <div>
              <div className="admin-payment__search-container">
                <div className="admin-payment__search-box">
                  <Icon
                    icon="mdi:magnify"
                    className="admin-payment__search-icon"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder="Search for a transaction"
                    className="admin-payment__search-input"
                  />
                </div>
              </div>
              <div className="admin-payment__search-options-wrap">
                <select
                  className="admin-payment__search-options"
                  onChange={(e) => {
                    const value = e.target.value.trim();
                    if (value === "all") {
                      // return dispatch(GetAllUsers({}));
                    }
                    // dispatch(GetAllUsers({ status: value }));
                  }}
                >
                  <option>Status</option>{" "}
                  {["All", "Verified", "Pending", "Rejected"].map(
                    (value, index) => (
                      <option key={index} value={value.toLowerCase()}>
                        {value}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>
          )}

          <div className="admin-payment__navs">
            <div className="admin-payment__navs-sort">
              <Icon height={25} width={25} icon="foundation:page-export-csv" />
            </div>

            <div
              className="admin-payment__navs-flex"
              // onClick={() => setUseFilter((v) => !v)}
            >
              <Icon height={25} width={25} icon="ic:sharp-search" />
              <Icon height={25} width={25} icon="mage:filter" />
            </div>
            <div className="admin-payment__navs-sort">
              <Icon height={25} width={25} icon="fluent:arrow-sort-20-filled" />
            </div>
          </div>
        </div>
        <div className="admin-payment__table__subsection">
          <div
          // the Data Grid will fill the size of the parent container
          >
            <table>
              <thead>
                <tr>
                  {/* <th>Transaction ID</th> */}
                  <th>Description</th>
                  <th>Date/Time</th>
                  {/* <th>Store</th> */}
                  <th>Status</th>

                  <th>Amount</th>
                  <th>Total payable</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {store.data.data.length > 0 ? (
                  store.data.data.map((transaction: TransactionType, index) => (
                    <tr key={index}>
                      {/* <td>{"1005IAKZ"}</td> */}
                      <td>{transaction.description}</td>
                      <td className="admin-payment__usertype">
                        {moment(transaction.date).format("DD-MMMM-YYYY,  h:ma")}
                      </td>
                      {/* <td>{"Completed"}</td> */}
                      <td> {transaction.status}</td>

                      <td>
                        {transaction.symbol}
                        {MoneyFormat(transaction.amount_paid)}
                      </td>
                      <td>
                        {transaction.symbol}
                        {MoneyFormat(transaction.total_payable)}
                      </td>
                      <td>
                        <button
                          className="admin-payment__review-btn"
                          onClick={() => {
                            setIsItemPreviewModalOpen(true);
                            setPreviewedItem(transaction);
                          }}
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTableRow colSpan={8} />
                )}
              </tbody>
              {store.data.data.length > 0 && (
                <tfoot>
                  <tr>
                    <td colSpan={8}>
                      <ProductPagination
                        {...store.data}
                        onPageChange={(page) => {
                          dispatch(GetAllTransactionsAction({ page: page }));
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

      <TransactionReviewModal
        togglePreviewModal={toggleItemPreviewModal}
        itemPreviewModalOpen={isItemPreviewModalOpen}
        Item={previewedItem}
      />
      <SuccessfulWithdrawModal
        togglePreviewModal={setShowWithdrawalModal}
        itemPreviewModalOpen={showWithdrawalModal}
      />
    </div>
  );
};

export default AdminTransaction;

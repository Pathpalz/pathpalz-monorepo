import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hook";

import { Icon } from "@iconify/react/dist/iconify.js";
import Modal from "react-modal";
import TransactionReviewModal from "./Components/TransactionReviewModal/TransactionReviewModal";
import { GetReviews } from "@/store/slices/adminSlice/feedback";
import { reviewType } from "@/interfaces/review";
import ProductPagination from "@/components/ProductPagination/ProductPagination";
import "./BusinessPayments.css";
import SuccessfulWithdrawModal from "./Modals/WithdrawModal/WithdrawModal";
import { useNavigate } from "react-router-dom";
import { GetAllUserTransactionsAction } from "@/store/slices/businessSlice/transaction";
import moment from "moment";
Modal.setAppElement("#root");

const BusinessPayments = () => {
  const store = useAppSelector((store) => store.adminUsers.users);
  const [selectedRows, setSelectedRows] = useState<(number | string)[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [useFilter, setUseFilter] = useState(false);
  const [showReject, setShowReject] = useState(false);
  const dispatch = useAppDispatch();
  const [previewedItem, setPreviewedItem] = useState<reviewType | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isItemPreviewModalOpen, setIsItemPreviewModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [showWithdrawalModal, setShowWithdrawalModal] = useState(false);
  const feedbackReviewstore = useAppSelector(
    (store) => store.adminFeedback_Review
  );
  const transaction = useAppSelector(
    (store) => store.bussinessTransaction.transactions
  );

  useEffect(() => {
    dispatch(GetAllUserTransactionsAction({}));
    return () => {};
  }, [dispatch]);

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
    navigate("/business/dashboard/overview");
  };

  useEffect(() => {
    setSelectAll(selectedRows.length === store.data.data.length);
  }, [selectedRows, store.data.data.length]);

  return (
    <div className="business-payment__section">
      <div className="business-payment__section-head">
        <div className="business-payment__title">Transaction</div>
        <div className="business-payment__cond-buttons">
          <button
            className="business-payment__action-btn business-payment__action-btn--withdraw-btn"
            onClick={() => setShowWithdrawalModal(true)}
          >
            <Icon fontSize={25} icon="hugeicons:reverse-withdrawal-01" />{" "}
            Withdraw
          </button>
          <button
            className=" business-payment__action-btn business-payment__action-btn--balance-btn"
            onClick={visitOverviewPage}
          >
            View balance
          </button>
        </div>
      </div>
      <div className="business-payment__search-payment-field">
        <input
          type="text"
          placeholder="Search"
          className="business-payment__search-input"
        />
      </div>
      <div className="business-payment__table">
        <div className="business-payment__nav">
          {!useFilter ? (
            <div />
          ) : (
            <div>
              <div className="business-payment__search-container">
                <div className="business-payment__search-box">
                  <Icon
                    icon="mdi:magnify"
                    className="business-payment__search-icon"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder="Search for a transaction"
                    className="business-payment__search-input"
                  />
                </div>
              </div>
              <div className="business-payment__search-options-wrap">
                <select
                  className="business-payment__search-options"
                  onChange={(e) => {
                    const value = e.target.value.trim();
                    if (value === "all") {
                      // return dispatch(GetAllUsers({}));
                    }
                  }}
                >
                  <option>Status</option>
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

          <div className="business-payment__navs">
            <div className="business-payment__navs-sort">
              <Icon height={25} width={25} icon="foundation:page-export-csv" />
            </div>

            <div
              className="business-payment__navs-flex"
              // onClick={() => setUseFilter((v) => !v)}
            >
              <Icon height={25} width={25} icon="ic:sharp-search" />
              <Icon height={25} width={25} icon="mage:filter" />
            </div>
            <div className="business-payment__navs-sort">
              <Icon height={25} width={25} icon="fluent:arrow-sort-20-filled" />
            </div>
          </div>
        </div>
        <div className="business-payment__table__subsection">
          <table>
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Description</th>
                <th>Date/Time</th>
                <th>Buyer</th>
                <th>Status</th>

                <th>Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {transaction.data.data.map((trans: any, index) => (
                <tr key={index}>
                  <td>{trans.transaction_id}</td>
                  <td>{trans?.product?.name}</td>
                  <td className="business-payment__usertype">
                    {moment(trans.created_at).calendar()}
                  </td>
                  <td> {"No available"}</td>
                  <td>{trans.transaction_status}</td>

                  <td>
                    {trans.currency}
                    {trans.price}
                  </td>
                  <td>
                    <button
                      className="business-payment__review-btn"
                      onClick={() => {
                        setIsItemPreviewModalOpen(true);
                        setPreviewedItem(trans);
                      }}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            {feedbackReviewstore?.allReviews?.reviews.data?.length > 0 && (
              <tfoot>
                <tr>
                  <td colSpan={8}>
                    <ProductPagination
                      {...feedbackReviewstore.allReviews.reviews}
                      onPageChange={(page) => {
                        dispatch(GetReviews({ page: page }));
                      }}
                    />
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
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

export default BusinessPayments;

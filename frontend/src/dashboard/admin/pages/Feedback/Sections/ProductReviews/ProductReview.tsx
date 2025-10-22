import { useEffect, useState } from "react";

import { personalInfo } from "@/interfaces/user";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  GetAllUsers,
  resetKycPopup,
  VerifyUserKYC,
} from "@/store/slices/adminSlice/users";
import { Icon } from "@iconify/react/dist/iconify.js";
import Modal from "react-modal";
import ProductPreviewModal from "../../Components/ProductReviewModal/ProductReviewModal";
// import "./Feedback.css";
import Rating from "@/components/Rating/Rating";
import toast from "react-hot-toast";
import { GetReviews } from "@/store/slices/adminSlice/feedback";
import { reviewType } from "@/interfaces/review";
import moment from "moment";
import ProductPagination from "@/components/ProductPagination/ProductPagination";
import EmptyTableRow from "@/components/EmptyTableRow/EmptyTableRow";

Modal.setAppElement("#root");

const AdminProductReview = () => {
  const store = useAppSelector((store) => store.adminUsers.users);
  const [selectedRows, setSelectedRows] = useState<(number | string)[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [useFilter, setUseFilter] = useState(false);
  const [showReject, setShowReject] = useState(false);
  const dispatch = useAppDispatch();
  const [previewedItem, setPreviewedItem] = useState<reviewType | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isItemPreviewModalOpen, setIsItemPreviewModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [rejectionMessage, setRejectionMessage] = useState<string>("");
  const kycStore = useAppSelector((store) => store.adminUsers.verifyKyc);
  const feedbackReviewstore = useAppSelector(
    (store) => store.adminFeedback_Review
  );
  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    const trimmedValue = e.target.value.trim();
    if (trimmedValue) {
      dispatch(GetAllUsers({ search: trimmedValue }));
    } else {
      dispatch(GetAllUsers({}));
    }
  };
  const toggleItemPreviewModal = () => {
    setIsItemPreviewModalOpen((v) => !v);
  };
  // Handle individual row checkbox change
  // const handleRowCheckboxChange = (
  // 	event: React.ChangeEvent<HTMLInputElement> | React.MouseEvent,
  // 	id: number | undefined | string
  // ): void => {
  // 	if (id === undefined) return;

  // 	const isChecked = (event.target as HTMLInputElement).checked;

  // 	setSelectedRows(isChecked ? [id] : []); // Keep only the current ID if checked, otherwise clear the array.
  // };
  // // Handle individual row checkbox change
  // const handleCheckBoxOnKycClick = (id: number | undefined | string): void => {
  // 	if (id === undefined) return;

  // 	setSelectedRows([id]); // Keep only the current ID if checked, otherwise clear the array.
  // };

  // Handle select all checkbox change
  // const handleSelectAllChange = (
  // 	event: React.ChangeEvent<HTMLInputElement>
  // ): void => {
  // 	const isChecked = event.target.checked;
  // 	setSelectAll(isChecked);
  // 	if (isChecked) {
  // 		setSelectedRows(
  // 			store.data.data
  // 				.map((item: personalInfo) => item.id)
  // 				.filter((id): id is number => id !== undefined)
  // 		);
  // 	} else {
  // 		setSelectedRows([]);
  // 	}
  // };

  const VerifyUser = (params: string) => {
    if (!selectedRows[0]) return toast.error("Select a user");
    if (params === "reject") {
      setShowReject(true);
    } else {
      setShowReject(false);
    }
    openModal();
  };

  const openModal = () => {
    setIsModalOpen(true);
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
    dispatch(GetReviews({}));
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
    <>
      <div className="admin-feedback__table">
        <div className="admin-feedback__nav">
          {!useFilter ? (
            <div className="admin-feedback__navs">
              {["All", "Active", "Delivered", "Deleted"].map(
                (value: string, index) => {
                  const valueLowerCase = value.toLocaleLowerCase();

                  return (
                    <div
                      key={index}
                      className={`admin-feedback__nav-item ${
                        activeFilter === valueLowerCase
                          ? "admin-feedback__navs--active"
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
              <div className="admin-feedback__search-container">
                <div className="admin-feedback__search-box">
                  <Icon
                    icon="mdi:magnify"
                    className="admin-feedback__search-icon"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder="Search for a review"
                    className="admin-feedback__search-input"
                  />
                </div>
              </div>
              <div className="admin-feedback__search-options-wrap">
                <select
                  className="admin-feedback__search-options"
                  onChange={(e) => {
                    const value = e.target.value.trim();
                    if (value === "all") {
                      return dispatch(GetAllUsers({}));
                    }
                    dispatch(GetAllUsers({ status: value }));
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

          <div className="admin-feedback__navs">
            <div className="admin-feedback__navs-sort">
              <Icon height={25} width={25} icon="foundation:page-export-csv" />
            </div>

            <div
              className="admin-feedback__navs-flex"
              // onClick={() => setUseFilter((v) => !v)}
            >
              <Icon height={25} width={25} icon="ic:sharp-search" />
              <Icon height={25} width={25} icon="mage:filter" />
            </div>
            <div className="admin-feedback__navs-sort">
              <Icon height={25} width={25} icon="fluent:arrow-sort-20-filled" />
            </div>
          </div>
        </div>
        <div className="admin-feedback__table__subsection">
          <div
          // the Data Grid will fill the size of the parent container
          >
            <table>
              <thead>
                <tr>
                  {/* Header checkbox to select/deselect all rows */}
                  {/* <th>
												<input
													type="checkbox"
													checked={selectAll}
													onChange={handleSelectAllChange}
												/>
											</th> */}
                  <th></th>
                  <th>Product ID</th>
                  <th>Product Name</th>
                  <th>Date</th>
                  <th>Submitted By</th>
                  <th>Status</th>

                  <th>Rating</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {feedbackReviewstore?.allReviews?.reviews?.data?.length > 0 ? (
                  feedbackReviewstore.allReviews.reviews.data.map(
                    (review: reviewType, index) => (
                      <tr key={index}>
                        {/* <td>
															<input
																type="checkbox"
																checked={
																	item.id
																		? selectedRows.includes(item.id)
																		: false
																}
																onChange={(e) =>
																	handleRowCheckboxChange(e, item.id)
																}
															/>
														</td> */}
                        <td>
                          {(index === 0 || index === 4) && (
                            <Icon
                              icon="carbon:reply"
                              className="carbon-reply-golden"
                            />
                          )}
                          {(index === 2 || index === 5) && (
                            <Icon
                              icon="material-symbols:flag-outline"
                              className="flag-reply-tomato"
                            />
                          )}
                        </td>
                        <td>{review.product_id}</td>
                        <td>Not available</td>
                        <td className="admin-feedback__usertype">
                          {}
                          {moment(review.created_at).format("DD/MM/yyy")}
                        </td>
                        <td> {review.user_id}</td>
                        <td>{review.status}</td>

                        <td>
                          {review.rating ? (
                            <Rating number={Number(review.rating)} />
                          ) : (
                            ""
                          )}
                        </td>
                        <td>
                          <button
                            className="admin-feedback__review-btn"
                            onClick={() => {
                              setIsItemPreviewModalOpen(true);
                              setPreviewedItem(review);
                            }}
                          >
                            Review
                          </button>
                        </td>
                      </tr>
                    )
                  )
                ) : (
                  <EmptyTableRow colSpan={8} message="No review found" />
                )}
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
      </div>

      <ProductPreviewModal
        verifyFunction={VerifyUser}
        togglePreviewModal={toggleItemPreviewModal}
        itemPreviewModalOpen={isItemPreviewModalOpen}
        Item={previewedItem}
      />
    </>
  );
};

export default AdminProductReview;

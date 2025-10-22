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
// import "./Feedback.css";
import toast from "react-hot-toast";
import FeedbackEmpty from "./FeedbackEmpty/FeedbackEmpty";
import ChatModal from "@/components/ChatModal/ChatModal";
import {
  DeleteFeedbackAction,
  GetfeedbacksAction,
} from "@/store/slices/feedback";
import { Feedback } from "@/interfaces/feedback";
import { LoadFeedbackConversion } from "@/store/slices/adminSlice/feedback";
import moment from "moment";

Modal.setAppElement("#root");

const FeedbackToAdminOverview = () => {
  const [useFilter, setUseFilter] = useState(false);
  const dispatch = useAppDispatch();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [activeFilter, setActiveFilter] = useState("all");

  const feedbackStore = useAppSelector((store) => store.feedback);
  const [isChatOpen, setIsChatOpen] = useState(false);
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

  const FilterTableWithProp = (value: string) => {
    setActiveFilter(value);
    if (value === "all") return dispatch(GetAllUsers({}));
    dispatch(GetAllUsers({ status: value }));
  };

  const OpenChatComponent = (feedbackId: string | number) => {
    if (!feedbackId) toast.error("Select a feedback");
    dispatch(LoadFeedbackConversion(feedbackId));
    setIsChatOpen(true);
  };
  useEffect(() => {
    dispatch(GetfeedbacksAction({}));
    return () => {};
  }, [dispatch]);
  const DeleteFeedback = (id: string | number) => {
    dispatch(DeleteFeedbackAction(id));
  };

  return (
    <>
      <div className="business-feedback-overview__table">
        <div className="business-feedback-overview__nav">
          {!useFilter ? (
            <div className="business-feedback-overview__navs">
              {["All", "Deleted"].map((value: string, index) => {
                const valueLowerCase = value.toLocaleLowerCase();

                return (
                  <div
                    key={index}
                    className={`business-feedback-overview__nav-item ${
                      activeFilter === valueLowerCase
                        ? "business-feedback-overview__navs--active"
                        : ""
                    }`}
                    // onClick={() => FilterTableWithProp(valueLowerCase)}
                  >
                    {value}
                  </div>
                );
              })}
            </div>
          ) : (
            <div>
              <div className="business-feedback-overview__search-container">
                <div className="business-feedback-overview__search-box">
                  <Icon
                    icon="mdi:magnify"
                    className="business-feedback-overview__search-icon"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder="Search"
                    className="business-feedback-overview__search-input"
                  />
                </div>
              </div>
              {/* <div className="business-feedback-overview__search-options-wrap">
								<select
									className="business-feedback-overview__search-options"
									onChange={(e) => {
										const value = e.target.value.trim();
										if (value === "all") {
											return dispatch(GetAllUsers({}));
										}
										dispatch(GetAllUsers({ status: value }));
									}}
								>
									<option>Status</option>{" "}
									{["All", "Verified", "Pending", "Rejected"].map((value) => (
										<option value={value.toLowerCase()}>{value}</option>
									))}
								</select>
							</div> */}
            </div>
          )}

          <div className="business-feedback-overview__navs">
            {/* <div className="business-feedback-overview__navs-sort">
							<Icon
								height={25}
								width={25}
								icon="proicons:delete"
							/>
						</div> */}

            <div
              className="business-feedback-overview__navs-flex"
              onClick={() => setUseFilter((v) => !v)}
            >
              <Icon height={25} width={25} icon="ic:sharp-search" />
              <Icon height={25} width={25} icon="mage:filter" />
            </div>
            <div className="business-feedback-overview__navs-sort">
              <Icon height={25} width={25} icon="fluent:arrow-sort-20-filled" />
            </div>
          </div>
        </div>
        <div className="business-feedback-overview__table__subsection">
          <table>
            <thead>
              <tr>
                <th>Severity</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {feedbackStore.allFeedbacks.feedbacks.data?.length > 0 ? (
                feedbackStore.allFeedbacks.feedbacks.data.map(
                  (feedback: Feedback, index) => (
                    <tr key={index}>
                      <td>{feedback.severity}</td>
                      <td>{feedback.rating}</td>
                      <td
                        className={`${
                          feedback.status === "progress"
                            ? "business-feedback-overview__label_in-progress"
                            : "business-feedback-overview__label_in-resolved"
                        }`}
                      >
                        {feedback.status}
                      </td>
                      <td>
                        {" "}
                        {moment(feedback.created_at).format("DD MMM YYYY")}
                      </td>

                      <td>
                        <Icon
                          height={25}
                          width={25}
                          // onClick={() => DeleteFeedback(feedback.id)}
                          icon="mage:dots"
                        />
                      </td>
                      {/* <td>
                        <button
                          className="business-feedback-overview__view-btn"
                          onClick={() => {
                            OpenChatComponent(feedback.id);
                          }}
                        >
                          View
                        </button>
                      </td> */}
                    </tr>
                  )
                )
              ) : (
                <tr className="business-feedback-overview__exempt-row">
                  <td colSpan={8}>
                    <FeedbackEmpty />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ChatModal isChatOpen={isChatOpen} closeChat={setIsChatOpen} />
    </>
  );
};

export default FeedbackToAdminOverview;

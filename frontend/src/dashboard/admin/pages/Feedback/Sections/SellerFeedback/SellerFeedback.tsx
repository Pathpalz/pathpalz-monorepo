import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetAllUsers } from "@/store/slices/adminSlice/users";
import { Icon } from "@iconify/react/dist/iconify.js";
import Modal from "react-modal";
import "./SellerFeedback.css";
import FeedbackEmpty from "../FeedbackEmpty/FeedbackEmpty";
import ChatModal from "@/components/ChatModal/ChatModal";
import { Feedback } from "@/interfaces/feedback";
import {
  GetfeedbacksAction,
  LoadFeedbackConversion,
} from "@/store/slices/adminSlice/feedback";
import moment from "moment";
import toast from "react-hot-toast";

Modal.setAppElement("#root");

const SellerFeedback = () => {
  const [useFilter, setUseFilter] = useState(false);
  const dispatch = useAppDispatch();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState("all");
  const feedbackStore = useAppSelector((store) => store.adminFeedback_Review);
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
    return () => { };
  }, [dispatch]);

  return (
    <>
      <div className="admin-feedback-overview__table">
        <div className="admin-feedback-overview__nav">
          {!useFilter ? (
            <div className="admin-feedback-overview__navs">
              {["All", "Active", "Delivered", "Deleted"].map(
                (value: string, index) => {
                  const valueLowerCase = value.toLocaleLowerCase();

                  return (
                    <div
                      key={index}
                      className={`admin-feedback-overview__nav-item ${activeFilter === valueLowerCase
                          ? "admin-feedback-overview__navs--active"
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
              <div className="admin-feedback-overview__search-container">
                <div className="admin-feedback-overview__search-box">
                  <Icon
                    icon="mdi:magnify"
                    className="admin-feedback-overview__search-icon"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder="Search"
                    className="admin-feedback-overview__search-input"
                  />
                </div>
              </div>
              {/* <div className="admin-feedback-overview__search-options-wrap">
                <select
                  className="admin-feedback-overview__search-options"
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

          <div className="admin-feedback-overview__navs">
            <div className="admin-feedback-overview__navs-sort">
              <Icon
                height={25}
                width={25}
                icon="ic:baseline-download"
              />
            </div>

            <div
              className="admin-feedback-overview__navs-flex"
              onClick={() => setUseFilter((v) => !v)}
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
            <div className="admin-feedback-overview__navs-sort">
              <Icon
                height={25}
                width={25}
                icon="fluent:arrow-sort-20-filled"
              />
            </div>
          </div>
        </div>
        <div className="admin-feedback-overview__table__subsection">
          <div
          // the Data Grid will fill the size of the parent container
          >
            <table>
              <thead>
                <tr>
                  <th>Feedback ID</th>
                  <th>Description</th>
                  <th>Severity</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {feedbackStore.allFeedbacks.feedbacks?.length > 0 ? (
                  feedbackStore.allFeedbacks.feedbacks.map(
                    (feedback: Feedback, index) => (
                      <tr key={index}>
                        <td>{feedback.id}</td>
                        <td>{feedback.description}</td>
                        <td>{feedback.severity}</td>
                        <td>{feedback.rating}</td>
                        <td
                          className={`${feedback.status === "resolved"
                              ? "admin-feedback-overview__label_in-resolved"
                              : "admin-feedback-overview__label_in-progress"
                            }`}
                        >
                          {feedback.status}
                        </td>
                        <td>
                          {moment(feedback.created_at).format("DD MMM YYYY")}
                        </td>

                        <td>
                          <button
                            className="admin-feedback-overview__view-btn"
                            onClick={() => OpenChatComponent(feedback.id)}
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    )
                  )
                ) : (
                  <tr className="admin-feedback-overview__exempt-row">
                    <td colSpan={8}>
                      <FeedbackEmpty />
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>
      </div>

      <ChatModal
        isChatOpen={isChatOpen}
        closeChat={setIsChatOpen}
        title
      />
    </>
  );
};

export default SellerFeedback;

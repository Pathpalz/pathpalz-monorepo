import Modal from "react-modal";
import "./ChatModal.css";
Modal.setAppElement("#root");

import React, { useEffect, useState } from "react";
import { BiCheck, BiX } from "react-icons/bi";
import Rating from "../Rating/Rating";
import { IoMdClose } from "react-icons/io";
import { BiEdit } from "react-icons/bi";
import { IoAttach } from "react-icons/io5";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  AdminReply,
  ChangeFeedbackStatus,
  clearChatInputTracker,
  clearFeedbackConversation,
  UserReply,
} from "@/store/slices/adminSlice/feedback";
import { decodedAuthToken } from "@/store/helpers/authToken";
import moment from "moment";
import { GrClose } from "react-icons/gr";
import AsyncButton from "../AsyncButton/AsyncButton";

interface chatModalProps {
  isChatOpen: boolean;
  title?: boolean;
  closeChat: (param: boolean) => void;
}

const ChatModal: React.FC<chatModalProps> = ({
  isChatOpen,
  closeChat,
  title,
}) => {
  const dispatch = useAppDispatch();

  const content = {
    maxWidth: "700px",
    width: "100%",
    height: "650px",
    margin: "auto",
    padding: "0px 0px",
    border: "none",
    outline: "none",
    fontSize: "17px",
    fontFamily: "Inter",
    display: "flex",
    overflow: "hidden",
    justifyContent: "space-between",
    borderRadius: "8px",
    background: "#fff",
    flexDirection: `column`,
  };
  const overlay = { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 };
  const ModalStyleOne = {
    overlay,
    content,
  };
  const CloseModal = () => {
    closeChat(false);
    dispatch(clearFeedbackConversation());
  };
  return (
    <div className="chat-modal">
      <Modal
        isOpen={isChatOpen}
        onRequestClose={CloseModal}
        contentLabel={"Chat"}
        style={ModalStyleOne as any}
      >
        <ChatHead title={title} CloseModal={CloseModal} />
        <ChatBody />
        <ChatBottom />
      </Modal>
    </div>
  );
};

export default ChatModal;

function ChatHead({
  title,
  CloseModal,
}: {
  title?: boolean;
  CloseModal: () => void;
}) {
  const feedbackStore = useAppSelector(
    (store) => store.adminFeedback_Review.feedbackConversation.data.feedback
  );
  const dispatch = useAppDispatch();

  return (
    <div className="chat-modal__head">
      <div className="chat-modal__head-info">
        <div className="chat-modal__head-title">
          Conversation with {title ? feedbackStore.user.name : "admin"}
        </div>
        <div className="chat-modal__head-details">
          <div className="chat-modal__head-severity">
            Severity:{" "}
            <span className="chat-modal__head-severity-value">
              {feedbackStore?.severity}
            </span>
          </div>
          <div className="chat-modal__head-rating">
            <Rating number={Number(feedbackStore?.rating)} />
          </div>
        </div>
      </div>
      <div className="chat-modal__head-actions">
        <div>
          {decodedAuthToken()?.usertype === "platform" ? (
            <select
              name="status"
              id="status"
              className={` chat-modal__status ${
                feedbackStore?.status === "resolved"
                  ? "chat-modal__status--green"
                  : ""
              } `}
              onChange={(v) => {
                dispatch(
                  ChangeFeedbackStatus({
                    status: v.target.value,
                    feedbackId: feedbackStore.id,
                  })
                );
              }}
              value={feedbackStore?.status}
            >
              <option value="unresolved">Unresolved</option>
              <option value="progress">Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          ) : (
            <button
              className={` chat-modal__status ${
                feedbackStore?.status === "resolved"
                  ? "chat-modal__status--green"
                  : ""
              } `}
            >
              {feedbackStore?.status}
            </button>
          )}
        </div>
        <div className="chat-modal__close" onClick={CloseModal}>
          <IoMdClose />
        </div>
      </div>
    </div>
  );
}

function ChatBody() {
  const chats = useAppSelector(
    (store) => store.adminFeedback_Review.feedbackConversation.data
  );
  const { loading } = useAppSelector(
    (store) => store.adminFeedback_Review.feedbackConversation
  );

  const [editMessageId, setEditMessageId] = useState<string | null>(null);
  const [editedText, setEditedText] = useState<string>("");

  // Edited responses of chat to fit design
  const includeFirstFeedback = [...chats.user_replies, chats.feedback];
  const userReplies = includeFirstFeedback.map((v: any) => ({
    ...v,
    usertype: "business",
  }));
  const adminReplies = chats.admin_replies.map((v: any) => ({
    ...v,
    usertype: "platform",
  }));
  const allReplies = [...userReplies, ...adminReplies];
  const sortedData: any = allReplies.sort(
    (a, b) =>
      new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );

  // Handle edit button click
  const handleEditClick = (message: any) => {
    setEditMessageId(message.id);
    setEditedText(message.description);
  };

  // Handle save edited message
  const handleSaveEdit = async (messageId: string) => {
    if (editedText.trim()) {
      // dispatch(UpdateChatMessage({ id: messageId, description: editedText }));
      setEditMessageId(null);
    }
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditMessageId(null);
    setEditedText("");
  };

  if (loading) {
    return (
      <div className="chat-modal__body">
        <div className="not-available">loading chat ...</div>
      </div>
    );
  } else if (sortedData.length > 0) {
    return (
      <div className="chat-modal__body">
        {sortedData.map((message: any) => (
          <div
            key={message.id}
            className={`chat-modal__body-subcontainer ${
              message.usertype === decodedAuthToken()?.usertype
                ? "chat-modal__body-subcontainer--right"
                : "chat-modal__body-subcontainer--left"
            }`}
          >
            <div
              className={`chat-modal__message ${
                message.usertype === decodedAuthToken()?.usertype
                  ? "chat-modal__message--right"
                  : "chat-modal__message--left"
              }`}
            >
              <div className="chat-modal__message-content">
                {editMessageId === message.id ? (
                  <div className="chat-modal__message-editing">
                    <input
                      type="text"
                      className="chat-modal__edit-input"
                      value={editedText}
                      onChange={(e) => setEditedText(e.target.value)}
                    />
                    <button onClick={() => handleSaveEdit(message.id)}>
                      <BiCheck />
                    </button>
                    <button onClick={handleCancelEdit}>
                      <BiX />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="chat-modal__message-text">
                      {message.description}
                    </div>
                    <div className="chat-modal__message-time">
                      {moment(message.created_at).format("DD/MM/YYYY hh:mmA")}
                    </div>
                  </>
                )}
              </div>
              {message.usertype === decodedAuthToken()?.usertype &&
                !editMessageId && (
                  <div
                    className="chat-modal__message-edit"
                    onClick={() => handleEditClick(message)}
                  >
                    <BiEdit />
                  </div>
                )}
            </div>
            {message?.images?.length > 0 && (
              <div
                className={`chat-modal__message-image ${
                  message.usertype === decodedAuthToken()?.usertype
                    ? "chat-modal__message-image--right"
                    : "chat-modal__message-image--left"
                }`}
              >
                {message.images.map((v: string, index: number) => (
                  <ExpandableImage key={index} src={v} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  } else {
    return <div className="not-available">No message yet</div>;
  }
}

const ExpandableImage = ({ src, alt }: { src: string; alt?: string }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <>
      {/* Normal Image */}
      <img
        src={src}
        alt={alt}
        className="chat-modal__message-image-img"
        onClick={toggleFullscreen}
      />

      {/* Full-Screen Overlay */}
      {isFullscreen && (
        <div className="expandable-image__overlay" onClick={toggleFullscreen}>
          <img src={src} alt={alt} className="expandable-image__full" />
        </div>
      )}
    </>
  );
};

function ChatBottom() {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<FileList | null>(null);
  const fileArray = file ? Array.from(file) : [];

  const handleRemoveImage = (indexToRemove: number) => {
    setFile((prev) => {
      if (!prev) return null;
      const newFiles = Array.from(prev).filter(
        (_, index) => index !== indexToRemove
      );
      // Convert back to FileList is tricky, we'll create a new DataTransfer
      const dataTransfer = new DataTransfer();
      newFiles.forEach((file) => dataTransfer.items.add(file));
      return dataTransfer.files;
    });
  };
  const dispatch = useAppDispatch();
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files);
    }
  };
  const { loading, clearInput } = useAppSelector(
    (store) => store.adminFeedback_Review.adminReply
  );
  const chats = useAppSelector(
    (store) => store.adminFeedback_Review.feedbackConversation.data
  );
  useEffect(() => {
    if (clearInput) {
      setMessage("");
      setFile(null);
      dispatch({ type: clearChatInputTracker.type });
    }

    return () => {};
  }, [clearInput]);

  const handleSend = () => {
    if (message.trim() || file) {
      const submissionForm = new FormData();
      submissionForm.append("feedbackId", chats.feedback.id.toString());
      submissionForm.append("description", message);
      if (file) {
        for (const fileOne of file) {
          submissionForm.append("images[]", fileOne);
        }
      }

      if (decodedAuthToken()?.usertype === "platform") {
        dispatch(
          AdminReply({
            feedbackId: chats.feedback.id,
            description: message,
            formData: submissionForm,
          })
        );
      } else {
        dispatch(
          UserReply({
            feedbackId: chats.feedback.id,
            description: message,
            formData: submissionForm,
          })
        );
      }
    } else null;
  };

  return (
    <div className="chat-modal__bottom">
      <div className="chat-modal__input-container">
        <textarea
          className="chat-modal__input"
          placeholder="Type your message here"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      {fileArray.length > 0 && (
        <div className="chat-modal__image-preview-container">
          {fileArray.map((imageFile, index) => (
            <div key={index} className="chat-modal__image-preview">
              <img
                src={URL.createObjectURL(imageFile)}
                alt={`preview-${index}`}
                className="chat-modal__preview-img"
              />
              <button
                onClick={() => handleRemoveImage(index)}
                className="chat-modal__remove-img-btn"
              >
                <GrClose />
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="chat-modal__actions">
        <label className="chat-modal__attach">
          <IoAttach />
          <span>Attach a file</span>
          <input
            type="file"
            hidden
            multiple
            accept="images/*"
            onChange={handleFileChange}
          />
        </label>

        <div className="chat-modal__send">
          <AsyncButton isLoading={loading} label={"send"}>
            <button className="chat-modal__send-button" onClick={handleSend}>
              Send
            </button>
          </AsyncButton>
        </div>
      </div>
    </div>
  );
}

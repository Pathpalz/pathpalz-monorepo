import Modal from "react-modal";
import "./LiveBid.css";
interface LiveBidType {
  isModalOpen: boolean;
  isModalOpenFunc: (param: boolean) => void;
}
function LiveBid({ isModalOpen, isModalOpenFunc }: LiveBidType) {
  const content = {
    maxWidth: "500px",
    width: "auto",
    height: "300px",
    maxHeight: "700px",
    margin: "auto",
    padding: "30px",
    border: "none",
    outline: "none",
    fontSize: "17px",
    fontFamily: "Inter",
    // display: "flex",
    // justifyContent: "center",
    overflow: "hidden",
    alignItems: "center",
    // textAlign: "center",
    borderRadius: "0px",
    background: "#fff",
    // flexDirection: `column`,
  };

  const overlay = {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 3,
    backdropFilter: "blur(2px)",
  };
  const ModalStyleOne = {
    overlay,
    content,
  };
  const CloseModal = () => {
    isModalOpenFunc(false);
  };

  return (
    <Modal
      isOpen={isModalOpen}
      onRequestClose={CloseModal}
      contentLabel={"Switch UserType Modal"}
      style={ModalStyleOne}
    >
      <div className="live-bid-modal__title">Live Bid Information</div>
      <div className="live-bid-modal__description">
        Last bid amount: £100
        <br />
        <br />
        Previous bid amount: £85
        <br />
        <br />
        Time of bid: 12:20:56 21-Apr-2025
      </div>
      <div className="live-bid-modal__btn-section">
        <button className="live-bid-modal__btn " onClick={CloseModal}>
          View Bid item
        </button>
      </div>
    </Modal>
  );
}

export default LiveBid;

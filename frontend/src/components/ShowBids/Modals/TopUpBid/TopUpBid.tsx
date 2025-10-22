import { useState } from "react";
import Modal from "react-modal";
import "./TopUpBid.css";
import toast from "react-hot-toast";
interface TopUpBidType {
  isModalOpen: boolean;
  isModalOpenFunc: (param: boolean) => void;
}
function TopUpBid({ isModalOpen, isModalOpenFunc }: TopUpBidType) {
  const content = {
    maxWidth: "500px",
    width: "auto",
    height: "max-content",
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
  const [optionalFormData, setOptionalFormData] = useState({
    auto_bid: false,
    bid_increment_amount: "",
    maximum_bid_amount: "",
  });

  const [amountToBid, setAmountToBid] = useState<number | "">("");
  // const [confirmBid, setConfirmBid] = useState(false);

  const overlay = {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 3,
    backdropFilter: "blur(2px)",
  };
  const ModalStyleOne = {
    overlay,
    content,
  };

  const handleOptionalFormDataChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, type, checked, value } = e.target;

    setOptionalFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const CloseModal = () => {
    isModalOpenFunc(false);
  };
  const ConfirmBid = () => {
    if (!amountToBid || isNaN(amountToBid)) {
      return toast.error("Enter amount to bid");
    }

    if (
      (optionalFormData.bid_increment_amount &&
        isNaN(Number(optionalFormData.bid_increment_amount))) ||
      Number(optionalFormData.bid_increment_amount) < 0
    ) {
      return toast.error("Increment amount must be positive a number");
    }
    if (
      (optionalFormData.maximum_bid_amount &&
        isNaN(Number(optionalFormData.maximum_bid_amount))) ||
      Number(optionalFormData.maximum_bid_amount) < 0
    ) {
      return toast.error("Maximum bid amount amount must be positive a number");
    }

    // setConfirmBid(true);
  };

  const handleNumberFieldInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setValue: React.Dispatch<React.SetStateAction<number | "">>
  ) => {
    const inputValue = e.target.value;

    if (inputValue === "") {
      setValue("");
      return;
    }
    const numValue = Number(inputValue);
    if (!isNaN(numValue) && numValue > 0) {
      setValue(numValue);
    } else {
      setValue("");
    }
  };

  return (
    <Modal
      isOpen={isModalOpen}
      onRequestClose={CloseModal}
      contentLabel={"User Bidding Modal"}
      style={ModalStyleOne}
    >
      <div className="top-up-bid-modal__title">Top-up Bid</div>
      <div className="top-up-bid-modal__description">
        <div className="top-up-bid-modal__bidding-info__input">
          <input
            type="number"
            placeholder="Enter amount to bid"
            name="amountToBid"
            onChange={(e) => {
              handleNumberFieldInputChange(e, setAmountToBid);
            }}
            value={amountToBid}
            id=""
            className="top-up-bid-modal__bidding-info__input-field"
          />
        </div>
        <div className="">
          <input
            type="checkbox"
            name="auto_bid"
            onChange={handleOptionalFormDataChange}
            checked={optionalFormData.auto_bid}
            id="auto_bid"
            className=""
          />
          <label htmlFor="" className="top-up-bid-modal__auto-bid-label">
            AutoBid
          </label>
        </div>
        <div className="top-up-bid-modal__twin-input">
          <div className="top-up-bid-modal__twin-inputs">
            <div>
              <input
                min={0}
                type="number"
                name="bid_increment_amount"
                id="bid_increment_amount"
                value={optionalFormData.bid_increment_amount}
                onChange={handleOptionalFormDataChange}
                className="top-up-bid-modal__twin-inputs-element"
              />
            </div>
            <div className="top-up-bid-modal__label">Increment amount</div>
          </div>
          <div className="top-up-bid-modal__twin-inputs">
            <div>
              <input
                type="number"
                min={0}
                name="maximum_bid_amount"
                id="maximum_bid_amount"
                className="top-up-bid-modal__twin-inputs-element"
                value={optionalFormData.maximum_bid_amount}
                onChange={handleOptionalFormDataChange}
              />
            </div>
            <div className="top-up-bid-modal__label">Max. bid amount</div>
          </div>
        </div>

        <button
          onClick={ConfirmBid}
          className="top-up-bid-modal__bidding-info__button"
        >
          Place a bid
        </button>
      </div>
    </Modal>
  );
}

export default TopUpBid;

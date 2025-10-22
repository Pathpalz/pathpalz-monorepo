import "./details.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { NewBidInfo } from "@/store/slices/bidding";

interface DetailsProps {
  switchTab: (tab: string) => void;
}

const Details: React.FC<DetailsProps> = ({ switchTab }) => {
  const dispatch = useAppDispatch();
  const newAuctionData = useAppSelector((store) => store.bidding.createAuction);
  // Handle input change
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { id, value } = e.target;

    if (id === "description" && value.length <= maxChars) {
      dispatch(NewBidInfo({ [id]: value }));
      return;
    }
    dispatch(NewBidInfo({ [id]: value }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Proceed to the next tab (Value tab)
    switchTab("Value");
  };

  const minChars = 50;
  const maxChars = 250;

  return (
    <div className="bidding-detail">
      <div className="bidding-detail__title">Details</div>
      <div className="bidding-detail__text">
        Provide specific information about your item to attract the ideal buyer
      </div>
      <form className="bidding-detail__form" onSubmit={handleSubmit}>
        <div className="bidding-detail__form-group">
          <div className="bidding-detail__field">
            <label htmlFor="name" className="bidding-detail__label">
              Item Name{" "}
              <span className="bidding-detail__input-required">*</span>
            </label>
            <input
              type="text"
              id="name"
              placeholder="E.g. 2020 Tesla Model 3"
              className="bidding-detail__input"
              value={newAuctionData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="bidding-detail__field">
            <label htmlFor="number_of_item" className="bidding-detail__label">
              Number of Items{" "}
              <span className="bidding-detail__input-optional">(optional)</span>
            </label>
            <input
              type="number"
              min={1}
              id="number_of_items"
              placeholder="E.g. 1, 2, 3 etc"
              className="bidding-detail__input"
              value={newAuctionData.number_of_items}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="bidding-detail__form-group">
          <div className="bidding-detail__field">
            <label htmlFor="condition" className="bidding-detail__label">
              Condition{" "}
              <span className="bidding-detail__input-required">*</span>
            </label>
            <div className="bidding-detail__select-wrapper">
              <select
                id="condition"
                className="bidding-detail__input"
                value={newAuctionData.condition}
                onChange={handleChange}
                required
              >
                <option value="">
                  E.g. new, like new, used or refurbished
                </option>
                <option value="new">New</option>
                <option value="like new">Like New</option>
                <option value="used">Used</option>
                <option value="refurbished">Refurbished</option>
                <option value="in need of repair">In Need of Repair</option>
              </select>
            </div>
          </div>
          <div className="bidding-detail__field">
            <label htmlFor="brand" className="bidding-detail__label">
              Brand Name or Manufacturer{" "}
              <span className="bidding-detail__input-required">*</span>
            </label>
            <input
              type="text"
              id="brand"
              className="bidding-detail__input"
              value={newAuctionData.brand}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="bidding-detail__field">
          <label htmlFor="description" className="bidding-detail__label">
            Description{" "}
            <span className="bidding-detail__input-required">*</span>
          </label>
          <textarea
            id="description"
            rows={6}
            className="bidding-detail__textarea"
            value={newAuctionData.description}
            onChange={handleChange}
            required
            placeholder={`Provide a detailed description of the item. \n Highlight any unique features or benefits.\n Mention the item's purpose or use.`}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.9rem",
              marginTop: "0.3rem",
              color:
                newAuctionData.description.length > 0 &&
                newAuctionData.description.length < minChars
                  ? "red"
                  : newAuctionData.description.length >= maxChars * 0.9
                  ? "orange"
                  : "#666",
            }}
          >
            <span>
              {newAuctionData.description.length > 0 &&
              newAuctionData.description.length < minChars
                ? `Minimum ${minChars} characters required`
                : ""}
            </span>
            <span>
              {newAuctionData.description.length}/{maxChars}
            </span>
          </div>
        </div>

        <div className="bidding-detail__field-row">
          <div className="bidding-detail__field">
            <label htmlFor="material" className="bidding-detail__label">
              Material <span className="bidding-detail__input-required">*</span>
            </label>
            <input
              type="text"
              id="material"
              className="bidding-detail__input"
              value={newAuctionData.material}
              onChange={handleChange}
              required
            />
          </div>
          <div className="bidding-detail__field">
            <label htmlFor="colour" className="bidding-detail__label">
              Colour <span className="bidding-detail__input-required">*</span>
            </label>
            <input
              type="color"
              id="colour"
              className="bidding-detail__input bidding-detail__input-color"
              value={newAuctionData.colour}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="bidding-detail__fileUpload-button-wrap-2">
          <button type="submit" className="bidding-detail__fileUpload-button">
            Continue
          </button>
        </div>
      </form>
    </div>
  );
};

export default Details;

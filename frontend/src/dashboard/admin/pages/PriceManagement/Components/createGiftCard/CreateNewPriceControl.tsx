import { useEffect, useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useAppDispatch } from "@/store/hook";
import { CreateGiftCardType } from "@/interfaces/giftcard";
import toast from "react-hot-toast";
import "./CreateNewPriceControl.css";

const CreateNewPriceControl: React.FC = () => {
  const [formData, setFormData] = useState<CreateGiftCardType>({
    name: "",
    amount: "",
    delivery_type: "2",
    occasion_id: "",
    is_platform_wide: true,
    expiration_date: "",
    min_value: "",
    max_value: "",
  });
  const dispatch = useAppDispatch();
  const [expiryCtrl, setExpiryCtrl] = useState("false");

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    // Perform form validation (optional)
    if (
      !formData.name ||
      !formData.amount ||
      !formData.delivery_type ||
      !formData.occasion_id
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setTimeout(() => {}, 2000);
  };
  useEffect(() => {
    // dispatch(LoadOccasionData());

    return () => {};
  }, [dispatch]);

  return (
    <div className="admin-create-price-attr">
      <div className="admin-create-price-attr__title">
        <Icon
          icon="ic:outline-arrow-back"
          className="admin-giftcard__back-icon"
          // onClick={() => }
        />

        <span>Admin Price Management</span>
      </div>
      <div className="admin-create-price-attr__text">
        Enter Price Control Details
      </div>
      <form className="admin-create-price-attr__form" onSubmit={handleSubmit}>
        <div className="admin-create-price-attr__form-section-one">
          <div className="admin-create-price-attr__form-group">
            <div className="admin-create-price-attr__field">
              <label
                htmlFor="Product Category"
                className="admin-create-price-attr__label"
              >
                Product Category{" "}
                <span className="admin-create-price-attr__input-required">
                  *
                </span>
              </label>
              <div className="admin-create-price-attr__select-wrapper">
                <select
                  id="Product Category"
                  name="Product Category"
                  className="admin-create-price-attr__input"
                  required
                  disabled
                >
                  <option value="">Smart Phone</option>
                </select>
              </div>
            </div>

            <div className="admin-create-price-attr__field">
              <label
                htmlFor="Converted Currency"
                className="admin-create-price-attr__label"
              >
                Converted Currency{" "}
                <span className="admin-create-price-attr__input-required">
                  *
                </span>
              </label>
              <div className="admin-create-price-attr__select-wrapper">
                <select
                  id="Converted Currency"
                  name="Converted Currency"
                  className="admin-create-price-attr__input"
                  required
                  disabled
                >
                  <option value="all">All</option>
                  <option value="all">All except local currency</option>
                  <option value="all">GBP</option>
                  <option value="all">EURO</option>
                  <option value="all">NGN</option>
                  <option value="all">USD</option>
                  <option value="all">Not Applicable</option>
                  <option value="1">Send by Post</option>
                </select>
              </div>
            </div>
            <div className="admin-create-price-attr__field">
              <label
                htmlFor="  Adjustment Type"
                className="admin-create-price-attr__label"
              >
                Adjustment Type{" "}
                <span className="admin-create-price-attr__input-required">
                  *
                </span>
              </label>
              <div className="admin-create-price-attr__select-wrapper">
                <select
                  id="  Adjustment Type"
                  name="  Adjustment Type"
                  className="admin-create-price-attr__input"
                  required
                  disabled
                >
                  <option value="all">Percentage</option>
                  <option value="all">Fixed value</option>
                  <option value="all">Not Applicable</option>
                </select>
              </div>
            </div>
          </div>

          <div className="admin-create-price-attr__form-group">
            <div className="admin-create-price-attr__field ">
              <div className="admin-create-price-attr__radio-container admin-create-price-attr__label">
                <label className="admin-create-price-attr__radio-label">
                  Price Range
                  <span className="admin-create-price-attr__input-required">
                    *
                  </span>
                </label>
              </div>
              <select
                id="Price Range"
                name="Price Range"
                className="admin-create-price-attr__input"
              >
                <option value="">£1,000 - £10,000</option>
              </select>
            </div>

            <div className="admin-create-price-attr__field">
              <label
                htmlFor="Product Display"
                className="admin-create-price-attr__label"
              >
                Product Display{" "}
                <span className="admin-create-price-attr__input-required">
                  *
                </span>
              </label>
              <div className="admin-create-price-attr__select-wrapper">
                <select
                  id="Product Display"
                  name="Product Display"
                  className="admin-create-price-attr__input"
                  required
                >
                  <option value="">Global</option>
                  <option value="">Local</option>
                  <option value="">Not Applicable</option>
                </select>
              </div>
            </div>
            <div className="admin-create-price-attr__field">
              <label
                htmlFor="Product Display"
                className="admin-create-price-attr__label"
              >
                Price Adjustment{" "}
                <span className="admin-create-price-attr__input-required">
                  *
                </span>
              </label>
              <div className="admin-create-price-attr__select-wrapper">
                <input
                  type="number"
                  id={"amount"}
                  name={"amount"}
                  min={0}
                  placeholder={"Amount"}
                  className="admin-create-price-attr__input"
                  // value={formData.amount}
                  // onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="admin-create-price-attr__text-bottom">
            Expiration Date
          </div>

          <div className="admin-create-price-attr__radio-container">
            <input
              type="radio"
              id="expiryCtrl"
              name="set_expiry"
              className="admin-create-price-attr__input__radio"
              value="false"
              checked={expiryCtrl === "false"}
              onChange={() => setExpiryCtrl("false")}
              required
            />
            <label className="admin-create-price-attr__radio-label">
              No expiration date
            </label>
          </div>
          <div className="admin-create-price-attr__radio-container">
            <input
              type="radio"
              id="set_expiry"
              name="set_expiry"
              className="admin-create-price-attr__input__radio"
              value="true"
              onChange={() => setExpiryCtrl("true")}
              checked={expiryCtrl === "true"}
              required
            />
            <label className="admin-create-price-attr__radio-label">
              Set expiration date
            </label>
          </div>
        </div>

        {expiryCtrl === "true" && (
          <div className="admin-create-price-attr__expire-wrapper admin-create-price-attr__field">
            {" "}
            <label
              htmlFor="expiration_date"
              className="admin-create-price-attr__label"
            >
              Expires on
            </label>
            <input
              type="date"
              id="expiration_date"
              name="expiration_date"
              className="admin-create-price-attr__input admin-create-price-attr__input-control"
              value={formData.expiration_date}
              onChange={handleChange}
              required
            />
          </div>
        )}

        <div className="admin-create-price-attr__fileUpload-button-wrap-2">
          {/* {giftcardStore.loading ? (
            <div className="site-loading">
              <DotLoader
                size={30}
                color="#0078D9"
              />
            </div>
          ) : (
            <button
              type="submit"
              className="admin-create-price-attr__fileUpload-button"
            >
              Continue
            </button>
            )} */}
          <button
            type="submit"
            className="admin-create-price-attr__fileUpload-button"
          >
            Continue
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateNewPriceControl;

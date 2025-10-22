import { useState } from "react";
import "./createGiftCard.css";
import { Icon } from "@iconify/react/dist/iconify.js";
import { DotLoader } from "react-spinners";
import { CreateGiftCardType } from "@/interfaces/giftcard";
import toast from "react-hot-toast";
import { ToggleSwitch } from "@/dashboard/components/Storefront/AddProduct/AddProduct";
import { useCreateGiftcards, useGetOccasions } from "@/states/giftcard";
import { useGetStores } from "@/states/storefront";

interface CreateGiftCardProps {
  ChangeTab: (tab: string) => void;
}

const CreateGiftCard: React.FC<CreateGiftCardProps> = ({ ChangeTab }) => {
  const [formData, setFormData] = useState<
    CreateGiftCardType & { preview?: string }
  >({
    name: "",
    amount: "",
    image: [],
    delivery_type: "2",
    description: "",
    occasion_id: "",
    is_platform_wide: true,
    is_active: 1,
    expiration_date: "",
    min_value: "",
    max_value: "",
    storefront_id: [],
  });

  const [expiryCtrl, setExpiryCtrl] = useState("false");

  const { data: occasions } = useGetOccasions();
  const { data: storefronts } = useGetStores(1);
  const { mutate: createGiftcard, isPending } = useCreateGiftcards();

  const [errors, setErrors] = useState<any>(null);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    if (name === "description" && value.length >= maxChars) {
      return;
    }

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (
      !formData.name ||
      !formData?.image ||
      !formData.amount ||
      !formData.delivery_type ||
      !formData.occasion_id
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const payload = new FormData();

    payload.append("name", formData.name);
    payload.append("amount", formData.amount as unknown as string);
    payload.append("delivery_type", formData.delivery_type);
    payload.append("occasion_id", formData.occasion_id);
    payload.append("description", formData.description || "");
    payload.append("expiration_date", formData.expiration_date || "");
    if (Array.isArray(formData.storefront_id)) {
      formData.storefront_id.forEach((store: any) => {
        payload.append("storefront_id", store);
      });
    }
    payload.append(
      "is_platform_wide",
      formData.is_platform_wide as unknown as string
    );
    if (Array.isArray(formData.image)) {
      formData.image.forEach((file: any, index) => {
        payload.append(`images[${index}]`, file);
      });
    } else if (formData.image) {
      payload.append("images", formData.image);
    }

    createGiftcard(payload, {
      onSuccess: (data) => {
        ChangeTab("Overview");
        toast.success(data.message);
      },
      onError: (error: any) => {
        toast.error(error?.response?.data?.message || error.message);
        setErrors(error?.response?.data?.errors);
      },
    });
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    setFormData((prev) => ({
      ...prev,
      preview: previewUrl,
      image: [file],
    }));
  };

  const handleAddSRemovetore = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    let newStorefrontIds = formData.storefront_id
      ? [...formData.storefront_id]
      : [];
    const id = parseInt(value);

    if (newStorefrontIds.includes(id)) {
      newStorefrontIds = newStorefrontIds.filter((storeId) => storeId !== id);
    } else {
      newStorefrontIds.push(id);
    }
    setFormData((prev) => ({
      ...prev,
      storefront_id: newStorefrontIds,
    }));
  };

  const minChars = 50;
  const maxChars = 250;

  return (
    <div className="admin-giftcard-create">
      <div className="admin-giftcard-create__title">
        <Icon
          icon="ic:outline-arrow-back"
          className="admin-giftcard__back-icon"
          onClick={() => ChangeTab("Overview")}
        />

        <span>Create Gift Card</span>
      </div>
      <div className="admin-giftcard-create__text">Gift card details</div>
      <form className="admin-giftcard-create__form" onSubmit={handleSubmit}>
        <label htmlFor="image">
          {formData.preview ? (
            <img src={formData.preview} className="admin-giftcard_preview" />
          ) : (
            <div className="admin-giftcard-image__field">
              <Icon
                icon="mdi-light:image"
                className="admin-giftcard__image-icon"
              />
              <input
                id="image"
                type="file"
                className="admin-giftcard-image__input"
                name="image"
                onChange={handleImage}
              />
              <div>Upload image</div>
            </div>
          )}
        </label>
        <div className="admin-giftcard-create__form-group">
          <div className="admin-giftcard-create__field">
            <label htmlFor="name" className="admin-giftcard-create__label">
              Gift card name{" "}
              <span className="admin-giftcard-create__input-required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g King Standard"
              className="admin-giftcard-create__input"
              value={formData.name}
              onChange={handleChange}
              required
            />
            {errors?.name?.length > 0 &&
              errors?.name?.map((v: string, index: number) => (
                <p key={index} className="register_error">
                  {v}
                </p>
              ))}
          </div>

          <div className="admin-giftcard-create__field">
            <label
              htmlFor="delivery_type"
              className="admin-giftcard-create__label"
            >
              Delivery type{" "}
              <span className="admin-giftcard-create__input-required">*</span>
            </label>
            <div className="admin-giftcard-create__select-wrapper">
              <select
                id="delivery_type"
                name="delivery_type"
                className="admin-giftcard-create__input"
                value={formData.delivery_type}
                onChange={handleChange}
                required
                disabled
              >
                <option value="2">eGift</option>
                <option value="1">Send by Post</option>
              </select>
            </div>
            {errors?.storefront_id?.length > 0 &&
              errors?.storefront_id.map((v: string, index: number) => (
                <p key={index} className="register_error  ">
                  {v}
                </p>
              ))}
          </div>
        </div>

        <div className="admin-giftcard-create__form-group">
          <div className="admin-giftcard-create__field ">
            <div className="admin-giftcard-create__radio-container admin-giftcard-create__label">
              <label className="admin-giftcard-create__radio-label">
                Amount
              </label>
            </div>
            <input
              type="number"
              id={"amount"}
              name={"amount"}
              min={0}
              placeholder={"Amount"}
              className="admin-giftcard-create__input"
              value={formData.amount}
              onChange={handleChange}
              required
            />
            {errors?.amount?.length > 0 &&
              errors?.amount.map((v: string) => (
                <p className="register_error  ">{v}</p>
              ))}
          </div>

          <div className="admin-giftcard-create__field">
            <label
              htmlFor="storefront_id"
              className="admin-giftcard-create__label"
            >
              Occasion{" "}
              <span className="admin-giftcard-create__input-required">*</span>
            </label>
            <div className="admin-giftcard-create__select-wrapper">
              <select
                id="occasion_id"
                name="occasion_id"
                className="admin-giftcard-create__input"
                value={formData.occasion_id}
                onChange={handleChange}
                required
              >
                <option value=""></option>
                {occasions?.map(
                  ({ id, occasion }: { id: number; occasion: string }) => (
                    <option value={id}>{occasion}</option>
                  )
                )}
              </select>
            </div>
            {errors?.storefront_id?.length > 0 &&
              errors?.storefront_id.map((v: string) => (
                <p className="register_error ">{v}</p>
              ))}
          </div>
        </div>

        <div className="admin-giftcard-create__form-group">
          <div className="admin-giftcard-create__field">
            <label
              htmlFor="descriptio"
              className="admin-giftcard-create__label"
            >
              Description{" "}
              <span className="admin-giftcard-create__input-required">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              rows={5}
              placeholder="e.g Festive seasoned giftcards"
              className="admin-giftcard-create__textarea admin-giftcard-create__input-control"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.9rem",
                marginTop: "0.3rem",
                color:
                  formData?.description &&
                  formData.description.length > 0 &&
                  formData.description.length < minChars
                    ? "red"
                    : formData?.description &&
                      formData.description.length >= maxChars * 0.9
                    ? "orange"
                    : "#666",
              }}
            >
              <span>
                {formData?.description &&
                formData?.description.length > 0 &&
                formData?.description.length < minChars
                  ? `Minimum ${minChars} characters required`
                  : ""}
              </span>
              <span>
                {formData?.description?.length}/{maxChars}
              </span>
            </div>
            {errors?.name?.length > 0 &&
              errors?.name?.map((v: string) => (
                <p className="register_error  ">{v}</p>
              ))}
          </div>
        </div>
        <div
          style={{
            flexDirection: "row",
            display: "flex",
            alignItems: "center",
            marginTop: "20px",
            gap: 10,
          }}
          className="admin-giftcard-create__field"
        >
          <label
            style={{ marginTop: 0 }}
            htmlFor="descriptio"
            className="admin-giftcard-create__label"
          >
            Is platform wide{" "}
            <span className="admin-giftcard-create__input-required">*</span>
          </label>
          <ToggleSwitch
            ignore
            initialState={formData.is_platform_wide}
            setHasVarieties={(value) =>
              setFormData((prevState) => ({
                ...prevState,
                is_platform_wide: value,
              }))
            }
          />
        </div>

        {!formData.is_platform_wide && (
          <div className="admin-giftcard-create__field">
            <label
              htmlFor="storefront_id"
              className="admin-giftcard-create__label"
            >
              Business{" "}
              <span className="admin-giftcard-create__input-required">*</span>
            </label>
            <div className="admin-giftcard-create__select-wrapper">
              <select
                id="storefront_id"
                name="storefront_id"
                className="admin-giftcard-create__input"
                value={formData.storefront_id ? formData?.storefront_id[0] : ""}
                onChange={handleAddSRemovetore}
                required
              >
                <option value=""></option>
                {storefronts?.data.map((business: any) => (
                  <option key={business.id} value={business.id}>
                    {business.name}
                  </option>
                ))}
              </select>
            </div>
            {formData.storefront_id?.map((storeId) => {
              const store = storefronts?.data.find(
                (store: any) => String(store.id) === String(storeId)
              );

              return (
                <span
                  key={storeId}
                  className="admin-giftcard-create__store-badge"
                >
                  {(store as any)?.name}
                  <Icon
                    icon="ic:round-close"
                    style={{ cursor: "pointer", marginLeft: 5 }}
                    className="admin-giftcard-create__store-badge-icon"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        storefront_id: prev.storefront_id?.filter(
                          (id) => id !== storeId
                        ),
                      }))
                    }
                  />
                </span>
              );
            })}
          </div>
        )}

        <div>
          <div className="admin-giftcard-create__text-bottom">
            Expiration Date
          </div>
          <p className="admin-giftcard-create__text-note">
            Gift card expiry laws vary by country. Be sure to review your local
            regulations before setting an expiration date.
          </p>

          <div className="admin-giftcard-create__radio-container">
            <input
              type="radio"
              id="expiryCtrl"
              name="set_expiry"
              className="admin-giftcard-create__input__radio"
              value="false"
              checked={expiryCtrl === "false"}
              onChange={() => setExpiryCtrl("false")}
              required
            />
            <label className="admin-giftcard-create__radio-label">
              No expiration date
            </label>
          </div>
          <div className="admin-giftcard-create__radio-container">
            <input
              type="radio"
              id="set_expiry"
              name="set_expiry"
              className="admin-giftcard-create__input__radio"
              value="true"
              onChange={() => setExpiryCtrl("true")}
              checked={expiryCtrl === "true"}
              required
            />
            <label className="admin-giftcard-create__radio-label">
              Set expiration date
            </label>
          </div>
        </div>

        {expiryCtrl === "true" && (
          <div className="admin-giftcard-create__expire-wrapper admin-giftcard-create__field">
            {" "}
            <label
              htmlFor="expiration_date"
              className="admin-giftcard-create__label"
            >
              Expires on
            </label>
            <input
              type="date"
              id="expiration_date"
              name="expiration_date"
              className="admin-giftcard-create__input admin-giftcard-create__input-control"
              value={formData.expiration_date}
              onChange={handleChange}
              required
            />
            {errors?.expiration_date?.length > 0 &&
              errors?.expiration_date.map((v: string) => (
                <p className="register_error  ">{v}</p>
              ))}
          </div>
        )}

        <div className="admin-giftcard-create__fileUpload-button-wrap-2">
          {isPending ? (
            <div className="site-loading">
              <DotLoader size={30} color="#0078D9" />
            </div>
          ) : (
            <button
              type="submit"
              className="admin-giftcard-create__fileUpload-button"
            >
              Continue
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CreateGiftCard;

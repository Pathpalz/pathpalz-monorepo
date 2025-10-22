import { useEffect, useState } from "react";
import "./createGiftCard.css";
import { Icon } from "@iconify/react/dist/iconify.js";
import { DotLoader } from "react-spinners";
import toast from "react-hot-toast";
import { ToggleSwitch } from "@/dashboard/components/Storefront/AddProduct/AddProduct";
import { FaTimes } from "react-icons/fa";
import { useGetOccasions, useUpdateGiftcard } from "@/states/giftcard";
import { useGetStores } from "@/states/storefront";
import { IGiftCard } from "@/types/giftcard";
import { correctImgPath } from "@/utils/correctImagePath";

interface CreateGiftCardProps {
  isOpen?: boolean;
  giftCard?: IGiftCard;
  onClose: () => void;
}

const EditGiftCard: React.FC<CreateGiftCardProps> = ({
  onClose,
  giftCard,
  isOpen,
}) => {
  const [formData, setFormData] = useState<
    (IGiftCard & { preview?: string }) | undefined
  >(giftCard);

  const [expiryCtrl, setExpiryCtrl] = useState("false");

  const { data: occasions } = useGetOccasions();
  const { data: storefronts } = useGetStores(1);
  const { mutate: updateGiftcard, isPending } = useUpdateGiftcard();

  const [errors, setErrors] = useState<any>(null);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((prevState) => {
      if (!prevState) return;
      return { ...prevState, [name]: value };
    });
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!formData?.name || !formData?.amount || !formData?.occasion_id) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const payload = new FormData();

    payload.append("name", formData?.name);
    payload.append("amount", formData?.amount as unknown as string);
    payload.append("occasion_id", formData?.occasion_id);
    payload.append("is_platform_wide", true as unknown as string);
    payload.append("description", formData?.description || "");
    if (Array.isArray(formData?.images)) {
      formData?.images.forEach((file: any, index) => {
        payload.append(`images[${index}]`, file);
      });
    } else if (formData?.image) {
      payload.append("image", formData?.image);
    }

    updateGiftcard(
      { id: formData?.id, data: payload },
      {
        onSuccess: (data) => {
          onClose();
          toast.success(data.message);
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.message || error.message);
          setErrors(error?.response?.data?.errors);
        },
      }
    );
  };

  useEffect(() => {
    if (giftCard) {
      setFormData({
        ...giftCard,
      });
    }
  }, [giftCard]);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    setFormData((prev) => {
      if (!prev) return;
      return {
        ...prev,
        preview: previewUrl,
        images: [file as unknown as string],
      };
    });
  };

  const handleAddSRemovetore = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    let newStorefrontIds = formData?.storefront_id
      ? [...formData?.storefront_id]
      : [];

    if (newStorefrontIds.includes(value)) {
      newStorefrontIds = newStorefrontIds.filter(
        (storeId) => storeId !== value
      );
    } else {
      newStorefrontIds.push(value);
    }
    setFormData((prev) => {
      if (!prev) return;
      return {
        ...prev,
        storefront_id: newStorefrontIds,
      };
    });
  };

  return (
    <div
      className="admin-giftcard-edit-modal"
      style={{ display: isOpen ? "flex" : "none" }}
    >
      <div className="admin-giftcard-edit">
        <FaTimes
          onClick={onClose}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            cursor: "pointer",
          }}
        />
        <div className="admin-giftcard-create__title">
          <span>Edit Gift Card</span>
        </div>
        <div className="admin-giftcard-create__text">Gift card details</div>
        <form className="admin-giftcard-create__form" onSubmit={handleSubmit}>
          <label htmlFor="image">
            {formData?.preview ||
            (formData?.images && formData?.images.length > 0) ? (
              <img
                src={formData.preview || correctImgPath(formData?.images[0])}
                className="admin-giftcard_preview"
              />
            ) : (
              <div className="admin-giftcard-image__field">
                <Icon
                  icon="mdi-light:image"
                  className="admin-giftcard__image-icon"
                />
                <div>Upload image</div>
              </div>
            )}
            <input
              id="image"
              type="file"
              className="admin-giftcard-image__input"
              name="image"
              onChange={handleImage}
            />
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
                value={formData?.name}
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
                  value={formData?.delivery_type}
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
                value={formData?.amount}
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
                  value={formData?.occasion_id || ""}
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
                value={formData?.description}
                onChange={handleChange}
                required
              />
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
              initialState={formData?.is_platform_wide}
              setHasVarieties={(value) =>
                setFormData((prevState) => {
                  if (!prevState) return;
                  return {
                    ...prevState,
                    is_platform_wide: value,
                  };
                })
              }
            />
          </div>

          {!formData?.is_platform_wide && (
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
                  value={
                    formData?.storefront_id ? formData?.storefront_id[0] : ""
                  }
                  onChange={handleAddSRemovetore}
                >
                  <option value=""></option>
                  {storefronts?.data.map((business: any) => (
                    <option key={business.id} value={business.id}>
                      {business.name}
                    </option>
                  ))}
                </select>
              </div>
              {formData?.storefront_id?.map((storeId) => {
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
                        setFormData((prev) => {
                          if (!prev) return;
                          return {
                            ...prev,
                            storefront_id: prev.storefront_id?.filter(
                              (id) => id !== storeId
                            ),
                          };
                        })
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
              Gift card expiry laws vary by country. Be sure to review your
              local regulations before setting an expiration date.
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
                value={formData?.expiration_date}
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
                Save
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditGiftCard;

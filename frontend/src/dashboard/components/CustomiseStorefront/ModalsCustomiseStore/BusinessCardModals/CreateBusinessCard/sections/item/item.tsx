import { useEffect, useState } from "react";
import "./item.css";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { storefrontType } from "@/interfaces/storefront";
import { GetBusinessStorefronts } from "@/store/slices/storefront";
import PremiumAlertModal from "../../../../PremiumAlertModal/PremiumAlertModal";
import {
  AllBusinessCardDataAction,
  openActiveModal,
  selectStoreToCreateCard,
  setActiveModal,
} from "@/store/slices/customisestore";
import PaymentModal from "../../../../PaymentModal/PaymentModal";
import BusinessInfoModal from "../../../BusinessInfoModal/BusinessInfoModal";
import BusinessCardPaymentSuccessful from "../../../../PaymentModal/TransactionSuccessful/TransactionSuccessful";
import CustomiseCardModal from "../../../CustomiseCardModal/CustomiseCardModal";
import FreeBusinessCardAlertModal from "../../../../FreeBusinessCardAlertModal/FreeBusinessCardAlertModal";

interface ItemType {
  switchTab: (text: string) => void;
}

const Item: React.FC<ItemType> = () => {
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState({
    storefront: "",
  });
  const storefront = useAppSelector(
    (store) => store.storefront.storeData.availableStores
  );
  const businessCard = useAppSelector(
    (store) => store.customiseStore.allBusinessCard
  );

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.storefront) {
      return toast.error("Select a store");
    }

    if (businessCard?.data?.length === 0) {
      dispatch({ type: setActiveModal.type, payload: "freeAlertModal" });
    } else {
      dispatch({ type: setActiveModal.type, payload: "premiumAlertModal" });
    }
    dispatch({ type: openActiveModal.type, payload: true });
    const store: undefined | storefrontType = storefront.find(
      (v: storefrontType) => v.slug === formData.storefront
    );
    if (store && typeof store !== "undefined")
      dispatch({
        type: selectStoreToCreateCard.type,
        payload: { store_slug: formData.storefront, store_id: store.id },
      });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  useEffect(() => {
    dispatch(GetBusinessStorefronts());
    dispatch(AllBusinessCardDataAction());
    return () => {};
  }, [dispatch]);

  return (
    <div className="create-business-card__item">
      <div className="create-business-card__item-heading">
        This premium feature allows businesses to personalise their cards with
        logos, contact details, and branding elements, ensuring a professional
        look that reflects their identity{" "}
      </div>
      <form onSubmit={handleSubmit}>
        <div className="create-business-card__item-search">
          <div className="create-business-card__field">
            <label htmlFor="storefront" className="create-business-card__label">
              Select store{" "}
              <span className="create-business-card__input-required">*</span>
            </label>
            <div className="create-business-card__select-wrapper">
              <select
                id="storefront"
                className="create-business-card__input"
                value={formData.storefront}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select store to customise a business card
                </option>
                {storefront?.map((v: storefrontType, index: number) => (
                  <option key={index} value={v.slug}>
                    {v.store_name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="item__actions">
          {!businessCard.loading && (
            <button type="submit" className="create-business-card__item-button">
              Continue
            </button>
          )}
        </div>
      </form>
      <PremiumAlertModal />
      <PaymentModal />
      <BusinessInfoModal />
      <BusinessCardPaymentSuccessful />
      <CustomiseCardModal />
      <FreeBusinessCardAlertModal />
    </div>
  );
};

export default Item;

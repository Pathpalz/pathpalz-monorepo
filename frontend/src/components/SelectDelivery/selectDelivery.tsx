import ShoppingCartItem from "@/components/ShoppingCartItem/shoppingCartItem";
import { CartItem } from "@/interfaces/cart";
import { getToken } from "@/store/helpers/authToken";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import "./selectDelivery.css";

import ChangeAddress from "@/components/ChangeAddress/changeAddress";
import { ShippingAddress } from "@/interfaces/shipping";
import {
  clearSelectedShippingAddress,
  LoadShippingOptions,
  LoadUserShippingAddresses,
  selectedShippingAddress,
} from "@/store/slices/shipping";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect, useState } from "react";
import PaymentMethods from "../PaymentMethods/PaymentMethods";
import ShoppingCartEmpty from "../ShoppingCart/ShoppingCartEmpty/ShoppingCartEmpty";
import { useGetCart } from "@/states/cart";
import { useGetUser } from "@/states/user";

function SelectDelivery({
  current,
}: // setCurrent,
{
  hidecheckout?: boolean;
  hidecheckoutbutton?: boolean;
  current?: {
    your_details: string;
    delivery: string;
    payment: string;
  };
  setCurrent?: React.Dispatch<
    React.SetStateAction<{
      your_details: string;
      delivery: string;
      payment: string;
    }>
  >;
}) {
  const { data: user } = useGetUser();
  const anyUser = useAppSelector((store) => store.userShipping.guestInfo);
  const { data: cart } = useGetCart();
  const shippingStore = useAppSelector((store) => store.userShipping);
  const dispatch = useAppDispatch();
  const [changeAddress, setChangeAddress] = useState<boolean>(false);

  // const [selectedOption, setSelectedOption] = useState<ShippingOption | null>(
  //   null
  // );

  // const handleOptionChange = (option: ShippingOption) => {
  //   setSelectedOption(option);
  //   dispatch(SelectShipping(option));
  // };
  useEffect(() => {
    dispatch(LoadShippingOptions());
    if (getToken("authToken")) dispatch(LoadUserShippingAddresses());
    return () => {};
  }, [dispatch]);

  useEffect(() => {
    dispatch({
      type: selectedShippingAddress.type,
      payload: 0,
    });
  }, [shippingStore.shippingAddresses]);

  const handleAddressOptionChange = (
    v: React.ChangeEvent<HTMLSelectElement>
  ) => {
    if (!v.target.value) return dispatch(clearSelectedShippingAddress());
    dispatch({
      type: selectedShippingAddress.type,
      payload: v.target.value,
    });
  };

  return (
    <div className="select-delivery">
      {!changeAddress && (
        <>
          <div
            className={`select-delivery__header ${
              current?.payment === "ongoing"
                ? "hide_payment_methods_on_mobile"
                : ""
            }`}
          >
            <div className="select-delivery__header-title">Confirm & Pay</div>
            <div className="select-delivery__header-label">Delivery to</div>
          </div>
          <div
            className={`select-delivery__address select-delivery__address ${
              current?.payment === "ongoing"
                ? "hide_payment_methods_on_mobile"
                : ""
            }`}
          >
            <div className={`select-delivery__address-name`}>
              {getToken("authToken")
                ? user?.first_name + " " + user?.last_name
                : anyUser?.first_name + " " + anyUser?.last_name}
            </div>
            <div className="select-delivery__address-details">
              {shippingStore.selectedShippingAddress?.address_line1 ? (
                shippingStore.selectedShippingAddress?.address_line1 +
                ", " +
                shippingStore.selectedShippingAddress?.city +
                ", " +
                shippingStore.selectedShippingAddress?.country
              ) : (
                <div className="select-delivery__no-address-details">
                  Select a shipping address
                </div>
              )}
            </div>
            {current?.payment !== "ongoing" && (
              <div className="select-delivery__address-change">
                <div
                  onClick={() => {
                    setChangeAddress(true);
                  }}
                  className="select-delivery__add-new-address"
                >
                  <Icon
                    icon="gridicons:add"
                    className="select-delivery__add-new-address--icon"
                  />
                  <span>Add new address</span>
                </div>
                <div>
                  <select name="" id="" onChange={handleAddressOptionChange}>
                    <option value="">Choose Address</option>
                    {shippingStore.shippingAddresses.data?.data.map(
                      (shipping: ShippingAddress, index) => {
                        return (
                          <option
                            value={index}
                            key={index}
                            selected={shipping.is_default}
                          >{`${shipping?.address_line1}, ${shipping?.city}, ${shipping?.state} ${shipping?.country}`}</option>
                        );
                      }
                    )}
                  </select>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {changeAddress ? (
        <ChangeAddress toggleSetAddress={setChangeAddress} />
      ) : (
        <>
          <div className="select-delivery__cart-items">
            {current?.delivery !== "done" &&
              (cart?.items && cart?.items?.length > 0 ? (
                cart.items.map((v: CartItem, index: number) => {
                  // if (!selectedRows.includes(v.id)) return;
                  return (
                    <ShoppingCartItem
                      key={index}
                      item={v}
                      slug={cart.slug}
                      total_price={cart.total_price}
                      discount_code_id={cart.discount_code_id || ""}
                      hideinCreDecreBtn={true}
                    />
                  );
                })
              ) : (
                <ShoppingCartEmpty />
              ))}
          </div>
          {current?.payment === "ongoing" && (
            <div className="select-delivery__payment-checkout">
              <PaymentMethods paymentType="product-order" />
            </div>
          )}
          {/* {current?.delivery === "ongoing" &&
            (shippingStore?.shippingOptions?.data?.data.length > 0 ? (
              shippingStore?.shippingOptions?.data?.data
                .filter(
                  (v: ShippingOption) =>
                    v?.currency == cart.cart?.items[0]?.currency
                )
                .map((v: ShippingOption, index: number) => {
                  return (
                    <div
                      key={index}
                      className="select-delivery__delivery-options"
                    >
                      <input
                        type="radio"
                        className="select-delivery__checkbox"
                        name="shippingOption"
                        id={`option-${index}`}
                        value={v.name}
                        checked={selectedOption?.name === v.name}
                        onChange={() => handleOptionChange(v)}
                      />
                      <span className="select-delivery__option-label">
                        {v.currency &&
                          getCurrencySymbolByCountryCode(v.currency)}
                        {MoneyFormat(v.price) || ""} {v.name}:
                      </span>
                      <span className="select-delivery__option-date">
                        {" "}
                        {v.description} (delivered within{" "}
                        {v.estimated_delivery_time} days)
                      </span>
                    </div>
                  );
                })
            ) : (
              <div className="none-found">
                You can't proceed, No shipping Method available
              </div>
            ))} */}
        </>
      )}
    </div>
  );
}

export default SelectDelivery;

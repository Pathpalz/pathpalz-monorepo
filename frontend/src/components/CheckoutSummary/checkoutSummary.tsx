import { decodedAuthToken, getToken } from "@/store/helpers/authToken";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  ApplyGiftCardToOrder,
  RefreshCheckoutOrder,
  resetCheckoutOrderReloader,
  resetCreateOrder,
} from "@/store/slices/order";
import { clearShppingMethod } from "@/store/slices/shipping";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { Icon } from "@iconify/react/dist/iconify.js";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { DotLoader } from "react-spinners";
import AsyncButton from "../AsyncButton/AsyncButton";
import "./checkoutSummary.css";
import { useGetCart } from "@/states/cart";
import { useMakeOrder } from "@/states/order";
import { IOrder } from "@/types/order";

function CheckoutSummary({
  hidecheckoutbutton,
  current,
  setCurrent,
}: {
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
  const { data: cart, isLoading } = useGetCart();
  const { mutate: makeNewOrder, isPending } = useMakeOrder();
  const shippingStore = useAppSelector((store) => store.userShipping);
  const selectedRows = useAppSelector((store) => store.cart.selectedRows);
  const orderStore = useAppSelector((store) => store.userOrder);
  const [giftcardCode, setGiftcardcode] = useState("");

  const [order, setOrder] = useState<IOrder | null>(null);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const ProceedToCheckout = () => {
    if (
      decodedAuthToken()?.usertype &&
      decodedAuthToken()?.usertype !== "user"
    ) {
      return toast.error("To proceed, switch to your user acccount");
    }
    if (selectedRows.length <= 0) {
      return toast.error("Select at least one item to checkout");
    }
    navigate("/checkout");
  };
  const ProceedToPayment = () => {
    if (cart?.items.length === 0) {
      return toast.error("No item in cart");
    }
    if (!shippingStore?.selectedShippingAddress?.address_line1) {
      return toast.error("Select a shipping address");
    }

    if (
      decodedAuthToken()?.usertype &&
      decodedAuthToken()?.usertype !== "user"
    ) {
      return toast.error("To proceed, switch to your user acccount");
    }

    const newOrder = getToken("authToken")
      ? {
          total_price: cart?.total_price,
          status: "processing",
          shipping_option: shippingStore.selectedShippingMethod.slug,
          shipping_address: shippingStore.selectedShippingAddress.slug,
          cart: cart?.slug,
          // items: cart?.items
          //   .filter((item) => selectedRows.includes(item.id))
          //   .map((item) => ({
          //     product_id: item.product_id,
          //     quantity: item.quantity, // fixed typo
          //   })),
        }
      : {
          shipping_option: shippingStore.selectedShippingMethod.slug,
          cart: cart?.slug,
          // items: cart?.items
          //   .filter((item) => selectedRows.includes(item.id))
          //   .map((item) => ({
          //     product_id: item.product_id,
          //     quantity: item.quantity, // fixed typo
          //   })),
          session_id: cart?.session_id,
          shipping_address: shippingStore.selectedShippingAddress,
          user_details: shippingStore.guestInfo,
        };
    makeNewOrder(newOrder, {
      onSuccess: (data) => {
        if (setCurrent) {
          setCurrent(() => {
            return {
              your_details: "done",
              delivery: "done",
              payment: "ongoing",
            };
          });
        }
        setOrder(data);
        dispatch(clearShppingMethod());
        dispatch({ type: resetCreateOrder.type });
      },
    });
  };
  const ApplyGiftcard = () => {
    const orderSlug = order?.slug;
    if (!orderSlug) return toast.error("No order found");
    const email = shippingStore.guestInfo.email;
    if (getToken("authToken")) {
      dispatch(ApplyGiftCardToOrder(undefined, orderSlug));
    } else {
      if (!giftcardCode) return toast.error("Enter gift-card code");
      dispatch(ApplyGiftCardToOrder({ email, code: giftcardCode }, orderSlug));
    }
  };

  useEffect(() => {
    if (orderStore.applyGiftcardToOrder.canReloadOrder) {
      const orderSlug = order?.slug;
      if (!orderSlug) {
        toast.error("No order found");
        return;
      }
      dispatch(RefreshCheckoutOrder(orderSlug));
      dispatch({ type: resetCheckoutOrderReloader.type });
    }
  }, [orderStore.applyGiftcardToOrder.canReloadOrder]);

  return (
    <div className="checkout-summary">
      <div className="checkout-summary__title">Summary</div>
      {current?.payment === "ongoing" ? (
        <>
          <div className="checkout-summary__section">
            <div className="checkout-summary__row">
              <div className="checkout-summary__label">Subtotal</div>
              <div className="checkout-summary__amount">
                {getCurrencySymbolByCountryCode(order?.currency)}
                {MoneyFormat(order?.sub_total as string | number)}
              </div>
            </div>
            <div className="checkout-summary__item-count">
              {`${order?.items?.length} items`}
            </div>
          </div>
          <div className="checkout-summary__row">
            <div className="checkout-summary__label">VAT</div>
            <div className="checkout-summary__amount">
              {getCurrencySymbolByCountryCode(order?.currency)}
              {MoneyFormat(order?.vat_amount as string | number)}
            </div>
          </div>
          <div className="checkout-summary__section">
            <div className="checkout-summary__row">
              <div className="checkout-summary__label">Delivery</div>
              {current.payment === "ongoing" ? (
                <div className="checkout-summary__amount checkout-summary__amount--free">
                  {hidecheckoutbutton &&
                    `${
                      shippingStore.selectedShippingMethod.currency &&
                      getCurrencySymbolByCountryCode(order?.currency)
                    }${MoneyFormat(order?.shipping_cost as string | number)}`}
                </div>
              ) : (
                <div className="checkout-summary__amount checkout-summary__amount--free">
                  {hidecheckoutbutton &&
                    `${
                      shippingStore.selectedShippingMethod.currency &&
                      getCurrencySymbolByCountryCode(
                        shippingStore.selectedShippingMethod.currency
                      )
                    }${MoneyFormat(
                      shippingStore.selectedShippingMethod.price
                    )}`}
                </div>
              )}
            </div>

            <div className="checkout-summary__delivery-info">
              Final cost confirmed at checkout
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="checkout-summary__section">
            <div className="checkout-summary__row">
              <div className="checkout-summary__label">Subtotal</div>
              <div className="checkout-summary__amount">
                {getCurrencySymbolByCountryCode(cart?.items[0]?.currency)}
                {MoneyFormat(cart?.total_price || 0)}
              </div>
            </div>

            <div className="checkout-summary__item-count">
              {`${cart?.items?.length} items`}
            </div>
            <div className="checkout-summary__row">
              <div className="checkout-summary__label">VAT</div>
              <div className="checkout-summary__amount">
                {getCurrencySymbolByCountryCode(cart?.items[0]?.currency)}
                {MoneyFormat(cart?.vat || 0)}
              </div>
            </div>
          </div>
          {
            <div className="checkout-summary__section">
              <div className="checkout-summary__row">
                <div className="checkout-summary__label">Delivery</div>
                <div className="checkout-summary__amount checkout-summary__amount--free">
                  {hidecheckoutbutton &&
                    `${
                      shippingStore.selectedShippingMethod.currency &&
                      getCurrencySymbolByCountryCode(
                        shippingStore.selectedShippingMethod.currency
                      )
                    }${MoneyFormat(
                      shippingStore.selectedShippingMethod.price
                    )}`}
                </div>
              </div>
              <div className="checkout-summary__delivery-info">
                Final cost confirmed at checkout
              </div>
            </div>
          }
        </>
      )}
      {current?.payment === "ongoing" && (
        <div className="checkout-summary__gift-card-section">
          {!getToken("authToken") ? (
            <>
              <div className="checkout-summary__gift-card-title checkout-summary__label">
                Apply Gift Card
              </div>
              <div className="checkout-summary__gift-card-input-form">
                <input
                  type="text"
                  name=""
                  value={giftcardCode}
                  onChange={(e) => setGiftcardcode(e.target.value)}
                  className="checkout-summary__gift-card-input-field"
                  placeholder="Enter Gift Code"
                  id=""
                />

                {orderStore.applyGiftcardToOrder.loading ? (
                  <div className="site-loading">
                    <DotLoader size={30} color="var(--mid_dark-gray)" />
                  </div>
                ) : (
                  <button
                    onClick={ApplyGiftcard}
                    className="checkout-summary__gift-card-input-button "
                  >
                    Apply
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="checkout-summary__gift-card-input-form">
              <AsyncButton
                isLoading={orderStore.applyGiftcardToOrder.loading}
                label="Apply Gift-card"
              >
                <button
                  onClick={ApplyGiftcard}
                  className="checkout-summary__gift-card-input-button "
                ></button>
              </AsyncButton>
            </div>
          )}
        </div>
      )}
      <div className="checkout-summary__section">
        <div className="checkout-summary__row">
          <div className="checkout-summary__label checkout-summary__label--total">
            Total
          </div>
          {current?.payment === "ongoing" ? (
            <div className="checkout-summary__amount checkout-summary__label--total">
              {getCurrencySymbolByCountryCode(order?.currency)}
              {MoneyFormat(
                Number(order?.total_price) + Number(order?.vat_amount)
              )}
            </div>
          ) : (
            <div className="checkout-summary__amount checkout-summary__label--total">
              {getCurrencySymbolByCountryCode(cart?.items[0]?.currency)}
              {MoneyFormat(
                Number(cart?.total_price) +
                  Number(shippingStore.selectedShippingMethod.price) +
                  Number(cart?.vat)
              )}
            </div>
          )}
        </div>
      </div>
      {!hidecheckoutbutton && (
        <AsyncButton isLoading={isLoading} label="Proceed to Checkout">
          <div
            className="checkout-summary__cta"
            onClick={ProceedToCheckout}
          ></div>
        </AsyncButton>
      )}

      {current?.delivery === "ongoing" && (
        <AsyncButton isLoading={isPending} label={"Checkout"}>
          <div
            className="checkout-summary__cta"
            style={{ color: "var(--white)" }}
            onClick={ProceedToPayment}
          ></div>
        </AsyncButton>
      )}
      {current && <PayWithInfo current={current} />}
    </div>
  );
}

const PayWithInfo = ({
  current,
}: {
  current: {
    your_details: string;
    delivery: string;
    payment: string;
  };
}) => (
  <div
    className={`${
      current?.payment === "ongoing" ? "hide_payment_methods_on_mobile" : ""
    }`}
  >
    <div className="checkout-summary__payment-methods-title">Pay with</div>
    <div className="checkout-summary__payment-methods">
      <span className="checkout-summary__payment-method">
        <Icon icon="logos:mastercard" />
      </span>
      <span className="checkout-summary__payment-method">
        <Icon icon="logos:apple-pay" />
      </span>
      <span className="checkout-summary__payment-method">
        <Icon icon="logos:google-pay" />
      </span>
      <span className="checkout-summary__payment-method checkout-summary__payment-method--amex">
        <Icon icon="cib:american-express" style={{ color: "blue" }} />
      </span>
      <span className="checkout-summary__payment-method">
        <Icon icon="logos:visaelectron" />
      </span>
    </div>
    <div className="checkout-summary__disclaimer">
      The price and availability of items at Martzync.com are subject to change.
      The shopping basket is a temporary place to store a list of your items and
      reflects each item's most recent price. Do you have a gift card or
      promotional code? We'll ask you to enter your claim code when it's time to
      pay.
    </div>
  </div>
);
export default CheckoutSummary;

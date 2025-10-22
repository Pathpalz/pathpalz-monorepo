import { paymentOption } from "@/interfaces/payment";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  LoadPaymentOptions,
  Pay,
  PayForBusinessCard,
} from "@/store/slices/payment";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./PaymentMethods.css";
import toast from "react-hot-toast";

import AsyncButton from "../AsyncButton/AsyncButton";
import { useSetting } from "@/states/setting";
import { useGetPaymentOptions } from "@/states/payment";
import { useOrder } from "@/states/order";
interface PaymentMethodsType {
  paymentType?: string;
  param?: string | number;
}
function PaymentMethods({ paymentType }: PaymentMethodsType) {
  const currentOrderSlug = useOrder((state) => state.currentOrderSlug);
  const dispatch = useAppDispatch();
  const location = useLocation();
  const [gateway, setGateway] = useState("");
  const [recommendedMethod, setRecommendedMethod] = useState("");
  const paymentStore = useAppSelector((store) => store.payment);
  const businessCardStore = useAppSelector(
    (store) => store.customiseStore.businessCard
  );

  const InitiatePayment = () => {
    if (!gateway) return toast.error("Please choose a payment method");
    console.log("clicked", paymentType);
    if (paymentType === "business-card") {
      if (businessCardStore.store_id === null)
        return toast.error("Store_id is missing, try again");
      dispatch(
        PayForBusinessCard({
          storeId: businessCardStore.store_id,
          paymentOption: gateway,
        })
      );
    } else if (paymentType === "product-order") {
      if (!currentOrderSlug) return toast.error("No order selected");
      dispatch(Pay({ paymentOption: gateway, orderSlug: currentOrderSlug }));
    }
  };
  useEffect(() => {
    dispatch(LoadPaymentOptions());
    return () => {};
  }, [location.search, dispatch]);

  return (
    <div className="payment-methods">
      <h2 className="payment-methods__header">Choose Payment Method</h2>
      <PaymentGateways
        selectedGateway={gateway}
        selectGateway={setGateway}
        recommendedMethod={recommendedMethod}
        setRecommendedMethod={setRecommendedMethod}
      />

      <AsyncButton isLoading={paymentStore.pay.loading} label="Pay Now">
        <button
          className="payment-methods--btn"
          onClick={InitiatePayment}
        ></button>
      </AsyncButton>
    </div>
  );
}

export default PaymentMethods;

const PaymentGateways = ({
  selectGateway,
  selectedGateway,
  setRecommendedMethod,
  recommendedMethod,
}: {
  selectGateway: (gateway: string) => void;
  setRecommendedMethod: (gateway: string) => void;
  selectedGateway: string;
  recommendedMethod: string;
}) => {
  const { data: paymentOptions, isLoading } = useGetPaymentOptions();
  const country = useSetting((state) => state.country);

  function loadPaymentOptions() {
    const paystackCountries = ["NG", "ZA", "KE", "EG", "GH", "UG"];

    console.log("country", country, paymentOptions);

    if (country.code && paystackCountries.includes(country.code)) {
      setRecommendedMethod("paystack");
    } else {
      setRecommendedMethod("stripe");
    }
  }

  useEffect(() => {
    loadPaymentOptions();
  }, [paymentOptions]);

  if (isLoading) {
    return <div className="payment-methods__types">Loading..</div>;
  }
  return (
    <div className="payment-methods__types">
      {recommendedMethod &&
        paymentOptions?.data
          .filter(
            (data: paymentOption) =>
              data.name.toLowerCase() === recommendedMethod.toLowerCase()
          )
          .map((data: paymentOption) => {
            if (data.name.toLowerCase() === "stripe") {
              return (
                <div
                  className={`payment-methods__type ${
                    data.slug === selectedGateway
                      ? "payment-methods__type--active"
                      : ""
                  }`}
                  key={data.name}
                  onClick={() => selectGateway(data.slug)}
                >
                  Stripe
                </div>
              );
            } else if (data.name.toLowerCase() === "paystack") {
              return (
                <div
                  className={`payment-methods__type ${
                    data.slug === selectedGateway
                      ? "payment-methods__type--active"
                      : ""
                  }`}
                  key={data.name}
                  onClick={() => selectGateway(data.slug)}
                >
                  Paystack
                </div>
              );
            } else {
              return (
                <div className="not-available">No payment method available</div>
              );
            }
          })}
    </div>
  );
};

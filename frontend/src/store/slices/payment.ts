import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../api";
import {
  appBusinessService,
  appService,
  appUserService,
} from "@/services/axios";
import { AppDispatch, RootState } from "../configureStore";
import generateQueryString from "@/utils/stringifyQueryParams";
import { getToken } from "../helpers/authToken";
import { OrdersType, OrderUserType } from "@/interfaces/order";
import { loadSingleGiftCardTransactionSuccessful } from "./giftcard";
import { BusinessCardType } from "@/interfaces/businessCard";
import toast from "react-hot-toast";
const origin = window.location.origin;
const initialState = {
  paymentOptions: {
    data: {
      current_page: 1,
      data: [],

      first_page_url: "",
      from: 1,
      last_page: 1,
      last_page_url: "",
      links: [
        {
          url: null,
          label: "&laquo; Previous",
          active: false,
        },
        {
          url: "",
          label: "1",
          active: true,
        },
        {
          url: null,
          label: "Next &raquo;",
          active: false,
        },
      ],
      next_page_url: null,
      path: "",
      per_page: 30,
      prev_page_url: null,
      to: 1,
      total: 0,
    },

    loading: false,
  },
  singlePaymentOptions: {
    data: {},
    errors: {},
    loading: false,
  },
  pay: {
    checkout_url: "",
    errors: {},
    loading: false,
  },
  singleTransactionReference: {
    loading: true,
    data: {} as OrdersType,
    message: "",
  },
  singleBusinessCardTransactionReference: {
    loading: true,
    data: {} as BusinessCardType,
    message: "",
  },
};
const Payment_Slice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    initiatePaymentOptions: (store) => {
      store.paymentOptions.loading = true;
    },
    loadPaymentOptionsSuccessful: (store, action) => {
      store.paymentOptions.data = action.payload;
      store.paymentOptions.loading = false;
    },
    loadPaymentOptionsFailed: (store) => {
      store.paymentOptions.loading = false;
    },
    initiateSingleTransactionReferences: (store) => {
      store.singleTransactionReference.loading = true;
      store.singleTransactionReference.message = "";
    },
    loadSingleTransactionReferenceSuccessful: (store, action) => {
      store.singleTransactionReference.data = action.payload.data.order;
      store.singleTransactionReference.message = action.payload?.message;
      store.singleTransactionReference.loading = false;
    },
    loadSingleTransactionReferenceFailed: (store) => {
      store.singleTransactionReference.loading = false;
    },
    initiateSingleBusinessCardTransactionReference: (store) => {
      store.singleBusinessCardTransactionReference.loading = true;
      store.singleBusinessCardTransactionReference.message = "";
    },
    loadSingleBusinessCardTransactionReferenceSuccessful: (store, action) => {
      store.singleBusinessCardTransactionReference.data = action.payload.data;
      store.singleBusinessCardTransactionReference.message =
        action.payload?.message;
      store.singleBusinessCardTransactionReference.loading = false;
    },
    loadSingleBusinessCardTransactionReferenceFailed: (store) => {
      store.singleBusinessCardTransactionReference.loading = false;
    },
    initiateSinglePaymentOptions: (store) => {
      store.singlePaymentOptions.loading = true;
    },
    loadSinglePaymentOptionsSuccessful: (store, action) => {
      store.singlePaymentOptions.data = action.payload;
      store.singlePaymentOptions.loading = false;
    },
    loadSinglePaymentOptionsFailed: (store, action) => {
      store.singlePaymentOptions.loading = false;
      store.singlePaymentOptions.errors = action.payload;
    },
    initiateGatewayPayment: (store) => {
      store.pay.loading = true;
    },
    gatewayPaymentSuccessful: (store, action) => {
      // const width = 500;
      // const height = 700;
      // // const left = window.screen.width / 2 - width / 2;
      // // const top = window.screen.height / 2 - height / 2;
      store.pay.loading = false;
      if (!action.payload?.checkout_url) {
        toast.error("Checkout link is missing");
      } else {
        window.location.replace(action.payload.checkout_url);
      }
      // store.pay.checkout_url = action.payload?.checkout_url;
    },
    gatewayPaymentFailed: (store, action) => {
      store.pay.loading = false;
      store.pay.errors = action.payload;
    },
  },
});

export const PaymentReducer = Payment_Slice.reducer;
export const {
  loadPaymentOptionsFailed,
  loadPaymentOptionsSuccessful,
  initiatePaymentOptions,
  initiateSinglePaymentOptions,
  loadSinglePaymentOptionsFailed,
  loadSinglePaymentOptionsSuccessful,
  initiateGatewayPayment,
  gatewayPaymentFailed,
  gatewayPaymentSuccessful,
  initiateSingleTransactionReferences,
  loadSingleTransactionReferenceFailed,
  loadSingleTransactionReferenceSuccessful,
  initiateSingleBusinessCardTransactionReference,
  loadSingleBusinessCardTransactionReferenceFailed,
  loadSingleBusinessCardTransactionReferenceSuccessful,
} = Payment_Slice.actions;

export const LoadPaymentOptions = () => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appService,
      subUrl: `api/payment-gateway-options`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiatePaymentOptions.type,
      onSuccess: loadPaymentOptionsSuccessful.type,
      onError: loadPaymentOptionsFailed.type,
    })
  );
};
export const LoadSinglePaymentOptions =
  (paymentOption: string) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appService,
        subUrl: `api/payment-gateway-options/${paymentOption}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiatePaymentOptions.type,
        onSuccess: loadPaymentOptionsSuccessful.type,
        onError: loadPaymentOptionsFailed.type,
      })
    );
  };
export const LoadOrderTransaction =
  (orderSlug: string, paymentRef: string) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `/orders/${orderSlug}/checkout/payment/${paymentRef}/status`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateSingleTransactionReferences.type,
        onSuccess: loadSingleTransactionReferenceSuccessful.type,
        onError: loadSingleTransactionReferenceFailed.type,
      })
    );
  };
export const LoadBusinessCardTransaction =
  (storeId: string, paymentRef: string) => (dispatch: AppDispatch) => {
    // {{base_url}}/business/business-cards/3/checkout/payment/TVKZU7UAQOF0S3LZ/status
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `business-cards/${storeId}/checkout/payment/${paymentRef}/status`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateSingleBusinessCardTransactionReference.type,
        onSuccess: loadSingleBusinessCardTransactionReferenceSuccessful.type,
        onError: loadSingleBusinessCardTransactionReferenceFailed.type,
      })
    );
  };

export const Pay =
  ({
    orderSlug,
    paymentOption,
  }: {
    orderSlug: string;
    paymentOption: string;
  }) =>
  (dispatch: AppDispatch, getState: any) => {
    const email = (getState() as RootState).userShipping.guestInfo?.email;
    const queryParams: Record<string, string | number> = {
      payment_option: paymentOption,
      cancel_url: `${origin}/payment?transaction=failed&orderSlug=${orderSlug}`,

      success_url: `${origin}/payment?transaction=successful&orderSlug=${orderSlug}`,
    };
    if (!getToken("authToken")) queryParams.email = email;
    const queryString = generateQueryString(queryParams);
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `orders/${orderSlug}/pay?${queryString}`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGatewayPayment.type,
        onSuccess: gatewayPaymentSuccessful.type,
        onError: gatewayPaymentFailed.type,
      })
    );
  };
export const PayForBusinessCard =
  ({
    storeId,
    paymentOption,
  }: {
    storeId: string | number;
    paymentOption: string;
  }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, string | number> = {
      payment_option: paymentOption,
      cancel_url: `${origin}/payment?transaction=failed`,
      success_url: `${origin}/payment/business-card/success?storeId=${storeId}`,
    };
    const queryString = generateQueryString(queryParams);
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `business-cards/pay/${storeId}?${queryString}`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGatewayPayment.type,
        onSuccess: gatewayPaymentSuccessful.type,
        onError: gatewayPaymentFailed.type,
      })
    );
  };

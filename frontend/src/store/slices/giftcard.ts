import { CreateGiftCardType } from "@/interfaces/giftcard";
import { appService, appUserService } from "@/services/axios";
import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../api";
import { AppDispatch } from "../configureStore";
import { getToken } from "../helpers/authToken";
import { ScrollToPageTop } from "@/utils/scrollToTop";
import generateQueryString from "@/utils/stringifyQueryParams";

const initialState = {
  createGiftCard: {
    loading: false,
    errors: {
      name: [],
      amount: [],
      is_platform_wide: [],
      storefront_id: [],
      expiration_date: [],
    },
  },
  stats: {
    balance: "",
    upcoming_expirations: [
      {
        id: "",
        expiration_date: "",
        gift_card_users: [],
      },
    ],
  },
  activites: {
    loading: false,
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
  },
  giftcards: {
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
  singleGiftCard: {
    data: {},
    loading: false,
    error: {},
  },
  redeemGiftcard: {
    loading: false,
    error: {},
  },
  claimGiftcard: {
    loading: false,
    error: {},
  },
  purchaseGiftcards: {
    data: {
      redirect_to_cart: false,
      redirect_to_checkout: false,
    },
    loading: false,
    error: {},
  },
};
const GiftCard_slice = createSlice({
  name: "GiftCards",
  initialState,
  reducers: {
    initiateCreateGiftCard: (store) => {
      store.createGiftCard.loading = true;
      store.createGiftCard.errors = {
        name: [],
        amount: [],
        is_platform_wide: [],
        storefront_id: [],
        expiration_date: [],
      };
    },
    createGiftCardSuccessful: (store) => {
      store.createGiftCard.loading = false;
    },
    createGiftCardFailed: (store, action) => {
      store.createGiftCard.loading = false;
      store.createGiftCard.errors = action.payload?.errors;
    },
    initiateLoadGiftCardTransaction: (store) => {
      store.giftcards.loading = true;
    },
    loadGiftCardTransactionSuccessful: (store, action) => {
      store.giftcards.loading = false;
      // ScrollToPageTop();

      store.giftcards.data = action.payload;
    },
    loadGiftCardByPriceSuccessful: (store, action) => {
      store.giftcards.loading = false;

      store.giftcards.data.data = action.payload.data;
      ScrollToPageTop();
    },
    loadGiftCardTransactionFailed: (store) => {
      store.giftcards.loading = false;
    },
    initiateRedeemGiftCard: (store) => {
      store.redeemGiftcard.loading = true;
    },
    redeemGiftCardSuccessful: (store) => {
      store.redeemGiftcard.loading = false;
    },
    redeemGiftCardFailed: (store) => {
      store.redeemGiftcard.loading = false;
    },
    initiateClaimGiftCard: (store) => {
      store.claimGiftcard.loading = true;
    },
    claimGiftCardSuccessful: (store) => {
      store.claimGiftcard.loading = false;
    },
    claimGiftCardFailed: (store) => {
      store.claimGiftcard.loading = false;
    },
    initiateLoadGiftCardActivites: (store) => {
      store.activites.loading = true;
    },
    loadGiftCardActivitesSuccessful: (store, action) => {
      store.activites.loading = false;

      store.activites.data = action.payload;
    },
    loadGiftCardActivitesFailed: (store) => {
      store.activites.loading = false;
    },
    initiatePurchaseGiftcard: (store) => {
      store.purchaseGiftcards.loading = true;
    },
    purchaseGiftcardSuccessful: (store, action) => {
      store.purchaseGiftcards.loading = false;
      if (action.payload.redirect_to_cart) {
        store.purchaseGiftcards.data.redirect_to_cart = true;
        store.purchaseGiftcards.data.redirect_to_checkout = false;
      } else {
        store.purchaseGiftcards.data.redirect_to_cart = false;
        store.purchaseGiftcards.data.redirect_to_checkout = true;
      }
    },
    resetRedirectToCartGiftcardPurchase: (store) => {
      store.purchaseGiftcards.data.redirect_to_cart = false;
    },

    resetRedirectToCheckouttGiftcardPurchase: (store) => {
      store.purchaseGiftcards.data.redirect_to_checkout = false;
    },
    purchaseGiftcardFailed: (store) => {
      store.purchaseGiftcards.loading = false;
    },
    LoadGiftCardStats: (store, action) => {
      store.stats = action.payload;
    },
    initiateLoadSingleGiftCardTransaction: (store) => {
      store.singleGiftCard.loading = true;
    },
    loadSingleGiftCardTransactionSuccessful: (store, action) => {
      store.singleGiftCard.loading = false;

      store.singleGiftCard.data = action.payload;
    },
    loadSingleGiftCardTransactionFailed: (store) => {
      store.giftcards.loading = false;
    },
  },
});
export const GiftCardReducer = GiftCard_slice.reducer;
export const {
  initiateCreateGiftCard,
  createGiftCardFailed,
  createGiftCardSuccessful,
  initiateLoadGiftCardTransaction,
  loadGiftCardTransactionFailed,
  loadGiftCardTransactionSuccessful,
  loadGiftCardByPriceSuccessful,
  LoadGiftCardStats,
  initiateLoadSingleGiftCardTransaction,
  loadSingleGiftCardTransactionFailed,
  loadSingleGiftCardTransactionSuccessful,
  initiatePurchaseGiftcard,
  purchaseGiftcardFailed,
  purchaseGiftcardSuccessful,
  resetRedirectToCartGiftcardPurchase,
  resetRedirectToCheckouttGiftcardPurchase,
  initiateLoadGiftCardActivites,
  loadGiftCardActivitesFailed,
  loadGiftCardActivitesSuccessful,
  initiateRedeemGiftCard,
  redeemGiftCardFailed,
  redeemGiftCardSuccessful,
  initiateClaimGiftCard,
  claimGiftCardFailed,
  claimGiftCardSuccessful,
} = GiftCard_slice.actions;

export const createGiftCards =
  (data: CreateGiftCardType) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appService,
        subUrl: `api/gift-cards/create-cards`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateCreateGiftCard.type,
        onSuccess: createGiftCardSuccessful.type,
        onError: createGiftCardFailed.type,
        values: { ...data, bearerToken: getToken("authToken") },
      })
    );
  };

export const FilterGiftcardByPrice =
  ({
    per_page = 100,
    status,
    page,
    max,
    min,
  }: {
    min?: number;
    max?: number | null;
    per_page?: number;
    status?: string;
    page?: string | number;
  }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, string | number> = { per_page };
    if (status) queryParams.status = status;
    if (page) queryParams.page = page;
    if (min) queryParams.min = min;
    if (max) queryParams.max = max;

    const queryString = generateQueryString(queryParams);
    dispatch(
      apiCallBegan({
        base_url: appService,
        subUrl: `api/gift-cards/by-price?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateLoadGiftCardTransaction.type,
        onSuccess: loadGiftCardByPriceSuccessful.type,
        onError: loadGiftCardTransactionFailed.type,
      })
    );
  };
export const FilterGiftcardByOccasion =
  ({
    per_page = 100,
    status,
    page,
    occasion,
  }: {
    per_page?: number;
    status?: string;
    occasion?: string;
    page?: string | number;
  }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, string | number> = { per_page };
    if (occasion) queryParams.occasion = occasion;
    if (page) queryParams.page = page;
    if (status) queryParams.status = status;

    const queryString = generateQueryString(queryParams);

    dispatch(
      apiCallBegan({
        base_url: appService,
        subUrl: `api/gift-cards/by-occasion?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateLoadGiftCardTransaction.type,
        onSuccess: loadGiftCardByPriceSuccessful.type,
        onError: loadGiftCardTransactionFailed.type,
      })
    );
  };
export const LoadGiftCardStatistics = () => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appUserService(),
      subUrl: `gift-cards/get-stats`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onSuccess: LoadGiftCardStats.type,
    })
  );
};
export const LoadGiftCardActivities =
  ({
    per_page = 10,
    page,
  }: {
    per_page?: number;

    page?: string | number;
  }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, string | number> = { per_page };
    if (page) queryParams.page = page;
    const queryString = generateQueryString(queryParams);
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `gift-cards/get-activities?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateLoadGiftCardActivites.type,
        onSuccess: loadGiftCardActivitesSuccessful.type,
        onError: loadGiftCardActivitesFailed.type,
      })
    );
  };

export const RedeemGiftCardAction =
  (giftCardCode: number | string) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `gift-cards/${giftCardCode}/redeem`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateRedeemGiftCard.type,
        onSuccess: redeemGiftCardSuccessful.type,
        onError: redeemGiftCardFailed.type,
      })
    );
  };
export const ClaimGiftCardAction =
  (giftCardCode: number | string) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `gift-cards/${giftCardCode}/claim`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateClaimGiftCard.type,
        onSuccess: claimGiftCardSuccessful.type,
        onError: claimGiftCardFailed.type,
      })
    );
  };

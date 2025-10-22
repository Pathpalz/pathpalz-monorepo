import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../../api";
import { appAdminService, appService } from "@/services/axios";
import { getToken } from "../../helpers/authToken";
import { AppDispatch } from "../../configureStore";
import { occasionType } from "@/interfaces/giftcard";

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
  storeNewGiftCard: {},
  Occasions: {
    loading: false,
    data: [] as occasionType[],
    errors: {},
  },
  stats: {
    total_value: null,
    total_cards: 0,
    total_balance: 0,
  },
  transactions: {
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
};
const GiftCard_slice = createSlice({
  name: "GiftCards",
  initialState,
  reducers: {
    initiateCreateGiftCard: (store) => {
      store.createGiftCard.loading = true;
      store.createGiftCard.errors = initialState.createGiftCard.errors;
    },
    createGiftCardSuccessful: (store) => {
      store.createGiftCard.loading = false;
    },
    createGiftCardFailed: (store, action) => {
      store.createGiftCard.loading = false;
      store.createGiftCard.errors = action.payload?.errors;
    },
    initiateLoadOccasion: (store) => {
      store.Occasions.loading = true;
      store.Occasions.errors = {};
    },
    loadOccasionSuccessful: (store, action) => {
      store.Occasions.loading = false;
      store.Occasions.data = action.payload?.data;
    },
    loadOccasionFailed: (store, action) => {
      store.Occasions.loading = false;
      store.Occasions.errors = action.payload?.errors;
    },
    storeNewGiftCard: (store, action) => {
      store.storeNewGiftCard = action.payload;
    },

    initiateLoadGiftCardTransaction: (store) => {
      store.transactions.loading = true;
    },
    loadGiftCardTransactionSuccessful: (store, action) => {
      store.transactions.loading = false;

      store.transactions.data = action.payload;
    },
    loadGiftCardTransactionFailed: (store) => {
      store.transactions.loading = false;
    },
    LoadGiftCardStats: (store, action) => {
      store.stats = action.payload.stats;
    },
    loadGiftCardByBusinessSuccessful: (store, action) => {
      store.transactions.loading = false;

      store.transactions.data = action.payload?.gift_cards;
    },
  },
});
export const GiftCardReducer = GiftCard_slice.reducer;
export const {
  initiateCreateGiftCard,
  createGiftCardFailed,
  createGiftCardSuccessful,
  initiateLoadOccasion,
  loadOccasionFailed,
  loadOccasionSuccessful,
  initiateLoadGiftCardTransaction,
  loadGiftCardTransactionFailed,
  loadGiftCardTransactionSuccessful,
  LoadGiftCardStats,
  storeNewGiftCard,
  loadGiftCardByBusinessSuccessful,
} = GiftCard_slice.actions;

export const LoadOccasionData = () => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appService,
      subUrl: `api/get/all/occassions`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateLoadOccasion.type,
      onSuccess: loadOccasionSuccessful.type,
      onError: loadOccasionFailed.type,
    })
  );
};

export const ActiveGiftCardTransaction = () => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appAdminService,
      subUrl: `gift-cards/active`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateLoadGiftCardTransaction.type,
      onSuccess: loadGiftCardTransactionSuccessful.type,
      onError: loadGiftCardTransactionFailed.type,
    })
  );
};
export const LoadGiftCardStatistics = () => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appAdminService,
      subUrl: `gift-cards/stats`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onSuccess: LoadGiftCardStats.type,
      values: { bearerToken: getToken("authToken") },
    })
  );
};
export const GiftCardPerStorefront =
  ({ business_id }: { business_id: string | number }) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appAdminService,
        subUrl: `gift-cards/business/${business_id}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onSuccess: loadGiftCardByBusinessSuccessful.type,
      })
    );
  };

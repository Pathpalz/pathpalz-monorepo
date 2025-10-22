import { TransactionType } from "@/interfaces/transaction";
import { appAdminService } from "@/services/axios";
import { apiCallBegan } from "@/store/api";
import { AppDispatch } from "@/store/configureStore";
import generateQueryString from "@/utils/stringifyQueryParams";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  transactions: {
    data: {
      current_page: 1,
      data: [] as TransactionType[],
      first_page_url: "",
      from: 1,
      last_page: 1,
      last_page_url: "",
      links: [],
      next_page_url: null,
      path: "",
      per_page: 30,
      prev_page_url: null,
      to: 1,
      total: 0,
    },
    loading: false,
    errors: {},
  },
  singleTransaction: {
    data: {} as TransactionType,
    loading: false,
    errors: {},
  },
};

const TransactionSlice = createSlice({
  name: "adminTransactions",
  initialState,
  reducers: {
    // All Transactions
    initiateAllTransactions: (store) => {
      store.transactions.loading = true;
    },
    allTransactionsSuccessful: (store, action) => {
      store.transactions.loading = false;
      store.transactions.data = action.payload;
    },
    allTransactionsFailed: (store) => {
      store.transactions.loading = false;
    },

    // Single Transaction
    initiateSingleTransaction: (store) => {
      store.singleTransaction.loading = true;
    },
    singleTransactionSuccessful: (store, action) => {
      store.singleTransaction.loading = false;
      store.singleTransaction.data = action.payload;
    },
    singleTransactionFailed: (store, action) => {
      store.singleTransaction.loading = false;
      store.singleTransaction.errors = action.payload || {};
    },
  },
});

export const TransactionReducer = TransactionSlice.reducer;

export const {
  initiateAllTransactions,
  allTransactionsSuccessful,
  allTransactionsFailed,
  initiateSingleTransaction,
  singleTransactionSuccessful,
  singleTransactionFailed,
} = TransactionSlice.actions;

export const GetAllTransactionsAction =
  ({
    per_page = 30,
    page,
    start_date,
    end_date,
    status,
  }: {
    per_page?: number;
    page?: number | string;
    start_date?: string;
    end_date?: string;
    status?: string;
  }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, number | string> = { per_page };
    if (page) queryParams.page = page;
    if (start_date) queryParams.start_date = start_date;
    if (start_date) queryParams.start_date = start_date;
    if (start_date) queryParams.start_date = start_date;
    if (end_date) queryParams.end_date = end_date;
    if (end_date) queryParams.end_date = end_date;
    if (end_date) queryParams.end_date = end_date;
    if (status) queryParams.status = status;

    const queryString = generateQueryString(queryParams);

    dispatch(
      apiCallBegan({
        base_url: appAdminService,
        subUrl: `payment-transactions?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateAllTransactions.type,
        onSuccess: allTransactionsSuccessful.type,
        onError: allTransactionsFailed.type,
      })
    );
  };

// Get single transaction
export const GetSingleTransactionAction =
  (slug: string) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appAdminService,
        subUrl: `payment-transactions/${slug}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateSingleTransaction.type,
        onSuccess: singleTransactionSuccessful.type,
        onError: singleTransactionFailed.type,
      })
    );
  };

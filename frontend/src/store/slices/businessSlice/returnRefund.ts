import { appBusinessService } from "@/services/axios";
import { apiCallBegan } from "@/store/api";
import { AppDispatch } from "@/store/configureStore";
import generateQueryString from "@/utils/stringifyQueryParams";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  returns: {
    data: {
      current_page: 1,
      data: [],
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
  updateReturn: {
    loading: false,
    errors: {},
  },

  rejectReturn: {
    loading: false,
    errors: {},
  },
  return: {
    data: {},
    loading: false,
    errors: {},
  },
};

const ReturnSlice = createSlice({
  name: "return",
  initialState,
  reducers: {
    initiateAllReturns: (store) => {
      store.returns.loading = true;
    },
    allReturnsSuccessful: (store, action) => {
      store.returns.loading = false;
      store.returns.data = action.payload;
    },
    allReturnsFailed: (store) => {
      store.returns.loading = false;
    },

    initiateRejectReturn: (store) => {
      store.rejectReturn.loading = true;
    },
    rejectReturnSuccessful: (store) => {
      store.rejectReturn.loading = false;
    },
    rejectReturnFailed: (store) => {
      store.rejectReturn.loading = false;
    },

    initiateUpdateReturns: (store) => {
      store.updateReturn.loading = true;
    },
    updateReturnsSuccessful: (store) => {
      store.updateReturn.loading = false;
    },
    updateReturnsFailed: (store) => {
      store.updateReturn.loading = false;
    },

    initiateReturn: (store) => {
      store.return.loading = true;
    },
    returnSuccessful: (store, action) => {
      store.return.loading = false;
      store.return.data = action.payload;
    },
    returnFailed: (store, action) => {
      store.return.loading = false;
      store.return.errors = action.payload || {};
    },
  },
});

export const ReturnReducer = ReturnSlice.reducer;

export const {
  initiateAllReturns,
  allReturnsSuccessful,
  allReturnsFailed,
  initiateRejectReturn,
  rejectReturnSuccessful,
  rejectReturnFailed,
  initiateUpdateReturns,
  updateReturnsSuccessful,
  updateReturnsFailed,
  initiateReturn,
  returnSuccessful,
  returnFailed,
} = ReturnSlice.actions;

export const GetAllReturnsAction =
  ({ per_page = 30, status }: { per_page?: number; status?: string }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, number | string> = {
      per_page,
    };

    if (status) {
      queryParams.status = status;
    }
    const queryString = generateQueryString(queryParams);

    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `order-returns?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateAllReturns.type,
        onSuccess: allReturnsSuccessful.type,
        onError: allReturnsFailed.type,
      })
    );
  };

export const RejectReturnsAction =
  ({ slug, reason }: { slug: string; reason: string }) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `order-returns/reject/${slug}`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateRejectReturn.type,
        onSuccess: rejectReturnSuccessful.type,
        onError: rejectReturnFailed.type,
        values: { reason },
      })
    );
  };

export const GetReturnAction = (slug: string) => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appBusinessService,
      subUrl: `order-returns/${slug}`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateReturn.type,
      onSuccess: returnSuccessful.type,
      onError: returnFailed.type,
    })
  );
};

export const UpdateReturnAction =
  (slug: string, status: string) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `order-returns/update-status/${slug}`,
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        onStart: initiateUpdateReturns.type,
        onSuccess: updateReturnsSuccessful.type,
        onError: updateReturnsFailed.type,
        values: { status },
      })
    );
  };

export const AddDeliveryData =
  (slug: string, data: any) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `order-returns/add-delivery-details/${slug}`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateUpdateReturns.type,
        onSuccess: updateReturnsSuccessful.type,
        onError: updateReturnsFailed.type,
        values: data,
      })
    );
  };

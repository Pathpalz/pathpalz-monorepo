import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../../api";
import { appBusinessService } from "@/services/axios";
import { AppDispatch } from "../../configureStore";
import generateQueryString from "@/utils/stringifyQueryParams";
import { businessOrderType } from "@/interfaces/order";

const initialState = {
  orders: {
    data: {
      current_page: 1,
      data: [] as businessOrderType[],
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
      per_page: 0,
      prev_page_url: null,
      to: 1,
      total: 0,
    },
    loading: false,
    errors: {},
  },
  singleOrder: {
    data: {} as businessOrderType,
    loading: true,
    errors: {},
  },
  confirmOrder: {
    loading: false,
  },
  completeOrder: {
    loading: false,
  },
  addDispatch: {
    loading: false,
    redirect: false,
  },
};

const BusinessOrder_Slice = createSlice({
  name: "businessOrder",
  initialState,
  reducers: {
    initiateAllOrders: (store) => {
      store.orders.loading = true;
    },
    allOrdersSuccessful: (store, action) => {
      store.orders.loading = false;
      store.orders.data = action.payload;
      store.orders.data.data = action.payload.data;
    },
    allOrdersFailed: (store) => {
      store.confirmOrder.loading = false;
    },
    initiateConfirmOrder: (store) => {
      store.confirmOrder.loading = true;
    },
    confirmOrderSuccessful: (
      store,
      action: { payload: any; type: any; meta?: { orderSlug: string } }
    ) => {
      store.confirmOrder.loading = false;
      store.orders.loading = false;
      const orderSlug = action?.meta?.orderSlug;
      console.log(orderSlug, "orderSlug");
      if (orderSlug) {
        const order = store.orders.data.data.find(
          (v: businessOrderType) => v.slug === orderSlug
        );
        console.log(order, "order");
        console.log(order, "order");

        if (order && order !== undefined) {
          order.status = "confirmed";
          console.log(order.status, "order_status");
        }
      }
    },
    confirmOrderFailed: (store) => {
      store.confirmOrder.loading = false;
    },

    initiateCompleteOrder: (store) => {
      store.completeOrder.loading = true;
    },
    completeOrderSuccessful: (
      store,
      action: { payload: any; type: any; meta?: { orderSlug: string } }
    ) => {
      store.completeOrder.loading = false;
      store.orders.loading = false;
      const orderSlug = action?.meta?.orderSlug;
      console.log(orderSlug, "orderSlug");
      if (orderSlug) {
        const order = store.orders.data.data.find(
          (v: businessOrderType) => v.slug === orderSlug
        );
        console.log(order, "order");
        console.log(order, "order");

        if (order && order !== undefined) {
          order.status = "confirmed";
          console.log(order.status, "order_status");
        }
      }
    },
    completeOrderFailed: (store) => {
      store.completeOrder.loading = false;
    },
    initiateGetSingleOrder: (store) => {
      store.singleOrder.errors = {};
      store.singleOrder.loading = true;
    },
    getSingleOrderSuccessful: (store, action) => {
      store.singleOrder.loading = false;
      store.singleOrder.data = action.payload;
    },
    getSingleOrderFailed: (store) => {
      store.singleOrder.loading = false;
    },
    initiateAddDispatch: (store) => {
      store.addDispatch.loading = true;
    },
    addDispatchSuccessful: (
      store,
      action: { payload: any; type: any; meta?: { orderSlug: string } }
    ) => {
      store.addDispatch.loading = false;
      store.addDispatch.redirect = true;
      const orderSlug = action?.meta?.orderSlug;
      console.log(orderSlug, "orderSlug");
      if (orderSlug) {
        const order = store.orders.data.data.find(
          (v: businessOrderType) => v.slug === orderSlug
        );
        console.log(order, "order");
        console.log(order, "order");

        if (order && order !== undefined) {
          order.status = "shipped";
          console.log(order.status, "order_status");
        }
      }
    },
    addDispatchFailed: (store) => {
      store.addDispatch.loading = false;
    },
    resetAddDispatchRedirect: (store) => {
      store.addDispatch.redirect = false;
    },
    emptySingleOrderData: (store) => {
      store.singleOrder.data = initialState.singleOrder.data;
    },
  },
});

export const businessOrderReducer = BusinessOrder_Slice.reducer;
export const {
  initiateAllOrders,
  allOrdersSuccessful,
  allOrdersFailed,
  emptySingleOrderData,
  getSingleOrderFailed,
  getSingleOrderSuccessful,
  initiateGetSingleOrder,
  confirmOrderFailed,
  confirmOrderSuccessful,
  initiateConfirmOrder,
  completeOrderFailed,
  completeOrderSuccessful,
  initiateCompleteOrder,
  addDispatchFailed,
  addDispatchSuccessful,
  resetAddDispatchRedirect,

  initiateAddDispatch,
} = BusinessOrder_Slice.actions;

export const GetAllBusinessOrders =
  ({
    per_page = 50,
    status,
    search,

    page,
  }: {
    per_page?: number;
    status?: string;
    search?: string;
    page?: string | number;
  }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, string | number> = { per_page };

    // Add parameters dynamically if they are provided
    if (status) queryParams.status = status;
    if (search) queryParams.search = search;
    if (page) queryParams.page = page;

    const queryString = generateQueryString(queryParams);

    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `orders/list?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateAllOrders.type,
        onSuccess: allOrdersSuccessful.type,
        onError: allOrdersFailed.type,
      })
    );
  };

export const GetSingleOrder = (slug: string) => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appBusinessService,
      subUrl: `orders/${slug}`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateGetSingleOrder.type,
      onSuccess: getSingleOrderSuccessful.type,
      onError: getSingleOrderFailed.type,
    })
  );
};
export const AddDispatchAction =
  (slug: string, data: FormData) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `orders/${slug}/dispatch`,
        method: "POST",
        headers: { "Content-Type": "multipart/form-data" },
        onStart: initiateAddDispatch.type,
        onSuccess: addDispatchSuccessful.type,
        onError: addDispatchFailed.type,
        values: data,
        meta: {
          orderSlug: slug,
        },
      })
    );
  };
export const ConfirmOrderAction =
  ({
    slug,
    is_confirmed,
    reason,
  }: {
    slug: string;
    is_confirmed: number;
    reason?: string;
  }) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `orders/${slug}/confirm`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateConfirmOrder.type,
        onSuccess: confirmOrderSuccessful.type,
        onError: confirmOrderFailed.type,
        values: { is_confirmed, reason },
        meta: {
          orderSlug: slug,
        },
      })
    );
  };

export const CompleteOrderAction =
  ({ slug }: { slug: string }) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `orders/${slug}/mark-completed`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateCompleteOrder.type,
        onSuccess: completeOrderSuccessful.type,
        onError: completeOrderFailed.type,
        values: {},
      })
    );
  };

export const ResetSingleOrder = () => (dispatch: AppDispatch) => {
  dispatch({ type: emptySingleOrderData.type });
};

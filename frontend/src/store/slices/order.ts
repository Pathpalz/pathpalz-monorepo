import {
  CreateOrder,
  OrderItem,
  OrderReturnType,
  OrdersType,
} from "@/interfaces/order";
import { reviewType } from "@/interfaces/review";
import { appUserService } from "@/services/axios";
import generateQueryString from "@/utils/stringifyQueryParams";
import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { apiCallBegan } from "../api";
import { AppDispatch } from "../configureStore";
const initialState = {
  allOrders: {
    data: {
      current_page: 1,
      data: [] as OrdersType[],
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
    errors: {},
  },
  createOrder: {
    loading: false,
    errors: {},

    data: {} as OrdersType,
    showPayment: false,
  },
  makeReview: {
    loading: false,
    showSuccessful: false,
  },
  productToReview: {
    product: {},
    loading: false,
    errors: {},
    id: "",
  },
  applyGiftcardToOrder: {
    loading: false,
    canReloadOrder: false,
  },
  singleOrder: {
    data: {} as OrdersType,
    singleItem: {} as OrderItem,
    singleItemError: "",

    loading: false,
    error: {},
  },
  createReturnItem: {
    loading: false,
    redirect: false,
  },
  returnedProducts: {
    loading: false,
    data: {
      current_page: 1,
      data: [] as OrderReturnType[],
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
};

const Order_Slice = createSlice({
  name: "order",
  initialState,
  reducers: {
    initiateLoadOrders: (store) => {
      store.allOrders.loading = true;
    },

    loadOrdersSuccessful: (store, action) => {
      store.allOrders.loading = false;
      store.allOrders.data = action.payload;
    },
    loadOrdersFailed: (store) => {
      store.allOrders.loading = false;
    },
    initiateLoadSingleOrder: (store) => {
      store.singleOrder.loading = true;
      store.singleOrder.data = initialState.singleOrder.data;
      store.singleOrder.singleItem = initialState.singleOrder.singleItem;
      store.singleOrder.singleItemError = "";
    },

    loadSingleOrderSuccessful: (
      store,
      action: { payload: any; type: string; meta?: { productSlug?: string } }
    ) => {
      store.singleOrder.loading = false;
      store.singleOrder.data = action.payload;

      const productSlug = action?.meta?.productSlug;
      if (productSlug) {
        const product = action.payload?.items.find(
          (v: OrderItem) => v.product.slug === productSlug
        );
        if (product && product !== undefined) {
          store.singleOrder.singleItem = product;
        } else {
          toast.error("Product not found in your order");
          store.singleOrder.singleItemError = "Product not found in order";
        }
      }
    },
    loadSpecificOrdersFirst: (store, action) => {
      store.singleOrder.loading = false;
      store.allOrders.data.data = [
        action.payload,
        ...store.allOrders.data.data,
      ];
    },
    loadSingleOrderFailed: (store, action) => {
      store.singleOrder.loading = false;
      store.singleOrder.error = action.payload;
    },
    initiateCreateNewOrders: (store) => {
      store.createOrder.loading = true;
      store.createOrder.showPayment = false;
    },

    createNewOrdersSuccessful: (store, action) => {
      store.createOrder.loading = false;
      store.createOrder.showPayment = true;
      store.createOrder.data = action.payload?.data;
    },
    createNewOrdersFailed: (store, action) => {
      store.createOrder.loading = false;
      store.createOrder.showPayment = false;
      store.createOrder.errors = action.payload;
    },
    initiateLoadReturnedItems: (store) => {
      store.returnedProducts.loading = true;
    },

    loadReturnedItemsSuccessful: (store, action) => {
      store.returnedProducts.loading = false;
      store.returnedProducts.data = action.payload;
    },
    loadReturnedItemsFailed: (store) => {
      store.returnedProducts.loading = false;
    },
    resetCreateOrder: (store) => {
      store.createOrder.showPayment = false;
    },
    initiateGetSingleProduct: (store, action) => {
      store.productToReview.errors = {};
      store.productToReview.id = action.payload.id;
    },
    getSingleProductSuccessful: (store, action) => {
      const product_id = store.productToReview.id;

      store.productToReview.loading = false;

      const product = action.payload.items?.find(
        (item: any) => item.product_id === product_id
      );

      // Early return if no product is found
      if (!product) {
        console.error(`Product with ID ${product_id}.`);
        return;
      }

      // Assign the found product to store.productToReview.product
      store.productToReview.product = product;

      // Optional: Log the found product for debugging purposes
      console.log("Found product:", product);
    },

    getSingleProductFailed: (store) => {
      store.productToReview.loading = false;
    },
    initiateMakeReview: (store) => {
      store.makeReview.loading = false;
      store.makeReview.showSuccessful = false;
    },
    makeReviewSuccessful: (store) => {
      store.makeReview.loading = false;
      store.makeReview.showSuccessful = true;
    },
    makeReviewFailed: (store) => {
      store.makeReview.loading = false;
      store.makeReview.showSuccessful = false;
    },
    initiateCreateReturnItem: (store) => {
      store.createReturnItem.loading = true;
    },
    createReturnItemSuccessful: (store) => {
      store.createReturnItem.loading = false;
      store.createReturnItem.redirect = true;
      toast.success("Successfully initiated item-return");
    },
    resetReturnItemRedirect: (store) => {
      store.createReturnItem.redirect = false;
    },
    createReturnItemFailed: (store) => {
      store.createReturnItem.loading = false;
    },

    resetMakeReview: (store) => {
      store.makeReview.showSuccessful = false;
    },
    initiateApplyGiftcardToOrder: (store) => {
      store.applyGiftcardToOrder.loading = true;
    },
    applyGiftcardToOrderSuccessful: (store) => {
      store.applyGiftcardToOrder.loading = false;
      store.applyGiftcardToOrder.canReloadOrder = true;
    },
    applyGiftcardToOrderFailed: (store) => {
      store.applyGiftcardToOrder.loading = false;
    },
    resetCheckoutOrderReloader: (store) => {
      store.applyGiftcardToOrder.canReloadOrder = false;
    },

    refreshCheckoutOrder: (store, action) => {
      store.createOrder.data = action.payload?.data;
    },
  },
});

export const orderReducer = Order_Slice.reducer;

export const {
  initiateLoadOrders,
  loadOrdersFailed,
  loadOrdersSuccessful,
  initiateMakeReview,
  makeReviewFailed,
  makeReviewSuccessful,
  resetMakeReview,
  createNewOrdersFailed,
  initiateCreateNewOrders,
  createNewOrdersSuccessful,
  resetCreateOrder,
  applyGiftcardToOrderFailed,
  applyGiftcardToOrderSuccessful,
  initiateApplyGiftcardToOrder,
  initiateLoadSingleOrder,
  loadSingleOrderFailed,
  loadSingleOrderSuccessful,
  refreshCheckoutOrder,
  resetCheckoutOrderReloader,
  getSingleProductFailed,
  getSingleProductSuccessful,
  initiateGetSingleProduct,
  createReturnItemFailed,
  createReturnItemSuccessful,
  initiateCreateReturnItem,
  loadSpecificOrdersFirst,
  loadReturnedItemsFailed,
  loadReturnedItemsSuccessful,
  initiateLoadReturnedItems,
  resetReturnItemRedirect,
} = Order_Slice.actions;

export const GetUserOrders =
  ({
    per_page = 40,
    status,
    search,
    page,
    email,
  }: {
    per_page?: number;
    status?: string;
    search?: string;
    email?: string;

    page?: string | number;
  }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, string | number> = { per_page };

    // Add parameters dynamically if they are provided
    if (status) queryParams.status = status;
    if (search) queryParams.search = search;
    if (page) queryParams.page = page;
    if (email) queryParams.email = email;

    const queryString = generateQueryString(queryParams);

    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `orders?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateLoadOrders.type,
        onSuccess: loadOrdersSuccessful.type,
        onError: loadOrdersFailed.type,
      })
    );
  };

export const GetSingleOrder = (orderId: string) => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appUserService(),
      subUrl: `orders/${orderId}`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateLoadSingleOrder.type,
      onSuccess: loadSingleOrderSuccessful.type,
      onError: loadSingleOrderFailed.type,
    })
  );
};
export const LoadReturnedItemAction = () => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appUserService(),
      subUrl: `order-returns`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateLoadReturnedItems.type,
      onSuccess: loadReturnedItemsSuccessful.type,
      onError: loadReturnedItemsFailed.type,
    })
  );
};
export const LoadSpecificOrdersFirstAction =
  (orderId: string) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `orders/${orderId}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onSuccess: loadSpecificOrdersFirst.type,
      })
    );
  };
export const GetSingleOrderForReturn =
  ({ orderSlug, productSlug }: { orderSlug: string; productSlug: string }) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `orders/${orderSlug}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateLoadSingleOrder.type,
        onSuccess: loadSingleOrderSuccessful.type,
        onError: loadSingleOrderFailed.type,
        meta: { productSlug },
      })
    );
  };

export const ApplyGiftCardToOrder =
  (values: { email?: string; code?: string } | undefined, orderSlug: string) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `orders/apply-gift-card/${orderSlug}`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateApplyGiftcardToOrder.type,
        onSuccess: applyGiftcardToOrderSuccessful.type,
        onError: applyGiftcardToOrderFailed.type,
        values,
      })
    );
  };

export const RefreshCheckoutOrder =
  (orderSlug: string) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `orders/${orderSlug}`,
        method: "POST",
        headers: { "Content-Type": "application/json" },

        onSuccess: refreshCheckoutOrder.type,
      })
    );
  };

export const MakeReview = (values: any) => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appUserService(),
      subUrl: `reviews`,
      method: "POST",
      headers: { "Content-Type": "multipart/form-data" },
      onStart: initiateMakeReview.type,
      onSuccess: makeReviewSuccessful.type,
      onError: makeReviewFailed.type,
      values,
    })
  );
};
export const ReturnItemAction =
  (values: FormData) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `order-returns`,
        method: "POST",
        headers: { "Content-Type": "multipart/form-data" },
        onStart: initiateCreateReturnItem.type,
        onSuccess: createReturnItemSuccessful.type,
        onError: createReturnItemFailed.type,
        values,
      })
    );
  };
export const GetSingleProductForReview =
  ({ productId, orderSlug }: { productId?: string; orderSlug: string }) =>
  (dispatch: AppDispatch) => {
    console.log(productId, orderSlug);
    dispatch({
      type: initiateGetSingleProduct.type,
      payload: { id: productId },
    });

    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `orders/${orderSlug}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onSuccess: getSingleProductSuccessful.type,
        onError: getSingleProductFailed.type,
      })
    );
  };

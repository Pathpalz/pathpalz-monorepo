import { ProductType } from "@/interfaces/products";
import { appAdminService } from "@/services/axios";
import { apiCallBegan } from "@/store/api";
import { AppDispatch } from "@/store/configureStore";
import generateQueryString from "@/utils/stringifyQueryParams";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: {
    data: {
      current_page: 1,
      data: [] as ProductType[],
      first_page_url: "",
      from: 1,
      last_page: 1,
      last_page_url: "",
      links: [] as any,
      next_page_url: null,
      path: "",
      per_page: 30,
      prev_page_url: null,
      to: 1,
      total: 0,
      meta: null as any,
    },
    loading: false,
    errors: {},
  },
  product: {
    data: {} as ProductType,
    loading: false,
    errors: {},
  },
};

const ProductSlice = createSlice({
  name: "adminProducts",
  initialState,
  reducers: {
    initiateAllProducts: (store) => {
      store.products.loading = true;
    },
    allProductsSuccessful: (store, action) => {
      store.products.loading = false;
      store.products.data = action.payload;
    },
    allProductsFailed: (store, action) => {
      store.products.loading = false;
      store.products.errors = action.payload || {};
    },

    initiateSingleProduct: (store) => {
      store.product.loading = true;
    },
    singleProductSuccessful: (store, action) => {
      store.product.loading = false;
      store.product.data = action.payload.data;
    },
    singleProductFailed: (store, action) => {
      store.product.loading = false;
      store.product.errors = action.payload || {};
    },
  },
});

export const ProductReducer = ProductSlice.reducer;

export const {
  initiateAllProducts,
  allProductsSuccessful,
  allProductsFailed,
  initiateSingleProduct,
  singleProductSuccessful,
  singleProductFailed,
} = ProductSlice.actions;

export const GetAllProductsAction =
  ({
    per_page = 30,
    page = 1,
    status,
    business,
    category,
    currency,
    max_price,
    order,
    search,
    sort_by,
    sub_category,
    tag,
  }: {
    per_page?: number;
    page?: number | string;
    status?: string;
    sub_category?: string;
    max_price?: number;
    search?: string;
    sort_by?: string;
    order?: string;
    business?: number;
    currency?: string;
    tag?: string;
    category?: string;
  }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, number | string> = { per_page };
    if (page) queryParams.page = page;
    if (status) queryParams.status = status;
    if (business) queryParams.business = business;
    if (category) queryParams.category = category;
    if (currency) queryParams.currency = currency;
    if (max_price) queryParams.max_price = max_price;
    if (order) queryParams.order = order;
    if (search) queryParams.search = search;
    if (sort_by) queryParams.sort_by = sort_by;
    if (sub_category) queryParams.sub_category = sub_category;
    if (tag) queryParams.tag = tag;

    const queryString = generateQueryString(queryParams);

    dispatch(
      apiCallBegan({
        base_url: appAdminService,
        subUrl: `products?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateAllProducts.type,
        onSuccess: allProductsSuccessful.type,
        onError: allProductsFailed.type,
      })
    );
  };

export const GetSingleProductAction =
  (slug: string) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appAdminService,
        subUrl: `products/${slug}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateSingleProduct.type,
        onSuccess: singleProductSuccessful.type,
        onError: singleProductFailed.type,
      })
    );
  };

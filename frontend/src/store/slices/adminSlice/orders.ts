import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../../api";
import {
  appAdminService,
  appBusinessService,
  appService,
} from "@/services/axios";
import { AppDispatch } from "../../configureStore";
import { ScrollToPageTop } from "@/utils/scrollToTop";
import generateQueryString from "@/utils/stringifyQueryParams";
import { initiateDeleteSingleProduct } from "../storefront";

const initialState = {
  orders: {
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
      per_page: 0,
      prev_page_url: null,
      to: 1,
      total: 0,
    },
    loading: false,
    errors: {},
  },
  singleProduct: {
    product: {
      business_id: "",
      category: {
        id: "",
        name: "",
      },
      category_id: "",
      created_at: "",
      deleted_at: null,
      description: "",
      id: "",
      image: [],
      media: [],
      name: "",
      size: "",
      price: "",

      qty: "",
      rating: 0,
      brand: "",
      sku: "",
      slug: "",
      colour: "",
      colour_code: "",
      status: null,
      sub_category: {
        id: "",
        name: "",
      },
      sub_category_id: "",
    },
    loading: true,
    errors: {},
  },
  searchResult: {
    products: {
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
    loading: true,
    errors: {},
  },
  loadProductReview: {
    reviews: {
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
      per_page: 0,
      prev_page_url: null,
      to: 1,
      total: 0,
    },
    loading: true,
  },
  deleteProductImage: {
    loading: false,
    errors: {},
  },
  addProductImage: {
    loading: false,
    errors: {},
  },
};

const AdminOrder_Slice = createSlice({
  name: "adminOrder",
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
      store.orders.loading = false;
    },
    initiateGetSingleProduct: (store) => {
      store.singleProduct.errors = {};
    },
    getSingleProductSuccessful: (store, action) => {
      store.singleProduct.loading = false;
      store.singleProduct.product = action.payload.data;
    },
    getSingleProductFailed: (store) => {
      store.singleProduct.loading = false;
    },
    emptySingleProductData: (store) => {
      store.singleProduct.product = initialState.singleProduct.product;
    },
    initiateSearch: (store) => {
      store.searchResult.loading = true;
    },
    searchSuccessful: (store, action) => {
      store.searchResult.loading = true;
      store.searchResult.products = action.payload;
    },
    searchFailed: (store) => {
      store.searchResult.loading = false;
    },
    initiateGetProductReviewa: (store) => {
      store.loadProductReview.loading = true;
    },
    getProductReviewSuccessful: (store, action) => {
      store.loadProductReview.loading = false;
      store.loadProductReview.reviews = action.payload;
    },
    getProductReviewFailed: (store) => {
      store.loadProductReview.loading = false;
    },
    initiateDeleteProductImage: (store) => {
      store.deleteProductImage.loading = true;
    },
    DeleteProductImageSuccessful: (store, action) => {
      store.deleteProductImage.loading = false;
    },
    DeleteProductImageFailed: (store) => {
      store.deleteProductImage.loading = false;
    },
    initiateAddProductImage: (store) => {
      store.addProductImage.loading = true;
    },
    AddProductImageSuccessful: (store, action) => {
      store.addProductImage.loading = false;
    },
    AddProductImageFailed: (store) => {
      store.addProductImage.loading = false;
    },
  },
});

export const orderReducer = AdminOrder_Slice.reducer;
const {
  initiateAllOrders,
  allOrdersSuccessful,
  allOrdersFailed,
  emptySingleProductData,
  getSingleProductFailed,
  getSingleProductSuccessful,
  initiateGetSingleProduct,
  initiateSearch,
  searchFailed,
  searchSuccessful,
  initiateGetProductReviewa,
  getProductReviewFailed,
  getProductReviewSuccessful,
  AddProductImageFailed,
  AddProductImageSuccessful,
  DeleteProductImageFailed,
  DeleteProductImageSuccessful,
  initiateAddProductImage,
  initiateDeleteProductImage,
} = AdminOrder_Slice.actions;

export const GetAllOrders =
  ({
    per_page = 50,
    category,
    search,
    min_price,
    max_price,
    sub_category,
    page,
    status,
  }: {
    per_page?: number;

    category?: string;
    status?: string;
    search?: string;
    min_price?: string | number;
    max_price?: string | number;
    page?: string | number;
    sub_category?: string;
  }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, string | number> = { per_page };

    // Add parameters dynamically if they are provided
    if (category) queryParams.category = category;
    if (search) queryParams.search = search;
    if (page) queryParams.page = page;
    if (min_price) queryParams.min_price = min_price;
    if (max_price) queryParams.max_price = max_price;
    if (sub_category) queryParams.sub_category = sub_category;
    if (status) queryParams.status = status;

    const queryString = generateQueryString(queryParams);

    dispatch(
      apiCallBegan({
        base_url: appAdminService,
        subUrl: `orders?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateAllOrders.type,
        onSuccess: allOrdersSuccessful.type,
        onError: allOrdersFailed.type,
      })
    );
  };

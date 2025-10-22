import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedRows: [] as (number | string)[],
  shippingOptions: {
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
  loading: false,
  errors: {},
  addToCart: {
    errors: {},

    shouldRedirect: false,
    loading: false,
  },
  updateCartItem: {
    loading: false,
  },
  guestInfo: {
    first_name: "",
    last_name: "",
    email: "",
    country: "",
    house_number: "",
    phone_number: "",
    postcode: "",
    city: "",
  },
  selectedShipping: {
    price: "",
    name: "",
    estimated_delivery: "",
  },
  updateShippingAddress: {
    loading: false,
    redirect: false,
  },
  localCartHandler: {
    cart: [],
  },
};
const Cart_Slice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    storeGuestInfo: (store, action) => {
      store.guestInfo = action.payload;
    },
    initiateShippingOptions: (store) => {
      store.shippingOptions.loading = true;
    },
    loadShippingOptionsSuccessful: (store, action) => {
      store.shippingOptions.data = action.payload;
      store.shippingOptions.loading = false;
    },
    loadShippingOptionsFailed: (store) => {
      store.shippingOptions.loading = false;
    },
    selectShipping: (store, action) => {
      store.selectedShipping = action.payload;
    },
    initiateUpdateShippingAddress: (store) => {
      store.updateShippingAddress.loading = true;
      store.updateShippingAddress.redirect = false;
    },
    updateShippingAddressSuccessful: (store) => {
      store.updateShippingAddress.loading = false;
      store.updateShippingAddress.redirect = true;
    },
    updateShippingAddressFailed: (store) => {
      store.updateShippingAddress.loading = false;
    },
    resetShippingAddressRedirect: (store) => {
      store.updateShippingAddress.redirect = false;
    },
    initiateUpdateCartItem: (store) => {
      store.updateCartItem.loading = true;
    },
    updateCartItemFailed: (store) => {
      store.updateCartItem.loading = false;
    },
    updateLocalCart: (store, action) => {
      store.localCartHandler.cart = action.payload;
    },

    selectCartItem: (store, action) => {
      console.log(action.payload);
      store.selectedRows = action.payload;
    },
  },
});

export const cartReducer = Cart_Slice.reducer;

export const {
  storeGuestInfo,
  loadShippingOptionsFailed,
  loadShippingOptionsSuccessful,
  initiateShippingOptions,
  selectShipping,
  initiateUpdateShippingAddress,
  updateShippingAddressFailed,
  updateShippingAddressSuccessful,
  resetShippingAddressRedirect,
  updateLocalCart,
  initiateUpdateCartItem,
  updateCartItemFailed,
  selectCartItem,
} = Cart_Slice.actions;

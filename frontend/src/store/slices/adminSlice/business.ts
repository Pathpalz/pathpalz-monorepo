import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../../api";
import { appAdminService, appService } from "@/services/axios";
import { getToken } from "../../helpers/authToken";
import { AppDispatch } from "../../configureStore";
import { CreateGiftCardType } from "@/interfaces/giftcard";
import { error } from "console";
import { GrAction } from "react-icons/gr";
import generateQueryString from "@/utils/stringifyQueryParams";

const serviceBaseUrl = "https://service.pathpalz.com";

const initialState = {
  activeMenu: "allProductPage",
  activeContent: "createStorefrontTable",
  // activeContent: "createStorefrontForm",

  //activeBusinessInterface: "allProductInterface", // allStoreInterface  specificStoreInterface ordersInterface
  activeBusinessInterface: "allStoreInterface", // allStoreInterface  specificStoreInterface ordersInterface

  // activeCustomiseStoreInterface: "createStorefrontInterface", //createStorefrontInterface

  activeSubCustomiseStoreInterface: "storeOverwiew",
  // activeModal: "orderedItemsModal", // storePreviewModal commentModal productPreviewModal  orderedItemsModal
  activeModal: "storePreviewModal", // storePreviewModal commentModal productPreviewModal  orderedItemsModal

  activePaymentMenu: "linkMenu",
  isActiveModalOpen: false,
  storePreviewData: {},
  productPreviewData: {},
  specificStoreData: {},
  specificOrderData: {},

  history: ["businessPage"],
  storefront: {
    loading: true,
    data: [],
    error: {},
    currentPage: 1,
    lastPage: 1,
    totalPages: 0,
  },
  specificStoreProducts: {
    loading: true,
    data: [],
    error: {},
    currentPage: 1,
    lastPage: 1,
    totalPages: 0,
  },
  allProducts: {
    loading: true,
    data: [],
    error: {},
    currentPage: 1,
    lastPage: 1,
    totalPages: 0,
  },
  allOrders: {
    loading: true,
    data: [],
    error: {},
    currentPage: 1,
    lastPage: 1,
    totalPages: 0,
  },
};

const modifiedAllProductsData = (allProducts: any) => {
  console.log("all products", allProducts);

  return allProducts.map((product: any) => ({
    //  id: product.id,
    productId: product?.id,
    dateCreated: product?.created_at ?? "2021-09-01",
    category: product?.category?.name ?? "error",

    productName: product?.name ?? "error",
    status: `${product.status}`,
    inventory: "no value from DB",

    brand: "No brand from DB",
    image:
      //  product.image.length > 0
      //  ? product.image[0]  :
      "https://via.placeholder.com/30",
    price: product?.price ?? "error",
    slug: product?.slug ?? "error",
    storeUrl: product.store_link ?? "No store link",
    store_name: product.store_name ?? "No store name",
    store_description: product.store_description ?? "No store description",
  }));

  // return [];
};

const modifiedAllOrdersData = (allOrders: any) => {
  console.log("all orders modifier ", allOrders);

  return allOrders.map((order: any) => ({
    //  id: product.id,
    orderId: order?.order_id ?? "error",
    orderSlug: order?.order_slug ?? "error",
    orderNumber: order?.order_number ?? "error",
    orderAmount: order?.total_price ?? "error",
    orderItems: order?.order_items ?? [],
    orderStatus: order?.status,
    noOfItems: order?.order_items?.length ?? "error",
    inventory: "no value from DB",
    store: "no value from DB",
    buyer: "no buyer from DB",
    createdAt: order?.created_at ?? "No date",
    totalPrice: order?.total_price ?? "No price",

    brand: "No brand from DB",
    deliveryAddress: "No delivery address from DB",
    trackingId: "No tracking ID from DB",
    shippingCompany: "No shipping company from DB",

    image:
      //  product.image.length > 0
      //  ? product.image[0]  :
      "https://via.placeholder.com/30",
  }));

  // return [];
};

const modifiedGetSpecificStoreData = (allSpecificStoreProducts: any) => {
  console.log("specific store data", allSpecificStoreProducts);

  return allSpecificStoreProducts.map((product: any) => ({
    //  id: product.id,
    productId: product?.id,
    dateCreated: product?.created_at ?? "2021-09-01",
    category: product?.category?.name ?? "error",

    productName: product?.name ?? "error",
    status: `${product.status}`,
    inventory: "No value from DB",

    brand: "No brand from DB",
    image:
      //  product.image.length > 0
      //  ? product.image[0]  :
      "https://via.placeholder.com/30",
    price: product?.price ?? "error",
    // slug: product?.slug ?? "error",
  }));

  // return [];
};

const adminBusinessSlice = createSlice({
  name: "adminBusiness",
  initialState,
  reducers: {
    // Set the active menu (e.g., 'createStorefront', 'headerDesign')
    setActiveMenu: (state, action) => {
      state.history.push(state.activeMenu);
      state.activeMenu = action.payload;
      // Reset the active content when switching menus
      // state.activeContent = "form"; // Default to 'form' for the new menu
    },
    // Set the active content view (e.g., 'form', 'headerText')
    setActiveContent: (state, action) => {
      state.activeContent = action.payload;
      // alert(action.payload);
    },
    setActiveModal: (state, action) => {
      state.activeModal = action.payload;
      // alert(action.payload)
    },
    setActivePaymentMenu: (state, action) => {
      state.activePaymentMenu = action.payload;
      // alert(action.payload)
    },
    setActiveBusinessInterface: (state, action) => {
      state.history.push(state.activeBusinessInterface);
      state.activeBusinessInterface = action.payload;
      // alert(action.payload);
    },
    setStorePreviewData: (state, action) => {
      state.storePreviewData = action.payload;
    },
    setProductPreviewData: (state, action) => {
      state.productPreviewData = action.payload;
    },

    setSpecificStoreData: (state, action) => {
      state.specificStoreData = action.payload;
    },
    setSpecificOrderData: (state, action) => {
      state.specificOrderData = action.payload;
    },

    openActiveModal: (state, action) => {
      console.log("open active modal", action.payload);
      state.isActiveModalOpen = action.payload;
      // alert(action.payload)
    },

    goBack: (state) => {
      const previousInterface = state.history.pop(); // Remove the last entry from history
      if (previousInterface) {
        state.activeBusinessInterface = previousInterface; // Restore the previous interface
      }
    },

    initiateGetAllStorefrontData: (state) => {
      state.storefront.loading = true;
    },
    getAllStorefrontDataSuccessful: (state, action) => {
      state.storefront.loading = false;
      state.storefront.data = action.payload.data;
      console.log("storefront data success", action.payload);
      state.storefront.currentPage = action.payload.current_page;
      state.storefront.lastPage = action.payload.last_page;
      state.storefront.totalPages = action.payload.last_page;
    },
    getAllStorefrontDataFailed: (state, action) => {
      state.storefront.loading = true;
      console.log("storefront data failed", action.payload);
    },
    initiateGetSpecificStoreData: (state) => {
      state.specificStoreProducts.loading = true;
    },
    getSpecificStoreDataSuccessful: (state, action) => {
      state.specificStoreProducts.loading = false;
      state.specificStoreProducts.data = modifiedGetSpecificStoreData(
        action.payload.data
      );
      console.log("specific store data success", action.payload);
      state.specificStoreProducts.currentPage = action.payload.current_page;
      state.specificStoreProducts.lastPage = action.payload.last_page;
      state.specificStoreProducts.totalPages = action.payload.last_page;
    },
    getSpecificStoreDataFailed: (state, action) => {
      state.storefront.loading = true;
      console.log("specific store data failed", action.payload);
    },
    initiateGetAllProductsData: (state) => {
      state.allProducts.loading = true;
    },
    getAllProductsDataSuccessful: (state, action) => {
      state.allProducts.loading = false;
      state.allProducts.data = modifiedAllProductsData(action.payload.data);
      console.log("all product data success", action.payload);
      state.allProducts.currentPage = action.payload.current_page;
      state.allProducts.lastPage = action.payload.last_page;
      state.allProducts.totalPages = action.payload.last_page;
    },
    getAllProductsDataFailed: (state, action) => {
      state.allProducts.loading = true;
      console.log("all product data failed", action.payload);
    },
    initiateGetAllOrdersData: (state) => {
      state.allOrders.loading = true;
      console.log("initiate get all orders");
    },
    getAllOrdersDataSuccessful: (state, action) => {
      state.allOrders.loading = false;
      console.log("get all orders is here");
      console.log(action.payload);
      console.log(action.payload.orders);
      // state.allOrders.data = (action.payload.orders);

      state.allOrders.data = modifiedAllOrdersData(action.payload.orders);
      console.log("all order data success", action.payload);
      // state.allOrders.currentPage = action.payload.current_page;
      // state.allOrders.lastPage = action.payload.last_page;
      // state.allOrders.totalPages = action.payload.last_page;
    },
    getAllOrdersDataFailed: (state, action) => {
      state.allProducts.loading = true;
      console.log("all order data failed", action.payload);
    },
  },
});

export const adminBusinessReducer = adminBusinessSlice.reducer;
export const {
  setActiveMenu,
  setActiveContent,
  openActiveModal,
  setActiveModal,
  goBack,
  setActiveBusinessInterface,
  initiateGetAllStorefrontData,
  getAllStorefrontDataSuccessful,
  getAllStorefrontDataFailed,
  initiateGetAllProductsData,
  getAllProductsDataSuccessful,
  getAllProductsDataFailed,
  initiateGetSpecificStoreData,
  getSpecificStoreDataSuccessful,
  getSpecificStoreDataFailed,
  initiateGetAllOrdersData,
  getAllOrdersDataSuccessful,
  getAllOrdersDataFailed,
  setStorePreviewData,
  setProductPreviewData,
  setSpecificStoreData,
  setSpecificOrderData,
} = adminBusinessSlice.actions;

export const GetAllStorefrontDataAction =
  ({
    page = 1,
    search,
    status,
  }: {
    page?: number;
    search?: string;
    status?: string;
  }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, string | number> = { page };
    if (status) queryParams.status = status;
    if (search) queryParams.search = search;

    const queryString = generateQueryString(queryParams);
    dispatch(
      apiCallBegan({
        base_url: appAdminService,
        subUrl: `/getAllStorefrontAndProducts?${queryString}`,

        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGetAllStorefrontData.type,
        onSuccess: getAllStorefrontDataSuccessful.type,
        onError: getAllStorefrontDataFailed.type,
      })
    );
  };

export const GetSpecificStoreDataAction =
  (page = 1, storeId = 31) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: serviceBaseUrl,
        // subUrl: `api/products/business/31?page=${page}`,
        subUrl: `api/products/business/${storeId}?page=${page}`,

        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGetSpecificStoreData.type,
        onSuccess: getSpecificStoreDataSuccessful.type,
        onError: getSpecificStoreDataFailed.type,
      })
    );
  };

export const GetAllProductsDataAction =
  (page = 1) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: serviceBaseUrl,
        subUrl: `api/get-all-products?page=${page}`,

        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGetAllProductsData.type,
        onSuccess: getAllProductsDataSuccessful.type,
        onError: getAllProductsDataFailed.type,
      })
    );
  };

export const GetAllOrdersDataAction =
  (page = 1) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: serviceBaseUrl,
        subUrl: `api/admin/orders?page=${page}`,

        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGetAllOrdersData.type,
        onSuccess: getAllOrdersDataSuccessful.type,
        onError: getAllOrdersDataFailed.type,
      })
    );
  };

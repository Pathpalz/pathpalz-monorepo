import { ProductType } from "@/interfaces/products";
import { appService } from "@/services/axios";
import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../api";

const serviceBaseUrl = "https://service.pathpalz.com";

const initialState = {
  storeData: {
    loading: true,
    storeInfo: {
      storefront: {
        id: "",
        slug: "",
        store_image: "",
        name: "",
        business_id: "",
        owner_name: "",
        store_name: "",
        store_description: "",
        store_link: "",
        created_at: "",
        longitude: null,
        latitude: null,
        city: null,
        state: null,
        country: null,
        updated_at: "",
      },
      store_customizations: {
        id: "",
        store_id: "",
        business_id: "",
        header_text: "",
        header_color: "",
        headline_text: "",
        headline_text_color: "",
        headline_description: "",
        headline_background_image: null,
        footer_text: "",
        created_at: "",
        updated_at: "",
        headline_overlay_opacity: "",
        headline_overlay_colour: "",
      },
      products: [] as ProductType[],
    },
    error: {},
  },
  productData: {
    data: [],
  },

  mainStorefrontData: {
    loading: true,
    storefrontData: {},
    error: {},
  },
};

const userStoreSlice = createSlice({
  name: "userstore",
  initialState,
  reducers: {
    initiateGetUserStoreData: (state) => {
      state.storeData.loading = false;
    },
    getUserStoreDataSuccessful: (state, action) => {
      state.storeData.loading = false;
      state.storeData.storeInfo = action.payload.data;
    },
    getUserStoreDataFailed: (state) => {
      state.storeData.loading = false;
    },

    initiateGetMainStorefrontData: (state, action) => {
      state.mainStorefrontData.loading = true;
      console.log("initiate get main store front data", action.payload);
    },
    getMainStorefrontDataSuccessful: (state, action) => {
      state.mainStorefrontData.loading = false;
      console.log("get main storefront data", action.payload);
      state.mainStorefrontData.storefrontData = action.payload.data;

      // state.storeData.availableStores = action.payload.data;
    },

    getMainStorefrontDataFailed: (state, action) => {
      state.mainStorefrontData.loading = false;
      state.mainStorefrontData.error = action.payload;

      console.log("get main store front data failed", action.payload);
    },
  },
});

export const {
  initiateGetUserStoreData,
  getUserStoreDataSuccessful,
  getUserStoreDataFailed,

  initiateGetMainStorefrontData,
  getMainStorefrontDataSuccessful,
  getMainStorefrontDataFailed,
} = userStoreSlice.actions;

export const userStoreReducer = userStoreSlice.reducer;

export const GetUserStoreDataAction =
  (url: string) => async (dispatch: any) => {
    const apiData = `https://palzync-frontend.vercel.app/${url}`;
    dispatch(
      apiCallBegan({
        base_url: appService,
        subUrl: `api/storefronts/fetch/data`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGetUserStoreData.type,
        onSuccess: getUserStoreDataSuccessful.type,
        onError: getUserStoreDataFailed.type,
        values: { url: apiData },
      })
    );
  };

export const GetMainStorefrontDataAction =
  (data: any) => async (dispatch: any) => {
    const combinedString = data?.combinedString;
    const apiData = {
      url: `https://palzync-frontend.vercel.app/${combinedString}`,
    };

    try {
      const getMainStorefrontDataResponse = await dispatch(
        apiCallBegan({
          base_url: serviceBaseUrl,
          // subUrl: `api/storefronts`,
          subUrl: `api/business/storefronts/fetch/data`,

          method: "POST",
          values: apiData,
          headers: { "Content-Type": "application/json" },
          onStart: initiateGetMainStorefrontData.type,
          onSuccess: getMainStorefrontDataSuccessful.type,
          onError: getMainStorefrontDataFailed.type,
        })
      );

      console.log("STOREFRONT", getMainStorefrontDataResponse);
    } catch (error) {
      console.log(error);
    }
  };

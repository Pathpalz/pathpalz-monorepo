/* eslint-disable @typescript-eslint/no-explicit-any */
import { storefrontType } from "@/interfaces/storefront";
import { appBusinessService } from "@/services/axios";
import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../api";
import { AppDispatch, RootState } from "../configureStore";
import _ from "lodash";
import { BusinessCardType } from "@/interfaces/businessCard";

const serviceBaseUrl = "https://service.pathpalz.com";

const initialState = {
  activeMenu: "indexMenu",
  activeContent: "createStorefrontTable",

  activeCustomiseStoreInterface: "mainInterface",
  activeSubCustomiseStoreInterface: "storeOverwiew",
  activeModal: "",
  activePaymentMenu: "linkMenu",
  isActiveModalOpen: false,
  singleStorefront: {
    loading: false,
    data: {},
    errors: {},
  },
  updateStorefront: {
    loading: false,
    errors: {},
    reset: false,
  },
  deleteStorefront: {
    loading: false,
    errors: {},
    isDeleted: false,
  },
  specificStoreInfo: {
    id: "",
    firstTimeCustomiseStore: true,
    loading: false,
    saveLoading: false,
    saveSuccess: false,
    saveFailed: false,
  },
  views: {
    createStorefront: {
      form: { storeName: "", storeDescription: "" },
    },
    headerDesign: {
      text: "Store Name",
      size: "medium",
      description: "",
      image: null,
      previewUrl: null,
      theme: "default",
    },
    heroDesign: {
      title: "Headline",
      subtitle: "Sub-headline/Description",
      image: null,
      previewUrl: null,
      theme: "default",
      overlayColor: "",
      overlayOpacity: "",
    },
    footerDesign: {
      text: "<span>Adebisi close</span><br/><span>Ikeja, Lagos State</span><br/><span>Nigeria</span><br/><span>info@temaclothing.com</span><br/><span>+2348123456789</span>",
      links: [],
      theme: "default",
    },
  },
  defaultView: {
    createStorefront: {
      form: { storeName: "", storeDescription: "" },
    },
    headerDesign: {
      text: "Store Name",
      size: "medium",
      description: "",
      image: null,
      theme: "default",
    },
    heroDesign: {
      title: "Headline",
      subtitle: "Sub-headline/Description",
      image: null,
      previewUrl: null,
      theme: "default",
    },
    footerDesign: {
      text: "<span>Adebisi close</span><br/><span>Ikeja, Lagos State</span><br/><span>Nigeria</span><br/><span>info@temaclothing.com</span><br/><span>+2348123456789</span>",
      links: [],
      theme: "default",
    },
  },
  ui: {
    isAsideCollapsed: false,
  },
  history: ["createStorefront"],
  createStorefront: {
    loading: false,
    errors: {
      name: [],
      owner_name: [],
      store_name: [],
      store_description: [],
      product_ids: [],
    },
  },
  storefrontWithProductData: {
    loading: false,
    data: {
      current_page: 1,
      data: [] as storefrontType[],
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
    error: null,
  },

  cardPayment: {
    loading: true,
    errors: {},
    message: "",
    status: "null",
  },
  businessCard: {
    store_slug: null,
    store_id: null,
    loading: true,
    errors: {},
    generateCardLoading: false,
    generateCardErrors: {},
    getBusinessCardLoading: true,
    getBusinessCardSuccess: false,
    getBusinessCardErrors: {},
    redirect: false,
    paymentStatus: "paid",
    businessCardInfo: {
      business_card_logo: "",
      business_id: "",
      store_name: "",
      store_name_color: "",
      store_website: "",
      store_website_color: "",
      store_address: " ",
      store_address_color: " ",
      business_card_background_color: " ",
      business_card_image: " ",
      id: "",
    },
  },

  storeCustomizations: {
    data: [],
    errors: {},
    loading: false,
  },
  allBusinessCard: {
    data: [] as BusinessCardType[],
    loading: true,
  },
  updateBusinessCard: {
    loading: false,
    redirect: false,
  },
};

function extractValidUrl(urlString: string) {
  // Find the index of the second "https"
  const firstHttpsIndex = urlString.indexOf("https");
  const secondHttpsIndex = urlString.indexOf("https", firstHttpsIndex + 1);

  // Extract the valid URL starting from the second "https"
  if (secondHttpsIndex !== -1) {
    return urlString.slice(secondHttpsIndex);
  }

  // Return the original string if the second "https" is not found
  return urlString;
}

const customiseStorefrontSlice = createSlice({
  name: "customiseStorefront",
  initialState,
  reducers: {
    setActiveMenu: (state, action) => {
      state.history.push(state.activeMenu);
      state.activeMenu = action.payload;
    },
    setActiveContent: (state, action) => {
      state.activeContent = action.payload;
    },
    setActiveModal: (state, action) => {
      state.activeModal = action.payload;
    },
    setActivePaymentMenu: (state, action) => {
      state.activePaymentMenu = action.payload;
    },
    setActiveCustomiseStoreInterface: (state, action) => {
      state.activeCustomiseStoreInterface = action.payload;
    },
    openActiveModal: (state, action) => {
      state.isActiveModalOpen = action.payload;
    },

    goBack: (state) => {
      const previousMenu = state.history.pop();
      if (previousMenu) {
        state.activeMenu = previousMenu;
      }
    },
    setSpecificStoreInfoID: (state, action) => {
      state.specificStoreInfo.id = action.payload;
    },
    setHeaderText: (state, action) => {
      state.views.headerDesign.text = action.payload;
    },
    setDescriptionText: (state, action) => {
      state.views.headerDesign.description = action.payload;
    },
    initiateCreateStorefront: (state) => {
      state.createStorefront.loading = true;
      state.createStorefront.errors = initialState.createStorefront.errors;
    },
    createStorefrontSuccessful: (state, action) => {
      const { storefront } = action.payload;
      if (!storefront) return;

      state.createStorefront.loading = false;
      state.activeCustomiseStoreInterface = "mainInterface";
      state.storefrontWithProductData.data.data = [
        ...state.storefrontWithProductData.data.data,
        storefront,
      ];
    },
    createStorefrontFailed: (state, action) => {
      state.createStorefront.loading = false;
      state.createStorefront.errors = action.payload;
    },
    initiateGetSingleStorefront: (state) => {
      state.singleStorefront.loading = true;
      state.singleStorefront.errors = {};
    },
    getSingleStorefrontSuccessful: (state, action) => {
      const { storefront } = action.payload;
      if (!storefront) return;
      state.singleStorefront.data = storefront;
      state.activeContent = "createStorefrontTable";
    },
    getSingleStorefrontFailed: (state, action) => {
      state.singleStorefront.loading = false;
      state.singleStorefront.errors = action.payload;
    },
    initiateGetStoreCustomizations: (state) => {
      state.storeCustomizations.loading = true;
      state.storeCustomizations.errors = {};
    },
    getStoreCustomizationsSuccessful: (state, action) => {
      state.storeCustomizations.data = action.payload?.data;
    },
    getStoreCustomizationsFailed: (state, action) => {
      state.storeCustomizations.loading = false;
      state.storeCustomizations.errors = action.payload;
    },
    initiateGetAllBusinessCard: (state) => {
      state.allBusinessCard.loading = true;
    },
    getAllBusinessCardSuccessful: (state, action) => {
      state.allBusinessCard.loading = false;
      if (action.payload?.business_cards?.length > 0)
        state.allBusinessCard.data = action.payload?.business_cards;
    },
    getAllBusinessCardFailed: (state) => {
      state.allBusinessCard.loading = false;
    },
    initiateUpdateBusinessCard: (state) => {
      state.updateBusinessCard.loading = true;
    },
    updateBusinessCardSuccessful: (state, action) => {
      const cardIndex = state.allBusinessCard.data.findIndex(
        (v: BusinessCardType) =>
          v.id.toString() === action.payload?.data?.id?.toString()
      );
      state.updateBusinessCard.loading = false;
      if (cardIndex === -1) return;
      state.allBusinessCard.data[cardIndex] = action.payload?.data;
      state.updateBusinessCard.redirect = true;
    },
    updateBusinessCardFailed: (state) => {
      state.updateBusinessCard.loading = false;
    },
    setUpdateBusinessCardRedirct: (state) => {
      state.updateBusinessCard.redirect = false;
    },
    initateGetStorefrontWithProductData: (state) => {
      state.storefrontWithProductData.loading = true;
    },
    getStorefrontWithProductDataSuccessful: (state, action) => {
      state.storefrontWithProductData.loading = false;
      state.storefrontWithProductData.data = action.payload;
      if (action.payload.data.length > 0) {
        state.activeCustomiseStoreInterface = "mainInterface";
      } else {
        state.activeCustomiseStoreInterface = "createStorefrontInterface";
        state.activeContent = "createStorefrontForm";
      }
    },
    getStorefrontWithProductDataFailed: (state) => {
      state.storefrontWithProductData.loading = false;
    },
    updateUIField: (state, action) => {
      const { section, field, value } = action.payload;
      console.log(section, field, value);
      type ViewsSection = keyof typeof state.views;
      if (
        section in state.views &&
        field in state.views[section as ViewsSection]
      ) {
        (state.views[section as ViewsSection] as any)[field] = value;
      }
    },
    resetViewOnUnmount: (state) => {
      state.views = initialState.views;
    },
    initateGetCustomiseStoreData: (state) => {
      state.specificStoreInfo.loading = true;
    },
    getCustomiseStoreDataSuccessful: (state, action) => {
      if (!action.payload?.data?.business_id) return;
      state.specificStoreInfo.loading = false;
      state.specificStoreInfo.firstTimeCustomiseStore = false;
      state.views.headerDesign.text = action.payload.data.header_text;
      state.views.footerDesign.text = action.payload.data.footer_text;
      state.views.heroDesign.title = action.payload.data.headline_text;
      state.views.heroDesign.subtitle =
        action.payload.data.headline_description;
      state.views.heroDesign.previewUrl =
        action.payload.data.headline_background_image;
      state.specificStoreInfo.id = action.payload.data.id;
    },
    getCustomiseStoreDataFailed: (state) => {
      state.specificStoreInfo.loading = false;
      state.specificStoreInfo.id = "";
      state.specificStoreInfo.firstTimeCustomiseStore = true;
    },
    initateCreateCustomiseStoreData: (state) => {
      state.specificStoreInfo.loading = true;
      state.specificStoreInfo.saveLoading = true;
    },
    createCustomiseStoreDataSuccessful: (state, action) => {
      state.specificStoreInfo.loading = false;
      state.specificStoreInfo.saveLoading = false;
      state.specificStoreInfo.saveSuccess = true;
      state.specificStoreInfo.saveFailed = false;

      state.specificStoreInfo.loading = false;
      state.specificStoreInfo.firstTimeCustomiseStore = false;
      state.views.headerDesign.text = action.payload.data.header_text;
      state.views.footerDesign.text = action.payload.data.footer_text;
      state.views.heroDesign.title = action.payload.data.headline_text;
      state.views.heroDesign.subtitle =
        action.payload.data.headline_description;
      state.views.heroDesign.previewUrl =
        action.payload.data.headline_background_image;
      state.specificStoreInfo.id = action.payload.data.id;
    },

    createCustomiseStoreDataFailed: (state) => {
      state.specificStoreInfo.loading = false;
      state.specificStoreInfo.saveLoading = false;
      state.specificStoreInfo.saveSuccess = false;
      state.specificStoreInfo.saveFailed = true;
    },
    resetSaveCustomiseStoreDataState: (state) => {
      state.specificStoreInfo.saveSuccess = false;
    },
    initateGetBusinessCardData: (state) => {
      state.businessCard.getBusinessCardLoading = true;
      state.businessCard.businessCardInfo.business_card_image = "";
    },

    getBusinessCardDataSuccessful: (state, action) => {
      state.businessCard.getBusinessCardLoading = false;
      state.businessCard.getBusinessCardSuccess = true;

      if (action.payload.business_card.image) {
        state.businessCard.businessCardInfo.business_card_image =
          extractValidUrl(action.payload.business_card.image);
      }
      if (action.payload.original?.message) {
        state.businessCard.businessCardInfo.business_card_image = "";
        state.businessCard.getBusinessCardSuccess = false;
      }
    },

    getBusinessCardDataFailed: (state, action) => {
      state.businessCard.getBusinessCardLoading = false;
      state.businessCard.getBusinessCardErrors = action.payload;
      // state.businessCard.businessCardInfo.business_card_image = extractValidUrl( action.payload.image_url);
      // console.log(action.payload);
      // console.log(action.payload.image_url);

      console.log("get business card data failed", action.payload);
    },

    initateCreateBusinessCardData: (state) => {
      state.businessCard.generateCardLoading = true;
    },
    createBusinessCardDataSuccessful: (state) => {
      state.businessCard.generateCardLoading = false;
      state.businessCard.generateCardLoading = false;
      state.businessCard.redirect = true;
    },
    createBusinessCardDataFailed: (state) => {
      state.businessCard.generateCardLoading = false;
    },
    resetCreateBusinessCardRedirect: (state) => {
      state.businessCard.redirect = false;
    },

    selectStoreToCreateCard: (state, action) => {
      state.businessCard.store_slug = action.payload.store_slug;
      state.businessCard.store_id = action.payload.store_id;
    },

    initateUpdateCustomiseStoreData: (state) => {
      state.specificStoreInfo.loading = true;
      state.specificStoreInfo.saveLoading = true;
    },

    updateCustomiseStoreDataSuccessful: (state) => {
      state.specificStoreInfo.saveSuccess = true;
      state.specificStoreInfo.saveLoading = false;
      state.specificStoreInfo.saveFailed = false;
      state.specificStoreInfo.loading = false;
    },
    updateCustomiseStoreDataFailed: (state) => {
      state.specificStoreInfo.loading = false;
    },
    setHeroImage(state, action) {
      state.views.heroDesign.image = action.payload;
    },
    setHeroImagePreviewUrl(state, action) {
      state.views.heroDesign.previewUrl = action.payload;
    },
    initiateUpdateStorefront: (state) => {
      state.updateStorefront.loading = true;
    },
    updateStorefrontSuccessful: (state, action) => {
      state.updateStorefront.loading = false;
      state.updateStorefront.reset = true;
      state.singleStorefront.data = action.payload?.storefront;
      state.activeContent = "createStorefrontTable";
    },
    setUpdateStorefrontReset: (state) => {
      state.updateStorefront.reset = false;
    },
    updateStorefrontFailed: (state, action) => {
      state.updateStorefront.loading = false;
      state.updateStorefront.errors = action.payload;
    },
    initiateDeleteStorefront: (state) => {
      state.deleteStorefront.loading = true;
    },
    deleteStorefrontSuccessful: (state, action) => {
      state.deleteStorefront.loading = false;
      state.singleStorefront.data = initialState.singleStorefront.data;
      // state.activeContent = "createStorefrontTable";
      state.activeMenu = "indexMenu";

      state.activeCustomiseStoreInterface = "mainInterface";
      state.deleteStorefront.isDeleted = true;
      // state.activeSubCustomiseStoreInterface="storeOverwiew";
    },
    deleteStorefrontFailed: (state, action) => {
      state.deleteStorefront.loading = false;
      state.deleteStorefront.errors = action.payload;
    },
    resetDeleteStorefront: (state) => {
      state.deleteStorefront.isDeleted = false;
    },
  },
});

export const {
  setActiveMenu,
  resetViewOnUnmount,
  setActiveContent,
  setActiveModal,
  setActivePaymentMenu,
  setActiveCustomiseStoreInterface,
  openActiveModal,
  goBack,
  setSpecificStoreInfoID,
  setHeaderText,
  setHeroImage,
  setHeroImagePreviewUrl,
  setDescriptionText,
  initiateCreateStorefront,
  createStorefrontSuccessful,
  createStorefrontFailed,
  updateUIField,
  initateGetBusinessCardData,
  getBusinessCardDataSuccessful,
  getBusinessCardDataFailed,
  initateCreateBusinessCardData,
  createBusinessCardDataSuccessful,
  createBusinessCardDataFailed,
  initateUpdateCustomiseStoreData,
  updateCustomiseStoreDataSuccessful,
  updateCustomiseStoreDataFailed,
  initateCreateCustomiseStoreData,
  createCustomiseStoreDataFailed,
  createCustomiseStoreDataSuccessful,
  initateGetCustomiseStoreData,
  getCustomiseStoreDataSuccessful,
  getCustomiseStoreDataFailed,
  resetSaveCustomiseStoreDataState,
  initateGetStorefrontWithProductData,
  getStorefrontWithProductDataFailed,
  getStorefrontWithProductDataSuccessful,
  getSingleStorefrontSuccessful,
  getSingleStorefrontFailed,
  initiateGetSingleStorefront,
  selectStoreToCreateCard,
  initiateGetStoreCustomizations,
  getStoreCustomizationsFailed,
  getStoreCustomizationsSuccessful,
  initiateUpdateStorefront,
  updateStorefrontFailed,
  updateStorefrontSuccessful,
  initiateDeleteStorefront,
  deleteStorefrontFailed,
  deleteStorefrontSuccessful,
  resetDeleteStorefront,
  initiateGetAllBusinessCard,
  getAllBusinessCardFailed,
  getAllBusinessCardSuccessful,
  setUpdateStorefrontReset,
  initiateUpdateBusinessCard,
  updateBusinessCardFailed,
  updateBusinessCardSuccessful,
  setUpdateBusinessCardRedirct,
  resetCreateBusinessCardRedirect,
} = customiseStorefrontSlice.actions;

export const customiseStorefrontReducer = customiseStorefrontSlice.reducer;

export const CreateStorefrontAction =
  (data: any) => async (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `storefronts`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateCreateStorefront.type,
        onSuccess: createStorefrontSuccessful.type,
        onError: createStorefrontFailed.type,
        values: data,
      })
    );
  };
export const GetSingleStorefront =
  (storeId: string | number) => async (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `storefronts/${storeId}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGetSingleStorefront.type,
        onSuccess: getSingleStorefrontSuccessful.type,
        onError: getSingleStorefrontFailed.type,
      })
    );
  };
export const GetStoreCustomizations = () => async (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appBusinessService,
      subUrl: `get/all/customization/per/business`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateGetStoreCustomizations.type,
      onSuccess: getStoreCustomizationsSuccessful.type,
      onError: getStoreCustomizationsFailed.type,
    })
  );
};

export const GetStorefrontWithProductDataAction =
  (page = 1) =>
  async (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `storefronts?page=${page}&with_products=true`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initateGetStorefrontWithProductData.type,
        onSuccess: getStorefrontWithProductDataSuccessful.type,
        onError: getStorefrontWithProductDataFailed.type,
      })
    );
  };

export const GetCustomiseStoreDataAction =
  (data: string) => async (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,

        subUrl: `/show-store-customization/${data}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initateGetCustomiseStoreData.type,
        onSuccess: getCustomiseStoreDataSuccessful.type,
        onError: getCustomiseStoreDataFailed.type,
      })
    );
  };

export const UpdateCustomiseStoreDataAction =
  ({ data, customization_id }: { data: any; customization_id: string }) =>
  async (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: serviceBaseUrl,
        subUrl: `api/business/update-store-customization/${customization_id}`,
        method: "POST",
        headers: { "Content-Type": "multipart/form-data" },
        onStart: initateUpdateCustomiseStoreData.type,
        onSuccess: updateCustomiseStoreDataSuccessful.type,
        onError: updateCustomiseStoreDataFailed.type,
        values: data,
      })
    );
  };

export const CreateCustomiseStoreDataAction =
  ({ form, storeId }: { form: FormData; storeId: string }) =>
  async (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: serviceBaseUrl,
        subUrl: `api/business/create-store-customization/${storeId}`,
        method: "POST",
        headers: { "Content-Type": "multipart/form-data" },
        onStart: initateCreateCustomiseStoreData.type,
        onSuccess: createCustomiseStoreDataSuccessful.type,
        onError: createCustomiseStoreDataFailed.type,
        values: form,
      })
    );
  };

export const CreateBusinessCardDataAction =
  ({ storeId, form }: { storeId: string; form: FormData }) =>
  async (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `business-cards/${storeId}`,
        method: "POST",
        headers: { "Content-Type": "multipart/form-data" },
        onStart: initateCreateBusinessCardData.type,
        onSuccess: createBusinessCardDataSuccessful.type,
        onError: createBusinessCardDataFailed.type,
        values: form,
      })
    );
  };

export const UpdateBusinessCardDataAction =
  ({
    storeId,
    cardSlug,
    form,
  }: {
    storeId: string;
    cardSlug: string;
    form: any;
  }) =>
  async (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `business-cards/${cardSlug}/${storeId}`,
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        onStart: initiateUpdateBusinessCard.type,
        onSuccess: updateBusinessCardSuccessful.type,
        onError: updateBusinessCardFailed.type,
        values: form,
      })
    );
  };

export const GetBusinessCardDataAction =
  (data: any) => async (dispatch: AppDispatch) => {
    const { storeId } = data;

    const existingData = localStorage.getItem("businessCardData");
    const businessCardData = existingData ? JSON.parse(existingData) : {};

    if (businessCardData[storeId]) {
      const businessCardSlug = businessCardData[storeId];
      dispatch(
        apiCallBegan({
          base_url: serviceBaseUrl,
          // subUrl: `api/show-store-customization/${data.id}`,
          subUrl: `api/business/business-cards/${businessCardSlug}/${storeId}`,

          method: "GET",
          headers: { "Content-Type": "application/json" },
          onStart: initateGetBusinessCardData.type,
          onSuccess: getBusinessCardDataSuccessful.type,
          onError: getBusinessCardDataFailed.type,
        })
      );
    } else {
      // If business card data does not exist, update the state
      console.log("No business card data found for storeId:", storeId);

      // Dispatch a failure action to update the state
      dispatch(
        getBusinessCardDataFailed({
          message: "No business card data available",
        })
      );
    }
  };

export const UpdateStoreDataAction =
  ({ data, storefrontSlug }: { data: any; storefrontSlug: string }) =>
  async (dispatch: AppDispatch) => {
    data = _.omit(data, ["slug"]);
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `storefronts/${storefrontSlug}`,
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        onStart: initiateUpdateStorefront.type,
        onSuccess: updateStorefrontSuccessful.type,
        onError: updateStorefrontFailed.type,
        values: data,
      })
    );
  };
export const DeleteStoreDataAction =
  (storefrontId: string) => async (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `storefronts/${storefrontId}`,
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        onStart: initiateDeleteStorefront.type,
        onSuccess: deleteStorefrontSuccessful.type,
        onError: deleteStorefrontFailed.type,
      })
    );
  };
export const AllBusinessCardDataAction =
  () => (dispatch: AppDispatch, getState: () => RootState) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `business-cards`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGetAllBusinessCard.type,
        onSuccess: getAllBusinessCardSuccessful.type,
        onError: getAllBusinessCardFailed.type,
      })
    );
  };

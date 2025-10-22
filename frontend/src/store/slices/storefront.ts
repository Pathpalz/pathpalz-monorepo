/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../api";
import { BusinessProductType, ProductType } from "@/interfaces/storefront";
import {
  appAdminService,
  appBusinessService,
  appService,
} from "@/services/axios";
import generateQueryString from "@/utils/stringifyQueryParams";
import { RootState } from "../configureStore";

const serviceBaseUrl = "https://service.pathpalz.com";

const initialState = {
  addProduct: {
    loading: false,
    errors: {
      product_name: [],
      description: [],
      stock_keeping_unit: [],
      price: [],
      compare_price: [],
      stock_quantity: [],
      category: [],
      sub_category: [],
      brand: [],
      tags_or_attributes: [],
    },
    redirect: false,
  },
  editProduct: {
    loading: false,
    errors: {
      product_name: [],
      description: [],
      stock_keeping_unit: [],
      price: [],
      compare_price: [],
      stock_quantity: [],
      category: [],
      sub_category: [],
      brand: [],
      tags_or_attributes: [],
    },
    redirect: false,
  },
  createCategory: {
    loading: false,
    errors: {
      message: "",
      errors: {
        name: [],
        description: [],
      },
    },
  },
  getCategory: {
    loading: false,
    errors: null,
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
  },

  createSubCategory: {
    loading: false,
    errors: {
      message: "",
      errors: {
        name: [],
        description: [],
        category: [],
      },
    },
  },
  getSubCategory: {
    loading: false,
    errors: null,
    data: [],
  },
  productData: {
    loading: false,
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
    error: null,
  },
  deleteSingleProduct: {
    deleteLoading: false,
    deleteError: null,
  },
  assignProductToStore: {
    assignProductToStoreLoading: false,
    assignProductToStoreError: null,
  },
  updateProductInStore: {
    loading: false,
    error: null,
  },
  storeData: {
    availableStoreLoading: true,
    availableStores: [] as any,
    availableStoreError: null,
  },
  uploadXlsxOrCsv: {
    loading: false,
    errors: {},
  },
};

const resetCreateCategoryErrors = () => ({
  message: "",
  errors: {
    name: [],
    description: [],
  },
});

const resetCreateSubCategoryErrors = () => ({
  message: "",
  errors: {
    name: [],
    description: [],
    category: [],
  },
});

const storefrontSlice = createSlice({
  name: "storefront",
  initialState,
  reducers: {
    initiateAddProduct: (state) => {
      state.addProduct.loading = true;
      state.addProduct.errors = initialState.addProduct.errors;
    },
    addProductSuccessful: (state) => {
      state.addProduct.loading = false;
      state.addProduct.redirect = true;
    },
    addProductFailed: (state, action) => {
      state.addProduct.loading = false;
      state.addProduct.redirect = false;
      state.addProduct.errors = action.payload;
    },
    initiateEditProduct: (state) => {
      state.editProduct.loading = true;
      state.editProduct.errors = initialState.editProduct.errors;
    },
    editProductSuccessful: (state) => {
      state.editProduct.loading = false;
      state.editProduct.redirect = true;
    },
    editProductFailed: (state, action) => {
      state.editProduct.loading = false;
      state.editProduct.redirect = false;
      state.editProduct.errors = action.payload;
    },
    resetEditProductRedirect: (state) => {
      state.editProduct.redirect = false;
    },
    resetAddProductRedirect: (state) => {
      state.addProduct.redirect = false;
    },
    initiateCreateCategory: (state) => {
      state.createCategory.loading = true;
      state.createCategory.errors = resetCreateCategoryErrors();
    },
    createCategorySuccessful: (state) => {
      state.createCategory.loading = false;
    },
    createCategoryFailed: (state, action) => {
      state.createCategory.loading = false;
      state.createCategory.errors = action.payload;
    },
    initiateGetCategory: (state) => {
      state.getCategory.loading = true;
    },
    getCategorySuccessful: (state, action) => {
      state.getCategory.loading = false;

      state.getCategory.data = action.payload;
    },
    getCategoryFailed: (state, action) => {
      state.getCategory.loading = false;
      state.getCategory.errors = action.payload;
    },
    initiateUploadCsvXlsx: (state) => {
      state.uploadXlsxOrCsv.loading = true;
    },
    uploadCsvXlsxSuccessful: (state) => {
      state.uploadXlsxOrCsv.loading = false;
    },
    uploadCsvXlsxFailed: (state, action) => {
      state.uploadXlsxOrCsv.loading = false;
      state.uploadXlsxOrCsv.errors = action.payload;
    },

    initiateCreateSubCategory: (state) => {
      state.createSubCategory.loading = true;
      state.createSubCategory.errors = resetCreateSubCategoryErrors();
    },
    createSubCategorySuccessful: (state, action) => {
      state.createSubCategory.loading = false;
      console.log(action.payload);
    },
    createSubCategoryFailed: (state, action) => {
      state.createSubCategory.loading = false;
      state.createSubCategory.errors = action.payload;
    },
    initiateGetSubCategory: (state) => {
      state.getSubCategory.loading = true;
    },
    getSubCategorySuccessful: (state, action) => {
      state.getSubCategory.loading = false;
      console.log(action.payload);
      state.getSubCategory.data = action.payload.data;
    },
    getSubCategoryFailed: (state, action) => {
      state.getSubCategory.loading = false;
      state.getSubCategory.errors = action.payload;
    },
    initiateGetProductData: (state) => {
      state.productData.loading = true;
      // state.addProduct.success = false;
    },
    getProductDataSuccessful: (state, action) => {
      state.productData.loading = false;
      state.productData.data = action.payload;
    },
    getProductDataFailed: (state) => {
      state.productData.loading = false;
      // state.addProduct.success = false;
    },
    initiateDeleteSingleProduct: (state) => {
      state.deleteSingleProduct.deleteLoading = true;
    },
    deleteSingleProductSuccessful: (state, action) => {
      state.deleteSingleProduct.deleteLoading = false;
      console.log(action.payload);
    },
    deleteSingleProductFailed: (state, action) => {
      state.deleteSingleProduct.deleteLoading = false;
    },

    initiateGetStorefrontData: (state) => {
      state.storeData.availableStoreLoading = true;
    },
    getStorefrontDataSuccessful: (state, action) => {
      state.storeData.availableStoreLoading = false;
      state.storeData.availableStores = action.payload;
    },
    getStorefrontDataFailed: (state) => {
      state.storeData.availableStoreLoading = false;
    },
    initiateAssignProductToStore: (state) => {
      state.assignProductToStore.assignProductToStoreLoading = true;
    },
    assignProductToStoreSuccessful: (state) => {
      state.assignProductToStore.assignProductToStoreLoading = false;
    },
    assignProductToStoreFailed: (state) => {
      state.assignProductToStore.assignProductToStoreLoading = false;
    },
    initiateupdateProductInStore: (state) => {
      state.updateProductInStore.loading = true;
    },
    updateProductInStoreSuccessful: (state) => {
      state.updateProductInStore.loading = false;
    },
    updateProductInStoreFailed: (state) => {
      state.updateProductInStore.loading = false;
    },
  },
});

export const {
  initiateAddProduct,
  addProductSuccessful,
  addProductFailed,
  initiateGetProductData,
  getProductDataSuccessful,
  getProductDataFailed,
  initiateGetCategory,
  getCategorySuccessful,
  getCategoryFailed,
  initiateDeleteSingleProduct,
  deleteSingleProductSuccessful,
  deleteSingleProductFailed,
  initiateGetSubCategory,
  getSubCategorySuccessful,
  getSubCategoryFailed,
  initiateGetStorefrontData,
  getStorefrontDataSuccessful,
  getStorefrontDataFailed,
  initiateAssignProductToStore,
  assignProductToStoreSuccessful,
  assignProductToStoreFailed,
  resetAddProductRedirect,
  initiateupdateProductInStore,
  updateProductInStoreFailed,
  updateProductInStoreSuccessful,
  initiateUploadCsvXlsx,
  uploadCsvXlsxFailed,
  uploadCsvXlsxSuccessful,
  initiateEditProduct,
  editProductFailed,
  editProductSuccessful,
  resetEditProductRedirect,
} = storefrontSlice.actions;

export const storefrontReducer = storefrontSlice.reducer;

export const AddProductAction = (formData: FormData) => (dispatch: any) => {
  dispatch(
    apiCallBegan({
      base_url: serviceBaseUrl,
      subUrl: `api/business/products`,
      method: "POST",
      headers: { "Content-Type": "multipart/form-data" },
      onStart: initiateAddProduct.type,
      onSuccess: addProductSuccessful.type,
      onError: addProductFailed.type,
      values: formData,
    })
  );
};
export const EditProductAction =
  ({ formData, productSlug }: { formData: ProductType; productSlug: string }) =>
  (dispatch: any) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `products/${productSlug}`,
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        onStart: initiateEditProduct.type,
        onSuccess: editProductSuccessful.type,
        onError: editProductFailed.type,
        values: formData,
      })
    );
  };

export const GetBusinessStorefronts = () => (dispatch: any) => {
  dispatch(
    apiCallBegan({
      base_url: appBusinessService,
      subUrl: `storefronts`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateGetStorefrontData.type,
      onSuccess: getStorefrontDataSuccessful.type,
      onError: getStorefrontDataFailed.type,
    })
  );
};

export const GetBusinessProductsWithoutStore =
  ({
    per_page = 50,
    brand,
    category,
    price,
    status,
    search,
    page,
    sort_by,
    order,
    sub_category,
  }: {
    brand?: string;
    category?: string;
    price?: string;
    status?: string;
    page?: number;
    per_page?: number;
    sort_by?: string;
    order?: string;
    search?: string;
    sub_category?: string;
  }) =>
  async (dispatch: any) => {
    const queryParams: Record<string, string | number> = {};

    if (page) queryParams.page = page;
    if (sort_by) queryParams.sort_by = sort_by;
    if (order) queryParams.order = order;
    if (per_page) queryParams.per_page = per_page;
    if (brand) queryParams.brand = brand;
    if (category) queryParams.category = category;
    if (price) queryParams.price = price;
    if (status) queryParams.status = status;
    if (search) queryParams.search = search;
    if (sub_category) queryParams.sub_category = sub_category;

    const queryString = generateQueryString(queryParams);
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `products?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGetProductData.type,
        onSuccess: getProductDataSuccessful.type,
        onError: getProductDataFailed.type,
      })
    );
  };

export const GetCategoryDataAction =
  () => (dispatch: any, getState: RootState) => {
    const categories = getState.storefront?.getCategory?.data?.data;
    if (categories?.length > 0) return;
    dispatch(
      apiCallBegan({
        base_url: appService,
        subUrl: `api/categories?per_page=100`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGetCategory.type,
        onSuccess: getCategorySuccessful.type,
        onError: getCategoryFailed.type,
      })
    );
  };

export const GetSubCategoryDataAction =
  () => async (dispatch: any, getState: RootState) => {
    const subCategories = getState.storefront?.getSubCategory?.data;
    if (subCategories?.length > 0) return;
    const getSubCategoryDataResponse = await dispatch(
      apiCallBegan({
        base_url: appService,
        subUrl: `api/sub-categories?per_page=500`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGetSubCategory.type,
        onSuccess: getSubCategorySuccessful.type,
        onError: getSubCategoryFailed.type,
      })
    );
  };

export const DeleteSingleProductDataAction =
  (productSlug: string) => (dispatch: any) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `products/${productSlug}`,
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        onStart: initiateDeleteSingleProduct.type,
        onSuccess: deleteSingleProductSuccessful.type,
        onError: deleteSingleProductFailed.type,
      })
    );
  };

export const AssignProductToStoreDataAction =
  ({
    productSlug,
    storefrontSlug,
  }: {
    productSlug: string;
    storefrontSlug: string;
  }) =>
  async (dispatch: any) => {
    const values = { product: productSlug, storefront: storefrontSlug };
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `products/add-to-store-front`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateAssignProductToStore.type,
        onSuccess: assignProductToStoreSuccessful.type,
        onError: assignProductToStoreFailed.type,
        values,
      })
    );
  };

export const UpdateProductToStoreDataAction =
  ({
    productSlug,
    Product,
  }: {
    productSlug: string;
    Product: BusinessProductType;
  }) =>
  async (dispatch: any) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `products/${productSlug}`,
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        onStart: initiateupdateProductInStore.type,
        onSuccess: updateProductInStoreSuccessful.type,
        onError: updateProductInStoreFailed.type,
        values: Product,
      })
    );
  };

export const UploadCsvXlsx = (values: FormData) => async (dispatch: any) => {
  dispatch(
    apiCallBegan({
      base_url: appBusinessService,
      subUrl: `products/import-bulk-excel`,
      method: "POST",
      headers: { "Content-Type": "multipart/form-data" },
      onStart: initiateUploadCsvXlsx.type,
      onSuccess: uploadCsvXlsxSuccessful.type,
      onError: uploadCsvXlsxFailed.type,
      values,
    })
  );
};

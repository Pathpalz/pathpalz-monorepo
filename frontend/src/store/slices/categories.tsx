import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../api";
import { appAdminService, appService } from "@/services/axios";
import { AppDispatch } from "../configureStore";
import { CategoryType } from "@/interfaces/category";
import { occasionType } from "@/interfaces/giftcard";

const initialState = {
  categories: {
    current_page: 1,
    data: [] as CategoryType[],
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
  productSubCategories: {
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
  auctionCategory: {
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
    loading: {},
  },
  updateCategory: {
    data: {} as CategoryType,
    loading: false,
    redirect: false,
    errors: {} as Record<string, any>,
  },
  deleteCategory: {
    loading: false,
    redirect: false,
  },
  createCategory: {
    data: {} as CategoryType,
    loading: false,
    redirect: false,
    errors: {} as Record<string, any>,
  },
  createOccasion: {
    data: {} as CategoryType,
    loading: false,
    redirect: false,
    errors: {} as Record<string, any>,
  },
};
const Category_Slice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    initiateLoadCategories: (store) => {
      store.loading = true;
    },

    loadCategoriesSuccessful: (store, action) => {
      store.loading = false;
      store.categories = action.payload;
    },
    loadCategoriesFailed: (store) => {
      store.loading = false;
    },
    // UPDATE
    initiateUpdateCategory: (store) => {
      store.updateCategory.loading = true;
      store.updateCategory.errors = {};
    },
    updateCategorySuccessful: (store, action) => {
      store.updateCategory.loading = false;
      const index = store.categories.data.findIndex(
        (c) => c.id?.toString() === action.payload?.data?.id?.toString()
      );
      if (index === -1) return;
      store.categories.data[index] = action.payload.data;
      store.updateCategory.redirect = true;
    },
    updateCategoryFailed: (store, action) => {
      store.updateCategory.loading = false;
      store.updateCategory.errors = action.payload || {};
    },
    redirectUpdateCategoryState: (store) => {
      store.updateCategory.redirect = false;
    },

    // DELETE
    initiateDeleteCategory: (store) => {
      store.deleteCategory.loading = true;
    },
    deleteCategorySuccessful: (store, action) => {
      const actionTyped = action as {
        payload: any;
        meta: { slug: string | number };
        type: string;
      };
      store.deleteCategory.loading = false;
      store.deleteCategory.redirect = true;

      if (actionTyped.meta?.slug)
        store.categories.data = store.categories.data.filter(
          (c) => c.slug !== actionTyped.meta.slug
        );
    },
    deleteCategoryFailed: (store) => {
      store.deleteCategory.loading = false;
    },
    resetDeleteCategoryRedirectState: (store) => {
      store.deleteCategory.redirect = false;
    },

    // CREATE
    initiateCreateCategory: (store) => {
      store.createCategory.loading = true;
      store.createCategory.errors = {};
    },
    createCategorySuccessful: (store, action) => {
      store.createCategory.loading = false;
      store.createCategory.redirect = true;
      store.categories.data = [...store.categories.data, action.payload.data];
    },
    createCategoryFailed: (store, action) => {
      store.createCategory.loading = false;
      store.createCategory.errors = action.payload || {};
    },
    redirectCreateCategoryState: (store) => {
      store.createCategory.redirect = false;
    },

    initiateLoadSubCategories: (store) => {
      store.productSubCategories.loading = true;
    },

    loadSubCategoriesSuccessful: (store, action) => {
      store.loading = false;
      store.productSubCategories.data = action.payload;
    },
    loadSubCategoriesFailed: (store) => {
      store.productSubCategories.loading = false;
    },
    initiateLoadAuctionCategories: (store) => {
      store.loading = true;
    },

    loadAuctionCategoriesSuccessful: (store, action) => {
      store.loading = false;
      store.auctionCategory.data = action.payload;
    },
    loadAuctionCategoriesFailed: (store) => {
      store.loading = false;
    },
    initiateCreateOccasion: (store) => {
      store.createOccasion.loading = true;
      store.createOccasion.errors = {};
    },
    createOccasionSuccessful: (store, action) => {
      store.createOccasion.loading = false;
      store.createOccasion.redirect = true;
      store.categories.data = [...store.categories.data, action.payload.data];
    },
    createOccasionFailed: (store, action) => {
      store.createOccasion.loading = false;
      store.createOccasion.errors = action.payload || {};
    },
    redirectCreateOccasionState: (store) => {
      store.createOccasion.redirect = false;
    },
  },
});

export const categoryReducer = Category_Slice.reducer;
export const {
  initiateLoadCategories,
  loadCategoriesFailed,
  loadCategoriesSuccessful,
  initiateUpdateCategory,
  updateCategorySuccessful,
  updateCategoryFailed,
  redirectUpdateCategoryState,
  initiateDeleteCategory,
  deleteCategorySuccessful,
  deleteCategoryFailed,
  resetDeleteCategoryRedirectState,
  initiateCreateCategory,
  createCategorySuccessful,
  createCategoryFailed,
  redirectCreateCategoryState,
  initiateLoadAuctionCategories,
  loadAuctionCategoriesFailed,
  loadAuctionCategoriesSuccessful,
  initiateLoadSubCategories,
  loadSubCategoriesFailed,
  loadSubCategoriesSuccessful,
  createOccasionFailed,
  createOccasionSuccessful,
  initiateCreateOccasion,
  redirectCreateOccasionState,
} = Category_Slice.actions;

export const GetProductCategories = () => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appService,
      subUrl: `api/categories`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateLoadCategories.type,
      onSuccess: loadCategoriesSuccessful.type,
      onError: loadCategoriesFailed.type,
    })
  );
};
export const GetProductSubCategories = () => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appService,
      subUrl: `api/categories`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateLoadSubCategories.type,
      onSuccess: loadSubCategoriesSuccessful.type,
      onError: loadSubCategoriesFailed.type,
    })
  );
};
export const GetAuctionCategories =
  ({ per_page = 30 }: { per_page?: number }) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appService,
        subUrl: `api/auction-categories?per_page=${per_page}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateLoadAuctionCategories.type,
        onSuccess: loadAuctionCategoriesSuccessful.type,
        onError: loadAuctionCategoriesFailed.type,
      })
    );
  };

// UPDATE category
export const UpdateCategoryAction =
  (slug: string, updatedData: Partial<CategoryType>) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appAdminService,
        subUrl: `categories/${slug}`,
        method: "PUT",
        values: updatedData,
        headers: { "Content-Type": "application/json" },
        onStart: initiateUpdateCategory.type,
        onSuccess: updateCategorySuccessful.type,
        onError: updateCategoryFailed.type,
      })
    );
  };

// DELETE category
export const DeleteCategory = (slug: string) => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appAdminService,
      subUrl: `categories/${slug}`,
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      onStart: initiateDeleteCategory.type,
      onSuccess: deleteCategorySuccessful.type,
      onError: deleteCategoryFailed.type,
      meta: { slug },
    })
  );
};

// CREATE category
export const CreateCategoryAction =
  (
    newCategoryData: Omit<
      Partial<CategoryType>,
      "id" | "slug" | "created_at" | "updated_at" | "deleted_at"
    >
  ) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appAdminService,
        subUrl: `categories`,
        method: "POST",
        values: newCategoryData,
        headers: { "Content-Type": "application/json" },
        onStart: initiateCreateCategory.type,
        onSuccess: createCategorySuccessful.type,
        onError: createCategoryFailed.type,
      })
    );
  };
export const CreateOccasionAction =
  (newOccasionData: any) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appAdminService,
        subUrl: `create-occassion`,
        method: "POST",
        values: newOccasionData,
        headers: { "Content-Type": "multipart/form-data" },
        onStart: initiateCreateOccasion.type,
        onSuccess: createOccasionSuccessful.type,
        onError: createOccasionFailed.type,
      })
    );
  };

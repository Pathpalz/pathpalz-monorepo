import { appUserService } from "@/services/axios";
import { apiCallBegan } from "@/store/api";
import { AppDispatch } from "@/store/configureStore";
import generateQueryString from "@/utils/stringifyQueryParams";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  reviews: {
    data: {
      current_page: 1,
      data: [],
      first_page_url: "",
      from: 1,
      last_page: 1,
      last_page_url: "",
      links: [],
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
  pendingReviews: {
    data: {
      current_page: 1,
      data: [],
      first_page_url: "",
      from: 1,
      last_page: 1,
      last_page_url: "",
      links: [],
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
  updateReview: {
    loading: false,
    errors: {},
  },
  review: {
    data: {},
    loading: false,
    errors: {},
  },
};

const ReviewSlice = createSlice({
  name: "review",
  initialState,
  reducers: {
    initiateAllReviews: (store) => {
      store.reviews.loading = true;
    },
    allReviewsSuccessful: (store, action) => {
      store.reviews.loading = false;
      store.reviews.data = action.payload;
    },
    allReviewsFailed: (store) => {
      store.reviews.loading = false;
    },

    initiatePendingReviews: (store) => {
      store.pendingReviews.loading = true;
    },
    pendingReviewsSuccessful: (store, action) => {
      store.pendingReviews.loading = false;
      store.pendingReviews.data = action.payload;
    },
    pendingReviewsFailed: (store) => {
      store.pendingReviews.loading = false;
    },

    initiateUpdateReviews: (store) => {
      store.updateReview.loading = true;
    },
    updateReviewsSuccessful: (store) => {
      store.updateReview.loading = false;
    },
    updateReviewsFailed: (store) => {
      store.updateReview.loading = false;
    },

    initiateReview: (store) => {
      store.review.loading = true;
    },
    reviewSuccessful: (store, action) => {
      store.review.loading = false;
      store.review.data = action.payload;
    },
    reviewFailed: (store, action) => {
      store.review.loading = false;
      store.review.errors = action.payload || {};
    },
  },
});

export const ReviewReducer = ReviewSlice.reducer;

export const {
  initiateAllReviews,
  allReviewsSuccessful,
  allReviewsFailed,
  initiatePendingReviews,
  pendingReviewsSuccessful,
  pendingReviewsFailed,
  initiateUpdateReviews,
  updateReviewsSuccessful,
  updateReviewsFailed,
  initiateReview,
  reviewSuccessful,
  reviewFailed,
} = ReviewSlice.actions;

export const GetAllReviewsAction =
  ({ per_page = 30 }: { per_page?: number }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, number | string> = {
      per_page,
      customer: 1,
    };

    const queryString = generateQueryString(queryParams);

    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `reviews?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateAllReviews.type,
        onSuccess: allReviewsSuccessful.type,
        onError: allReviewsFailed.type,
      })
    );
  };

export const GetPendingReviewsAction =
  ({ per_page = 30 }: { per_page?: number }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, number | string> = { per_page };

    const queryString = generateQueryString(queryParams);

    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `reviews/pending?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiatePendingReviews.type,
        onSuccess: pendingReviewsSuccessful.type,
        onError: pendingReviewsFailed.type,
      })
    );
  };

export const GetReviewAction = (slug: string) => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appUserService(),
      subUrl: `reviews/${slug}`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateReview.type,
      onSuccess: reviewSuccessful.type,
      onError: reviewFailed.type,
    })
  );
};

export const UpdateReviewAction =
  (slug: string, form: FormData) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `reviews/${slug}`,
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        onStart: initiateUpdateReviews.type,
        onSuccess: updateReviewsSuccessful.type,
        onError: updateReviewsFailed.type,
        values: form,
      })
    );
  };

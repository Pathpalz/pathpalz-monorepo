import { personalInfo } from "@/interfaces/user";
import { authAdminService, authService } from "@/services/axios";
import { apiCallBegan } from "@/store/api";
import { AppDispatch } from "@/store/configureStore";
import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  users: {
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
  verifyKyc: {
    loading: false,
    error: {},
    closePopUp: false,
  },

  remindKyc: {
    loading: false,
    error: {},
  },
};

const User_Slice = createSlice({
  name: "AdminUser",
  initialState,
  reducers: {
    initiateGetUsers: (store) => {
      store.users.loading = true;
    },
    getUsersSuccessful: (store, action) => {
      store.users.loading = false;
      store.users.data = action.payload.users;
    },
    getUsersFailed: (store) => {
      store.users.loading = false;
    },
    initiateVerifyKyc: (store) => {
      store.verifyKyc.loading = true;
    },
    verifyKycSuccessful: (store, action) => {
      store.verifyKyc.loading = false;
      store.verifyKyc.closePopUp = true;
      const userIndex = store.users.data.data.findIndex(
        (user: personalInfo) => user.id === action.payload.data.user_id
      );
      if (userIndex !== -1) {
        (store.users.data.data[userIndex] as personalInfo).kyc =
          action.payload.data;
      }
    },
    initiateRemindKyc: (store) => {
      store.remindKyc.loading = true;
    },
    remindKycSuccessful: (store) => {
      store.remindKyc.loading = false;
    },
    remindKycFailed: (store) => {
      store.remindKyc.loading = false;
    },
    updateAccountStatusSuccessful: (store, action) => {
      store.verifyKyc.loading = false;
      store.verifyKyc.closePopUp = true;
      console.log(action.payload, "paload");
      const userIndex = store.users.data.data.findIndex(
        (user: personalInfo) =>
          user.id?.toString() === action.payload.user.id.toString()
      );
      console.log(userIndex, "index");
      console.log("index");
      if (userIndex !== -1) {
        (store.users.data.data[userIndex] as personalInfo).status =
          action.payload.user.status;
      }
    },
    verifyKycFailed: (store) => {
      store.verifyKyc.loading = false;
      // store.users.loading = false;
    },
    resetKycPopup: (store) => {
      store.verifyKyc.closePopUp = false;
    },
  },
});

export const userReducer = User_Slice.reducer;
export const {
  initiateGetUsers,
  getUsersSuccessful,
  getUsersFailed,
  initiateVerifyKyc,
  verifyKycFailed,
  verifyKycSuccessful,
  initiateRemindKyc,
  remindKycSuccessful,
  remindKycFailed,

  resetKycPopup,
  updateAccountStatusSuccessful,
} = User_Slice.actions;

export const GetAllUsers =
  ({
    perPage = 50,
    page,
    status,
    search,
  }: {
    perPage?: number;
    page?: number | string;
    status?: string;
    search?: string;
  }) =>
  (dispatch: AppDispatch) => {
    const queryParams: Record<string, string | number> = { perPage };

    // Add parameters dynamically if they are provided
    if (status) queryParams.status = status;
    if (search) queryParams.search = search;
    if (page) queryParams.page = page;

    const queryString = new URLSearchParams(
      Object.entries(queryParams).reduce((acc, [key, value]) => {
        acc[key] = value.toString();
        return acc;
      }, {} as Record<string, string>)
    ).toString();
    dispatch(
      apiCallBegan({
        base_url: authService,
        subUrl: `users-with-kyc?${queryString}`,
        method: "GET",
        headers: { "Content-Type": "application/json" },
        onStart: initiateGetUsers.type,
        onSuccess: getUsersSuccessful.type,
        onError: getUsersFailed.type,
      })
    );
  };

export const VerifyUserKYC =
  ({
    status,
    description,
    userId,
  }: {
    status: string;
    description: string;
    userId: string | number;
  }) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: authService,
        subUrl: `/kyc/status/${userId}`,
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        onStart: initiateVerifyKyc.type,
        onSuccess: verifyKycSuccessful.type,
        onError: verifyKycFailed.type,
        values: {
          status,
          status_description: description,
        },
      })
    );
  };

export const RemindKYC =
  ({ userId }: { userId: string | number }) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: authService,
        subUrl: `/kyc/remind`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateRemindKyc.type,
        onSuccess: remindKycSuccessful.type,
        onError: remindKycFailed.type,
        values: {
          user_id: userId,
        },
      })
    );
  };

export const UpdateAccountStatusAction =
  ({
    status,

    userId,
  }: {
    status: "inactive" | "suspended" | "active";

    userId: string | number;
  }) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: authAdminService,
        subUrl: `status`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateVerifyKyc.type,
        onSuccess: updateAccountStatusSuccessful.type,
        onError: verifyKycFailed.type,
        values: {
          status,
          user_id: userId,
        },
      })
    );
  };

import {
  BankType,
  ChangePswdFormData,
  CreateBankDetailsType,
  LoginFormData,
  FormData as UserFormData,
} from "@/interfaces/auth";
import { personalInfo, userKycDocument } from "@/interfaces/user";
import {
  appBusinessService,
  appService,
  appUserService,
  authService,
} from "@/services/axios";
import generateQueryString from "@/utils/stringifyQueryParams";
import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../api";
import { AppDispatch, RootState } from "../configureStore";
import { decodedAuthToken, setToken } from "../helpers/authToken";

interface CountriesType {
  id: number;
  name: string;
  code: string;
}
interface StateType {
  id: number;
  name: string;
  country: CountriesType;
}
interface CitiesType {
  id: number;
  name: string;
}
const initialState = {
  email: "",
  userDetails: {
    data: {
      user: {
        NI: "",
        bvn: "",
        city: "",
        country: "",
        created_at: "",
        dob: "",
        email: "",
        email_verified_at: null,
        first_name: "",
        gender: "",
        house_number: "",
        id: "",
        last_name: "",
        phone_number: "",
        postcode: "",
        profile_image: "",
        refresh_token_expires_at: "",
        service: "",
        street: "",
        status: "",
        state: "",
        updated_at: "",
        usertype: [],
        kyc: {
          business_registration_certificate: "",
          business_registration_number: "",
          created_at: "",
          id: "",
          identity_card: "",
          identity_type: "",
          identity_card_no: "",
          isVerify: 0,
          marital_status: "",
          nationality: "",
          proof_of_address: "",
          status: "",
          status_description: "",
          updated_at: "",
          user_id: "",
          utility_bill: "",
        },
      },
    },
    loading: false,
  },
  DBLocationInfo: {
    countries: [] as CountriesType[],
    states: [] as StateType[],
    cities: [] as CitiesType[],
    loading: false,
  },
  signup: {
    loading: false,
    shouldRedirect: false,
    errors: {
      message: "",
      errors: {
        service: [],
        phone_number: [],
        email: [],
        usertype: [],
        password: [],
        password_confirmation: [],
      },
    },
  },
  adminSignup: {
    loading: false,
    shouldRedirect: false,
    errors: {
      message: "",
      errors: {
        service: [],
        phone_number: [],
        email: [],
        password: [],
        password_confirmation: [],
      },
    },
  },
  login: {
    loading: false,
    showVerifyEmail: false,
    errors: {
      message: "",
      errors: {
        password: [],
        email: [],
      },
    },
  },
  changePswd: {
    loading: false,
    error: {},
    redirect: false,
  },
  login_viaOtp: {
    loading: false,
    shouldRedirect: false,
    data: {
      token: "",
      refresh_token: "",
      expires_in: "",
      usertype: [] as (string | undefined)[],
    },
    errors: {},
  },
  update_profile: {
    loading: false,
    shouldSwitch: false,
    errors: {
      first_name: [],
      last_name: [],
      gender: [],
      dob: [],
      country: [],
      house_number: [],
      phone_number: [],
      postcode: [],
      city: [],
      street: [],
      state: [],
      bvn: [],
      NI: [],
      profile_image: [],
    },
  },
  forgot_pswd: {
    loading: false,
    showChangePswd: false,
    error: "",
  },
  update_kyc: {
    loading: false,
    shouldRedirect: false,
    errors: {
      identity_type: [],
      identity_card_no: [],
      nationality: [],
      marital_status: [],
      business_registration_number: [],
      business_registration_certificate: [],
      identity_card: [],
      proof_of_address: [],
      utility_bill: [],
    },
  },
  loadBrowsingHistory: {
    loading: false,
    errors: {},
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
  storeBrowsingHistory: {
    loading: false,
    errors: {},
    data: {
      session_id: null,
    },
  },
  switchUserType: {
    loading: false,
    shouldReload: false,
  },
  userbanks: {
    loading: false,
    data: [] as BankType[],
  },
  addBank: {
    loading: false,
    redirect: false,
  },
  deleteBank: {
    loading: false,
    redirect: false,
  },
  updateBank: {
    loading: false,
    redirect: false,
  },
};

const auth_slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    initateSignup: (user) => {
      user.signup.loading = true;
      user.signup.errors = {
        message: initialState.signup.errors.message,
        errors: initialState.signup.errors.errors,
      };
    },
    signupSuccessful: (user) => {
      user.signup.loading = false;
      user.signup.shouldRedirect = true;
    },
    signupFailed: (user, action) => {
      user.signup.loading = false;
      user.signup.errors = action.payload;
    },
    initateAdminSignup: (user) => {
      user.adminSignup.loading = true;
      user.adminSignup.errors = {
        message: initialState.adminSignup.errors.message,
        errors: initialState.adminSignup.errors.errors,
      };
    },
    adminSignupSuccessful: (user) => {
      user.adminSignup.loading = false;
      user.adminSignup.shouldRedirect = true;
    },
    adminSignupFailed: (user, action) => {
      user.adminSignup.loading = false;
      user.adminSignup.errors = action.payload;
    },
    initiateLogin: (user) => {
      user.login.loading = true;
      user.login.errors = initialState.login.errors;
    },
    loginSuccessful: (user) => {
      user.login.loading = false;
      user.login.showVerifyEmail = true;
    },
    loginFailed: (user, action) => {
      user.login.loading = false;
      user.login.errors = action.payload;
    },

    resetVerifyEmail: (user) => {
      user.login.showVerifyEmail = false;
    },
    initiateLoadBrowsingHistory: (user) => {
      user.loadBrowsingHistory.loading = true;
    },
    loadBrowsingHistorySuccessful: (user, action) => {
      user.loadBrowsingHistory.loading = false;
      user.loadBrowsingHistory.data = action.payload;
    },
    loadBrowsingHistoryFailed: (user, action) => {
      user.loadBrowsingHistory.loading = false;
      user.loadBrowsingHistory.errors = action.payload;
    },
    initiateStoreBrowsingHistory: (user) => {
      user.storeBrowsingHistory.loading = true;
      user.storeBrowsingHistory.errors =
        initialState.storeBrowsingHistory.errors;
    },
    storeBrowsingHistorySuccessful: (user, action) => {
      user.storeBrowsingHistory.loading = false;
      user.storeBrowsingHistory.data.session_id = action.payload?.session_id;
    },
    storeBrowsingHistoryFailed: (user, action) => {
      user.storeBrowsingHistory.loading = false;
      user.storeBrowsingHistory.errors = action.payload;
    },
    initiateLogin_viaOtp: (user) => {
      user.login_viaOtp.loading = true;
    },
    login_viaOtpSuccessful: (user, action) => {
      const { token, refresh_token } = action.payload;
      setToken("authToken", token);
      setToken("refreshToken", refresh_token);
      user.login_viaOtp.loading = false;
      user.login_viaOtp.shouldRedirect = true;
      user.login_viaOtp.data = action.payload;
    },
    login_viaOtpFailed: (user) => {
      user.login_viaOtp.loading = false;
    },
    initiateForgotPswd: (user) => {
      user.forgot_pswd.loading = true;
      user.forgot_pswd.error = "";
    },
    resetLoginSwitch: (user) => {
      user.login_viaOtp.shouldRedirect = false;
    },
    resetForgotEmailRedirect: (user) => {
      user.forgot_pswd.showChangePswd = false;
    },
    forgotPswdSuccessful: (user) => {
      user.forgot_pswd.loading = false;
      user.forgot_pswd.showChangePswd = true;
    },
    forgotPswdFailed: (user, action) => {
      user.forgot_pswd.loading = false;
      user.forgot_pswd.error = action.payload.message;
    },
    initiateChangePswd: (user) => {
      user.changePswd.loading = true;
      user.changePswd.error = {};
    },
    changePswdSuccessful: (user) => {
      user.changePswd.loading = false;
      user.changePswd.redirect = true;
    },
    changePswdFailed: (user, action) => {
      user.changePswd.loading = false;
      user.changePswd.error = action.payload.message;
    },
    resetChangePswdRedirect: (user) => {
      user.changePswd.redirect = false;
    },
    initiateSwitchUserType: (user) => {
      user.switchUserType.loading = true;
    },
    switchUserTypeSuccessful: (user, action) => {
      user.switchUserType.shouldReload = true;
      user.switchUserType.loading = false;
      const { token, refresh_token } = action.payload?.data;
      if (token) setToken("authToken", token);
      if (refresh_token) setToken("refreshToken", refresh_token);
      user.userDetails.data.user = action.payload.data.user;
    },
    switchUserTypeFailed: (user) => {
      user.switchUserType.loading = false;
    },
    ResetSwitchReload: (user) => {
      user.switchUserType.shouldReload = false;
    },
    initateGetUserDetail: (user) => {
      user.userDetails.loading = true;
    },
    getUserDetailSuccessful: (user, action) => {
      user.userDetails.loading = false;
      user.userDetails.data = action.payload;
      // user.userDetails.data.user.usertype = action.payload.user.usertype[0];
      // user.userDetails.data.user.usertype = action.payload.user.usertype[0];
    },
    getUserDetailFailed: (user) => {
      user.userDetails.loading = false;
    },
    initiateUpdateProfile: (user) => {
      user.update_profile.loading = true;
      user.update_profile.errors = {
        first_name: [],
        last_name: [],
        gender: [],
        dob: [],
        country: [],
        state: [],
        house_number: [],
        phone_number: [],
        postcode: [],
        city: [],
        street: [],
        bvn: [],
        NI: [],
        profile_image: [],
      };
    },
    updateProfileSuccessful: (user, action) => {
      user.update_profile.loading = false;
      user.update_profile.shouldSwitch = true;
      user.userDetails.data.user = {
        ...user.userDetails.data.user,
        ...action.payload?.data?.data,
      };
    },
    resetProfileUpdateSwitch: (user) => {
      user.update_profile.shouldSwitch = false;
    },
    updateProfileFailed: (user, action) => {
      user.update_profile.loading = false;
      user.update_profile.errors = action.payload?.errors;
    },
    initiateUpdateKyc: (user) => {
      user.update_kyc.loading = true;
      user.update_kyc.errors = {
        identity_type: [],
        identity_card_no: [],
        nationality: [],
        marital_status: [],
        business_registration_number: [],
        business_registration_certificate: [],
        identity_card: [],
        proof_of_address: [],
        utility_bill: [],
      };
    },
    updateKycSuccessful: (user) => {
      user.update_kyc.loading = false;
      user.update_kyc.shouldRedirect = true;
    },
    updateKycFailed: (user, action) => {
      user.update_kyc.loading = false;
      user.update_kyc.errors = action.payload?.errors;
    },
    resetKycRedirect: (user) => {
      user.update_kyc.shouldRedirect = false;
    },
    initiateGetUserBanks: (user) => {
      user.userbanks.loading = true;
    },
    getUserBanksSuccessful: (user, action) => {
      user.userbanks.loading = false;
      user.userbanks.data = action.payload;
    },
    getUserBanksFailed: (user) => {
      user.userbanks.loading = false;
    },
    initiateAddBank: (user) => {
      user.addBank.loading = true;
    },
    addBankSuccessful: (user, action) => {
      user.addBank.loading = false;
      user.addBank.redirect = true;
      if (action.payload?.data) {
        user.userbanks.data = [...user.userbanks.data, action.payload?.data];
      }
    },
    addBankFailed: (user) => {
      user.addBank.loading = false;
    },
    resetAddBankRedirect: (user) => {
      user.addBank.redirect = false;
    },
    initiateDeleteBank: (user) => {
      user.deleteBank.loading = true;
    },
    deleteBankSuccessful: (user) => {
      user.deleteBank.loading = false;
      user.deleteBank.redirect = true;
      // user.userbanks.data = action.payload;
    },
    deleteBankFailed: (user) => {
      user.deleteBank.loading = false;
    },
    resetDeleteBankRedirect: (user) => {
      user.deleteBank.redirect = false;
    },
    filterOutBank: (user, action) => {
      user.userbanks.data = user.userbanks.data.filter(
        (v) => v.id !== action.payload
      );
      console.log(action.payload, "action.payload");
      console.log(
        user.userbanks.data.filter((v) => v.id !== action.payload),
        "filter result"
      );
    },
    initiateUpdateBank: (user) => {
      user.updateBank.loading = true;
    },
    updateBankSuccessful: (user, action) => {
      user.updateBank.loading = false;
      user.updateBank.redirect = true;
      const dataIndex = user.userbanks.data.findIndex(
        (v: BankType) => v.id === action.payload?.id
      );
      if (dataIndex !== -1) {
        user.userbanks.data[dataIndex] = action.payload;
      }
      // user.userbanks.data = action.payload;
    },
    resetUpdateBankRedirect: (user) => {
      user.updateBank.redirect = false;
    },
    updateBankFailed: (user) => {
      user.deleteBank.loading = false;
    },
    initiateloadLocationInfo: (user) => {
      user.DBLocationInfo.loading = true;
    },
    loadCountriesInfoSuccessfully: (user, action) => {
      user.DBLocationInfo.loading = false;
      user.DBLocationInfo.countries = action.payload.data;
    },
    loadStatesInfoSuccessfully: (user, action) => {
      user.DBLocationInfo.loading = false;
      user.DBLocationInfo.states = action.payload.data;
    },
    loadCitiesInfoSuccessfully: (user, action) => {
      user.DBLocationInfo.loading = false;
      user.DBLocationInfo.cities = action.payload.data;
    },
    loadLocationInfoFailed: (user, action) => {
      user.DBLocationInfo.loading = false;
      user.DBLocationInfo.cities = action.payload.data;
    },
  },
});

export const authReducer = auth_slice.reducer;

export const {
  initateSignup,
  signupFailed,
  signupSuccessful,
  initateAdminSignup,
  adminSignupFailed,
  adminSignupSuccessful,
  initiateLogin,
  loginFailed,
  loginSuccessful,
  resetVerifyEmail,
  initiateLogin_viaOtp,
  login_viaOtpFailed,
  login_viaOtpSuccessful,
  initiateForgotPswd,
  forgotPswdFailed,
  forgotPswdSuccessful,
  initiateChangePswd,
  changePswdFailed,
  changePswdSuccessful,
  initateGetUserDetail,
  getUserDetailFailed,
  getUserDetailSuccessful,
  initiateUpdateProfile,
  updateProfileFailed,
  updateProfileSuccessful,
  initiateUpdateKyc,
  updateKycSuccessful,
  updateKycFailed,
  resetProfileUpdateSwitch,
  resetKycRedirect,
  initiateLoadBrowsingHistory,
  loadBrowsingHistoryFailed,
  loadBrowsingHistorySuccessful,
  initiateStoreBrowsingHistory,
  storeBrowsingHistoryFailed,
  storeBrowsingHistorySuccessful,
  initiateSwitchUserType,
  switchUserTypeFailed,
  switchUserTypeSuccessful,
  ResetSwitchReload,
  resetForgotEmailRedirect,
  initiateGetUserBanks,
  getUserBanksFailed,
  getUserBanksSuccessful,
  initiateAddBank,
  addBankSuccessful,
  addBankFailed,
  initiateDeleteBank,
  deleteBankSuccessful,
  deleteBankFailed,
  initiateUpdateBank,
  updateBankFailed,
  updateBankSuccessful,
  resetAddBankRedirect,
  resetUpdateBankRedirect,
  resetDeleteBankRedirect,
  filterOutBank,
  initiateloadLocationInfo,
  loadCitiesInfoSuccessfully,
  loadCountriesInfoSuccessfully,
  loadLocationInfoFailed,
  loadStatesInfoSuccessfully,
  resetLoginSwitch,
  resetChangePswdRedirect,
} = auth_slice.actions;

export const UserSignup = (data: UserFormData) => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: authService,
      subUrl: `register`,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      onStart: initateSignup.type,
      onSuccess: signupSuccessful.type,
      onError: signupFailed.type,
      values: data,
    })
  );
};

export const AdminSignup = (data: UserFormData) => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: authService,
      subUrl: `platform/register`,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      onStart: initateAdminSignup.type,
      onSuccess: adminSignupSuccessful.type,
      onError: adminSignupFailed.type,
      values: data,
    })
  );
};

export const UserLogin = (data: LoginFormData) => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: authService,
      subUrl: `login`,
      method: "POST",
      onStart: initiateLogin.type,
      onSuccess: loginSuccessful.type,
      onError: loginFailed.type,
      values: data,
    })
  );
};

export const LoadUserBrowsingHistory =
  () => (dispatch: AppDispatch, getState: any) => {
    const session_id = (getState() as RootState).auth.storeBrowsingHistory.data
      .session_id;
    let params: Record<string, string | number> = {};
    if (session_id) params.session_id = session_id;
    const queryString = generateQueryString(params);

    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `browsing-history?${queryString}`,
        method: "GET",
        onStart: initiateLoadBrowsingHistory.type,
        onSuccess: loadBrowsingHistorySuccessful.type,
        onError: loadBrowsingHistoryFailed.type,
      })
    );
  };

export const StoreUserBrowsingHistory =
  (product_id: number | string) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appUserService(),
        subUrl: `browsing-history`,
        method: "POST",
        onStart: initiateStoreBrowsingHistory.type,
        onSuccess: storeBrowsingHistorySuccessful.type,
        onError: storeBrowsingHistoryFailed.type,
        values: { product_id },
      })
    );
  };

export const UserLogin_viaOtp =
  (data: { email: string; otp: string }) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: authService,
        subUrl: `login/otp`,
        method: "POST",
        onStart: initiateLogin_viaOtp.type,
        onSuccess: login_viaOtpSuccessful.type,
        onError: login_viaOtpFailed.type,
        values: data,
      })
    );
  };

export const UserProfileData = () => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: authService,
      subUrl: `user-details`,
      method: "GET",
      onStart: initateGetUserDetail.type,
      onSuccess: getUserDetailSuccessful.type,
      onError: getUserDetailFailed.type,
    })
  );
};

export const UpdateProfile =
  (data: personalInfo | FormData) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: authService,
        subUrl: `user/profile`,
        method: "POST",
        headers: { "Content-Type": "multipart/form-data" },
        onStart: initiateUpdateProfile.type,
        onSuccess: updateProfileSuccessful.type,
        onError: updateProfileFailed.type,
        values: data,
      })
    );
  };
export const SwitchProfile =
  (usertype: string) => (dispatch: AppDispatch, getState: any) => {
    const localUsertype = decodedAuthToken()?.usertype;
    if (usertype === localUsertype) return;
    dispatch(
      apiCallBegan({
        base_url: authService,
        subUrl: `/user/update-usertype`,
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        onStart: initiateSwitchUserType.type,
        onSuccess: switchUserTypeSuccessful.type,
        onError: switchUserTypeFailed.type,
        values: { usertype },
      })
    );
  };

export const ForgotPassword =
  (data: { email: string }) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: authService,
        subUrl: `forgot-password`,
        method: "POST",
        onStart: initiateForgotPswd.type,
        onSuccess: forgotPswdSuccessful.type,
        onError: forgotPswdFailed.type,
        values: data,
      })
    );
  };
export const ChangePassword =
  (data: ChangePswdFormData) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: authService,
        subUrl: `reset-password`,
        method: "POST",
        onStart: initiateChangePswd.type,
        onSuccess: changePswdSuccessful.type,
        onError: changePswdFailed.type,
        values: data,
      })
    );
  };

export const UpdateKyc =
  (data: userKycDocument | FormData) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: authService,
        subUrl: `user/kyc`,
        method: "POST",
        headers: { "Content-Type": "multipart/form-data" },
        onStart: initiateUpdateKyc.type,
        onSuccess: updateKycSuccessful.type,
        onError: updateKycFailed.type,
        values: data,
      })
    );
  };

export const ListAllBanks = () => (dispatch: AppDispatch) => {
  dispatch(
    apiCallBegan({
      base_url: appBusinessService,
      subUrl: `getBankPerUser`,
      method: "GET",
      headers: { "Content-Type": "application/json" },
      onStart: initiateGetUserBanks.type,
      onSuccess: getUserBanksSuccessful.type,
      onError: getUserBanksFailed.type,
    })
  );
};

export const AddUserBank =
  (data: CreateBankDetailsType) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `addBank`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        onStart: initiateAddBank.type,
        onSuccess: addBankSuccessful.type,
        onError: addBankFailed.type,
        values: data,
      })
    );
  };
export const DeleteUserBank =
  (bankId: string | number) => (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `bank/${bankId}`,
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        onStart: initiateDeleteBank.type,
        onSuccess: deleteBankSuccessful.type,
        onError: deleteBankFailed.type,
      })
    );
  };
export const UpdateUserBank =
  ({
    data,
    bankId,
  }: {
    data: CreateBankDetailsType;
    bankId: number | string;
  }) =>
  (dispatch: AppDispatch) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `updateBank/${bankId}`,
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        onStart: initiateUpdateBank.type,
        onSuccess: updateBankSuccessful.type,
        onError: updateBankFailed.type,
        values: data,
      })
    );
  };

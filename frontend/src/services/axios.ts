import {
  decodedAuthToken,
  getToken,
  removeAuthToken,
  setToken,
} from "@/store/helpers/authToken";
import axios from "axios";

export const authService = "https://auth.pathpalz.com/api";
export const appService = "https://service.pathpalz.com";

export const authUserService = `${authService}/users`;
export const authAdminService = `${authService}/admin`;
export const authBusinessService = `${authService}/business`;

export const appUserService = ()=> {
  const api = getToken("authToken") && decodedAuthToken()?.usertype === "user"
  ? `${appService}/api/users`
  : `${appService}/api`;
  return api;
}

export const appAdminService = `${appService}/api/admin`;
export const appBusinessService = `${appService}/api/business`;

const apiClient = axios.create({
  baseURL: appService,
  headers: {
    "Content-Type": "application/json", 
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const authToken = getToken("authToken");
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const OriginalRequest = error.config;
    if (error.response?.status === 401 && !OriginalRequest._retry) {
      OriginalRequest._retry = true;
      const refresh_token = getToken("refreshToken");
      if (refresh_token) {
        try {
          const response = await axios.post(`${authService}/refresh-token`, {
            refresh_token,
          });
          setToken("authToken", response.data.token);
          setToken("refreshToken", response.data.refresh_token);
          OriginalRequest.headers[
            "Authorization"
          ] = `Bearer ${response.data.token}`;
          return axios(OriginalRequest);
        } catch (error) {
          removeAuthToken("authToken");
          removeAuthToken("refreshToken");
          console.log(error, "catch error in refresh service");
        }
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;

import apiClient, { appBusinessService } from "@/services/axios";
import { Dispatch } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import toast from "react-hot-toast";
import * as actions from "../api";
import { RootState } from "../configureStore";
import { decodedAuthToken } from "../helpers/authToken";

// for authentificattion services use "https://auth.pathpalz.com"

export const baseUrl = "https://service.pathpalz.com/api";
let trackRepeatedOfflineRequest = 0;
const api =
  ({ dispatch, getState }: { dispatch: Dispatch; getState: any }) =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (next: any) =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async (action: any) => {
    if (action.type !== actions.apiCallBegan.type) return next(action);

    const {
      base_url,
      subUrl,
      method,
      values,
      headers,
      onStart,
      onSuccess,
      onError,
      meta,
    } = action.payload;
    // const isConnected = await checkInternetConnection();
    // verify user is online before making request
    // if (!isConnected) {
    // 	if (trackRepeatedOfflineRequest == 1) {
    // 		return;
    // 	}
    // 	trackRepeatedOfflineRequest = 1;
    // 	return toast.error('Check your network connection and reload page');
    // } else {
    // 	trackRepeatedOfflineRequest = 0;
    // }

    if (onStart) dispatch({ type: onStart });
    next(action);
    try {
      const response = await apiClient.request({
        baseURL: base_url ? base_url : baseUrl,
        headers: { ...apiClient.defaults.headers, ...headers },
        url: subUrl,
        method,
        data: values,
      });

      if (onSuccess)
        dispatch({ type: onSuccess, payload: response.data, meta });
      if (response.data?.message) {
        /** shows a success popup */
        if (
          response.data.message === "Browsing history recorded" ||
          response.data.message === "Occasions retrieved successfully" ||
          response.data.message === "Success"
        )
          return;
        toast.success(response.data.message);
      }
      console.log(response.data, "response");

      /**
       * write to handle specific messages
       */
    } catch (error: unknown) {
      // Type guard to check if the error is an AxiosError
      if (error instanceof AxiosError) {
        if (error.response) {
          if (error.response.status >= 400 && error.response.status <= 500) {
            if (error.response.data) {
              if (
                error.response.data.message === "Token not provided" ||
                error.response.data.error === "Token not provided" ||
                error.response.data.message === "Token has expired" ||
                error.response.data.error === "Token has expired" ||
                error.response.data.message ===
                  "Authentication service returned an error: 401" ||
                error.response.data.error ===
                  "Authentication service returned an error: 401"
              ) {
                return;
              } else if (error.response.data.message) {
                toast.error(error.response.data.message);
              } else if (error.response.data.error) {
                toast.error(error.response.data.error);
              }
            }
          }
        }
        if (error.message) {
          toast.error(error.message); // Use `error.message` directly
        } else if (error.code === "ECONNABORTED") {
          toast.error("Request timed out");
        }
        if (onError) {
          return dispatch({
            type: onError,
          });
        }
      } else {
        // Handle other types of errors (non-Axios, unexpected errors)
        toast.error("An unexpected error occurred");
      }
    }
  };
export default api;

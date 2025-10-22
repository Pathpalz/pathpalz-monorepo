import { getToken } from "@/store/helpers/authToken";
import apiClient, { authService } from "./axios";

export const getUser = async (): Promise<any> => {
  try {
    if (!getToken("authToken")) {
      return null;
    }
    const response = await apiClient.get(`/user-details`, {
      baseURL: authService,
    });
    return response.data.user;
  } catch (error) {
    return null;
  }
};

export const switchUser = async (usertype: string): Promise<any> => {
  const response = await apiClient.put(
    `/user/update-usertype`,
    { usertype },
    {
      baseURL: authService,
    }
  );
  return response.data.data;
};

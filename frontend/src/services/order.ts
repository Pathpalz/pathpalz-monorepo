import {
  ICreateOrderRequest,
  IGetOrdersParams,
  IOrder,
  IOrdersResponse,
} from "@/types/order";
import apiClient from "./axios";

export const apiPath = (isUser: boolean) => (isUser ? "/users" : "");

export const getOrders = async (
  isUser: boolean,
  { per_page = 40, status, search, page, email }: IGetOrdersParams
): Promise<IOrdersResponse> => {
  const queryParams: Record<string, string | number> = { per_page };
  if (status) queryParams.status = status;
  if (search) queryParams.search = search;
  if (page) queryParams.page = page;
  if (email) queryParams.email = email;
  const queryString = new URLSearchParams(
    Object.entries(queryParams).reduce((acc, [key, value]) => {
      acc[key] = value.toString();
      return acc;
    }, {} as Record<string, string>)
  ).toString();

  const res = await apiClient.get(
    `/api${apiPath(isUser)}/orders?${queryString}`
  );
  return res.data;
};

export const getOrder = async (
  isUser: boolean,
  id: string
): Promise<IOrdersResponse> => {
  const res = await apiClient.get(`/api${apiPath(isUser)}/orders/${id}`);
  return res.data;
};

export const makeOrder = async (
  isUser: boolean,
  data: ICreateOrderRequest
): Promise<IOrder> => {
  const res = await apiClient.post(`/api${apiPath(isUser)}/orders`, data);
  return res.data.data;
};

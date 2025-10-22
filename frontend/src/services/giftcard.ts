import {
  IGetGiftcardAdminParams,
  IGetGiftcardParams,
  IGiftCard,
  IGiftcardsResponse,
  IOccasions,
} from "@/types/giftcard";
import apiClient from "./axios";
import { apiPath } from "./order";

export const getOccasions = async (): Promise<IOccasions[]> => {
  const res = await apiClient.get(`/api/get/all/occassions`);
  return res.data.data;
};

export const getGiftcards = async ({
  page,
  per_page = 10,
  status,
}: IGetGiftcardParams): Promise<IGiftcardsResponse> => {
  const queryParams: Record<string, string | number> = { per_page };
  if (status) queryParams.status = status;
  if (page) queryParams.page = page;

  const queryString = new URLSearchParams(
    Object.entries(queryParams).reduce((acc, [key, value]) => {
      acc[key] = value.toString();
      return acc;
    }, {} as Record<string, string>)
  ).toString();

  const res = await apiClient.get(
    `api/gift-cards/getAllGiftCards?${queryString}`
  );
  return res.data;
};
export const getGiftcard = async (id: string): Promise<IGiftCard> => {
  const res = await apiClient.get(`/api/gift-cards/${id}`);
  return res.data;
};

export const createGiftcard = async (data: any) => {
  const res = await apiClient.post(`/api/admin/gift-cards/create-cards`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const getGiftcardStats = async () => {
  const res = await apiClient.get(`/api/admin/gift-cards/stats`);
  return res.data;
};

export const getGiftcardPerStore = async (business_id: string | number) => {
  const res = await apiClient.get(
    `/api/admin/gift-cards/business/${business_id}`
  );
  return res.data;
};

export const updateGiftCard = async ({
  id,
  data,
}: {
  id: number | string;
  data: any;
}) => {
  const res = await apiClient.put(
    `/api/admin/gift-cards/update-cards/${id}`,
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return res.data;
};

export const getGiftcardsAdmin = async ({
  page,
  per_page = 10,
  status,
}: IGetGiftcardAdminParams): Promise<IGiftcardsResponse> => {
  const queryParams: Record<string, string | number> = { per_page };
  if (status) queryParams.status = status;
  if (page) queryParams.page = page;

  const queryString = new URLSearchParams(
    Object.entries(queryParams).reduce((acc, [key, value]) => {
      acc[key] = value.toString();
      return acc;
    }, {} as Record<string, string>)
  ).toString();

  const res = await apiClient.get(`/api/admin/gift-cards?${queryString}`);
  return res.data;
};

export const addGiftcardToCart = async (
  isUser: boolean,
  {
    id,
    data,
  }: {
    id: string | number;
    data: any;
  }
) => {
  const res = await apiClient.post(
    `/api${apiPath(isUser)}/gift-cards/${id}/purchase`,
    data
  );
  return res.data;
};

import { storefrontType } from "@/interfaces/storefront";
import apiClient from "./axios";

interface IStorefrontResponse {
  data: storefrontType[];
  current_page: number;
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: any;
  next_page_url: null;
  path: string;
  per_page: number;
  prev_page_url: string;
  to: number;
  total: number;
}

export const createStorefront = async (data: any) => {
  const response = await apiClient.post(`/api/business/storefronts`, data);
  return response.data;
};

export const updateStorefront = async (slug: string, data: any) => {
  const response = await apiClient.put(
    `/api/business/storefronts/${slug}`,
    data
  );
  return response.data;
};

export const getStorefronts = async (
  page: number
): Promise<IStorefrontResponse> => {
  const response = await apiClient.get(
    `/api/business/storefronts?page=${page}&with_products=true`
  );
  return response.data;
};

export const getStorefront = async (id: string): Promise<storefrontType> => {
  const response = await apiClient.get(`/api/business/storefronts/${id}`);
  return response.data.storefront;
};

export const deleteStorefront = async (id: string) => {
  const response = await apiClient.delete(`/api/business/storefronts/${id}`);
  return response.data;
};

export const createStorefrontDesign = async (data: {
  id: string;
  data: any;
}) => {
  const response = await apiClient.post(
    `/api/business/create-store-customization/${data.id}`,
    data.data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

export const updateStorefrontDesign = async (data: {
  id: string;
  data: any;
}) => {
  const response = await apiClient.post(
    `/api/business/update-store-customization/${data.id}`,
    data.data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

export const getStorefrontDesign = async (id: string) => {
  const response = await apiClient.get(
    `/api/business/show-store-customization/${id}`
  );
  return response.data.data;
};

export const getStorefrontDesigns = async () => {
  const response = await apiClient.get(
    `/api/business/get/all/customization/per/business`
  );
  return response.data.data;
};

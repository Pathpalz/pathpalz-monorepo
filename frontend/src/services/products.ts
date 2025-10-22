import {
  IGetProductsParams,
  IProduct,
  IProductsResponse,
} from "@/types/product";
import apiClient from "./axios";

export const getProducts = async ({
  per_page = 100,
  category,
  search,
  min_price,
  max_price,
  sub_category,
  page = 1,
  currency,
  is_global,
}: IGetProductsParams): Promise<IProductsResponse> => {
  const queryParams: Record<string, string | number> = { per_page };
  if (category) queryParams.category = category;
  if (search) queryParams.search = search;
  if (page) queryParams.page = page;
  if (min_price) queryParams.min_price = min_price;
  if (max_price) queryParams.max_price = max_price;
  if (sub_category) queryParams.sub_category = sub_category;
  if (currency) queryParams.currency = currency;
  if (is_global) queryParams.is_global = is_global;
  const queryString = new URLSearchParams(
    Object.entries(queryParams).reduce((acc, [key, value]) => {
      acc[key] = value.toString();
      return acc;
    }, {} as Record<string, string>)
  ).toString();

  const res = await apiClient.get(`/api/products?${queryString}`);
  return res.data;
};

export const getProduct = async (slug: string): Promise<IProduct> => {
  if (!slug) {
    throw "Invalid product slug";
  }
  const res = await apiClient.get(`/api/products/${slug}`);
  return res.data.data;
};

export const getProductReviews = async ({
  per_page = 40,
  slug,
}: {
  per_page?: number;
  slug: string;
}) => {
  const res = await apiClient.get(
    `/api/reviews?per_page=${per_page}&product=${slug}`
  );
  return res.data.data;
};

export const getAlsoBought = async (slug: string) => {
  const res = await apiClient.get(`/api/products/${slug}/also-bought`);
  return res.data;
};

export const deleteProductImage = async (slug: string) => {
  const res = await apiClient.post(
    `/api/business/products/remove-image/${slug}`
  );
  return res.data;
};

export const addProductImageService = async (data: {
  slug: string;
  form: any;
}) => {
  const res = await apiClient.post(
    `/api/business/products/add-image/${data.slug}`,
    data.form,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return res.data;
};

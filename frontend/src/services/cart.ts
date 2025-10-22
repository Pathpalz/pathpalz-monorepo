import { CartItem } from "@/interfaces/cart";
import apiClient from "./axios";

export const cartPath = (isUser: boolean) => (isUser ? "/api/users" : "/api");

interface ICartResponse {
  id: number;
  slug: string;
  user_id: string;
  session_id?: string;
  status: boolean;
  total_price: string;
  discount_amount: number;
  discount_code_id?: string;
  created_at: string;
  updated_at: string;
  currency?: string;
  vat: number;
  total_local_estimated_delivery_time: number;
  total_foreign_estimated_delivery_time: number;
  total_estimated_delivery_time: number;
  items: CartItem[];
}

export const getCarts = async (
  isUser: boolean,
  session_id?: string
): Promise<ICartResponse> => {
  const response = await apiClient.get(`${cartPath(isUser)}/cart`, {
    params: { session_id },
  });
  return response.data.cart;
};

export const addToCart = async (
  isUser: boolean,
  data: {
    session_id: string;
    products: any[];
  }
): Promise<any> => {
  const response = await apiClient.post(
    `${cartPath(isUser)}/cart/add-to-cart`,
    data
  );
  return response.data;
};

export const removeFromCart = async (
  isUser: boolean,
  data: any
): Promise<any> => {
  const response = await apiClient.put(
    `${cartPath(isUser)}/cart/remove-from-cart`,
    data
  );
  return response.data;
};

export const clearCart = async (
  isUser: boolean,
  session_id: string
): Promise<any> => {
  const response = await apiClient.delete(`${cartPath(isUser)}/cart/clear`, {
    data: { session_id },
  });
  return response.data;
};

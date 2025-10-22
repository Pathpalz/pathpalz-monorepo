import { IProduct } from "./product";
import { IShippingAddress, IShippingOption } from "./shipping";
import { IUser } from "./user";

export interface IGetOrdersParams {
  per_page?: number;
  status?: string;
  search?: string;
  email?: string;
  page?: string | number;
}

export interface ICreateOrderRequest {
  session_id?: string | null;
  total_price?: string;
  shipping_option?: string;
  shipping_aaddress?: string;
  status?: string;
  cart?: string;
  shipping_address?: IShippingAddress | string;
  user_details?: any;
}

export interface IOrdersResponse {
  current_page: number;
  data: IOrder[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: [];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface IOrder {
  id?: number;
  vat_amount: number;
  slug: string;
  order_number?: string;
  shipping_cost: string;
  gift_card_amount?: string;
  total_price: string;
  sub_total: string;
  shipping_option_id?: number;
  shipping_address: any;
  status?: string;
  gift_card_id?: string;
  user_id?: number;
  payment_option: string;
  cart_id?: number;
  currency?: string | undefined;
  delivery_date?: string | null;
  created_at: string;
  user?: IUser;
  shipping_details?: IShippingAddress;
  // updated_at?: string;
  items?: IOrderItem[];
  items_count?: number;
}

export interface IOrderItem {
  id: number;
  slug: string;
  order_number?: string;
  order_id: number;
  product_id: number;
  quantity: number;
  currency?: string;
  price?: string;
  gift_card_order?: null | string;
  gift_card_order_id?: string;
  product: IProduct;
  gift_card_id?: string;
  completed_date: null | string;
  status?: string;
  user_id?: number;
  cart_id?: number;
  delivery_date?: string | null;
  shippng_options?: IShippingOption;
}

import { ShippingOption } from "./delivery";
import { ProductType } from "./products";
import { ShippingAddress } from "./shipping";
import { personalInfo } from "./user";

export interface OrderItem {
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
  product: ProductType;
  gift_card_id?: string;
  completed_date: null | string;
  status?: string;
  user_id?: number;
  cart_id?: number;
  delivery_date?: string | null;
  shippng_options?: ShippingOption;
}

export interface OrdersType {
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
  user?: personalInfo;
  shipping_details?: ShippingAddress;
  // updated_at?: string;
  items?: OrderItem[];
  items_count?: number;
}
export interface OrderUserType {
  id: number;
  first_name: string;
  phone_number: string;
  last_name: string;
}
export interface businessOrderType {
  id: number;
  slug: string;
  order_number: string;
  sub_total: string;
  shipping_cost: string;
  gift_card_amount: string;
  total_price: string;
  currency: string;
  shipping_option_id: number;
  shipping_address_id: number | null;
  status: string;
  gift_card_id: number | null;
  user_id: number;
  cart_id: number | null;
  delivery_date: string | null;
  created_at: string;
  updated_at: string;
  items_count: number;
  user: OrderUserType;
  items: OrderItem[];
}
export interface CreateOrder {
  session_id?: string | null;
  total_price?: string;
  shipping_option?: string;
  shipping_aaddress?: string;
  status?: string;
  cart?: string;
  shipping_address?: string | ShippingAddress;
  user_details?: personalInfo | undefined;
}

interface Media {
  slug: number;
  name: string;
  url: string;
}

export interface CreateReturnItem {
  id: number;
  slug: string;
  order_id: number;
  order_item_id: number;
  reason: string;
  comment: string;
  status: string; // You could also make this a union type if status is limited (e.g. "pending" | "approved" | "rejected")
  user_id: number;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
  image: Media[];
  video: Media[];
}
export interface ReturnItem {
  id: number;
  slug: string;
  order_id: number;
  order_item_id: number;
  reason: string;
  comment: string;
  status: string; // You could also make this a union type if status is limited (e.g. "pending" | "approved" | "rejected")
  user_id: number;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
  image: Media[];
  video: Media[];
}

interface MediaItem {
  id: number;
  model_id: string;
  model_type: string;
  uuid: string;
  collection_name: string;
  name: string;
  file_name: string;
  mime_type: string;
  disk: string;
  conversions_disk: string;
  size: number;
  manipulations: any[];
  custom_properties: any[];
  generated_conversions: Record<string, boolean>;
  responsive_images: any[];
  order_column: number;
  created_at: string;
  updated_at: string;
  original_url: string;
  preview_url: string;
}

interface ImageOrVideo {
  slug: number;
  name: string;
  url: string;
}

export interface OrderReturnType {
  id: number;
  slug: string;
  order_id: number;
  order_item_id: number;
  reason: string;
  comment: string;
  status: string;
  user_id: number;
  created_at: string;
  updated_at: string;
  image: ImageOrVideo[];
  video: ImageOrVideo[];
  order: null;
  order_item: OrderItem;
  media: MediaItem[];
}

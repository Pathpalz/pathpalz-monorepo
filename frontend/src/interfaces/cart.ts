export interface CartProductType {
  brand: string;
  business_id: string;
  category_id: string;
  colour: null;
  colour_code: null;
  created_at: string;
  deleted_at: null;
  description: string;
  dimension_unit: null;
  height: null;
  id: string;
  image: { name: string; url: string }[];
  length: null;
  media: [];
  name: string;
  price: string;
  qty: string;
  size: null;
  sku: string;
  slug: string;
  is_global: boolean;
  status: true;
  storefronts: [];
  sub_category_id: string;
  updated_at: string;
  volume: null;
  volume_unit: null;
  weight: null;
  weight_unit: null;
  width: null;
  currency: string;
}

export interface CartItem {
  id: number;
  cart_id: number;
  product_id: number;
  slug: string;
  quantity: number;
  product: CartProductType;
  price: string; // Price is often represented as a string to avoid floating-point precision issues.
  created_at: string; // Timestamps are typically strings in ISO 8601 format.
  updated_at: string;

  currency: string;
  gift_card_order: GiftcardOrderType;
  gift_card_order_id: string;

  rate: string;

  variation_id: null | string;
  // Assuming `product` is another object or null. If so, define the `Product` interface.
}
interface GiftcardOrderType {
  id: string;
  user_id: string;
  gift_card_id: string;
  quantity: string;
  total_price: string;
  currency: string | null;
  name: string | null;
  message: string;
  for: string;
  delivery_channel: string;
  delivery_date: string; // Format: "YYYY-MM-DD HH:mm:ss"
  delivery_emails: string[];
  slug: string;
  status: string;
  created_at: string; // ISO 8601 format
  updated_at: string; // ISO 8601 format
}

export interface CartBasket {
  created_at: string;
  discount_code_id: string;
  total_estimated_deliverry_time: number;
  total_foreign_estimated_deliverry_time: number;
  total_local_estimated_deliverry_time: number;
  vat: number;
  items?: CartItem[];

  price: string;
  product: null | string[];
  quantity: string;
  slug: string;
  status: true;
  total_price: string;
  cart_id: string;
}

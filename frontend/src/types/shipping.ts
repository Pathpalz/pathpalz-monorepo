export interface IShippingAddress {
  id?: number | string;
  slug?: string;
  address_line1?: string;
  address_line2?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
  landmark?: string | null | undefined;
  additional_info?: null | string | undefined;
  user_id?: string;
  is_default?: boolean;
  tracking_number?: string;
  shipping_cost?: string;
  shipping_cost_currency?: string;
  order_id?: string;
}

export interface IShippingOption {
  id?: number;
  slug?: string;
  name?: string;
  price: string;
  currency: string;
  estimated_delivery_time?: string;
  description?: string;

  status?: boolean;
}

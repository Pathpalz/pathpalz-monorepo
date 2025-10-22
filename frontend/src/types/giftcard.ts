export interface IGetGiftcardParams {
  min?: number;
  max?: number;
  per_page?: number;
  status?: string;
  page?: string | number;
}

export interface IGetGiftcardAdminParams {
  per_page?: number;
  status?: string;
  page?: string | number;
}

export interface IGiftCard {
  id: number | string;
  currency: string;
  name: string;
  description?: string;
  business_id: string | null;
  amount: string;
  balance: string;
  is_active: number;
  code: string;
  storefront_id?: string[];
  is_platform_wide?: boolean;
  created_at: string;
  updated_at?: string;
  expiration_date?: string;
  image?: string;
  images: string[];
  bus_id?: string | null;
  rating: string | number;
  creator_id?: string | null;
  customer_id?: string | null;
  occasion_id?: string | null;
  occasion: IOccasions;
  storefront_ids?: string | null;
  delivery_type: "2";
}

export interface IGiftcardsResponse {
  current_page: number;
  data: IGiftCard[];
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

export interface IOccasions {
  created_at: string;
  id: number;
  image: string;
  occasion: string;
  updated_at: string;
}

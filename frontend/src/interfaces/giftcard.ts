export interface CreateGiftCardType {
  name?: string | undefined;
  amount?: number | "";
  description?: string;
  delivery_type?: string;
  occasion_id?: string;
  image?: string[] | File[];
  is_platform_wide?: boolean;
  expiration_date?: string;
  min_value?: string | number;
  max_value?: string | number;
  storefront_id?: number[];
  is_active?: number;
}

export interface occasionType {
  id: number;
  image: string;
  occasion: string;
  subCategory: string;
  created_at: string;
  updated_at: string;
}

export interface GiftCardType {
  id: number | string;
  currency?: string;
  name: string;
  description?: string;
  business_id: string | null;
  amount: string;
  balance: string;
  is_active: number;
  code: string;
  storefront_id?: string;
  is_platform_wide?: string;
  created_at: string;
  updated_at?: string;
  expiration_date?: string;
  image?: string;
  bus_id?: string | null;
  rating: string | number;
  creator_id?: string | null;
  customer_id?: string | null;
  occasion_id?: string | null;
  occassion?: { id: string | number; occasion: string; image: string };
  occasion?: { id: string | number; occasion: string; image: string };
  storefront_ids?: string | null;
}

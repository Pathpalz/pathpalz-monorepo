export interface IGetProductsParams {
  per_page?: number;
  category?: string;
  currency?: string;
  search?: string;
  min_price?: string | number;
  max_price?: string | number;
  page?: string | number;
  sub_category?: string;
  is_global?: number;
}

export interface IProductsResponse {
  current_page: number;
  data: IProduct[];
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
export interface IProduct {
  business_id: string;
  brand: string;
  category: {
    id: string;
    name: string;
  };
  is_global?: boolean;
  symbol: string;
  category_id: string;
  variation: any;
  created_at: string;
  tags: string[];
  deleted_at: null;
  description: string;
  currency: string;
  id: string;
  image: IImage[];
  media: string[];
  name: string;
  price: string;
  qty: string;
  sku: string;
  size: string;
  slug: string;
  colour?: string;
  colour_code?: string;
  status: null;
  rating: number;
  sub_category: {
    id: string;
    name: string;
  };
  storefronts: any[];
  remaining_qty: number;
  variations: IVariation[];
  sub_category_id: string;
  updated_at?: string;
}

export interface IImage {
  url?: string;
  name?: string;
  [key: string]: string | number | undefined;
}

export interface IVariation {
  price: string;
  stock_quantity: string;
  color: string;
  images: string[];
  size: string;
  slug: string;
  id: string;
}

import { Auction_BiddingType } from "./bidding";
import { GiftCardType } from "./giftcard";
import { browsingHistory } from "./user";

export interface ProductSectionType {
  sectionTitle: string;
  products?: ProductType[];
  giftcards?: GiftCardType[];
  customClass?: string;
  history?: browsingHistory[];
  bidding?: Auction_BiddingType[];
  loading?: boolean;
}
export interface FetchProductsType {
  current_page: number;
  data: [];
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
export interface ProductType {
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
  image: productImageType[];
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
  variations: ProductVariation[];
  sub_category_id: string;
  updated_at?: string;
}
export interface ProductVariation {
  price: string;
  stock_quantity: string;
  color: string;
  images: string[];
  size: string;
  slug: string;
  id: string;
}

export interface productImageType {
  url?: string;
  name?: string;
  [key: string]: string | number | undefined;
}

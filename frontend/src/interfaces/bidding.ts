export interface Category {
  id: string;
  name: string;
}

export interface Auction_BiddingType {
  bid_increment: number;
  brand_name: string;
  category: Category;
  category_id?: string;
  colour: string;
  currency: string;
  condition: string;
  created_at?: string | null;
  description: string;
  end_time: string | null;
  estimated_value: number;
  storefront: string;
  highest_bid: number;
  id: string;
  brand?: string;
  images: { name: string; url: string }[];
  material?: string;
  media: string[];
  name: string;
  number_of_items: number;
  storefront_id?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  product?: any | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  product_id: any | null;
  reserve_price: number;
  rule: string;
  slug: string;
  start_price: number;
  start_time: string | null;
  status?: string;
  updated_at?: string | null;
}
export interface Auction_BiddingType2 {
  bid_increment?: number;
  brand_name: string;
  category: Category;
  category_id?: string;
  colour: string;
  condition: string;
  created_at?: string | null;
  description: string;
  end_time: string | null;
  estimated_value: number;
  storefront: { name: string; slug: string; id: string };
  highest_bid?: number;
  id?: string;
  brand?: string;
  images: { name: string; url: string; slug: string | number }[];
  material?: string;
  media?: string[];
  name: string;
  number_of_items: number;
  storefront_id?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  product?: any | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  product_id?: any | null;
  reserve_price: number | null;
  rule?: string;
  slug?: string;
  start_price: number;
  start_time?: string | null;
  status?: string;
  updated_at?: string | null;
}

export interface PaginationLink {
  active: boolean;
  label: string;
  url: string | null;
}

export interface BiddingProductType {
  current_page: number;
  data: Auction_BiddingType[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: PaginationLink[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface BidHistoryType {
  auction: Auction_BiddingType;
  auction_id: string;
  slug: string;
  current_bid: string;
}
export interface CreateNewBidType {
  name?: string;
  category?: string;
  condition?: string;
  storefront?: string;
  number_of_items?: string;
  brand?: string;
  description?: string;
  product?: string;
  material?: string;
  colour?: string;
  reserve_price?: string;
  start_time?: string;
  estimated_value?: string;
  end_time?: string;
  images?: (File | FileList)[] | string[];
  "images[]"?: (File | FileList)[] | string[];
}

export interface ProductType {
  productName?: string;
  name: string;
  description: string;
  id?: string;
  slug?: string;
  country?: string;
  price: string;
  comparePrice?: string;
  is_global?: number;
  qty?: string;
  size: string;
  colour: string;
  stock_quantity: string | undefined;
  category: string;
  latitude?: string;
  longitude?: string;
  sub_category: string;
  brand?: string;
  tagsOrAttributes?: string;
  images?: any[];
  global_delivery_estimate?: string;
  local_delivery_estimate?: string;
  currency: string;
  variations?: {
    id: string;
    size: string;
    price: number;
    images: File | null;
    color: string;
    stock_quantity: number;
  }[];
  image?: any[];
  "images[]"?: any[];
  store?: string;
}
export interface BusinessProductType {
  id: string;
  slug: string;
  name?: string;
  sku?: string;
  category?: { name: string };
  symbol: string;
  currency: string;
  category_id: string;
  sub_category_id: string;
  business_id: string;
  description: string;
  price: string;
  qty: string;
  remaining_qty?: number;
  status: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  brand: string;
  size: string;
  stock_qantity?: number;
  sub_category?: number;
  weight: string | null;
  height: string | null;
  width: string | null;
  length: string | null;
  volume: string | null;
  colour: string;
  colour_code: string;
  weight_unit: string | null;
  dimension_unit: string | null;
  volume_unit: string | null;
  store_name: string;
  store_description: string;
  store_link: string;
  storefronts?: {
    id: number;
    slug: string;
    name: string;
    store_link: string;
    pivot: {
      product_id: string;
      storefront_id: string;
    };
  }[];
  variations?: [];
  image: Array<{
    slug: number;
    name: string;
    url: string;
  }>;
  media: Array<{
    // Define properties of media here
  }>;
}

export interface NodeWithData extends HTMLElement {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
}

export interface ProductData {
  id: number;
  product: string;
  status: string;
  inventory: number;
  category: string;
  brand: string;
  price: string;
  image: string;
}

export interface StorefrontRowData {
  id: number;
  product: string;
  status: string;
  inventory: number;
  category: string;
  brand: string;
  price: string;
  image: string;
  store: string;
}

export interface storefrontType {
  business_id?: string;
  created_at?: string;
  id?: string;
  name?: string;
  products?: BusinessProductType[];
  city?: string;
  state?: string;
  country?: string;
  owner_name?: string;
  slug?: string;
  store_address?: string;
  store_description?: string;
  store_email?: string;
  store_phone_number?: string;
  store_image?: string;
  store_website?: string;
  store_link?: string;
  store_name?: string;
  store_id_id?: string;
  updated_at?: string;
}

export interface ICategoryData {
  slug: string;
  name: string;
}

export interface ISubCategoryData {
  slug?: string;
  name: string;
}

export interface customizedStoreType {
  id: string;
  business_id: string;
  created_at: string;
  footer_text: string;
  header_color: null;
  header_text: string;
  headline_background_image: string;
  headline_description: string;
  headline_text: string;
  headline_text_color: null;
  store_id: string;
  updated_at: string;
}

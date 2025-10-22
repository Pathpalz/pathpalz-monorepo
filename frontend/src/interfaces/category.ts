export interface CategoryType {
  id: number | string;
  slug: string;
  name: string;
  subCategories: string;
  description: string | null;
  business_id: string | number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
export interface CategorysType {
  current_page: number;
  data: CategoryType[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: { url: string; label: string; active: boolean }[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

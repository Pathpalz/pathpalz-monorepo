import { personalInfo } from "./user";

export interface reviewType {
  id?: number;
  slug?: string;
  title?: string;
  message?: string;
  rating?: string;
  user_id?: number;
  status?: boolean;
  product_id?: number;
  product?: string;
  user?: personalInfo;
  created_at?: string;
  fit?: string | boolean;
  isProfileVisible?: boolean;
  updated_at?: string;
}

import React from "react";
import { ProductType } from "./products";

export interface MenuItem {
  name: string;
  icon: string | React.ReactNode; // Could be a React component or icon name, depending on your setup
  to: string;
}
export interface personalInfo {
  id?: number | string;
  insurance?: string;
  NI?: string;
  bvn?: string;
  passport_number?: string;
  country_code?: string;
  city?: string;
  country?: string;
  dob?: string;
  email?: string;
  email_verified_at?: string | null;
  first_name?: string | undefined;
  gender?: string | number | boolean | undefined;
  house_number?: string;
  marital_status?: string;
  landmark?: string | null;
  additional_info?: string | null;
  last_name?: string;
  is_default?: number;
  phone_number?: string;
  postal_code?: string;
  postcode?: string;
  profile_image?: string | null | Blob | undefined;
  service?: string;
  street?: string;
  state?: string;
  address_line1?: string;
  address_line2?: string;
  usertype?: string[];
  kyc?: userKycDocument;
  user?: userKycDocument;
  status?: string;
}

export interface userKycDocument {
  bvn: string;
  identity_type?: string;
  identity_card_no?: string;
  nationality?: string;
  marital_status?: string;
  business_registration_number?: string;
  business_registration_certificate?: string | null | File;
  utility_bill?: string | File | null;
  proof_of_address?: string | File | null;
  isVerify?: number;
  status?: string;
  status_description?: null | string;
  [key: string]: string | number | File | null | undefined;
}

export interface browsingHistory {
  id: number;
  session_id: null | number;
  user_id: number;
  product_id: number;
  viewed_at: string;
  created_at: string;
  updated_at: string;
  product: ProductType;
}

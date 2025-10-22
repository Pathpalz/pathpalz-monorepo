export interface CreateStorefrontForm {
  store_email: string;
  store_address: string;
  store_phone_number: string;
  longitude?: number;
  state?: string;
  country?: string;
  latitude?: number;
  city?: string;
  store_name: string;
  store_description: string;
}

export interface FormData {
  service?: string;
  email?: string;
  tel_code: string;
  phone_number?: string;
  usertype?: string[];
  password?: string;
  password_confirmation?: string;
}
export interface LoginFormData {
  email: string;
  password: string;
}
export interface ChangePswdFormData {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface VerifyEmailProps {
  email: string;
  countdown: number | null;
  resetVerifyEmail: (param: boolean) => void;
  value: boolean;
}
export interface switchUpdateTab {
  profile_img?: File | null | Blob;
  setTabFunc?: React.Dispatch<React.SetStateAction<boolean | string>>;
  resetProfileURl?: React.Dispatch<React.SetStateAction<string>>;
  trackTab?: boolean | string;
}
export interface ForgotPswdType {
  showForgotpswd: (value: boolean) => void;
  showChangePswd: (value: boolean) => void;
  value: boolean;
}
export interface BankType {
  id: number;
  user_id: string;
  account_number: string;
  account_name: string;
  referenceId: null | string;
  bankName: string;
  bankCode: null | string;
  type: string;
  created_at: string;
  updated_at: string;
  deleted_at: null | string;
}
export interface CreateBankDetailsType {
  name?: string;
  bankName?: string;
  account_name: string;
  account_number: string;
  sort_code?: string;
}

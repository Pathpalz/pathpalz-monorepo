export interface TransactionType {
  slug: string;
  currency: string;
  transaction_ref: string;
  description: string;
  date: string;
  status: "successful" | "failed" | "pending" | "processing" | "reversed";
  amount_paid: string;
  total_payable: string;
  user: null | {
    id: number | string;
    name?: string;
    email?: string;
    first_name: string;
  };
  payment_gateway_option: {
    name: string;
  };
  payable?: any;
  symbol: string;
}

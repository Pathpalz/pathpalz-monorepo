import apiClient from "./axios";

interface IForexResponse {
  id: number;
  base: "USD";
  rates: {
    EUR: number;
    GBP: number;
    INR: number;
    JPY: number;
    NGN: number;
    [key: string]: number;
  };
  timestamp: string;
  created_at: string;
  updated_at: string;
}

export const getForex = async (): Promise<IForexResponse> => {
  const response = await apiClient.get("/api/forex-rates");
  return response.data.data;
};

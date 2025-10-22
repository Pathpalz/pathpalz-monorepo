import apiClient from "./axios";

export const getPaymentOptions = async () => {
  const res = await apiClient.get(`/api/payment-gateway-options`);
  return res.data;
};

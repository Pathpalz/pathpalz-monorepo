import { getPaymentOptions } from "@/services/payment";
import { useQuery } from "@tanstack/react-query";

export const useGetPaymentOptions = () => {
  return useQuery({
    queryKey: ["paymentOptions"],
    queryFn: () => getPaymentOptions(),
  });
};

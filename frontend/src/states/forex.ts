import { getForex } from "@/services/forex";
import { useQuery } from "@tanstack/react-query";

export const useGetForex = async () => {
  return useQuery({
    queryKey: ["forex"],
    queryFn: getForex,
  });
};

export const convertCurrency = (
  base: string,
  rates: any,
  amount: number,
  fromCurrency: string,
  toCurrency: string
) => {
  try {
    console.log(amount, fromCurrency, toCurrency);
    const from = fromCurrency.toUpperCase();
    const to = toCurrency.toUpperCase();

    if (from === to) return amount;

    let amountInBase = amount;
    if (from !== base) {
      const fromRate = rates[from];
      if (!fromRate) throw new Error(`Rate for ${from} not found`);
      amountInBase = amount / fromRate;
    }

    const toRate = rates[to];
    if (!toRate) throw new Error(`Rate for ${to} not found`);

    return amountInBase * toRate;
  } catch (err) {
    console.log(err);
    throw err;
  }
};

import { getForex } from "@/services/forex";
import {
  getAlsoBought,
  getProduct,
  getProductReviews,
  getProducts,
} from "@/services/products";
import { IGetProductsParams } from "@/types/product";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { convertCurrency } from "./forex";
import { useSetting } from "./setting";

export function useGetProducts(data: IGetProductsParams) {
  const queryClient = useQueryClient();
  const country = useSetting((state) => state.country);

  return useQuery({
    queryKey: ["products", { data, country }],
    queryFn: async () => {
      const forex = await queryClient.ensureQueryData({
        queryKey: ["forex"],
        queryFn: getForex,
      });
      const { base, rates } = forex;
      const products = await getProducts(data);
      const updatedProducts = await Promise.all(
        products.data.map((product) => {
          if (product?.is_global) {
            const converted = convertCurrency(
              base,
              rates,
              Number(product.price),
              product.currency,
              country.currency
            );
            return {
              ...product,
              price: converted.toString(),
              currency: country.currency,
            };
          }
          return product;
        })
      );

      return { ...products, data: updatedProducts };
    },
  });
}

export function useGetProduct(slug: string) {
  const country = useSetting((state) => state.country);
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ["products", "one", { slug, country }],
    queryFn: async () => {
      const forex = await queryClient.ensureQueryData({
        queryKey: ["forex"],
        queryFn: getForex,
      });
      const { base, rates } = forex;
      const product = await getProduct(slug);
      if (product?.is_global) {
        const converted = convertCurrency(
          base,
          rates,
          Number(product.price),
          product.currency,
          country.currency
        );
        return {
          ...product,
          price: converted.toString(),
          currency: country.currency,
        };
      }
      return product;
    },
  });
}

export function useGetProductReviews(data: {
  slug: string;
  per_page?: number;
}) {
  return useQuery({
    queryKey: ["products", "one", "reviews", data],
    queryFn: async () => getProductReviews(data),
  });
}

export function useGetAlsoBought(slug: string) {
  return useQuery({
    queryKey: ["products", "one", "also-bought", slug],
    queryFn: async () => getAlsoBought(slug),
  });
}

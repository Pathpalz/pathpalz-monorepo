import {
  addToCart,
  clearCart,
  getCarts,
  removeFromCart,
} from "@/services/cart";
import { getSessionId } from "@/utils/sessionId";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useGetUser } from "./user";
import toast from "react-hot-toast";
import { decodedAuthToken } from "@/store/helpers/authToken";
import { useSetting } from "./setting";
import { convertCurrency } from "./forex";
import { getForex } from "@/services/forex";

const CART_QUERY_KEY = ["cart"];

interface ICartProduct {
  product: string;
  quantity: number;
  currency: string;
  is_global: boolean;
  variation?: string;
  gift_card?: string;
}

const checkUserAccess = () => {
  if (
    decodedAuthToken()?.usertype &&
    ["business", "platform"].includes(decodedAuthToken()?.usertype || "")
  ) {
    throw new Error("Switch to a user account to proceed");
  }
};

export const useGetCart = () => {
  const queryClient = useQueryClient();
  const { data: user, isLoading } = useGetUser();
  const country = useSetting((state) => state.country);
  const session_id = getSessionId();
  const isUser = !!user;

  return useQuery({
    queryKey: [...CART_QUERY_KEY, { isUser, session_id, country }],
    queryFn: async () => {
      const forex = await queryClient.ensureQueryData({
        queryKey: ["forex"],
        queryFn: getForex,
      });
      const { base, rates } = forex;
      checkUserAccess();

      const cart = await getCarts(isUser, session_id);

      const updatedItems = await Promise.all(
        cart.items.map((item) => {
          console.log(
            item.product?.is_global,
            item.gift_card_order_id,
            !!item.gift_card_order_id
          );
          console.log(item.product?.is_global || !!item.gift_card_order_id);
          if (item.product?.is_global || !!item.gift_card_order_id) {
            console.log("useCart", item);
            const converted = convertCurrency(
              base,
              rates,
              Number(item.price),
              item.currency,
              country.currency
            );

            return {
              ...item,
              price: converted.toString(),
              currency: country.currency,
            };
          }
          return item;
        })
      );

      // const convertedTotal = convertCurrency(
      //   base,
      //   rates,
      //   Number(cart.total_price),
      //   cart.currency || "",
      //   currency
      // );

      return { ...cart, items: updatedItems };
    },
    enabled: !isLoading,
  });
};

export const useAddToCart = () => {
  const queryClient = useQueryClient();
  const { data: user, isLoading: isUserLoading } = useGetUser();
  const { data: cart, isLoading: isCartLoading } = useGetCart();

  const session_id = getSessionId();
  const isUser = !!user;
  const isLoading = isUserLoading || isCartLoading;

  return useMutation({
    mutationFn: async (product: ICartProduct) => {
      checkUserAccess();

      if (cart?.items && cart.items.length > 0) {
        const lastItemCurrency = cart.items.at(-1)?.product?.currency;
        if (lastItemCurrency !== product.currency && !product.is_global) {
          throw new Error("Cart can only contain same currency items");
        }
      }

      return isLoading
        ? null
        : addToCart(isUser, { session_id, products: [product] });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
      toast.success("Item added to cart successfully");
    },
    onError: (err: any) =>
      toast.error(err?.response?.data?.error || err.message),
  });
};

export const useRemoveFromCart = () => {
  const queryClient = useQueryClient();
  const { data: user, isLoading } = useGetUser();

  const session_id = getSessionId();
  const isUser = !!user;

  return useMutation({
    mutationFn: async (product: ICartProduct) => {
      checkUserAccess();
      return isLoading
        ? null
        : removeFromCart(isUser, { ...product, session_id });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
      toast.success("Item removed from cart successfully");
    },
    onError: (err: any) =>
      toast.error(err?.response?.data?.error || err.message),
  });
};

export const useClearCart = () => {
  const queryClient = useQueryClient();
  const { data: user, isLoading } = useGetUser();

  const session_id = getSessionId();
  const isUser = !!user;

  return useMutation({
    mutationFn: async () => {
      checkUserAccess();
      return isLoading ? null : clearCart(isUser, session_id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
      toast.success("All items removed from cart successfully");
    },
    onError: (err: any) => toast.error(err.message),
  });
};

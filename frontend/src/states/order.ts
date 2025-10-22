import { getOrder, getOrders, makeOrder } from "@/services/order";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useGetUser } from "./user";
import { ICreateOrderRequest, IGetOrdersParams } from "@/types/order";
import { getSessionId } from "@/utils/sessionId";
import toast from "react-hot-toast";
import { useGetCart } from "./cart";
import { create } from "zustand";

interface IOrderState {
  currentOrderSlug?: string;
  setCurrentOrderSlug: (slug: string) => void;
}

export const useOrder = create<IOrderState>((set) => ({
  currentOrderSlug: undefined,
  setCurrentOrderSlug: (slug: string) => set({ currentOrderSlug: slug }),
}));

export const useGetOrders = (params: IGetOrdersParams) => {
  const { data: user, isLoading } = useGetUser();
  const isUser = !!user;

  return useQuery({
    queryKey: ["orders", { isUser, params }],
    queryFn: () => getOrders(isUser, params),
    enabled: !isLoading,
  });
};

export const useGetOrder = (id: string) => {
  const { data: user, isLoading } = useGetUser();
  const isUser = !!user;

  return useQuery({
    queryKey: ["orders", "one", { isUser, id }],
    queryFn: () => getOrder(isUser, id),
    enabled: !isLoading,
  });
};

export const useMakeOrder = () => {
  const queryClient = useQueryClient();
  const { data: user, isLoading: isUserLoading } = useGetUser();
  const { data: cart, isLoading: isCartLoading } = useGetCart();
  const { setCurrentOrderSlug } = useOrder();
  const isUser = !!user;
  const isLoading = isUserLoading || isCartLoading;

  const session_id = cart?.session_id || getSessionId();

  return useMutation({
    mutationFn: async (data: ICreateOrderRequest) => {
      let values = data;
      if (session_id) {
        values = { ...data, session_id };
      }
      return isLoading ? null : makeOrder(isUser, values);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast.success("Order created successfully");
      setCurrentOrderSlug(data?.slug || "");
    },
  });
};

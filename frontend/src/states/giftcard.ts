import { getForex } from "@/services/forex";
import {
  addGiftcardToCart,
  createGiftcard,
  getGiftcard,
  getGiftcards,
  getGiftcardsAdmin,
  getOccasions,
  updateGiftCard,
} from "@/services/giftcard";
import { IGetGiftcardAdminParams, IGetGiftcardParams } from "@/types/giftcard";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { convertCurrency } from "./forex";
import { useSetting } from "./setting";
import { useGetUser } from "./user";

export const useGetGiftcards = (params: IGetGiftcardParams) => {
  const queryClient = useQueryClient();
  const country = useSetting((state) => state.country);

  return useQuery({
    queryKey: ["giftcards", { params, country }],
    queryFn: async () => {
      const forex = await queryClient.ensureQueryData({
        queryKey: ["forex"],
        queryFn: getForex,
      });
      const { base, rates } = forex;

      const giftcardsData = await getGiftcards(params);

      const updatedItems = await Promise.all(
        giftcardsData.data.map((giftcard) => {
          const converted = convertCurrency(
            base,
            rates,
            Number(giftcard.amount),
            giftcard.currency,
            country.currency
          );

          return {
            ...giftcard,
            amount: converted.toString(),
            currency: country.currency,
          };
        })
      );

      return { ...giftcardsData, data: updatedItems };
    },
  });
};

export const useGetGiftcard = (id: string) => {
  const queryClient = useQueryClient();
  const country = useSetting((state) => state.country);

  return useQuery({
    queryKey: ["giftcards", "one", { id, country }],
    queryFn: async () => {
      const forex = await queryClient.ensureQueryData({
        queryKey: ["forex"],
        queryFn: getForex,
      });
      const { base, rates } = forex;
      const giftcard = await getGiftcard(id);
      const converted = convertCurrency(
        base,
        rates,
        Number(giftcard.amount),
        giftcard.currency,
        country.currency
      );
      return {
        ...giftcard,
        amount: converted.toString(),
        currency: country.currency,
      };
    },
  });
};

export const useGetGiftcardsAdmin = (params: IGetGiftcardAdminParams) => {
  return useQuery({
    queryKey: ["giftcards-admins", { params }],
    queryFn: () => getGiftcardsAdmin(params),
  });
};

export const useCreateGiftcards = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => createGiftcard(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["giftcards"] });
    },
  });
};

export const useUpdateGiftcard = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { id: number | string; data: any }) =>
      updateGiftCard(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["giftcards"] });
    },
  });
};

export const useGetOccasions = () => {
  return useQuery({
    queryKey: ["occasions"],
    queryFn: () => getOccasions(),
  });
};

export const useAddGiftcardToCart = () => {
  const queryClient = useQueryClient();
  const { data: user, isLoading } = useGetUser();
  const isUser = !!user;

  return useMutation({
    mutationFn: async ({ data, id }: { id: string | number; data: any }) =>
      isLoading ? null : addGiftcardToCart(isUser, { id, data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
};

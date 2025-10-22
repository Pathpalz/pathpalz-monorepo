import {
  createStorefront,
  createStorefrontDesign,
  deleteStorefront,
  getStorefront,
  getStorefrontDesign,
  getStorefrontDesigns,
  getStorefronts,
  updateStorefront,
  updateStorefrontDesign,
} from "@/services/storefront";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetStores = (page: number) => {
  return useQuery({
    queryKey: ["stores", { page }],
    queryFn: () => getStorefronts(page),
  });
};

export const useGetStore = (id: string) => {
  return useQuery({
    queryKey: ["stores", "one", { id }],
    queryFn: () => getStorefront(id),
  });
};

export const useCreateStore = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createStorefront,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stores"] });
    },
  });
};

export const useUpdateStore = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateStorefront,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stores"] });
    },
  });
};

export const useDeleteStore = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteStorefront,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stores"] });
    },
  });
};

export const useGetStoreDesigns = () => {
  return useQuery({
    queryKey: ["designs"],
    queryFn: () => getStorefrontDesigns(),
  });
};

export const useGetStoreDesign = (id: string) => {
  return useQuery({
    queryKey: ["designs", "one", { id }],
    queryFn: () => getStorefrontDesign(id),
  });
};

export const useCreateStoreDesign = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createStorefrontDesign,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["designs"] });
    },
  });
};

export const useUpdateStoreDesign = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateStorefrontDesign,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["designs"] });
    },
  });
};

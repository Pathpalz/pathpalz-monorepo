import { getUser, switchUser } from "@/services/user";
import { decodedAuthToken, setToken } from "@/store/helpers/authToken";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { create } from "zustand";

interface IUserState {
  type: string;
  updateType: (value: string) => void;
}

export const useUser = create<IUserState>((set) => ({
  type: "user",
  updateType: (value: string) => set({ type: value }),
}));

export const useGetUser = () => {
  const updateType = useUser((state) => state.updateType);

  return useQuery({
    queryKey: ["users", "one"],
    queryFn: async () => {
      const user = await getUser();
      updateType(decodedAuthToken()?.usertype || "");
      return user;
    },
  });
};

export const useSwitchUser = () => {
  const queryClient = useQueryClient();
  const updateType = useUser((state) => state.updateType);

  return useMutation({
    mutationFn: switchUser,
    onSuccess: (data) => {
      const { token, refresh_token } = data;
      if (token) setToken("authToken", token);
      if (refresh_token) setToken("refreshToken", refresh_token);
      queryClient.invalidateQueries({ queryKey: ["users", "one"] });
      updateType(decodedAuthToken()?.usertype || "");
    },
  });
};

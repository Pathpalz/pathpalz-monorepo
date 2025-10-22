import {
  fetchIPInfo,
  getCities,
  getCountries,
  getStates,
} from "@/services/location";
import { useQuery } from "@tanstack/react-query";

export const useFetchIP = () => {
  return useQuery({
    queryKey: ["ipinfo"],
    queryFn: () => fetchIPInfo(),
  });
};

export const useGetCountries = () => {
  return useQuery({
    queryKey: ["countries"],
    queryFn: () => getCountries(),
    select(data) {
      return data.slice().sort((a, b) => a.name.localeCompare(b.name));
    },
  });
};

export const useGetStates = (country: string) => {
  const { data: countries, isLoading } = useGetCountries();
  const countryId = countries?.find((c) => c.name === country)?.id;
  return useQuery({
    queryKey: ["states", { country }],
    queryFn: () => getStates(countryId as number),
    enabled: !!country && !isLoading && !!countryId,
  });
};

export const useGetCities = (country: string, state: string) => {
  const { data: states, isLoading } = useGetStates(country);
  const stateId = states?.find((s) => s.name === state)?.id;
  const countryId = states?.find((s) => s.name === state)?.country.id;

  return useQuery({
    queryKey: ["cities", { country, state }],
    queryFn: () =>
      getCities({ country: countryId as number, state: stateId as number }),
    enabled: !isLoading && !!countryId && !!stateId,
  });
};

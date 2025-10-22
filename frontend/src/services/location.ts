import { ICity, ICountry, IPData, IState } from "@/types/location";
import axios from "axios";
import apiClient from "./axios";

export const fetchIPInfo = async (): Promise<IPData | null> => {
  const response = await axios.get<IPData>("https://ipinfo.io");
  return response.data;
};

export const getCountries = async (): Promise<ICountry[]> => {
  const response = await apiClient.get("/api/list/countries");
  return response.data.data;
};

export const getStates = async (country: number): Promise<IState[]> => {
  const response = await apiClient.get(`/api/list/states?country=${country}`);
  return response.data.data;
};

export const getCities = async ({
  country,
  state,
}: {
  country: number;
  state: number;
}): Promise<ICity[]> => {
  const response = await apiClient.get(
    `/api/list/cities?country=${country}&state=${state}`
  );
  return response.data.data;
};

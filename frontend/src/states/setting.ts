import { create } from "zustand";

interface ISetting {
  country: {
    value: string;
    code: string;
    currency: string;
  };
  selected: {
    code: string;
    currency: string;
  };
  updateCountry: (value: {
    value: string;
    code: string;
    currency: string;
  }) => void;
  updateSelected: (value: { code: string; currency: string }) => void;
}

export const useSetting = create<ISetting>((set) => ({
  selected: { code: "", currency: "" },
  country: {
    value: "",
    currency: "",
    code: "",
  },
  updateCountry: (value: { value: string; code: string; currency: string }) =>
    set({ country: value }),
  updateSelected: (value: { code: string; currency: string }) =>
    set({ selected: value }),
}));

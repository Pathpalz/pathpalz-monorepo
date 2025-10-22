import { create } from "zustand";

interface ICategory {
  selectedCategory: string;
  updateCategory: (value: string) => void;
}

export const useCategory = create<ICategory>((set) => ({
  selectedCategory: "",
  updateCategory: (value: string) => set({ selectedCategory: value }),
}));

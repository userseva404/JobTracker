import { create } from "zustand";

interface ISearchParams {
  search: string;
  setSearch: (text: string) => void;
}

export const useSearchParams = create<ISearchParams>((set) => {
  return {
    search: "",
    setSearch: (text) => set({ search: text }),
  };
});

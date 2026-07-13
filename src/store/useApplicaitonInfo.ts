import { create } from "zustand";

interface IApplicationInfo {
  count: number;
  setCount: (num: number) => void;
}

export const useApplicationInfo = create<IApplicationInfo>((set) => {
  return {
    count: 0,
    setCount: (num) => set({ count: num }),
  };
});

import { create } from "zustand";

interface IAuthModal {
  isOpen: boolean;
  onChange: (e: boolean) => void;
}

export const useAuthModal = create<IAuthModal>((set) => {
  return {
    isOpen: false,
    onChange: (e) => set(() => ({ isOpen: e })),
  };
});

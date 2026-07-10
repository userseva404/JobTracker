import { create } from "zustand";

interface ICreateApplicationModal {
  isOpen: boolean;
  onOpen: (e?: boolean) => void;
}

export const useCreateApplicationModal = create<ICreateApplicationModal>((set) => ({
  isOpen: false,
  onOpen: (e) => {
    if (e !== undefined) {
      set({ isOpen: e });
    } else {
      set((state) => ({ isOpen: !state.isOpen }));
    }
  },
}));

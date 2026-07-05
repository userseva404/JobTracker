import { create } from "zustand";

interface ICreateApplicationModal {
  isOpen: boolean;
  onOpen: (e?: boolean) => void;
}

export const useCreateApplicationModal = create<ICreateApplicationModal>((set) => ({
  isOpen: false,
  onOpen: (e) => {
    console.log(e, "Try do it");

    if (e !== undefined) {
      set({ isOpen: e });
    } else {
      console.log("We here");
      set((state) => ({ isOpen: !state.isOpen }));
    }
  },
}));

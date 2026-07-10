import { Application } from "types/database";
import { create } from "zustand";

interface IUpdateApplicationModal {
  isOpen: boolean;
  onOpen: (e?: boolean, application?: Application) => void;
  application?: Application;
}

export const useUpdateApplicationModal = create<IUpdateApplicationModal>(
  (set) => ({
    isOpen: false,
    onOpen: (e, application) => {
      if (e !== undefined) {
        set({ isOpen: e });
      } else {
        set((state) => ({ isOpen: !state.isOpen }));
      }
      if (application !== undefined) {
        set({ application: application });
      } else {
        set({ application: undefined });
      }
    },
  }),
);

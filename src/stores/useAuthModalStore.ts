import { create } from "zustand";

interface AuthModalStore {
  isOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  toggleAuthModal: () => void;
}

export const useAuthModalStore = create<AuthModalStore>((set) => ({
  isOpen: false,

  openAuthModal: () => set({ isOpen: true }),

  closeAuthModal: () => set({ isOpen: false }),

  toggleAuthModal: () => set((state) => ({ isOpen: !state.isOpen })),
}));

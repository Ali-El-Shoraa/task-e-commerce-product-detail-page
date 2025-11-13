import type { FavoritesState } from "@/types/api.types";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addToFavorites: (product) =>
        set((state) => ({
          favorites: [...state.favorites, product],
        })),

      removeFromFavorites: (productId) =>
        set((state) => ({
          favorites: state.favorites.filter((item) => item.id !== productId),
        })),

      isFavorite: (productId) =>
        get().favorites.some((item) => item.id === productId),

      toggleFavorite: (product) => {
        const { isFavorite, addToFavorites, removeFromFavorites } = get();
        if (isFavorite(product.id)) {
          removeFromFavorites(product.id);
        } else {
          addToFavorites(product);
        }
      },

      getTotalFavorites: () => get().favorites.length,
    }),
    {
      name: "favorites-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

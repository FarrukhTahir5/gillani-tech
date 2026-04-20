import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface WishlistState {
  items: string[];
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  toggleItem: (id: string) => void;
  count: () => number;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (id) =>
        set({ items: [...new Set([...get().items, id])] }),
      removeItem: (id) =>
        set({ items: get().items.filter((i) => i !== id) }),
      isInWishlist: (id) => get().items.includes(id),
      toggleItem: (id) => {
        if (get().items.includes(id)) {
          set({ items: get().items.filter((i) => i !== id) });
        } else {
          set({ items: [...get().items, id] });
        }
      },
      count: () => get().items.length,
    }),
    {
      name: "gillani-tech-wishlist",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

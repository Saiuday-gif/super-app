import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(persist((set) => ({
  profile: {},
  categories: [],
  setProfile: (profile) => set({ profile }),
  setCategories: (categories) => set({ categories }),
}), {
  name: 'user-storage',
}));
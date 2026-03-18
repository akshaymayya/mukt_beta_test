import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      
      setCredentials: (user, token) => set({ user, token }),
      
      logout: () => set({ user: null, token: null }),
      
      updateToken: (token) => set({ token }),
    }),
    {
      name: 'auth-storage', // name of the item in the storage (must be unique)
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);

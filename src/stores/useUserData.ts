import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface UserData {
  token: string | null;
  setToken: (token: string | null) => void;
  reset: () => void;
}
export const useUserData = create<UserData>()(
  persist(
    (set) => ({
      token: null,
      setToken: (token) => set({ token }),
      reset: () => set({ token: null }),
    }),
    {
      version: 1,
      name: 'user-info-storage',
      partialize: (state) => ({
        token: state.token,
      }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

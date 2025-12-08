
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Role } from '@/lib/types';
import { MOCK_USERS } from '@/lib/mock-data';

interface UserState {
  user: User | null;
  login: (user: User) => boolean;
  logout: () => void;
  updateUser: (user: User | null) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      // The login function now directly accepts the user object,
      // as the role and college context are determined during the login flow.
      login: (user) => {
        if (!user) {
          set({ user: null });
          return false;
        }
        set({ user });
        return true;
      },
      logout: () => set({ user: null }),
      updateUser: (user) => set({ user }),
    }),
    {
      name: 'campus-connect-user-storage', // name of the item in storage (must be unique)
    }
  )
);

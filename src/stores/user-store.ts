
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Role } from '@/lib/types';
import { MOCK_USERS } from '@/lib/mock-data';

interface UserState {
  user: User | null;
  isUserLoading: boolean; // Add loading state
  login: (user: User) => boolean;
  logout: () => void;
  updateUser: (user: User | null, isLoading: boolean) => void; // Update to handle loading
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      isUserLoading: true, // Initialize as true
      // The login function now directly accepts the user object,
      // as the role and college context are determined during the login flow.
      login: (user) => {
        if (!user) {
          set({ user: null, isUserLoading: false });
          return false;
        }
        set({ user, isUserLoading: false });
        return true;
      },
      logout: () => set({ user: null, isUserLoading: false }),
      updateUser: (user, isLoading) => set({ user, isUserLoading: isLoading }),
    }),
    {
      name: 'campus-connect-user-storage', // name of the item in storage (must be unique)
    }
  )
);

    
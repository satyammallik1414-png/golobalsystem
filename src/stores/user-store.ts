import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Role } from '@/lib/types';
import { MOCK_USERS } from '@/lib/mock-data';

interface UserState {
  user: User | null;
  login: (role: Role, collegeId: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      login: (role, collegeId) => {
        const user = MOCK_USERS.find(u => u.role === role && u.collegeId === collegeId);
        set({ user });
      },
      logout: () => set({ user: null }),
    }),
    {
      name: 'campus-connect-user-storage', // name of the item in storage (must be unique)
    }
  )
);

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Role } from '@/lib/types';
import { MOCK_USERS } from '@/lib/mock-data';

interface UserState {
  user: User | null;
  login: (email: string, role: Role, collegeId: string) => boolean;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      login: (email, role, collegeId) => {
        // In a real app, you'd have an API call here.
        // We find a user that matches all three criteria.
        const user = MOCK_USERS.find(u => 
          u.email.toLowerCase() === email.toLowerCase() && 
          u.role === role && 
          u.collegeId === collegeId
        );
        
        if (user) {
          set({ user });
          return true;
        }
        
        // If no user is found, we don't update the state and return false.
        set({ user: null });
        return false;
      },
      logout: () => set({ user: null }),
    }),
    {
      name: 'campus-connect-user-storage', // name of the item in storage (must be unique)
    }
  )
);

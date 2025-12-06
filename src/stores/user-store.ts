
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Role } from '@/lib/types';
import { MOCK_USERS } from '@/lib/mock-data';

interface UserState {
  user: User | null;
  login: (email: string, role?: Role, collegeId?: string) => boolean;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      login: (email, role, collegeId) => {
        // Find the user by email.
        const user = MOCK_USERS.find(u => 
          u.email.toLowerCase() === email.toLowerCase()
        );
        
        if (user) {
          // We found the user by email, now let's set their actual role.
          const userWithCorrectRole = { ...user, role: user.role, collegeId: user.collegeId };
          set({ user: userWithCorrectRole });
          return true;
        }
        
        // If no user is found, we don't update the state and return false.
        return false;
      },
      logout: () => set({ user: null }),
    }),
    {
      name: 'campus-connect-user-storage', // name of the item in storage (must be unique)
    }
  )
);

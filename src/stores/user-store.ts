
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Role } from '@/lib/types';
import { MOCK_USERS } from '@/lib/mock-data';

interface UserState {
  user: User | null;
  login: (user: User | null) => boolean;
  logout: () => void;
  updateUser: (user: User | null) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      // The login function is now simplified. It receives the user object from Firebase.
      // We still find the corresponding mock user to get the role and collegeId for this session.
      login: (firebaseUser) => {
        if (!firebaseUser || !firebaseUser.email) {
          set({ user: null });
          return false;
        }

        const mockUser = MOCK_USERS.find(u => 
          u.email.toLowerCase() === firebaseUser.email!.toLowerCase()
        );
        
        if (mockUser) {
          // Combine Firebase user data with mock role/college data
          const userWithRole = { 
            ...firebaseUser,
            id: firebaseUser.id, // Use Firebase UID
            name: firebaseUser.name || 'User',
            email: firebaseUser.email,
            avatarUrl: firebaseUser.avatarUrl || `https://picsum.photos/seed/${firebaseUser.id}/100/100`,
            role: mockUser.role, 
            collegeId: mockUser.collegeId 
          };
          set({ user: userWithRole });
          return true;
        }

        // If user is not in MOCK_USERS, they can still log in but won't have a role or college context.
        // This is useful for new signups that aren't in the mock data.
        set({ user: firebaseUser });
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

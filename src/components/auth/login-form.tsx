
'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LogIn, Loader, Eye, EyeOff } from 'lucide-react';
import { Input } from '../ui/input';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useFirestore } from '@/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import type { User, AdminUser } from '@/lib/types';
import { MOCK_USERS, MOCK_COLLEGES } from '@/lib/mock-data';
import { collection, getDocs, query, where, doc, getDoc } from 'firebase/firestore';

interface LoginFormProps {
  showSignUpLink?: boolean;
}

export function LoginForm({ showSignUpLink = true }: LoginFormProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();
  const { login } = useUserStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isHodLogin = pathname === '/hod-login';
  const isSuperAdminLogin = pathname === '/super-admin-login';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!auth || !firestore) {
        toast({
            variant: "destructive",
            title: "Login Failed",
            description: "Authentication service is not available.",
        });
        setIsLoading(false);
        return;
    }

    try {
      // Step 1: Authenticate with Firebase Auth for all login types
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      
      let finalRole: User['role'] = 'student'; // Default role
      let finalCollegeId = 'c1'; // Default collegeId
      let finalName = firebaseUser.displayName || 'New User';
      let targetRoute = '/dashboard';

      // Step 2: Determine role and permissions based on login type
      if (isSuperAdminLogin) {
          if (email.toLowerCase() !== 'satyammallik4321@gmail.com') {
             throw new Error("This login page is for the super administrator only.");
          }
          // The super admin must exist in the roles_admin collection
          const adminRoleRef = doc(firestore, 'roles_admin', firebaseUser.uid);
          const adminRoleSnap = await getDoc(adminRoleRef);
          if (!adminRoleSnap.exists()) {
              throw new Error("Access denied. You do not have super admin privileges.");
          }
          finalRole = 'admin';
          // Find the user's name from the main users collection
          const userDocSnap = await getDoc(doc(firestore, `colleges/${MOCK_COLLEGES[0].id}/users/${firebaseUser.uid}`));
          if (userDocSnap.exists()) {
            finalName = userDocSnap.data().firstName + ' ' + userDocSnap.data().lastName;
          } else {
             finalName = 'Super Admin';
          }
          finalCollegeId = MOCK_COLLEGES[0].id; // Super admin might belong to a default/first college
          targetRoute = '/dashboard/admin-panel';

      } else if (isHodLogin) {
          let hodUserFound = false;
          let hodData: AdminUser | null = null;
          
          // Since we don't know the HOD's collegeId beforehand, we iterate.
          // This is inefficient but required by the data model.
          // A better model would store HODs in a top-level collection searchable by email.
          const collegesSnapshot = await getDocs(collection(firestore, 'colleges'));
          for (const collegeDoc of collegesSnapshot.docs) {
            const currentCollegeId = collegeDoc.id;
            const adminsQuery = query(
              collection(firestore, 'colleges', currentCollegeId, 'admins'), 
              where('email', '==', email.toLowerCase())
            );
            
            try {
              const adminsSnapshot = await getDocs(adminsQuery);
              if (!adminsSnapshot.empty) {
                hodUserFound = true;
                hodData = adminsSnapshot.docs[0].data() as AdminUser;
                finalName = hodData.name;
                finalCollegeId = currentCollegeId;
                break; // Exit loop once HOD is found
              }
            } catch (e) {
                // This will throw a permission error if the HOD is not part of the college being queried.
                // We can ignore these errors and continue searching.
                if ((e as any).code === 'permission-denied') {
                  continue;
                }
                // If it's a different error, rethrow it.
                throw e;
            }
          }
          
          if (!hodUserFound) {
            throw new Error("Your account does not have HOD permissions or is not registered.");
          }

          finalRole = 'admin'; // HODs are a type of admin in this system
          targetRoute = '/create-admin'; // Redirect HOD to the HOD creation page

      } else {
        // Regular user login (student/teacher)
        const mockUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (mockUser) {
            finalRole = mockUser.role;
            finalCollegeId = mockUser.collegeId;
            finalName = mockUser.name;
        } else {
            // Fallback for a user in Auth but not in our mock data
            // In a real app, you'd fetch their profile from Firestore.
            finalName = firebaseUser.displayName || 'New User';
            finalCollegeId = MOCK_COLLEGES[0].id; // Default to first college if not found
            finalRole = 'student';
        }
        targetRoute = '/dashboard';
      }

      // Step 3: Create user session
      const user: User = {
        id: firebaseUser.uid,
        name: finalName,
        email: firebaseUser.email!,
        role: finalRole,
        collegeId: finalCollegeId,
        avatarUrl: firebaseUser.photoURL || `https://picsum.photos/seed/${firebaseUser.uid}/100/100`,
      };

      login(user);
      
      toast({
        title: 'Login Successful',
        description: `Welcome back, ${user.name.split(' ')[0]}!`,
      });

      router.push(targetRoute);

    } catch (error: any) {
      // Sign out if any part of the post-auth flow fails to prevent partial login states
      if (auth.currentUser) {
          await auth.signOut();
      }
      let errorMessage = "An unknown error occurred.";
      if (error.code) { // Firebase Auth errors
          switch (error.code) {
              case 'auth/user-not-found':
              case 'auth/wrong-password':
              case 'auth/invalid-credential':
                  errorMessage = "Invalid email or password. Please try again.";
                  break;
              default:
                  errorMessage = "An error occurred during login. Please check the console.";
                  console.error("Login Error:", error);
          }
      } else { // Custom errors thrown in the try block
        errorMessage = error.message;
      }
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getTitle = () => {
    if (isHodLogin) return 'HOD Sign In';
    if (isSuperAdminLogin) return 'Super Admin Sign In';
    return 'Sign In';
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{getTitle()}</CardTitle>
        <CardDescription>Enter your credentials to access your panel.</CardDescription>
      </CardHeader>
      <form onSubmit={handleLogin}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="Enter your email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              {!isHodLogin && !isSuperAdminLogin && (
                <Link
                  href="#"
                  className="ml-auto inline-block text-sm underline"
                >
                  Forgot your password?
                </Link>
              )}
            </div>
            <div className="relative">
              <Input 
                id="password" 
                type={showPassword ? 'text' : 'password'}
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="sr-only">
                  {showPassword ? 'Hide password' : 'Show password'}
                </span>
              </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? <Loader className="animate-spin" /> : <LogIn />}
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
           {showSignUpLink && (
            <p className="text-sm text-muted-foreground">
              Don&apos;t have an account?{' '}
              <Link href="/signup" className="underline">
                Sign up
              </Link>
            </p>
           )}
        </CardFooter>
      </form>
    </Card>
  );
}

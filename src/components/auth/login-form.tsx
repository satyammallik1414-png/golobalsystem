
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
import { MOCK_USERS } from '@/lib/mock-data';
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
  const [email, setEmail] = useState(pathname.includes('super-admin') ? 'satyammallik4321@gmail.com' : '');
  const [password, setPassword] = useState(pathname.includes('super-admin') ? 'satyam@2006' : '');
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
      // Step 1: Authenticate with Firebase Auth
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      let finalUser: User | null = null;
      let targetRoute = '/dashboard';

      // Step 2: Determine Role and College based on login path
      if (isSuperAdminLogin) {
        const adminRoleRef = doc(firestore, 'roles_admin', firebaseUser.uid);
        const adminRoleSnap = await getDoc(adminRoleRef);
        if (!adminRoleSnap.exists()) {
          // Sign out the user because they aren't a super admin
          await auth.signOut();
          throw new Error("Access denied. You do not have super admin privileges.");
        }
        finalUser = {
          id: firebaseUser.uid,
          name: "Super Admin",
          email: firebaseUser.email!,
          role: 'admin',
          collegeId: 'c1', // Super admin might have a default or global context
          avatarUrl: `https://picsum.photos/seed/${firebaseUser.uid}/100/100`,
        };
        targetRoute = '/dashboard/admin-panel';

      } else if (isHodLogin) {
        const collegesSnapshot = await getDocs(collection(firestore, 'colleges'));
        let hodFound = false;
        for (const collegeDoc of collegesSnapshot.docs) {
          const adminsQuery = query(collection(firestore, `colleges/${collegeDoc.id}/admins`), where('email', '==', email.toLowerCase()));
          const adminsSnapshot = await getDocs(adminsQuery);
          if (!adminsSnapshot.empty) {
            const hodData = adminsSnapshot.docs[0].data() as AdminUser;
            finalUser = {
              id: firebaseUser.uid,
              name: hodData.name,
              email: firebaseUser.email!,
              role: 'admin',
              collegeId: collegeDoc.id,
              avatarUrl: `https://picsum.photos/seed/${firebaseUser.uid}/100/100`,
            };
            targetRoute = '/create-admin';
            hodFound = true;
            break;
          }
        }
        if (!hodFound) {
          await auth.signOut();
          throw new Error("Your account does not have HOD permissions or is not registered.");
        }

      } else {
        // Regular user login (Student or Teacher)
        const teacherRoleRef = doc(firestore, 'roles_teacher', firebaseUser.uid);
        const teacherRoleSnap = await getDoc(teacherRoleRef);
        const userRole = teacherRoleSnap.exists() ? 'teacher' : 'student';

        const mockUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
        finalUser = {
          id: firebaseUser.uid,
          name: mockUser?.name || firebaseUser.displayName || 'New User',
          email: firebaseUser.email!,
          role: userRole,
          collegeId: mockUser?.collegeId || 'c1',
          avatarUrl: firebaseUser.photoURL || `https://picsum.photos/seed/${firebaseUser.uid}/100/100`,
        };
      }
      
      // Step 3: Set user in state and redirect
      if (finalUser) {
        login(finalUser);
        toast({
          title: 'Login Successful',
          description: `Welcome back, ${finalUser.name.split(' ')[0]}!`,
        });
        router.push(targetRoute);
      } else {
         throw new Error("Could not determine user profile.");
      }

    } catch (error: any) {
      // Ensure user is signed out if any part of the post-auth logic fails, unless it was already a known auth error
      if (auth.currentUser && !error.code?.startsWith('auth/')) {
        await auth.signOut();
      }

      let errorMessage = "An unknown error occurred.";
      if (error.code) {
        switch (error.code) {
          case 'auth/user-not-found':
          case 'auth/wrong-password':
          case 'auth/invalid-credential':
            errorMessage = "Invalid email or password. Please try again.";
            break;
          case 'permission-denied':
             errorMessage = "Permission denied. Please check your security rules.";
             break;
          default:
            errorMessage = `An error occurred during login: ${error.message}`;
        }
      } else {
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

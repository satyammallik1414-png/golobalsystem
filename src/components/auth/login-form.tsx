
'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LogIn, Loader } from 'lucide-react';
import { Input } from '../ui/input';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useFirestore } from '@/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import type { User, AdminUser } from '@/lib/types';
import { MOCK_USERS, MOCK_COLLEGES } from '@/lib/mock-data';
import { collection, getDocs, query, where } from 'firebase/firestore';

interface LoginFormProps {
  showSignUpLink?: boolean;
}

export function LoginForm({ showSignUpLink = true }: LoginFormProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();
  const login = useUserStore((state) => state.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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
    
    const isHodLogin = pathname === '/hod-login';

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      
      const mockUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      let finalRole = mockUser?.role || 'student';
      let finalCollegeId = mockUser?.collegeId || 'c1';

      if (isHodLogin) {
        let hodUserFound = false;
        // In a real app, you would have a more efficient way to query across all colleges.
        // For this mock setup, we iterate through the known colleges.
        for (const college of MOCK_COLLEGES) {
          const adminsQuery = query(collection(firestore, 'colleges', college.id, 'admins'), where('email', '==', email));
          const adminsSnapshot = await getDocs(adminsQuery);
          if (!adminsSnapshot.empty) {
            hodUserFound = true;
            finalCollegeId = college.id;
            break; // Exit loop once user is found
          }
        }
        
        if (!hodUserFound) {
          throw new Error("You do not have permission to access the HOD panel.");
        }
        
        // If the user is logging into HOD panel, we can assign them an 'admin' role for the session
        finalRole = 'admin';
      } else if (mockUser?.role === 'admin' && !isHodLogin) {
         // This is a regular admin, not an HOD
      }


      const user: User = {
        id: firebaseUser.uid,
        name: firebaseUser.displayName || mockUser?.name || 'New User',
        email: firebaseUser.email!,
        role: finalRole,
        collegeId: finalCollegeId,
        avatarUrl: firebaseUser.photoURL || mockUser?.avatarUrl || `https://picsum.photos/seed/${firebaseUser.uid}/100/100`,
      };

      const success = login(user);

      if (success) {
        if (isHodLogin) {
            router.push('/hod-panel');
        } else {
            router.push('/dashboard');
        }
      } else {
        throw new Error("Failed to log in with user store.");
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message || "No user found with the specified email. Please check your credentials or sign up.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{isHodLogin ? 'HOD Sign In' : 'Sign In'}</CardTitle>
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
              {!isHodLogin && (
                <Link
                  href="#"
                  className="ml-auto inline-block text-sm underline"
                >
                  Forgot your password?
                </Link>
              )}
            </div>
            <Input 
              id="password" 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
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

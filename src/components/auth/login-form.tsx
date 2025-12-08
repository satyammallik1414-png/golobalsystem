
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
import { MOCK_USERS } from '@/lib/mock-data';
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
        // Find the collegeId from any existing admin user. This is a simplification.
        // In a real app, you might have a fixed college or a selection mechanism.
        const adminsCollection = collection(firestore, 'colleges');
        const q = query(collection(adminsCollection, 'c1', 'admins'), where('email', '==', email));
        const adminsSnapshot = await getDocs(q);

        if (adminsSnapshot.empty) {
            let foundInOtherCollege = false;
             // A real app might iterate through all collegeIds
            const collegesToCheck = ['c2'];
            for (const collegeId of collegesToCheck) {
                 const otherAdminsQuery = query(collection(firestore, 'colleges', collegeId, 'admins'), where('email', '==', email));
                 const otherAdminsSnapshot = await getDocs(otherAdminsQuery);
                 if(!otherAdminsSnapshot.empty) {
                     finalCollegeId = collegeId;
                     foundInOtherCollege = true;
                     break;
                 }
            }

            if(!foundInOtherCollege) {
                throw new Error("You do not have permission to access the HOD panel.");
            }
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

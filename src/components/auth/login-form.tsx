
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
  const { login } = useUserStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isHodLogin = pathname === '/hod-login';
  const isSuperAdminLogin = pathname === '/super-admin-login';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (isSuperAdminLogin) {
      if (email === 'satyammallik4321@gmail.com' && password === 'satyam@2006') {
        try {
            // Attempt to sign in to Firebase to get a valid user session
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const firebaseUser = userCredential.user;

            const superAdminUser: User = {
                id: firebaseUser.uid,
                name: 'Satyam Mallik',
                email: email,
                role: 'admin',
                collegeId: 'c1', // Assign to a default or main college
                avatarUrl: `https://picsum.photos/seed/${firebaseUser.uid}/100/100`,
            };

            login(superAdminUser);
            
            toast({
                title: 'Super Admin Login Successful',
                description: `Welcome, ${superAdminUser.name}!`,
            });
            router.push('/dashboard');

        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Super Admin Login Failed",
                description: "The specified super admin account does not exist in Firebase Authentication. Please sign up first.",
            });
        } finally {
            setIsLoading(false);
        }
        return; // Stop execution for super admin
      } else {
        toast({
            variant: "destructive",
            title: "Login Failed",
            description: "Invalid credentials for Super Admin.",
        });
        setIsLoading(false);
        return;
      }
    }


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
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      
      const mockUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      let finalRole = mockUser?.role || 'student';
      let finalCollegeId = mockUser?.collegeId || 'c1';
      let finalName = firebaseUser.displayName || mockUser?.name || 'New User';

      if (isHodLogin) {
        let hodUserFound = false;
        let hodData: AdminUser | null = null;
        
        // In a real app, this would be a more efficient query.
        // For this mock setup, we iterate through the known colleges.
        for (const college of MOCK_COLLEGES) {
          const adminsQuery = query(collection(firestore, 'colleges', college.id, 'admins'), where('email', '==', email));
          const adminsSnapshot = await getDocs(adminsQuery);
          if (!adminsSnapshot.empty) {
            hodUserFound = true;
            finalCollegeId = college.id;
            hodData = adminsSnapshot.docs[0].data() as AdminUser;
            finalName = hodData.name;
            break; // Exit loop once user is found
          }
        }
        
        if (!hodUserFound) {
          await auth.signOut(); // Log out the user as they don't have HOD permissions
          throw new Error("You do not have permission to access the HOD panel.");
        }
        
        // Assign 'admin' role for the HOD session
        finalRole = 'admin';
      }


      const user: User = {
        id: firebaseUser.uid,
        name: finalName,
        email: firebaseUser.email!,
        role: finalRole as User['role'],
        collegeId: finalCollegeId,
        avatarUrl: firebaseUser.photoURL || mockUser?.avatarUrl || `https://picsum.photos/seed/${firebaseUser.uid}/100/100`,
      };

      login(user);
      
      toast({
        title: 'Login Successful',
        description: `Welcome back, ${user.name.split(' ')[0]}!`,
      });

      if (isHodLogin) {
          router.push('/hod-panel');
      } else {
          router.push('/dashboard');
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

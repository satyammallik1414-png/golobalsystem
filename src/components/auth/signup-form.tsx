
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '../ui/input';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { MOCK_COLLEGES, MOCK_USERS } from '@/lib/mock-data';
import { Loader, UserPlus } from 'lucide-react';
import type { Role, User } from '@/lib/types';
import { useAuth } from '@/firebase';
import { createUserWithEmailAndPassword, updateProfile, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

function GoogleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px">
      <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
      <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
      <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
      <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C39.99,34.556,44,28.717,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
    </svg>
  );
}

export function SignupForm() {
  const router = useRouter();
  const { toast } = useToast();
  const login = useUserStore((state) => state.login);
  const auth = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const processUserSignup = (firebaseUser: import('firebase/auth').User, collegeName?: string | null, name?: string | null) => {
    let college = collegeName ? MOCK_COLLEGES.find(c => c.name.toLowerCase() === collegeName.toLowerCase()) : undefined;
    let collegeId: string;

    if (!college) {
      const newCollegeId = `c${MOCK_COLLEGES.length + 1}`;
      const newCollege = {
        id: newCollegeId,
        name: collegeName || "My University",
        data: `Welcome to ${collegeName || "My University"}. No additional information is available yet.`,
      };
      MOCK_COLLEGES.push(newCollege);
      collegeId = newCollegeId;
    } else {
      collegeId = college.id;
    }

    const newUserInMock = {
      id: firebaseUser.uid,
      name: name || firebaseUser.displayName || 'New User',
      email: firebaseUser.email!,
      role: 'student' as Role,
      collegeId,
      avatarUrl: firebaseUser.photoURL || `https://picsum.photos/seed/${firebaseUser.uid}/100/100`,
    };
    
    const existingUserIndex = MOCK_USERS.findIndex(u => u.email === firebaseUser.email);
    if (existingUserIndex === -1) {
      MOCK_USERS.push(newUserInMock);
    }

    const userForStore: User = {
      id: firebaseUser.uid,
      name: name || firebaseUser.displayName || 'New User',
      email: firebaseUser.email!,
      role: 'student',
      collegeId: collegeId,
      avatarUrl: firebaseUser.photoURL || `https://picsum.photos/seed/${firebaseUser.uid}/100/100`,
    };

    const success = login(userForStore);
    
    if (success) {
      toast({
        title: 'Account Created!',
        description: "You've been successfully signed up.",
      });
      router.push('/dashboard');
    } else {
      throw new Error('Failed to update user session.');
    }
  };
  
  const handleGoogleSignup = async () => {
    setIsLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      processUserSignup(result.user);
    } catch(error: any) {
        toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: error.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }


  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const collegeName = formData.get('collegeName') as string;

    if (!name || !email || !password || !collegeName) {
      toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: 'Please fill out all fields.',
      });
      setIsLoading(false);
      return;
    }
    
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      await updateProfile(firebaseUser, { displayName: name });
      
      processUserSignup(firebaseUser, collegeName, name);
      
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: error.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Sign Up</CardTitle>
        <CardDescription>Enter your details to create an account.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button variant="outline" className="w-full" onClick={handleGoogleSignup} disabled={isLoading}>
           {isLoading ? <Loader className="animate-spin" /> : <GoogleIcon />}
           Sign up with Google
        </Button>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>
        <form onSubmit={handleSignup} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" placeholder="Enter your full name" required disabled={isLoading} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email-signup">Email</Label>
            <Input id="email-signup" name="email" type="email" placeholder="Enter your email" required disabled={isLoading} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="college">College</Label>
            <Input id="college" name="collegeName" placeholder="Enter your college name" required disabled={isLoading} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password-signup">Password</Label>
            <Input id="password-signup" name="password" type="password" required disabled={isLoading} />
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
             {isLoading ? <Loader className="animate-spin" /> : <UserPlus />}
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-4">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="underline">
              Sign In
            </Link>
          </p>
      </CardFooter>
    </Card>
  );
}


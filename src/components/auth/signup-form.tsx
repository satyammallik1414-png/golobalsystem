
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
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

export function SignupForm() {
  const router = useRouter();
  const { toast } = useToast();
  const login = useUserStore((state) => state.login);
  const auth = useAuth();
  const [isLoading, setIsLoading] = useState(false);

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
      // Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      // Update Firebase user profile
      await updateProfile(firebaseUser, { displayName: name });

      let college = MOCK_COLLEGES.find(c => c.name.toLowerCase() === collegeName.toLowerCase());
      let collegeId: string;

      if (!college) {
        const newCollegeId = `c${MOCK_COLLEGES.length + 1}`;
        const newCollege = {
          id: newCollegeId,
          name: collegeName,
          data: `Welcome to ${collegeName}. No additional information is available yet.`,
        };
        MOCK_COLLEGES.push(newCollege);
        collegeId = newCollegeId;
      } else {
        collegeId = college.id;
      }

      // We add the new user to our mock data for the session to assign a role
      const newUserInMock = {
        id: firebaseUser.uid,
        name,
        email,
        role: 'student' as Role,
        collegeId,
        avatarUrl: `https://picsum.photos/seed/${firebaseUser.uid}/100/100`,
      };
      MOCK_USERS.push(newUserInMock);

      const userForStore: User = {
        id: firebaseUser.uid,
        name: name,
        email: email,
        role: 'student',
        collegeId: collegeId,
        avatarUrl: `https://picsum.photos/seed/${firebaseUser.uid}/100/100`,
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
      <form onSubmit={handleSignup}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" placeholder="Enter your full name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="Enter your email" required />
          </div>
           <div className="space-y-2">
            <Label htmlFor="college">College</Label>
            <Input id="college" name="collegeName" placeholder="Enter your college name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required />
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button type="submit" className="w-full" disabled={isLoading}>
             {isLoading ? <Loader className="animate-spin" /> : <UserPlus />}
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </Button>
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="underline">
              Sign In
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}

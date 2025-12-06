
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
import type { Role } from '@/lib/types';

export function SignupForm() {
  const router = useRouter();
  const { toast } = useToast();
  const login = useUserStore((state) => state.login);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const collegeName = formData.get('collegeName') as string;

    // Basic validation
    if (!name || !email || !password || !collegeName) {
      toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: 'Please fill out all fields.',
      });
      setIsLoading(false);
      return;
    }
    
    let college = MOCK_COLLEGES.find(c => c.name.toLowerCase() === collegeName.toLowerCase());
    let collegeId: string;

    if (!college) {
      // College doesn't exist, so create a new one
      const newCollegeId = `c${MOCK_COLLEGES.length + 1}`;
      const newCollege = {
        id: newCollegeId,
        name: collegeName,
        data: `Welcome to ${collegeName}. No additional information is available yet.`,
      };
      MOCK_COLLEGES.push(newCollege);
      collegeId = newCollegeId;
      console.log('Created new college:', newCollege);
    } else {
      collegeId = college.id;
    }

    // In a real app, you'd have an API call here to create the user.
    // We'll simulate it and then log the user in.
    console.log('New user signup:', { name, email, collegeId });

    // We add the new user to our mock data for the session
    const newUser = {
      id: `u${MOCK_USERS.length + 1}`,
      name,
      email,
      role: 'student' as Role, // Default new users to student
      collegeId,
      avatarUrl: `https://picsum.photos/seed/u${MOCK_USERS.length + 1}/100/100`,
    };
    MOCK_USERS.push(newUser);


    setTimeout(() => {
      // Attempt to log in the new user
      const success = login(email, 'student', collegeId);
      setIsLoading(false);

      if (success) {
        toast({
          title: 'Account Created!',
          description: "You've been successfully signed up.",
        });
        router.push('/dashboard');
      } else {
        toast({
          variant: 'destructive',
          title: 'Signup Failed',
          description: 'Something went wrong. Please try again.',
        });
      }
    }, 500);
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
            <Link href="/" className="underline">
              Sign In
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}

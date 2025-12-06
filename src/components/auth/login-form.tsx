
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LogIn, Loader } from 'lucide-react';
import { Input } from '../ui/input';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { MOCK_COLLEGES } from '@/lib/mock-data';

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const login = useUserStore((state) => state.login);
  const [email, setEmail] = useState('');
  const [collegeId, setCollegeId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const college = MOCK_COLLEGES.find(c => c.name.toLowerCase() === collegeId.toLowerCase());

    if (!college) {
        toast({
            variant: "destructive",
            title: "Login Failed",
            description: "Please enter a valid college name.",
        });
        setIsLoading(false);
        return;
    }

    setTimeout(() => {
      // In a real app, the backend would handle role lookup.
      // We pass a dummy role because the updated login function in the store
      // will find the user by email and college, then use their actual role.
      const success = login(email, 'student', college.id);
      
      setIsLoading(false);

      if (success) {
        router.push('/dashboard');
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: "No user found with the specified email for this college. Please check your credentials.",
        });
      }
    }, 500);
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>Enter your credentials to access your dashboard.</CardDescription>
      </CardHeader>
      <form onSubmit={handleLogin}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="college">College Name</Label>
            <Input 
              id="college" 
              type="text" 
              placeholder="Enter your college name" 
              required 
              value={collegeId}
              onChange={(e) => setCollegeId(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="Enter your email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input 
              id="phone" 
              type="tel" 
              placeholder="Enter your phone number" 
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              <Link
                href="#"
                className="ml-auto inline-block text-sm underline"
              >
                Forgot your password?
              </Link>
            </div>
            <Input id="password" type="password" required defaultValue="password" />
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? <Loader className="animate-spin" /> : <LogIn />}
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
           <p className="text-sm text-muted-foreground">
              Don&apos;t have an account?{' '}
              <Link href="#" className="underline">
                Sign up
              </Link>
            </p>
        </CardFooter>
      </form>
    </Card>
  );
}

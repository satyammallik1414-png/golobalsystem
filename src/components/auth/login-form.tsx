
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { MOCK_COLLEGES } from '@/lib/mock-data';
import { LogIn, Loader } from 'lucide-react';
import { Input } from '../ui/input';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const login = useUserStore((state) => state.login);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Since role and college are removed from the form, we need to determine them another way.
      // For this mock implementation, we'll try to find a user by email across all roles and colleges.
      // In a real app, the backend would handle this lookup.
      let loggedIn = false;
      for (const role of ['student', 'teacher', 'admin']) {
        for (const college of MOCK_COLLEGES) {
          // We need to find the user's role and college based on their email.
          // This is a simplified lookup. A real app would have a better way to do this.
          const success = login(email, role as any, college.id);
          if (success) {
            loggedIn = true;
            break;
          }
        }
        if (loggedIn) break;
      }
      
      setIsLoading(false);

      if (loggedIn) {
        router.push('/dashboard');
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: "No user found with the specified email. Please check your credentials.",
        });
      }
    }, 500);
  };

  return (
    <Card className="shadow-2xl">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>Enter your credentials to access your dashboard.</CardDescription>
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
        <CardFooter>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? <Loader className="animate-spin" /> : <LogIn />}
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

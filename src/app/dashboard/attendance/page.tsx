'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Youtube, Mail } from 'lucide-react';

export default function AttendancePage() {
  
  const handleSubscription = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;

    if (email) {
      // In a real app, you would handle the subscription logic here
      console.log('New subscription:', email);
      toast({
        title: 'Subscription Successful!',
        description: 'Thank you for subscribing to our newsletter.',
      });
      event.currentTarget.reset();
    }
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex flex-col space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Video Content</h2>
        <p className="text-muted-foreground">
          Watch our latest feature overview and tutorials.
        </p>
      </div>

      {/* Video Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Youtube className="text-red-500" />
            Introduction to CampusConnect
          </CardTitle>
          <CardDescription>
            A quick tour of the platform's key features.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video w-full rounded-lg bg-muted flex items-center justify-center">
            {/* In a real app, you'd use an iframe or a video player component */}
            <p className="text-muted-foreground">Video player placeholder</p>
          </div>
        </CardContent>
      </Card>

      {/* Subscription Section */}
      <Card>
        <form onSubmit={handleSubscription}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail />
              Subscribe to Our Newsletter
            </CardTitle>
            <CardDescription>
              Stay updated with the latest news, features, and announcements from CampusConnect.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email-subscription">Email Address</Label>
              <Input
                id="email-subscription"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit">Subscribe</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

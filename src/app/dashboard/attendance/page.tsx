
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { UserCheck } from 'lucide-react';

type AdminDetails = {
  name: string;
  email: string;
  department: string;
};

export default function AttendancePage() {
  const [createdAdmin, setCreatedAdmin] = useState<AdminDetails | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const department = formData.get('department') as string;

    if (name && email && password && department) {
      const adminDetails = { name, email, department };
      // In a real app, this would trigger a backend process
      console.log('Creating admin user:', adminDetails);
      setCreatedAdmin(adminDetails);
      toast({
        title: 'Admin Created',
        description: `The admin panel for ${department} has been created.`,
      });
      event.currentTarget.reset();
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please fill out all fields to create an admin panel.',
      });
    }
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex flex-col space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Attendance</h2>
        <p className="text-muted-foreground">
          View your attendance records or create a new admin panel below.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Attendance</CardTitle>
          <CardDescription>
            This is a placeholder for where your attendance records would be displayed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Attendance data is not yet available.</p>
        </CardContent>
      </Card>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle>New Admin Panel</CardTitle>
              <CardDescription>
                This will create a new administrative interface and an associated admin user.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Admin Name</Label>
                <Input id="name" name="name" placeholder="e.g., 'John Doe'" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Admin Email ID</Label>
                <Input id="email" name="email" type="email" placeholder="e.g., 'admin@example.com'" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input id="department" name="department" placeholder="e.g., 'Computer Science'" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" required />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit">Create Panel</Button>
            </CardFooter>
          </form>
        </Card>

        {createdAdmin && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCheck className="text-green-500" />
                Admin Created Successfully
              </CardTitle>
              <CardDescription>
                The following admin user and panel have been registered.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="font-medium text-foreground">Admin Name</p>
                <p className="text-muted-foreground">{createdAdmin.name}</p>
              </div>
               <div>
                <p className="font-medium text-foreground">Admin Email</p>
                <p className="text-muted-foreground">{createdAdmin.email}</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Department</p>
                <p className="text-muted-foreground">{createdAdmin.department}</p>
              </div>
            </CardContent>
            <CardFooter>
                <p className="text-xs text-muted-foreground">
                    This is a confirmation view. In a real application, this data would be stored securely.
                </p>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}

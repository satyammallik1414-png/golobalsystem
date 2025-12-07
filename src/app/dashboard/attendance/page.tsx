
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { UserCheck } from 'lucide-react';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp } from 'firebase/firestore';
import type { AdminUser } from '@/lib/types';
import { createUserWithEmailAndPassword } from 'firebase/auth';

export default function AttendancePage() {
  const { firestore, auth, user } = useFirebase();

  const adminsQuery = useMemoFirebase(() => {
    if (!firestore || !user?.collegeId) return null;
    return collection(firestore, 'colleges', user.collegeId, 'admins');
  }, [firestore, user?.collegeId]);

  const { data: createdAdmins, isLoading } = useCollection<AdminUser>(adminsQuery);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!firestore || !auth || !user?.collegeId) {
      toast({ variant: 'destructive', title: 'Error', description: 'User, auth, or college data not available.' });
      return;
    }
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const department = formData.get('department') as string;

    if (name && email && password && department) {
      try {
        // We create a temporary auth instance to create the user without signing in as them
        const tempAuth = auth;
        const userCredential = await createUserWithEmailAndPassword(tempAuth, email, password);
        const newAdminUid = userCredential.user.uid;

        const adminDetails = { 
          id: newAdminUid, // Use the new UID as the document ID
          name, 
          email, 
          department,
          collegeId: user.collegeId,
          createdAt: serverTimestamp(),
        };
        
        const adminsCollectionRef = collection(firestore, 'colleges', user.collegeId, 'admins');
        
        // This will now save the document with the new UID
        addDocumentNonBlocking(adminsCollectionRef, adminDetails);
        
        toast({
          title: 'Admin User Created',
          description: `The admin user for ${department} has been successfully created.`,
        });
        event.currentTarget.reset();

      } catch (error: any) {
        toast({
          variant: 'destructive',
          title: 'Admin Creation Failed',
          description: error.message || 'An unexpected error occurred.',
        });
      }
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
              <Button type="submit" disabled={!user}>Create Panel</Button>
            </CardFooter>
          </form>
        </Card>

        <div className="space-y-4">
          <h3 className="text-xl font-bold tracking-tight">Created Admins</h3>
          {isLoading && <p>Loading admins...</p>}
          {!isLoading && createdAdmins && createdAdmins.length === 0 && <p>No admins created yet for this college.</p>}
          {createdAdmins && createdAdmins.map((admin) => (
            <Card key={admin.id}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <UserCheck className="text-green-500" />
                  {admin.name}
                </CardTitle>
                <CardDescription>
                  Department: {admin.department}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-muted-foreground">{admin.email}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

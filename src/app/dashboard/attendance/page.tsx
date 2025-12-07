'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { UserCheck, FilePen, Trash2 } from 'lucide-react';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, serverTimestamp, addDoc, doc, deleteDoc, getDocs, query, where, writeBatch } from 'firebase/firestore';
import type { AdminUser } from '@/lib/types';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useUserStore } from '@/stores/user-store';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


export default function AttendancePage() {
  const { firestore, auth } = useFirebase();
  const { user: authUser } = useUserStore();
  const collegeId = authUser?.collegeId;

  const adminsQuery = useMemoFirebase(() => {
    if (!firestore || !collegeId) return null;
    return collection(firestore, 'colleges', collegeId, 'admins');
  }, [firestore, collegeId]);

  const { data: createdAdmins, isLoading } = useCollection<AdminUser>(adminsQuery);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const currentTarget = event.currentTarget;
    if (!firestore || !auth || !collegeId) {
      toast({ variant: 'destructive', title: 'Error', description: 'User, auth, or college data not available.' });
      return;
    }
    const formData = new FormData(currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const department = formData.get('department') as string;

    if (name && email && password && department) {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const newAdminUid = userCredential.user.uid;

        const adminDetails = { 
          id: newAdminUid,
          name, 
          email, 
          department,
          collegeId: collegeId,
          createdAt: serverTimestamp(),
        };
        
        const adminsCollectionRef = collection(firestore, 'colleges', collegeId, 'admins');
        
        await addDoc(adminsCollectionRef, adminDetails);
        
        toast({
          title: 'Admin User Created',
          description: `The admin user for ${department} has been successfully created.`,
        });
        currentTarget.reset();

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

  const handleDelete = async (adminId: string) => {
    if (!firestore || !collegeId) return;
    
    try {
        const adminsCollectionRef = collection(firestore, 'colleges', collegeId, 'admins');
        // Query to find the document where the 'id' field matches adminId
        const q = query(adminsCollectionRef, where("id", "==", adminId));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
          throw new Error("Admin document not found.");
        }
        
        // Assuming 'id' is unique, there should be at most one document.
        const batch = writeBatch(firestore);
        querySnapshot.forEach((doc) => {
            batch.delete(doc.ref);
        });
        await batch.commit();

        toast({
            title: 'Admin Deleted',
            description: 'The admin user has been successfully deleted.',
        });
    } catch(e: any) {
        console.error("Error deleting admin: ", e);
        toast({
            variant: 'destructive',
            title: 'Error',
            description: e.message || 'Could not delete the admin user.',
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

        <div className="space-y-4">
          <h3 className="text-xl font-bold tracking-tight">Created Admins</h3>
          {isLoading && <p>Loading admins...</p>}
          {!isLoading && createdAdmins && createdAdmins.length === 0 && <p>No admins created yet for this college.</p>}
          {createdAdmins && createdAdmins.map((admin) => (
            <Card key={admin.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                        <UserCheck className="text-green-500" />
                        {admin.name}
                        </CardTitle>
                        <CardDescription>
                        Department: {admin.department}
                        </CardDescription>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="icon" onClick={() => toast({ title: "Edit Clicked", description: "Edit functionality coming soon!" })}>
                            <FilePen className="h-4 w-4" />
                        </Button>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete the admin user
                                and remove their data from our servers.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete(admin.id)} className="bg-destructive hover:bg-destructive/90">
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>

                    </div>
                </div>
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

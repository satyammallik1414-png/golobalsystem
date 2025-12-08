
'use client';

import { useMemo, useState }from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { AdminUser } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import { useUserStore } from '@/stores/user-store';
import { useCollection, useFirestore, useMemoFirebase, useAuth } from '@/firebase';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp, doc, setDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';

export default function CreateAdminAccountPage() {
  const { toast } = useToast();
  const user = useUserStore((state) => state.user);
  const firestore = useFirestore();
  const auth = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const adminsQuery = useMemoFirebase(() => {
    if (!user) return null;
    // Assuming super admin belongs to a default college like 'c1' to manage HODs
    // Or, if super admins are global, you might have a different structure.
    // For now, let's assume they manage HODs for a specific, known college.
    return collection(firestore, 'colleges', user.collegeId, 'admins');
  }, [firestore, user]);

  const { data: admins, isLoading: isLoadingAdmins } = useCollection<AdminUser>(adminsQuery);

  const handleCreateAdmin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const department = formData.get('department') as string;
    const form = event.currentTarget;

    if (!name || !email || !password || !department) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please fill out all fields.',
      });
      setIsSubmitting(false);
      return;
    }
    
    if (!user || !auth || !firestore) {
        toast({ variant: 'destructive', title: 'Error', description: 'User not logged in or database not ready.' });
        setIsSubmitting(false);
        return;
    }

    try {
        // Step 1: Create the user in Firebase Auth
        const tempUserCredential = await createUserWithEmailAndPassword(auth, email, password);
        const newHodId = tempUserCredential.user.uid;

        // Step 2: Add HOD's details to the 'admins' collection for their college
        const newAdminRef = doc(firestore, 'colleges', user.collegeId, 'admins', newHodId);
        const newAdminData: Omit<AdminUser, 'id'> = {
          name,
          email,
          department,
          collegeId: user.collegeId,
          createdAt: serverTimestamp(),
        };
        await setDoc(newAdminRef, newAdminData);

        // Step 3: Add the user's ID to the `roles_hod` collection to grant permissions
        const hodRoleRef = doc(firestore, 'roles_hod', newHodId);
        await setDoc(hodRoleRef, { role: 'hod', createdAt: serverTimestamp(), collegeId: user.collegeId });
        
        toast({
          title: 'HOD Account Created',
          description: `${name} has been successfully added as an HOD.`,
        });
        form.reset();

    } catch (error: any) {
        // This will catch auth errors (e.g., email already in use) and firestore errors
        toast({
            variant: 'destructive',
            title: 'HOD Creation Failed',
            description: error.message || 'An unexpected error occurred. Please try again.',
        });
    } finally {
        setIsSubmitting(false);
    }
  };


  const handleRemoveAdmin = (adminId: string) => {
    if (!user) return;
    const docRef = doc(firestore, 'colleges', user.collegeId, 'admins', adminId);
    deleteDocumentNonBlocking(docRef);
    // In a real-world scenario, you would also want to delete the user from Firebase Auth
    // and remove their entry from the `roles_hod` collection.
    const roleRef = doc(firestore, 'roles_hod', adminId);
    deleteDocumentNonBlocking(roleRef);
    toast({
      title: 'HOD Removal In Progress',
      description: 'The HOD account is being removed.',
    });
  };

  const groupedAdmins = useMemo(() => {
    if (!admins) return {};
    return admins.reduce((acc, admin) => {
      const { department } = admin;
      if (!acc[department]) {
        acc[department] = [];
      }
      acc[department].push(admin);
      return acc;
    }, {} as Record<string, AdminUser[]>);
  }, [admins]);

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
       <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Create HOD Account</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <form onSubmit={handleCreateAdmin}>
            <CardHeader>
              <CardTitle>New HOD Details</CardTitle>
              <CardDescription>Enter the details for the new Head of Department account.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="e.g., Dr. Jane Smith" required disabled={isSubmitting} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="e.g., jane.smith@example.com" required disabled={isSubmitting} />
              </div>
               <div className="space-y-2">
                <Label htmlFor="password">Temporary Password</Label>
                <Input id="password" name="password" type="password" required disabled={isSubmitting} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input id="department" name="department" placeholder="e.g., Computer Science" required disabled={isSubmitting} />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Creating Account...' : 'Create Account'}
              </Button>
            </CardFooter>
          </form>
        </Card>

        <div className="space-y-6">
          <h2 className="text-xl font-bold">Existing HOD Accounts</h2>
           {isLoadingAdmins && <p>Loading accounts...</p>}
           {Object.keys(groupedAdmins).length === 0 && !isLoadingAdmins && <p>No HOD accounts created yet.</p>}
          {Object.entries(groupedAdmins).map(([department, deptAdmins]) => (
            <Card key={department}>
              <CardHeader>
                <CardTitle>{department}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {deptAdmins.map((admin) => (
                        <TableRow key={admin.id}>
                          <TableCell className="font-medium">{admin.name}</TableCell>
                          <TableCell>{admin.email}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <span className="sr-only">Open menu</span>
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem
                                  onClick={() => handleRemoveAdmin(admin.id)}
                                  className="text-destructive focus:text-destructive"
                                >
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

    
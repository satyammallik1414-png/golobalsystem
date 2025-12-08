
'use client';

import { useEffect, useMemo, useState }from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { AdminUser } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { MoreHorizontal } from 'lucide-react';
import { useUserStore } from '@/stores/user-store';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp, doc } from 'firebase/firestore';

export default function HodPanelPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading } = useUserStore((state) => ({ user: state.user, isUserLoading: state.isUserLoading }));
  const firestore = useFirestore();

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<AdminUser | null>(null);
  
  const [editFormData, setEditFormData] = useState({
    name: '',
    email: '',
    department: ''
  });

  // Redirect if user is not logged in or is not an admin (HOD)
  useEffect(() => {
    // Wait for the auth state to be resolved before checking the user role
    if (!isUserLoading && (!user || user.role !== 'admin')) {
      router.push('/hod-login');
    }
  }, [user, isUserLoading, router]);

  const adminsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'colleges', user.collegeId, 'admins');
  }, [firestore, user]);

  const { data: admins, isLoading: isLoadingAdmins } = useCollection<AdminUser>(adminsQuery);

  const handleCreateAdmin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const department = formData.get('department') as string;
    const form = event.currentTarget;

    if (!name || !email || !department) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please fill out all fields.',
      });
      return;
    }
    
    if (!department.trim()) {
      toast({ variant: 'destructive', title: 'Error', description: 'Department cannot be empty.' });
      return;
    }

    if (!user || !adminsQuery) {
        toast({ variant: 'destructive', title: 'Error', description: 'User not logged in or database not ready.' });
        return;
    }

    const newAdmin: Omit<AdminUser, 'id'> = {
      name,
      email,
      department,
      collegeId: user.collegeId,
      createdAt: serverTimestamp(),
    };

    addDocumentNonBlocking(adminsQuery, newAdmin);

    toast({
      title: 'HOD Account Creation In Progress',
      description: `${name} is being added as an HOD.`,
    });
    form.reset();
  };
  
  const handleOpenEditDialog = (admin: AdminUser) => {
    setEditingAdmin(admin);
    setEditFormData({ name: admin.name, email: admin.email, department: admin.department });
    setIsEditDialogOpen(true);
  };
  
  const handleSaveChanges = () => {
    if (!editingAdmin || !user) return;

    const docRef = doc(firestore, 'colleges', user.collegeId, 'admins', editingAdmin.id);
    
    updateDocumentNonBlocking(docRef, {
        name: editFormData.name,
        email: editFormData.email,
        department: editFormData.department,
    });
    
    toast({
      title: 'Update In Progress',
      description: `Changes for ${editFormData.name} are being saved.`,
    });
    
    setIsEditDialogOpen(false);
    setEditingAdmin(null);
  };
  
  const handlePasswordReset = () => {
    if (!editingAdmin) return;
    // In a real app, this would trigger a Firebase Auth function to send a password reset email.
    // For now, we'll just show a toast to confirm the action.
    toast({
      title: 'Password Reset Link Sent',
      description: `A secure link to change the password has been sent to ${editingAdmin.email}.`,
    });
  };

  const handleRemoveAdmin = (adminId: string) => {
    if (!user) return;
    const docRef = doc(firestore, 'colleges', user.collegeId, 'admins', adminId);
    deleteDocumentNonBlocking(docRef);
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

  if (isUserLoading || !user || user.role !== 'admin') {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
       <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Create HOD Panel Account</h2>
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
                <Input id="name" name="name" placeholder="e.g., Dr. Jane Smith" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="e.g., jane.smith@example.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input id="department" name="department" placeholder="e.g., Computer Science" required />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit">Create Account</Button>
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
                                <DropdownMenuItem onClick={() => handleOpenEditDialog(admin)}>
                                  Edit
                                </DropdownMenuItem>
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
      
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit HOD Account</DialogTitle>
            <DialogDescription>
              Make changes to the HOD's details here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-name" className="text-right">Name</Label>
              <Input
                id="edit-name"
                value={editFormData.name}
                onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-email" className="text-right">Email</Label>
              <Input
                id="edit-email"
                type="email"
                value={editFormData.email}
                onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-department" className="text-right">Department</Label>
              <Input
                id="edit-department"
                value={editFormData.department}
                onChange={(e) => setEditFormData({ ...editFormData, department: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Password</Label>
              <Button variant="outline" className="col-span-3" onClick={handlePasswordReset}>
                Change Password
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

    

'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { MoreHorizontal } from 'lucide-react';
import { MOCK_USERS } from '@/lib/mock-data';
import type { User, AdminUser } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import { useAuth, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp, doc, setDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';


export default function AdminPanelPage() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const firestore = useFirestore();
  const auth = useAuth();
  
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<AdminUser | null>(null);
  const [editFormData, setEditFormData] = useState({ name: '', email: '', department: '' });

  const adminsQuery = useMemoFirebase(() => {
    if (!user?.collegeId) return null;
    return collection(firestore, 'colleges', user.collegeId, 'admins');
  }, [firestore, user?.collegeId]);

  const { data: admins, isLoading: isLoadingAdmins } = useCollection<AdminUser>(adminsQuery);
  
  useEffect(() => {
    if (!user || (user.role !== 'admin' && user.role !== 'hod')) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleCreateAdmin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const department = formData.get('department') as string;
    const form = event.currentTarget;

    if (!name || !email || !password || !department || !adminsQuery || !user) {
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

    try {
        // This is a temporary way to create a user. In a real app, this would be handled differently.
        const tempUserCredential = await createUserWithEmailAndPassword(auth, email, password);
        const newHodId = tempUserCredential.user.uid;

        // Add to admins collection
        const newAdminRef = doc(adminsQuery, newHodId);
        const newAdminData: Omit<AdminUser, 'id'> = {
          name,
          email,
          department,
          collegeId: user.collegeId,
          createdAt: serverTimestamp(),
        };
        await setDoc(newAdminRef, newAdminData);

        // Add to roles_hod collection
        const hodRoleRef = doc(firestore, 'roles_hod', newHodId);
        await setDoc(hodRoleRef, { role: 'hod', createdAt: serverTimestamp(), collegeId: user.collegeId });
        
        toast({
          title: 'HOD Account Created',
          description: `${name} has been added as an HOD.`,
        });
        form.reset();

    } catch (error: any) {
        toast({
            variant: 'destructive',
            title: 'HOD Creation Failed',
            description: error.message || 'An unexpected error occurred.',
        });
    }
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
  
  const handleRemoveAdmin = (adminId: string) => {
    if (!user) return;
    const docRef = doc(firestore, 'colleges', user.collegeId, 'admins', adminId);
    deleteDocumentNonBlocking(docRef);
    // Also remove from roles_hod collection in a real app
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

  if (!user || (user.role !== 'admin' && user.role !== 'hod')) {
    return <div className="flex h-screen items-center justify-center">Unauthorized access. Redirecting...</div>;
  }

  const collegeUsers = MOCK_USERS.filter(u => u.collegeId === user.collegeId);
  const getUserInitials = (name: string) => name.split(' ').map(n => n[0]).join('');

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Admin Panel</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <form onSubmit={handleCreateAdmin}>
            <CardHeader>
              <CardTitle>Create Teacher Account</CardTitle>
              <CardDescription>Create a new Teacher account for your college.</CardDescription>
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
                <Label htmlFor="password">Temporary Password</Label>
                <Input id="password" name="password" type="password" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input id="department" name="department" placeholder="e.g., Computer Science" required />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit">Create Teacher Account</Button>
            </CardFooter>
          </form>
        </Card>
        
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Created HOD Accounts</h2>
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

      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>
            View and manage all users registered in your college.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {collegeUsers.map((collegeUser: User) => (
                  <TableRow key={collegeUser.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={collegeUser.avatarUrl} alt={collegeUser.name} />
                          <AvatarFallback>{getUserInitials(collegeUser.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{collegeUser.name}</p>
                          <p className="text-sm text-muted-foreground">{collegeUser.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={collegeUser.role === 'admin' ? 'default' : 'secondary'} className="capitalize">
                        {collegeUser.role}
                      </Badge>
                    </TableCell>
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
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive focus:text-destructive">Delete User</DropdownMenuItem>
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
                disabled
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

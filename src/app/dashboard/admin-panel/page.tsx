
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import { MOCK_USERS } from '@/lib/mock-data';
import type { User, AdminUser } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp, doc } from 'firebase/firestore';


export default function AdminPanelPage() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const firestore = useFirestore();

  const adminsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'colleges', user.collegeId, 'admins');
  }, [firestore, user]);

  const { data: admins, isLoading: isLoadingAdmins } = useCollection<AdminUser>(adminsQuery);
  
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleCreateAdmin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const department = formData.get('department') as string;
    const form = event.currentTarget;

    if (!name || !email || !department || !adminsQuery) {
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

    const newAdmin: Omit<AdminUser, 'id'> = {
      name,
      email,
      department,
      collegeId: user.collegeId,
      createdAt: serverTimestamp(),
    };

    addDocumentNonBlocking(adminsQuery, newAdmin);

    toast({
      title: 'Admin Creation In Progress',
      description: `${name} is being added as an admin.`,
    });
    form.reset();
  };

  const handleRemoveAdmin = (adminId: string) => {
    if (!user) return;
    const docRef = doc(firestore, 'colleges', user.collegeId, 'admins', adminId);
    deleteDocumentNonBlocking(docRef);
    toast({
      title: 'Admin Removal In Progress',
      description: 'The admin account is being removed.',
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

  if (!user || user.role !== 'admin') {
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
              <CardTitle>Create Admin Account</CardTitle>
              <CardDescription>Create a new Head of Department or Administrator account for your college.</CardDescription>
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
              <Button type="submit">Create Admin Account</Button>
            </CardFooter>
          </form>
        </Card>
        
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Created Admin Accounts</h2>
          {isLoadingAdmins && <p>Loading admins...</p>}
          {Object.keys(groupedAdmins).length === 0 && !isLoadingAdmins && <p>No admins created yet.</p>}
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
                                <DropdownMenuItem>Edit</DropdownMenuItem>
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
    </div>
  );
}

    
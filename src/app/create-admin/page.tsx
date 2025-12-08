
'use client';
import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AdminUser } from "@/lib/types";
import { toast } from "@/hooks/use-toast";
import { Table, TableBody, TableCell, TableHeader, TableRow, TableHead } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function CreateAdminAccount() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [admins, setAdmins] = useState<AdminUser[]>([]);

  const handleCreateAdmin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('full-name') as string;
    const email = formData.get('email') as string;
    const department = formData.get('department') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirm-password') as string;

    if (!name || !email || !department || !password || !confirmPassword) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please fill out all fields.' });
      return;
    }
    
    if (!department.trim()) {
      toast({ variant: 'destructive', title: 'Error', description: 'Department cannot be empty.' });
      return;
    }

    if (password !== confirmPassword) {
      toast({ variant: 'destructive', title: 'Error', description: 'Passwords do not match.' });
      return;
    }

    const newAdmin: AdminUser = {
      id: `admin-${Date.now()}`,
      name,
      email,
      department,
      collegeId: 'temp-college', // CollegeId is not available here, placeholder
      createdAt: new Date(),
    };

    setAdmins(prevAdmins => [...prevAdmins, newAdmin]);

    toast({
      title: 'Admin Created',
      description: `${name} has been added as a temporary admin.`,
    });
    event.currentTarget.reset();
  };

  const handleRemoveAdmin = (adminId: string) => {
    setAdmins(prevAdmins => prevAdmins.filter(admin => admin.id !== adminId));
    toast({
      title: 'Admin Removed',
      description: 'The admin account has been removed from the list.',
    });
  };

  const groupedAdmins = useMemo(() => {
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
    <div className="flex min-h-screen w-full flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="absolute top-4 left-4">
          <Button asChild variant="ghost" size="icon">
            <Link href="/">
              <ArrowLeft />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
        </div>
        <Card className="w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Create Admin Account</CardTitle>
            <CardDescription>
              Enter the details below to create a new administrative account.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleCreateAdmin}>
            <CardContent className="flex flex-col gap-4">
              <div className="space-y-2">
                <Label htmlFor="full-name">Full Name</Label>
                <Input id="full-name" name="full-name" placeholder="Enter your full name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" name="email" type="email" placeholder="Enter your email address" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input id="department" name="department" placeholder="Enter the department" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter a secure password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute inset-y-0 right-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">Password must be 8+ characters.</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirm-password"
                    name="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute inset-y-0 right-0 h-full px-3"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex-col items-center gap-4">
              <Button className="w-full" type="submit">Create Account</Button>
              <p className="text-center text-sm text-muted-foreground">
                By creating an account, you agree to our
                <Link className="font-medium text-primary underline-offset-4 hover:underline" href="#">
                  {" "}Terms of Service
                </Link>
                .
              </p>
            </CardFooter>
          </form>
        </Card>

        {Object.keys(groupedAdmins).length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-center">Created Admin Accounts</h2>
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
        )}
      </div>
    </div>
  );
}

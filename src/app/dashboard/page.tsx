
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { MOCK_STUDENTS, MOCK_COLLEGES, MOCK_HOSTEL_ROOMS } from '@/lib/mock-data';
import { Building, GraduationCap, Home, Users, CalendarCheck, Ticket, MessageSquareWarning, Megaphone } from 'lucide-react';
import Link from 'next/link';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';

export default function DashboardPage() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const [isAdminPanelDialogOpen, setIsAdminPanelDialogOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>; 
  }

  const college = MOCK_COLLEGES.find(c => c.id === user.collegeId);
  const collegeStudents = MOCK_STUDENTS.filter(s => s.collegeId === user.collegeId);
  const collegeRooms = MOCK_HOSTEL_ROOMS.filter(r => r.collegeId === user.collegeId);
  const occupiedRooms = collegeRooms.filter(r => r.occupantId !== null).length;

  const handleCreateAdminPanel = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const panelName = formData.get('panelName') as string;
    // In a real app, you would have logic here to create an admin panel
    console.log('Creating admin panel with name:', panelName);
    toast({
      title: 'Request Received',
      description: `Your request to create the "${panelName}" admin panel is being processed.`,
    });
    setIsAdminPanelDialogOpen(false);
  };

  const renderAdminDashboard = () => (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Students</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{collegeStudents.length}</div>
          <p className="text-xs text-muted-foreground">+5 since last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Hostel Occupancy</CardTitle>
          <Home className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{((occupiedRooms / collegeRooms.length) * 100).toFixed(0)}%</div>
          <p className="text-xs text-muted-foreground">{occupiedRooms} of {collegeRooms.length} rooms filled</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Teachers</CardTitle>
          <GraduationCap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">15</div>
          <p className="text-xs text-muted-foreground">+2 new this semester</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderTeacherDashboard = () => (
    <div className="grid gap-6 md:grid-cols-2">
       <Card>
        <CardHeader>
          <CardTitle>Your Upcoming Classes</CardTitle>
          <CardDescription>A summary of your teaching schedule for today.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            <li>Physics 101 - 10:00 AM</li>
            <li>Chemistry 101 - 2:00 PM</li>
          </ul>
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
           <p>Links to common tasks will be here.</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderStudentDashboard = () => (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        <Card 
          className="hover:bg-muted/50 transition-colors cursor-pointer"
          onClick={() => setIsAdminPanelDialogOpen(true)}
        >
          <CardHeader className="flex flex-row items-center gap-4">
            <CalendarCheck className="h-8 w-8 text-primary" />
            <div>
              <CardTitle>Attendance</CardTitle>
              <CardDescription>View your attendance records.</CardDescription>
            </div>
          </CardHeader>
        </Card>
        <Link href="#">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center gap-4">
              <Ticket className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Gate Pass</CardTitle>
                <CardDescription>Request a new gate pass.</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
        <Link href="/dashboard/announcements">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center gap-4">
              <Megaphone className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Notices</CardTitle>
                <CardDescription>Check for new announcements.</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
        <Link href="#">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center gap-4">
              <MessageSquareWarning className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Complaint System</CardTitle>
                <CardDescription>File a new complaint or track existing ones.</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
      </div>

      <Dialog open={isAdminPanelDialogOpen} onOpenChange={setIsAdminPanelDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Admin Panel</DialogTitle>
            <DialogDescription>
              Enter a name for your new admin panel. This action is typically restricted.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateAdminPanel}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="panel-name" className="text-right">
                  Panel Name
                </Label>
                <Input
                  id="panel-name"
                  name="panelName"
                  defaultValue="New Admin Panel"
                  className="col-span-3"
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Create Panel</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );

  const renderDashboardContent = () => {
    switch (user.role) {
      case 'admin': return renderAdminDashboard();
      case 'teacher': return renderTeacherDashboard();
      case 'student': return renderStudentDashboard();
      default: return null;
    }
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex flex-col space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Welcome back, {user.name.split(' ')[0]}!</h2>
        <div className="flex items-center space-x-2 text-muted-foreground">
          <Building className="h-4 w-4" />
          <p>{college?.name}</p>
        </div>
      </div>
      {renderDashboardContent()}
    </div>
  );
}

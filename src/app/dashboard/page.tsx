
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_STUDENTS, MOCK_COLLEGES, MOCK_HOSTEL_ROOMS } from '@/lib/mock-data';
import { Building, GraduationCap, Home, Users, Ticket, MessageSquare, MessageSquareWarning, CalendarCheck, DollarSign } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);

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

  const SubscriptionCard = () => (
    <Link href="/dashboard/subscription-plans">
      <Card className="hover:bg-muted/50 transition-colors">
        <CardHeader className="flex flex-row items-center gap-4">
          <DollarSign className="h-8 w-8 text-primary" />
          <div>
            <CardTitle>Subscription Plans</CardTitle>
            <CardDescription>View and manage subscription plans.</CardDescription>
          </div>
        </CardHeader>
      </Card>
    </Link>
  );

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
      <div className="lg:col-span-3">
        <SubscriptionCard />
      </div>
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
      <div className="md:col-span-2">
        <SubscriptionCard />
      </div>
    </div>
  );

  const renderStudentDashboard = () => (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        <Link href="/dashboard/attendance">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center gap-4">
              <CalendarCheck className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Attendance</CardTitle>
                <CardDescription>View your attendance records.</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
        <Link href="/dashboard/gate-pass">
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
        <Link href="/dashboard/feedback">
          <Card className="hover:bg-muted/50 transition-colors">
            <CardHeader className="flex flex-row items-center gap-4">
              <MessageSquare className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Feedback System</CardTitle>
                <CardDescription>Provide feedback or suggestions.</CardDescription>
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
        <div className="md:col-span-2">
            <SubscriptionCard />
        </div>
      </div>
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
          <p>{college?.name || 'Your College'}</p>
        </div>
      </div>
      {renderDashboardContent()}
    </div>
  );
}

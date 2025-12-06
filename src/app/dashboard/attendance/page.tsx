'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MOCK_ATTENDANCE, MOCK_STUDENTS } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Student } from '@/lib/types';

export default function AttendancePage() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    if (!user) router.push('/');
    if (user?.role === 'admin') router.push('/dashboard');
  }, [user, router]);

  if (!user || user.role === 'admin') {
    return <div className="flex h-screen items-center justify-center">Loading or redirecting...</div>;
  }
  
  const getStudentForUser = (): Student | undefined => {
    return MOCK_STUDENTS.find(s => s.email === user.email && s.collegeId === user.collegeId);
  }

  const renderStudentView = () => {
    const student = getStudentForUser();
    const studentAttendance = MOCK_ATTENDANCE.filter(a => a.studentId === student?.id);
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your Attendance Record</CardTitle>
          <CardDescription>A log of your attendance for all classes.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentAttendance.map(record => (
                <TableRow key={record.id}>
                  <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant={record.status === 'present' ? 'default' : 'destructive'}>
                      {record.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );
  };
  
  const TeacherView = () => {
    const studentsInClass = MOCK_STUDENTS.filter(s => s.collegeId === user.collegeId);
    const [attendance, setAttendance] = useState<Record<string, boolean>>(
      studentsInClass.reduce((acc, student) => ({ ...acc, [student.id]: true }), {})
    );

    const handleMarkAttendance = (studentId: string, isPresent: boolean) => {
      setAttendance(prev => ({ ...prev, [studentId]: isPresent }));
    };

    const submitAttendance = () => {
      console.log('Submitted Attendance:', attendance);
      toast({
        title: "Attendance Submitted",
        description: "The attendance for today's class has been recorded.",
      });
    };

    return (
      <Card>
        <CardHeader>
          <CardTitle>Mark Attendance</CardTitle>
          <CardDescription>Class: Physics 101 - Date: {new Date().toLocaleDateString()}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Present</TableHead>
                  <TableHead>Student</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentsInClass.map(student => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <Checkbox
                        checked={attendance[student.id]}
                        onCheckedChange={(checked) => handleMarkAttendance(student.id, !!checked)}
                        aria-label={`Mark ${student.name} as present`}
                      />
                    </TableCell>
                    <TableCell className="flex items-center gap-4">
                       <Avatar className="h-8 w-8">
                         <AvatarImage src={student.avatarUrl} alt={student.name} />
                         <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                       </Avatar>
                       {student.name}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={submitAttendance}>Submit Attendance</Button>
        </CardFooter>
      </Card>
    );
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Attendance</h2>
      </div>
      {user.role === 'student' ? renderStudentView() : <TeacherView />}
    </div>
  );
}

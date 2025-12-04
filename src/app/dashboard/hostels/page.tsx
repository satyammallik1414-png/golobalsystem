'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MOCK_HOSTEL_ROOMS, MOCK_STUDENTS } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function HostelsPage() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    if (!user) router.push('/');
    if (user?.role === 'teacher') router.push('/dashboard');
  }, [user, router]);

  if (!user || user.role === 'teacher') {
    return <div className="flex h-screen items-center justify-center">Loading or redirecting...</div>;
  }
  
  const collegeRooms = MOCK_HOSTEL_ROOMS.filter(r => r.collegeId === user.collegeId);
  
  const getStudentName = (studentId: string | null) => {
    if (!studentId) return 'N/A';
    return MOCK_STUDENTS.find(s => s.id === studentId)?.name || 'Unknown';
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Hostel Management</h2>
      </div>
      
      {user.role === 'student' && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Your Accommodation</CardTitle>
          </CardHeader>
          <CardContent>
            {(() => {
              const studentId = MOCK_STUDENTS.find(s => s.email === user.email)?.id;
              const myRoom = collegeRooms.find(r => r.occupantId === studentId);
              if (myRoom) {
                return <p>You are assigned to Room <strong>{myRoom.roomNumber}</strong> in <strong>{myRoom.hostelName}</strong>.</p>
              }
              return <p>You are not currently assigned to a hostel room.</p>;
            })()}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Hostel Occupancy Overview</CardTitle>
          <CardDescription>Current status of all hostel rooms.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Hostel</TableHead>
                <TableHead>Room No.</TableHead>
                <TableHead>Occupant</TableHead>
                <TableHead>Status</TableHead>
                {user.role === 'admin' && <TableHead className="text-right">Action</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {collegeRooms.map(room => (
                <TableRow key={room.id}>
                  <TableCell>{room.hostelName}</TableCell>
                  <TableCell>{room.roomNumber}</TableCell>
                  <TableCell>{getStudentName(room.occupantId)}</TableCell>
                  <TableCell>
                    <Badge variant={room.occupantId ? 'secondary' : 'outline'}>
                      {room.occupantId ? 'Occupied' : 'Vacant'}
                    </Badge>
                  </TableCell>
                  {user.role === 'admin' && (
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" disabled={!!room.occupantId}>
                        Assign
                      </Button>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

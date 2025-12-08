
'use client';

import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function AttendancePage() {
  const router = useRouter();
  const { toast } = useToast();
  
  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <h2 className="text-3xl font-bold tracking-tight">Attendance</h2>
       <p>This is a placeholder for the attendance page.</p>
    </div>
  );
}

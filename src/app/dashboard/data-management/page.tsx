'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_COLLEGES } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { EditableDataTable } from '@/components/dashboard/editable-data-table';

const initialData = [
    { id: '1', key: 'Semester Start Date', value: 'September 1st, 2024' },
    { id: '2', key: 'Library Hours', value: '9 AM - 9 PM, Mon-Fri' },
    { id: '3', key: 'Exam Period', value: 'December 10th - 20th' },
    { id: '4', key: 'Hostel Move-in', value: 'August 28th' },
    { id: '5', key: 'IT Support Email', value: 'support@qu.edu' },
];


export default function DataManagementPage() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const college = MOCK_COLLEGES.find(c => c.id === user?.collegeId);
  const [data, setData] = useState(initialData);
  
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [user, router]);
  
  if (!user || user.role !== 'admin') {
    return <div className="flex h-screen items-center justify-center">Unauthorized access. Redirecting...</div>;
  }
  
  const handleSave = () => {
    // In a real app, this would be an API call to save the data
    console.log("Saving data for college:", user.collegeId, data);
    toast({
      title: "Data Saved",
      description: "College information has been updated.",
    });
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Data Management</h2>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>College Information</CardTitle>
          <CardDescription>
            Manage the key information for your college. This data can be uploaded from an Excel sheet or edited directly here.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
           <Card className="bg-muted/40">
              <CardHeader>
                <CardTitle className="text-lg">Upload Data</CardTitle>
                 <CardDescription>
                    Upload an Excel file (.xlsx, .csv) to populate or update the college data.
                 </CardDescription>
              </CardHeader>
              <CardContent>
                <Input id="file-upload" type="file" accept=".xlsx, .csv" />
              </CardContent>
           </Card>
           <EditableDataTable data={data} setData={setData} />
        </CardContent>
        <CardFooter>
          <Button onClick={handleSave}>Save Changes</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

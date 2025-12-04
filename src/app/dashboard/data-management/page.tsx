'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { MOCK_COLLEGES } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function DataManagementPage() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const college = MOCK_COLLEGES.find(c => c.id === user?.collegeId);
  const [collegeData, setCollegeData] = useState(college?.data || '');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [user, router]);
  
  if (!user || user.role !== 'admin') {
    return <div className="flex h-screen items-center justify-center">Unauthorized access. Redirecting...</div>;
  }
  
  const handleSave = () => {
    // In a real app, this would be an API call
    console.log("Saving data for college:", user.collegeId, collegeData);
    toast({
      title: "Data Saved",
      description: "College documentation has been updated.",
    });
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Data Management</h2>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>College Documentation</CardTitle>
          <CardDescription>
            Manage the college-specific information that powers the Intelligent Content Search. 
            You can paste text directly or upload a document.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Paste your college documentation here..."
            className="min-h-[300px]"
            value={collegeData}
            onChange={(e) => setCollegeData(e.target.value)}
          />
          <div className="space-y-2">
            <Label htmlFor="file-upload">Or Upload a Document</Label>
            <Input id="file-upload" type="file" />
            <p className="text-sm text-muted-foreground">
              Acceptable formats: .txt, .md, .pdf
            </p>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSave}>Save Changes</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

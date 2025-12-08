
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { EditableDataTable } from '@/components/dashboard/editable-data-table';

const initialPlans = [
    { id: '1', key: '7-Day Free Trial', value: 'Free' },
    { id: '2', key: '3-Day Pass', value: '₹159' },
    { id: '3', key: 'Monthly', value: '₹799' },
    { id: '4', key: 'Annual', value: '₹5,799' },
];


export default function SubscriptionManagementPage() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const [plans, setPlans] = useState(initialPlans);
  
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
    console.log("Saving subscription plans:", plans);
    toast({
      title: "Plans Saved",
      description: "Subscription plans have been updated.",
    });
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Subscription Management</h2>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Subscription Plans</CardTitle>
          <CardDescription>
            Manage the subscription plans available to users.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <EditableDataTable data={plans} setData={setPlans} />
        </CardContent>
        <CardFooter>
          <Button onClick={handleSave}>Save Changes</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

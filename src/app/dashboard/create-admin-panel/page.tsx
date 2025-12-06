
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';

export default function CreateAdminPanelPage() {
  const router = useRouter();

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

    // Redirect back to the dashboard after submission
    router.push('/dashboard');
  };

  return (
    <div className="flex flex-1 items-center justify-center p-4 md:p-8">
      <Card className="w-full max-w-lg">
        <form onSubmit={handleCreateAdminPanel}>
          <CardHeader>
            <CardTitle>Create Admin Panel</CardTitle>
            <CardDescription>
              Enter a name for your new admin panel. This action is typically restricted.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="panel-name">
                  Panel Name
                </Label>
                <Input
                  id="panel-name"
                  name="panelName"
                  defaultValue="New Admin Panel"
                  required
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
             <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit">Create Panel</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}


'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';

export default function CreateAdminPanelPage() {
  
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const panelName = formData.get('panelName') as string;

    if (panelName) {
      // In a real app, this would trigger a backend process
      console.log('Creating admin panel:', panelName);
      toast({
        title: 'Request Submitted',
        description: `Your request to create the "${panelName}" admin panel has been submitted.`,
      });
      event.currentTarget.reset();
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please provide a name for the admin panel.',
      });
    }
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex flex-col space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Create Admin Panel</h2>
        <p className="text-muted-foreground">
          Fill out the form below to request a new admin panel for a department.
        </p>
      </div>
      <Card className="max-w-xl mx-auto">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>New Admin Panel</CardTitle>
            <CardDescription>
              This will create a new administrative interface for a specific department.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="panelName">Department or Panel Name</Label>
              <Input
                id="panelName"
                name="panelName"
                placeholder="e.g., 'Computer Science Department'"
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit">Create Panel</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

'use client';

import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { MOCK_COMPLAINTS } from '@/lib/mock-data';
import { useUserStore } from '@/stores/user-store';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function ComplaintSystemPage() {
  const { toast } = useToast();
  const user = useUserStore((state) => state.user);

  const handleComplaintSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const category = formData.get('category') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;

    if (category && subject && message) {
      // In a real app, you would save this to your database
      console.log('New Complaint Submitted:', { category, subject, message });
      toast({
        title: 'Complaint Filed',
        description: 'Your complaint has been submitted and will be reviewed shortly.',
      });
      event.currentTarget.reset();
    }
  };
  
  const userComplaints = user ? MOCK_COMPLAINTS.filter(c => c.userId === user.id) : [];

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Complaint System</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <form onSubmit={handleComplaintSubmit}>
            <CardHeader>
              <CardTitle>File a New Complaint</CardTitle>
              <CardDescription>Describe the issue you are facing. Please be as detailed as possible.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select name="category" required>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a complaint category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="academic">Academic Issue</SelectItem>
                    <SelectItem value="hostel">Hostel & Accommodation</SelectItem>
                    <SelectItem value="faculty">Faculty Member</SelectItem>
                    <SelectItem value="ragging">Ragging</SelectItem>
                    <SelectItem value="infrastructure">Infrastructure</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" name="subject" placeholder="e.g., 'Unresolved issue with course registration'" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Detailed Complaint</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Please provide all relevant details, including dates, times, and names if applicable."
                  required
                  rows={8}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit">File Complaint</Button>
            </CardFooter>
          </form>
        </Card>
        
        <div className="space-y-6">
            <h3 className="text-2xl font-bold tracking-tight">Your Complaint History</h3>
            {userComplaints.length > 0 ? (
                userComplaints.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(complaint => (
                    <Card key={complaint.id}>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="text-lg">{complaint.subject}</CardTitle>
                                    <CardDescription>Filed on {format(new Date(complaint.date), 'MMMM d, yyyy')}</CardDescription>
                                </div>
                                <Badge variant={complaint.status === 'Resolved' ? 'secondary' : complaint.status === 'In Progress' ? 'default' : 'destructive'} className="capitalize">
                                    {complaint.status}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{complaint.details}</p>
                        </CardContent>
                        {complaint.response && (
                            <CardFooter className="flex flex-col items-start gap-2 pt-4 border-t">
                                <h4 className="font-semibold text-sm">Response:</h4>
                                <p className="text-sm text-muted-foreground">{complaint.response}</p>
                            </CardFooter>
                        )}
                    </Card>
                ))
            ) : (
                <p className="text-muted-foreground">You have not filed any complaints yet.</p>
            )}
        </div>
      </div>
    </div>
  );
}

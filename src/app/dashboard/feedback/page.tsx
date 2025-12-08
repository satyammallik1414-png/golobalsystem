
'use client';

import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export default function FeedbackPage() {
  const { toast } = useToast();

  const handleFeedbackSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const category = formData.get('category') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;

    if (category && subject && message) {
      console.log('Feedback Submitted:', { category, subject, message });
      toast({
        title: 'Feedback Submitted',
        description: 'Thank you for your valuable feedback!',
      });
      event.currentTarget.reset();
    }
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Feedback System</h2>
      </div>

      <Card>
        <form onSubmit={handleFeedbackSubmit}>
          <CardHeader>
            <CardTitle>Submit Your Feedback</CardTitle>
            <CardDescription>We value your opinion. Let us know how we can improve.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select name="category" required>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="academic">Academic</SelectItem>
                  <SelectItem value="hostel">Hostel</SelectItem>
                  <SelectItem value="infrastructure">Infrastructure</SelectItem>
                  <SelectItem value="faculty">Faculty</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" name="subject" placeholder="e.g., 'Library Timings'" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Please provide your detailed feedback or suggestions here..."
                required
                rows={8}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit">Submit Feedback</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

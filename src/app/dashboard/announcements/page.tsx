'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/user-store';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_ANNOUNCEMENTS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import { format } from 'date-fns';

export default function AnnouncementsPage() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }
  
  const collegeAnnouncements = MOCK_ANNOUNCEMENTS.filter(a => a.collegeId === user.collegeId);

  const handlePostAnnouncement = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;

    if (title && content) {
      // In a real app, you would send this to the server
      console.log('New Announcement:', { title, content });
      toast({
        title: 'Announcement Posted',
        description: 'Your announcement has been successfully posted.',
      });
      event.currentTarget.reset();
    }
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Announcements</h2>
      </div>

      {user.role === 'admin' && (
        <Card>
          <form onSubmit={handlePostAnnouncement}>
            <CardHeader>
              <CardTitle>Create New Announcement</CardTitle>
              <CardDescription>Post an announcement for the entire college.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input name="title" placeholder="Announcement Title" required />
              <Textarea name="content" placeholder="Write your announcement here..." required rows={5} />
            </CardContent>
            <CardFooter>
              <Button type="submit">Post Announcement</Button>
            </CardFooter>
          </form>
        </Card>
      )}

      <div className="space-y-6">
        {collegeAnnouncements.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(announcement => (
          <Card key={announcement.id}>
            <CardHeader>
              <CardTitle>{announcement.title}</CardTitle>
              <CardDescription>
                Posted on {format(new Date(announcement.date), 'MMMM d, yyyy')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{announcement.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

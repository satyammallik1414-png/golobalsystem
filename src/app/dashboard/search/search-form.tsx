'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { searchAction } from './actions';
import { useUserStore } from '@/stores/user-store';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bot, Loader, Search, Send, Terminal } from 'lucide-react';

const initialState = {
  answer: '',
  error: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" />
          Searching...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Ask
        </>
      )}
    </Button>
  );
}

export function SearchForm() {
  const [state, formAction] = useActionState(searchAction, initialState);
  const user = useUserStore((state) => state.user);

  return (
    <div className="space-y-6">
      <form action={formAction} className="space-y-4">
        <Card>
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                name="query"
                placeholder="e.g., When does the semester start?"
                className="pl-10 text-base"
                required
              />
              <input type="hidden" name="collegeId" value={user?.collegeId} />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <SubmitButton />
          </CardFooter>
        </Card>
      </form>

      {state?.error && (
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state?.answer && (
        <Card>
          <CardContent className="p-6">
             <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground p-2 rounded-full">
                  <Bot className="h-6 w-6" />
                </div>
                <div className="flex-1 space-y-2 pt-1">
                  <h3 className="font-semibold">Answer</h3>
                  <p className="text-muted-foreground leading-relaxed">{state.answer}</p>
                </div>
             </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

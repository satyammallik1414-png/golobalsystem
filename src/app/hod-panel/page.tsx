
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HodPanelPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="p-4 border-b">
         <h1 className="text-xl font-bold">Ed-System</h1>
      </header>
      <main className="p-4 md:p-8">
        <div className="flex flex-col space-y-2 mb-8">
            <h2 className="text-3xl font-bold tracking-tight">HOD Panel</h2>
            <p className="text-muted-foreground">
            Welcome to the Head of Department Panel.
            </p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Overview</CardTitle>
                <CardDescription>
                    This is a public panel for Heads of Department.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p>Publicly available information for HODs can be displayed here.</p>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}

import { CampusConnectLogo } from "@/components/icons";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="flex flex-col items-center space-y-4 text-center">
        <CampusConnectLogo className="h-16 w-16 text-primary" />
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Welcome to CampusConnect
        </h1>
        <p className="max-w-md text-muted-foreground">
          Your integrated campus experience starts here. Sign in to access your
          dashboard.
        </p>
      </div>
      <div className="mt-12 w-full max-w-sm">
        <LoginForm />
      </div>
    </main>
  );
}

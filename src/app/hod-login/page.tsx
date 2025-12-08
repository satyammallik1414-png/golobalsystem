
import { CampusConnectLogo } from "@/components/icons";
import { LoginForm } from "@/components/auth/login-form";

export default function HodLoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 md:p-8">
      <div className="flex w-full max-w-md flex-col items-center space-y-4 text-center">
        <CampusConnectLogo className="h-16 w-16 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          HOD Panel Login
        </h1>
        <p className="text-muted-foreground">
          Enter your credentials to access the Head of Department panel.
        </p>
      </div>
      <div className="mt-8 w-full max-w-sm">
        <LoginForm showSignUpLink={false} />
      </div>
    </main>
  );
}

import type { ReactNode } from 'react';
import { Sidebar, SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { MobileNav } from '@/components/dashboard/mobile-nav';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  // In a real app, you'd get the user from a session here and redirect if not logged in.
  // We use client-side state, so this check is handled in client components.
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 md:hidden">
          <MobileNav />
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}

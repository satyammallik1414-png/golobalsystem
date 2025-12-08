
'use client';

import { usePathname } from 'next/navigation';
import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
  useSidebar
} from '@/components/ui/sidebar';
import { useUserStore } from '@/stores/user-store';
import { CalendarCheck, FileUp, Home, MessageSquare, Search, ShieldCheck, DollarSign, Ticket, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { UserNav } from './user-nav';
import { CampusConnectLogo } from '../icons';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard', roles: ['admin', 'teacher', 'student'] },
  { href: '/dashboard/admin-panel', icon: ShieldCheck, label: 'Admin Panel', roles: ['admin'] },
  { href: '/dashboard/feedback', icon: MessageSquare, label: 'Feedback', roles: ['student'] },
  { href: '/dashboard/attendance', icon: CalendarCheck, label: 'Attendance', roles: ['student'] },
  { href: '/dashboard/gate-pass', icon: Ticket, label: 'Gate Pass', roles: ['student'] },
  { href: '/dashboard/data-management', icon: FileUp, label: 'Data Management', roles: ['admin'] },
  { href: '/dashboard/subscription-plans', icon: DollarSign, label: 'Subscription Plans', roles: ['admin', 'teacher', 'student'] },
  { href: '/dashboard/search', icon: Search, label: 'Intelligent Search', roles: ['admin', 'teacher', 'student'] },
];

const homeNavItem = { href: '/', icon: ArrowLeft, label: 'Back to Home', roles: ['admin', 'teacher', 'student'] };

export function SidebarNav() {
  const pathname = usePathname();
  const user = useUserStore((state) => state.user);
  const { isMobile } = useSidebar();

  if (!user) return null;

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <CampusConnectLogo className="size-8 text-primary" />
          <span className="text-lg font-semibold">CampusConnect</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) =>
            item.roles.includes(user.role) ? (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ) : null
          )}
        </SidebarMenu>
        <SidebarMenu className="mt-auto">
            <SidebarSeparator />
             <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === homeNavItem.href}
                  tooltip={homeNavItem.label}
                >
                  <Link href={homeNavItem.href}>
                    <homeNavItem.icon />
                    <span>{homeNavItem.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        {!isMobile && <UserNav />}
      </SidebarFooter>
    </>
  );
}

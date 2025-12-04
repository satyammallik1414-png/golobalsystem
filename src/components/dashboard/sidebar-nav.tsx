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
} from '@/components/ui/sidebar';
import { useUserStore } from '@/stores/user-store';
import { BookCopy, FileUp, Home, Megaphone, Search, Users } from 'lucide-react';
import Link from 'next/link';
import { UserNav } from './user-nav';
import { CampusConnectLogo } from '../icons';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard', roles: ['admin', 'teacher', 'student'] },
  { href: '/dashboard/attendance', icon: Users, label: 'Attendance', roles: ['teacher', 'student'] },
  { href: '/dashboard/hostels', icon: Home, label: 'Hostels', roles: ['admin', 'student'] },
  { href: '/dashboard/data-management', icon: FileUp, label: 'Data Management', roles: ['admin'] },
  { href: '/dashboard/search', icon: Search, label: 'Intelligent Search', roles: ['admin', 'teacher', 'student'] },
];

export function SidebarNav() {
  const pathname = usePathname();
  const user = useUserStore((state) => state.user);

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
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ) : null
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <UserNav />
      </SidebarFooter>
    </>
  );
}

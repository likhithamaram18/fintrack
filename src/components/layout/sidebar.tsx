'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Home,
  CircleDollarSign,
  Target,
  AreaChart,
  Settings,
  HelpCircle,
} from 'lucide-react';

const AppSidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    { href: '/', label: 'Dashboard', icon: Home },
    { href: '/expenses', label: 'Expenses', icon: CircleDollarSign },
    { href: '/budgets', label: 'Budgets', icon: Target },
    { href: '/reports', label: 'Reports', icon: AreaChart },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
            <CircleDollarSign className="h-8 w-8 text-primary" />
            <span className="text-xl font-semibold">FinTrack</span>
        </Link>
      </SidebarHeader>
      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} legacyBehavior passHref>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <a>
                  <item.icon />
                  <span>{item.label}</span>
                </a>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter>
         <SidebarMenuItem>
             <SidebarMenuButton asChild tooltip="Settings">
                <Link href="#">
                    <Settings/>
                    <span>Settings</span>
                </Link>
             </SidebarMenuButton>
         </SidebarMenuItem>
         <SidebarMenuItem>
             <SidebarMenuButton asChild tooltip="Help">
                <Link href="#">
                    <HelpCircle/>
                    <span>Help</span>
                </Link>
             </SidebarMenuButton>
         </SidebarMenuItem>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;

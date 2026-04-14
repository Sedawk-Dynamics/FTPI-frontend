'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Newspaper,
  Calendar,
  LogOut,
  ArrowLeft,
  Shield,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const menuItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Memberships', href: '/admin/memberships', icon: CreditCard },
  { label: 'Users', href: '/admin/users', icon: Users },
  { label: 'News', href: '/admin/news', icon: Newspaper },
  { label: 'Events', href: '/admin/events', icon: Calendar },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <aside className="w-64 bg-navy-900 min-h-[calc(100vh-4rem)] hidden lg:block">
      <div className="p-4">
        <div className="flex items-center gap-2 px-3 py-3 mb-4">
          <Shield className="w-5 h-5 text-gold-400" />
          <h2 className="text-sm font-semibold text-gold-400 uppercase tracking-wider">
            Admin Panel
          </h2>
        </div>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-navy-700 text-white'
                    : 'text-gray-300 hover:bg-navy-800 hover:text-white'
                )}
              >
                <item.icon className={cn('w-5 h-5', isActive ? 'text-gold-400' : 'text-gray-500')} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-navy-700 mt-6 pt-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:bg-navy-800 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5 text-gray-500" />
            User Dashboard
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-900/30 w-full"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}

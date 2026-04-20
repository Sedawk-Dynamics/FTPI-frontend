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
  IndianRupee,
  BarChart3,
  Settings,
  Activity,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const mainItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Subscriptions', href: '/admin/memberships', icon: CreditCard },
  { label: 'Payments', href: '/admin/payments', icon: IndianRupee },
  { label: 'Users', href: '/admin/users', icon: Users },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
];

const contentItems = [
  { label: 'News', href: '/admin/news', icon: Newspaper },
  { label: 'Events', href: '/admin/events', icon: Calendar },
];

const systemItems = [
  { label: 'Activity Log', href: '/admin/activity', icon: Activity },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  const renderGroup = (title: string, items: typeof mainItems) => (
    <div className="mb-4">
      <p className="px-3 text-[11px] uppercase tracking-wider font-semibold text-gray-500 mb-2">
        {title}
      </p>
      <nav className="space-y-1">
        {items.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== '/admin' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-navy-700 text-white'
                  : 'text-gray-300 hover:bg-navy-800 hover:text-white'
              )}
            >
              <item.icon
                className={cn('w-4 h-4', isActive ? 'text-gold-400' : 'text-gray-400')}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <aside className="w-64 bg-navy-900 min-h-[calc(100vh-4rem)] hidden lg:block sticky top-16 overflow-y-auto">
      <div className="p-4">
        <div className="flex items-center gap-2 px-3 py-3 mb-4 border-b border-navy-800">
          <Shield className="w-5 h-5 text-gold-400" />
          <h2 className="text-sm font-semibold text-gold-400 uppercase tracking-wider">
            Admin Panel
          </h2>
        </div>

        {renderGroup('Overview', mainItems)}
        {renderGroup('Content', contentItems)}
        {renderGroup('System', systemItems)}

        <div className="border-t border-navy-800 mt-6 pt-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:bg-navy-800 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 text-gray-400" />
            User Dashboard
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-red-900/30 w-full"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}

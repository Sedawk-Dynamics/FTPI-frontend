'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { Membership } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import {
  Users, Clock, CheckCircle, IndianRupee, ArrowRight, TrendingUp,
  TrendingDown, AlertTriangle, XCircle, Bell, CreditCard,
} from 'lucide-react';

interface DashboardStats {
  totalUsers: number;
  totalMembers: number;
  totalMemberships: number;
  pendingMemberships: number;
  pendingApprovals: number;
  processingMemberships: number;
  approvedMembers: number;
  approvedMemberships: number;
  rejectedMemberships: number;
  expiredMemberships: number;
  expiringSoonCount: number;
  totalRevenue: number;
  revenueThisMonth: number;
  revenueLastMonth: number;
  membershipsLast30: number;
  membershipsPrev30: number;
  recentMemberships: Membership[];
}

function pctChange(current: number, previous: number): number {
  if (!previous) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/admin/stats');
        setStats(res.data.data);
      } catch {
        setStats(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-20 text-gray-500">
        Failed to load dashboard. Please refresh.
      </div>
    );
  }

  const revChange = pctChange(stats.revenueThisMonth, stats.revenueLastMonth);
  const mChange = pctChange(stats.membershipsLast30, stats.membershipsPrev30);

  const statCards = [
    {
      label: 'Total Members',
      value: stats.totalUsers.toLocaleString(),
      icon: Users,
      color: 'bg-blue-50 text-blue-700',
      change: mChange,
      changeLabel: 'new memberships vs prev 30d',
    },
    {
      label: 'Pending Approvals',
      value: (stats.pendingMemberships + stats.processingMemberships).toLocaleString(),
      icon: Clock,
      color: 'bg-yellow-50 text-yellow-700',
      hint: `${stats.pendingMemberships} pending · ${stats.processingMemberships} processing`,
    },
    {
      label: 'Approved',
      value: stats.approvedMemberships.toLocaleString(),
      icon: CheckCircle,
      color: 'bg-green-50 text-green-700',
      hint: `${stats.expiringSoonCount} expiring in 30 days`,
    },
    {
      label: 'Revenue',
      value: formatCurrency(stats.totalRevenue),
      icon: IndianRupee,
      color: 'bg-purple-50 text-purple-700',
      change: revChange,
      changeLabel: 'this month vs last',
    },
  ];

  const quickStats = [
    { label: 'Rejected', value: stats.rejectedMemberships, color: 'text-red-600', icon: XCircle },
    { label: 'Expired', value: stats.expiredMemberships, color: 'text-gray-600', icon: AlertTriangle },
    { label: 'This Month Revenue', value: formatCurrency(stats.revenueThisMonth), color: 'text-green-700', icon: IndianRupee },
    { label: 'Total Subscriptions', value: stats.totalMemberships, color: 'text-navy-700', icon: CreditCard },
  ];

  return (
    <div>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Platform overview · {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        {stats.expiringSoonCount > 0 && (
          <div className="hidden md:flex items-center gap-2 bg-yellow-50 border border-yellow-200 px-4 py-2 rounded-lg">
            <Bell className="w-4 h-4 text-yellow-600" />
            <span className="text-sm text-yellow-800">
              {stats.expiringSoonCount} subscription{stats.expiringSoonCount > 1 ? 's' : ''} expiring soon
            </span>
          </div>
        )}
      </div>

      {/* Stat Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-navy-900 mt-1">{stat.value}</p>
                {typeof stat.change === 'number' && (
                  <div
                    className={`mt-2 flex items-center gap-1 text-xs font-medium ${
                      stat.change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {stat.change >= 0 ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span>{Math.abs(stat.change)}%</span>
                    <span className="text-gray-400 font-normal">· {stat.changeLabel}</span>
                  </div>
                )}
                {stat.hint && <p className="mt-2 text-xs text-gray-400">{stat.hint}</p>}
              </div>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {quickStats.map((s) => (
          <Card key={s.label} padding="sm">
            <div className="flex items-center gap-3">
              <s.icon className={`w-5 h-5 ${s.color}`} />
              <div>
                <p className="text-xs text-gray-500">{s.label}</p>
                <p className={`font-semibold ${s.color}`}>
                  {typeof s.value === 'number' ? s.value.toLocaleString() : s.value}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Link
          href="/admin/memberships?status=PROCESSING"
          className="p-5 bg-gradient-to-br from-navy-800 to-navy-900 rounded-xl text-white flex items-center justify-between hover:shadow-lg transition-shadow"
        >
          <div>
            <p className="text-sm opacity-80">Action Required</p>
            <p className="text-xl font-bold">Review Processing Applications</p>
            <p className="text-sm opacity-80 mt-1">{stats.processingMemberships} waiting</p>
          </div>
          <ArrowRight className="w-5 h-5" />
        </Link>
        <Link
          href="/admin/memberships?status=PENDING"
          className="p-5 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl text-white flex items-center justify-between hover:shadow-lg transition-shadow"
        >
          <div>
            <p className="text-sm opacity-80">Pending</p>
            <p className="text-xl font-bold">Pending Applications</p>
            <p className="text-sm opacity-80 mt-1">{stats.pendingMemberships} awaiting payment</p>
          </div>
          <ArrowRight className="w-5 h-5" />
        </Link>
        <Link
          href="/admin/analytics"
          className="p-5 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl text-white flex items-center justify-between hover:shadow-lg transition-shadow"
        >
          <div>
            <p className="text-sm opacity-80">Insights</p>
            <p className="text-xl font-bold">View Analytics</p>
            <p className="text-sm opacity-80 mt-1">Revenue, trends, and more</p>
          </div>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Recent Applications */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-navy-900">Recent Applications</h2>
          <Link
            href="/admin/memberships"
            className="text-sm text-navy-700 hover:text-navy-900 font-medium flex items-center gap-1"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {stats.recentMemberships && stats.recentMemberships.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Applicant</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Membership ID</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Applied</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {stats.recentMemberships.map((m) => (
                  <tr key={m.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900">
                        {m.user?.profile?.firstName} {m.user?.profile?.lastName}
                      </p>
                      <p className="text-xs text-gray-500">{m.user?.email}</p>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-gray-600">{m.membershipId}</td>
                    <td className="py-3 px-4 text-gray-700">
                      {m.payment ? formatCurrency(m.payment.amount) : '-'}
                    </td>
                    <td className="py-3 px-4 text-gray-500">{formatDate(m.appliedAt || m.createdAt)}</td>
                    <td className="py-3 px-4">
                      <Badge status={m.status} size="sm" />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/admin/memberships/${m.id}`}
                        className="text-navy-700 hover:text-navy-900 font-medium"
                      >
                        Review
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">No recent applications</p>
          </div>
        )}
      </Card>
    </div>
  );
}

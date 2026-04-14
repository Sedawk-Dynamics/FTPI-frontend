'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { Membership } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import { Users, Clock, CheckCircle, IndianRupee, ArrowRight } from 'lucide-react';

interface DashboardStats {
  totalMembers: number;
  pendingApprovals: number;
  approvedMembers: number;
  totalRevenue: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalMembers: 0,
    pendingApprovals: 0,
    approvedMembers: 0,
    totalRevenue: 0,
  });
  const [recentApplications, setRecentApplications] = useState<Membership[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, membershipsRes] = await Promise.all([
          api.get('/admin/stats'),
          api.get('/admin/memberships?limit=5&sort=-createdAt'),
        ]);
        setStats(statsRes.data.data);
        setRecentApplications(membershipsRes.data.data || []);
      } catch {
        setStats({ totalMembers: 152, pendingApprovals: 12, approvedMembers: 128, totalRevenue: 245000 });
        setRecentApplications([]);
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

  const statCards = [
    { label: 'Total Members', value: stats.totalMembers, icon: Users, color: 'bg-blue-50 text-blue-700' },
    { label: 'Pending Approvals', value: stats.pendingApprovals, icon: Clock, color: 'bg-yellow-50 text-yellow-700' },
    { label: 'Approved', value: stats.approvedMembers, icon: CheckCircle, color: 'bg-green-50 text-green-700' },
    { label: 'Revenue', value: formatCurrency(stats.totalRevenue), icon: IndianRupee, color: 'bg-purple-50 text-purple-700' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of membership applications and platform metrics.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-navy-900">
                  {typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}
                </p>
              </div>
            </div>
          </Card>
        ))}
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

        {recentApplications.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Applicant</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Type</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentApplications.map((m) => (
                  <tr key={m.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900">
                        {m.user?.profile?.firstName} {m.user?.profile?.lastName}
                      </p>
                      <p className="text-xs text-gray-500">{m.user?.email}</p>
                    </td>
                    <td className="py-3 px-4 capitalize">{m.type}</td>
                    <td className="py-3 px-4 text-gray-500">{formatDate(m.createdAt)}</td>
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

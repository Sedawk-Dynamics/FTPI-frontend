'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import Pagination from '@/components/ui/Pagination';
import api from '@/lib/api';
import { Membership, MembershipStatus } from '@/types';
import { formatDate } from '@/lib/utils';
import { Search, Filter, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminMembershipsPage() {
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchMemberships = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', String(page));
      params.set('limit', '10');
      if (search) params.set('search', search);
      if (statusFilter !== 'all') params.set('status', statusFilter);

      const res = await api.get(`/admin/memberships?${params}`);
      setMemberships(res.data.data || []);
      setTotalPages(res.data.pagination?.totalPages || 1);
    } catch {
      setMemberships([]);
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter]);

  useEffect(() => {
    fetchMemberships();
  }, [fetchMemberships]);

  const handleAction = async (id: string, action: 'approve' | 'reject') => {
    try {
      await api.put(`/admin/memberships/${id}/${action}`);
      toast.success(`Membership ${action}d successfully`);
      fetchMemberships();
    } catch (error: any) {
      toast.error(error.response?.data?.message || `Failed to ${action} membership`);
    }
  };

  const statuses: { label: string; value: string }[] = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'PENDING' },
    { label: 'Processing', value: 'PROCESSING' },
    { label: 'Approved', value: 'APPROVED' },
    { label: 'Rejected', value: 'REJECTED' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">Membership Management</h1>
        <p className="text-gray-500 mt-1">Review and manage membership applications.</p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, or membership ID..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="input-base pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="input-base w-auto"
            >
              {statuses.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card padding="none">
        {loading ? (
          <div className="py-16">
            <Spinner />
          </div>
        ) : memberships.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p>No memberships found</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Member</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">ID</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Applied</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {memberships.map((m) => (
                    <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-medium text-gray-900">
                          {m.user?.profile?.firstName} {m.user?.profile?.lastName}
                        </p>
                        <p className="text-xs text-gray-500">{m.user?.email}</p>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-gray-600">
                        {m.membershipId || '-'}
                      </td>
                      <td className="py-3 px-4 capitalize">{m.type}</td>
                      <td className="py-3 px-4 text-gray-500">
                        {formatDate(m.appliedAt || m.createdAt)}
                      </td>
                      <td className="py-3 px-4">
                        <Badge status={m.status} size="sm" />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/memberships/${m.id}`}
                            className="text-navy-700 hover:text-navy-900 font-medium text-xs"
                          >
                            Review
                          </Link>
                          {(m.status === 'PENDING' || m.status === 'PROCESSING') && (
                            <>
                              <button
                                onClick={() => handleAction(m.id, 'approve')}
                                className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                title="Approve"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleAction(m.id, 'reject')}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Reject"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-gray-200 px-4 py-4">
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        )}
      </Card>
    </div>
  );
}

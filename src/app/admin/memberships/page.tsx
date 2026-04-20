'use client';

import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import Pagination from '@/components/ui/Pagination';
import Modal from '@/components/ui/Modal';
import api from '@/lib/api';
import { Membership } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import {
  Search, Filter, CheckCircle, XCircle, Download, Trash2,
  Clock, Calendar, MoreVertical,
} from 'lucide-react';
import toast from 'react-hot-toast';

function AdminMembershipsInner() {
  const searchParams = useSearchParams();

  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>(
    searchParams.get('status') || 'all'
  );
  const [fromDate, setFromDate] = useState<string>('');
  const [toDate, setToDate] = useState<string>('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [bulkModal, setBulkModal] = useState<null | 'approve' | 'reject' | 'delete' | 'revoke'>(null);
  const [bulkReason, setBulkReason] = useState('');
  const [bulkLoading, setBulkLoading] = useState(false);
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const fetchMemberships = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', String(page));
      params.set('limit', '15');
      if (search) params.set('search', search);
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (fromDate) params.set('from', fromDate);
      if (toDate) params.set('to', toDate);

      const res = await api.get(`/admin/memberships?${params}`);
      const data = res.data.data || {};
      setMemberships(data.memberships || []);
      setTotalPages(data.pagination?.totalPages || 1);
      setTotal(data.pagination?.total || 0);
    } catch {
      setMemberships([]);
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter, fromDate, toDate]);

  useEffect(() => {
    fetchMemberships();
  }, [fetchMemberships]);

  const handleAction = async (id: string, action: 'approve' | 'reject' | 'delete' | 'revoke' | 'extend', extra?: Record<string, unknown>) => {
    try {
      if (action === 'delete') {
        await api.delete(`/admin/memberships/${id}`);
      } else {
        await api.put(`/admin/memberships/${id}/${action}`, extra || {});
      }
      toast.success(`Membership ${action}d successfully`);
      fetchMemberships();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || `Failed to ${action} membership`);
    }
  };

  const handleBulk = async () => {
    if (!bulkModal) return;
    setBulkLoading(true);
    try {
      const res = await api.post('/admin/memberships/bulk', {
        ids: Array.from(selected),
        action: bulkModal,
        reason: bulkReason,
      });
      toast.success(res.data.message || 'Bulk action complete');
      setBulkModal(null);
      setBulkReason('');
      setSelected(new Set());
      fetchMemberships();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || 'Bulk action failed');
    } finally {
      setBulkLoading(false);
    }
  };

  const exportCsv = async () => {
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (fromDate) params.set('from', fromDate);
      if (toDate) params.set('to', toDate);
      const res = await api.get(`/admin/memberships/export?${params}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.download = `memberships-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success('CSV downloaded');
    } catch {
      toast.error('Export failed');
    }
  };

  const toggleAll = () => {
    if (selected.size === memberships.length && memberships.length > 0) {
      setSelected(new Set());
    } else {
      setSelected(new Set(memberships.map((m) => m.id)));
    }
  };

  const toggleOne = (id: string) => {
    const copy = new Set(selected);
    if (copy.has(id)) copy.delete(id);
    else copy.add(id);
    setSelected(copy);
  };

  const statuses: { label: string; value: string }[] = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'PENDING' },
    { label: 'Processing', value: 'PROCESSING' },
    { label: 'Approved', value: 'APPROVED' },
    { label: 'Rejected', value: 'REJECTED' },
    { label: 'Expired', value: 'EXPIRED' },
  ];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Subscriptions</h1>
          <p className="text-gray-500 mt-1">
            Manage all membership subscriptions · {total.toLocaleString()} total
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={exportCsv}>
            <Download className="w-4 h-4 mr-1.5" /> Export CSV
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="grid md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, membership ID, or phone..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="input-base pl-10"
            />
          </div>
          <div className="md:col-span-3 flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400 shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="input-base"
            >
              {statuses.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <input
              type="date"
              value={fromDate}
              onChange={(e) => { setFromDate(e.target.value); setPage(1); }}
              className="input-base"
              title="From date"
            />
          </div>
          <div className="md:col-span-2">
            <input
              type="date"
              value={toDate}
              onChange={(e) => { setToDate(e.target.value); setPage(1); }}
              className="input-base"
              title="To date"
            />
          </div>
        </div>
      </Card>

      {/* Bulk action toolbar */}
      {selected.size > 0 && (
        <div className="mb-4 bg-navy-900 text-white rounded-lg px-4 py-3 flex items-center justify-between">
          <p className="text-sm">{selected.size} selected</p>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary" onClick={() => setBulkModal('approve')}>
              <CheckCircle className="w-4 h-4 mr-1.5" /> Approve All
            </Button>
            <Button size="sm" variant="danger" onClick={() => setBulkModal('reject')}>
              <XCircle className="w-4 h-4 mr-1.5" /> Reject All
            </Button>
            <Button size="sm" variant="danger" onClick={() => setBulkModal('revoke')}>
              Revoke
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setBulkModal('delete')} className="text-red-300 hover:bg-red-900">
              <Trash2 className="w-4 h-4 mr-1.5" /> Delete
            </Button>
            <button
              onClick={() => setSelected(new Set())}
              className="text-xs text-gray-300 hover:text-white ml-2"
            >
              Clear
            </button>
          </div>
        </div>
      )}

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
                    <th className="py-3 px-4 w-10">
                      <input
                        type="checkbox"
                        checked={selected.size === memberships.length && memberships.length > 0}
                        onChange={toggleAll}
                        className="rounded"
                      />
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Member</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Subscription ID</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Amount</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Applied</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Expires</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {memberships.map((m) => {
                    const expiringSoon =
                      m.status === 'APPROVED' &&
                      m.expiresAt &&
                      new Date(m.expiresAt).getTime() - Date.now() < 30 * 24 * 60 * 60 * 1000;
                    return (
                      <tr key={m.id} className={`hover:bg-gray-50 transition-colors ${selected.has(m.id) ? 'bg-navy-50/50' : ''}`}>
                        <td className="py-3 px-4">
                          <input
                            type="checkbox"
                            checked={selected.has(m.id)}
                            onChange={() => toggleOne(m.id)}
                            className="rounded"
                          />
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-medium text-gray-900">
                            {m.user?.profile?.firstName} {m.user?.profile?.lastName}
                          </p>
                          <p className="text-xs text-gray-500">{m.user?.email}</p>
                          {m.user?.profile?.phone && (
                            <p className="text-xs text-gray-400">{m.user.profile.phone}</p>
                          )}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-gray-600">
                          {m.membershipId || '-'}
                        </td>
                        <td className="py-3 px-4 capitalize">{m.type.toLowerCase()}</td>
                        <td className="py-3 px-4 text-gray-700">
                          {m.payment ? formatCurrency(m.payment.amount) : '-'}
                        </td>
                        <td className="py-3 px-4 text-gray-500 whitespace-nowrap">
                          {formatDate(m.appliedAt || m.createdAt)}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          {m.expiresAt ? (
                            <span className={expiringSoon ? 'text-orange-600 font-medium' : 'text-gray-500'}>
                              {formatDate(m.expiresAt)}
                              {expiringSoon && <Clock className="inline w-3 h-3 ml-1" />}
                            </span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <Badge status={m.status} size="sm" />
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-end gap-1">
                            <Link
                              href={`/admin/memberships/${m.id}`}
                              className="text-navy-700 hover:text-navy-900 font-medium text-xs px-2 py-1 rounded hover:bg-navy-50"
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
                                  onClick={() => { setRejectId(m.id); setRejectReason(''); }}
                                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                  title="Reject"
                                >
                                  <XCircle className="w-4 h-4" />
                                </button>
                              </>
                            )}
                            {m.status === 'APPROVED' && (
                              <button
                                onClick={() => handleAction(m.id, 'extend', { months: 12 })}
                                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                                title="Extend 12 months"
                              >
                                <Calendar className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="border-t border-gray-200 px-4 py-4">
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        )}
      </Card>

      {/* Reject single modal */}
      <Modal
        isOpen={!!rejectId}
        onClose={() => setRejectId(null)}
        title="Reject Membership"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Please provide a reason for rejection.</p>
          <textarea
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            rows={4}
            className="input-base"
            placeholder="Reason..."
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setRejectId(null)}>Cancel</Button>
            <Button
              variant="danger"
              onClick={async () => {
                if (rejectId) {
                  await handleAction(rejectId, 'reject', { reason: rejectReason });
                  setRejectId(null);
                }
              }}
            >
              Confirm Reject
            </Button>
          </div>
        </div>
      </Modal>

      {/* Bulk modal */}
      <Modal
        isOpen={!!bulkModal}
        onClose={() => setBulkModal(null)}
        title={`Bulk ${bulkModal} (${selected.size} items)`}
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            You are about to <strong>{bulkModal}</strong> {selected.size} subscription{selected.size > 1 ? 's' : ''}. This action {bulkModal === 'delete' ? 'cannot be undone' : 'will be logged'}.
          </p>
          {(bulkModal === 'reject' || bulkModal === 'revoke') && (
            <textarea
              value={bulkReason}
              onChange={(e) => setBulkReason(e.target.value)}
              rows={3}
              className="input-base"
              placeholder="Reason (optional)..."
            />
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setBulkModal(null)}>Cancel</Button>
            <Button
              variant={bulkModal === 'approve' ? 'primary' : 'danger'}
              loading={bulkLoading}
              onClick={handleBulk}
            >
              Confirm {bulkModal}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default function AdminMembershipsPage() {
  return (
    <Suspense fallback={<Spinner size="lg" />}>
      <AdminMembershipsInner />
    </Suspense>
  );
}

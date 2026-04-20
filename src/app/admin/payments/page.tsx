'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Spinner from '@/components/ui/Spinner';
import Pagination from '@/components/ui/Pagination';
import api from '@/lib/api';
import { Payment } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import {
  Search, IndianRupee, CheckCircle, XCircle, Clock, RefreshCw,
  Filter, CreditCard, TrendingUp,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  const [refundTarget, setRefundTarget] = useState<Payment | null>(null);
  const [refundReason, setRefundReason] = useState('');
  const [statusTarget, setStatusTarget] = useState<Payment | null>(null);
  const [newStatus, setNewStatus] = useState<'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'>('COMPLETED');
  const [saving, setSaving] = useState(false);

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', String(page));
      params.set('limit', '20');
      if (search) params.set('search', search);
      if (statusFilter !== 'ALL') params.set('status', statusFilter);
      if (fromDate) params.set('from', fromDate);
      if (toDate) params.set('to', toDate);

      const res = await api.get(`/admin/payments?${params}`);
      const data = res.data.data || {};
      setPayments(data.payments || []);
      setTotalPages(data.pagination?.totalPages || 1);
      setTotal(data.pagination?.total || 0);
      setTotalRevenue(data.totalRevenue || 0);
    } catch {
      setPayments([]);
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter, fromDate, toDate]);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const handleRefund = async () => {
    if (!refundTarget) return;
    setSaving(true);
    try {
      await api.put(`/admin/payments/${refundTarget.id}/refund`, { reason: refundReason });
      toast.success('Payment refunded');
      setRefundTarget(null);
      setRefundReason('');
      fetchPayments();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || 'Failed to refund');
    } finally {
      setSaving(false);
    }
  };

  const handleStatus = async () => {
    if (!statusTarget) return;
    setSaving(true);
    try {
      await api.put(`/admin/payments/${statusTarget.id}`, { status: newStatus });
      toast.success('Status updated');
      setStatusTarget(null);
      fetchPayments();
    } catch {
      toast.error('Failed to update');
    } finally {
      setSaving(false);
    }
  };

  const statusIcon = (status: string) => {
    const s = String(status).toUpperCase();
    if (s === 'COMPLETED') return <CheckCircle className="w-3 h-3" />;
    if (s === 'FAILED') return <XCircle className="w-3 h-3" />;
    if (s === 'REFUNDED') return <RefreshCw className="w-3 h-3" />;
    return <Clock className="w-3 h-3" />;
  };

  const statusColor = (status: string) => {
    const s = String(status).toUpperCase();
    if (s === 'COMPLETED') return 'bg-green-100 text-green-700';
    if (s === 'FAILED') return 'bg-red-100 text-red-700';
    if (s === 'REFUNDED') return 'bg-gray-100 text-gray-700';
    return 'bg-yellow-100 text-yellow-700';
  };

  return (
    <div>
      <div className="mb-6 flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Payments</h1>
          <p className="text-gray-500 mt-1">
            {total.toLocaleString()} transactions
          </p>
        </div>
      </div>

      {/* Revenue summary */}
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Revenue (filtered)</p>
              <p className="text-2xl font-bold text-green-700">{formatCurrency(totalRevenue)}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-green-700" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Transactions</p>
              <p className="text-2xl font-bold text-navy-900">{total.toLocaleString()}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-blue-700" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg. Transaction</p>
              <p className="text-2xl font-bold text-navy-900">
                {total > 0 ? formatCurrency(Math.round(totalRevenue / Math.max(1, payments.filter((p) => String(p.status).toUpperCase() === 'COMPLETED').length))) : '₹0'}
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-700" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="grid md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by transaction ID, name, email..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="input-base pl-10"
            />
          </div>
          <div className="md:col-span-3 flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400 shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="input-base"
            >
              <option value="ALL">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="COMPLETED">Completed</option>
              <option value="FAILED">Failed</option>
              <option value="REFUNDED">Refunded</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <input
              type="date"
              value={fromDate}
              onChange={(e) => { setFromDate(e.target.value); setPage(1); }}
              className="input-base"
            />
          </div>
          <div className="md:col-span-2">
            <input
              type="date"
              value={toDate}
              onChange={(e) => { setToDate(e.target.value); setPage(1); }}
              className="input-base"
            />
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card padding="none">
        {loading ? (
          <div className="py-16"><Spinner /></div>
        ) : payments.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <IndianRupee className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No payments found</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Member</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Transaction</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Amount</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Method</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Date</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {payments.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <p className="font-medium text-gray-900">
                          {p.user?.profile?.firstName} {p.user?.profile?.lastName}
                        </p>
                        <p className="text-xs text-gray-500">{p.user?.email}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-mono text-xs text-gray-700">{p.transactionId || '-'}</p>
                        {p.membership && (
                          <Link
                            href={`/admin/memberships/${p.membership.id}`}
                            className="text-xs text-navy-700 hover:underline"
                          >
                            {p.membership.membershipId}
                          </Link>
                        )}
                      </td>
                      <td className="py-3 px-4 font-semibold text-gray-800">
                        {formatCurrency(p.amount)}
                      </td>
                      <td className="py-3 px-4 text-gray-500">
                        {p.paymentMethod || p.method || 'N/A'}
                      </td>
                      <td className="py-3 px-4 text-gray-500 whitespace-nowrap">
                        {p.paidAt ? formatDate(p.paidAt) : formatDate(p.createdAt)}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(String(p.status))}`}>
                          {statusIcon(String(p.status))}
                          {String(p.status)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => {
                              setStatusTarget(p);
                              setNewStatus((String(p.status).toUpperCase() as 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'));
                            }}
                            className="text-xs text-navy-700 hover:underline"
                          >
                            Edit
                          </button>
                          {String(p.status).toUpperCase() === 'COMPLETED' && (
                            <button
                              onClick={() => setRefundTarget(p)}
                              className="text-xs text-red-600 hover:underline"
                            >
                              Refund
                            </button>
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

      {/* Refund Modal */}
      <Modal isOpen={!!refundTarget} onClose={() => setRefundTarget(null)} title="Refund Payment">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Refund <strong>{refundTarget && formatCurrency(refundTarget.amount)}</strong> to {refundTarget?.user?.email}.
            The associated subscription will be marked expired.
          </p>
          <textarea
            value={refundReason}
            onChange={(e) => setRefundReason(e.target.value)}
            rows={3}
            className="input-base"
            placeholder="Reason for refund..."
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setRefundTarget(null)}>Cancel</Button>
            <Button variant="danger" onClick={handleRefund} loading={saving}>Confirm Refund</Button>
          </div>
        </div>
      </Modal>

      {/* Edit status modal */}
      <Modal isOpen={!!statusTarget} onClose={() => setStatusTarget(null)} title="Update Payment Status">
        <div className="space-y-4">
          <select
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value as 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED')}
            className="input-base"
          >
            <option value="PENDING">Pending</option>
            <option value="COMPLETED">Completed</option>
            <option value="FAILED">Failed</option>
            <option value="REFUNDED">Refunded</option>
          </select>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setStatusTarget(null)}>Cancel</Button>
            <Button onClick={handleStatus} loading={saving}>Save</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

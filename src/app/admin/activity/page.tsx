'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import Pagination from '@/components/ui/Pagination';
import api from '@/lib/api';
import { ActivityLog } from '@/types';
import { formatDate } from '@/lib/utils';
import {
  CheckCircle, XCircle, Clock, RefreshCw, Pencil, Trash2, UserPlus,
  Activity as ActivityIcon, Settings as SettingsIcon, Plus, Filter,
} from 'lucide-react';

function iconFor(action: string) {
  const a = action.toUpperCase();
  if (a.includes('APPROVE')) return <CheckCircle className="w-4 h-4 text-green-600" />;
  if (a.includes('REJECT')) return <XCircle className="w-4 h-4 text-red-600" />;
  if (a.includes('DELETE')) return <Trash2 className="w-4 h-4 text-red-600" />;
  if (a.includes('UPDATE')) return <Pencil className="w-4 h-4 text-blue-600" />;
  if (a.includes('CREATE')) return <Plus className="w-4 h-4 text-green-600" />;
  if (a.includes('EXTEND')) return <Clock className="w-4 h-4 text-blue-600" />;
  if (a.includes('REVOKE')) return <XCircle className="w-4 h-4 text-orange-600" />;
  if (a.includes('REFUND')) return <RefreshCw className="w-4 h-4 text-gray-600" />;
  if (a.includes('USER')) return <UserPlus className="w-4 h-4 text-navy-700" />;
  if (a.includes('SETTINGS')) return <SettingsIcon className="w-4 h-4 text-gray-600" />;
  return <ActivityIcon className="w-4 h-4 text-gray-500" />;
}

export default function AdminActivityPage() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [entityFilter, setEntityFilter] = useState('ALL');
  const [actionFilter, setActionFilter] = useState('ALL');

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', String(page));
      params.set('limit', '30');
      if (entityFilter !== 'ALL') params.set('entity', entityFilter);
      if (actionFilter !== 'ALL') params.set('action', actionFilter);
      const res = await api.get(`/admin/activity?${params}`);
      const data = res.data.data || {};
      setLogs(data.logs || []);
      setTotalPages(data.pagination?.totalPages || 1);
      setTotal(data.pagination?.total || 0);
    } catch {
      setLogs([]);
    } finally {
      setLoading(false);
    }
  }, [page, entityFilter, actionFilter]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Activity Log</h1>
        <p className="text-gray-500 mt-1">All admin actions · {total.toLocaleString()} events</p>
      </div>

      <Card className="mb-6">
        <div className="grid md:grid-cols-12 gap-3">
          <div className="md:col-span-5 flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={entityFilter}
              onChange={(e) => { setEntityFilter(e.target.value); setPage(1); }}
              className="input-base"
            >
              <option value="ALL">All Entities</option>
              <option value="Membership">Membership</option>
              <option value="User">User</option>
              <option value="Payment">Payment</option>
              <option value="SiteSettings">Settings</option>
            </select>
          </div>
          <div className="md:col-span-5">
            <select
              value={actionFilter}
              onChange={(e) => { setActionFilter(e.target.value); setPage(1); }}
              className="input-base"
            >
              <option value="ALL">All Actions</option>
              <option value="APPROVE">Approve</option>
              <option value="REJECT">Reject</option>
              <option value="EXTEND">Extend</option>
              <option value="REVOKE">Revoke</option>
              <option value="UPDATE">Update</option>
              <option value="DELETE">Delete</option>
              <option value="REFUND_PAYMENT">Refund</option>
              <option value="CREATE_USER">Create User</option>
              <option value="UPDATE_USER">Update User</option>
              <option value="DELETE_USER">Delete User</option>
            </select>
          </div>
        </div>
      </Card>

      <Card padding="none">
        {loading ? (
          <div className="py-16"><Spinner /></div>
        ) : logs.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <ActivityIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No activity recorded</p>
          </div>
        ) : (
          <>
            <div className="divide-y divide-gray-100">
              {logs.map((log) => (
                <div key={log.id} className="px-4 py-3 hover:bg-gray-50 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                    {iconFor(log.action)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-gray-900 text-sm">
                        {log.action.replace(/_/g, ' ')}
                      </span>
                      <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full text-gray-600">
                        {log.entity}
                      </span>
                      {log.entityId && (
                        <span className="text-xs font-mono text-gray-400 truncate">
                          {log.entityId.slice(0, 8)}…
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      by <strong>{log.actor?.email || 'system'}</strong>
                      {' · '}
                      {formatDate(log.createdAt, "dd MMM yyyy 'at' HH:mm")}
                    </p>
                    {log.details && (
                      <details className="mt-1">
                        <summary className="text-xs text-navy-700 cursor-pointer hover:underline">
                          View details
                        </summary>
                        <pre className="text-xs bg-gray-50 border border-gray-200 rounded p-2 mt-1 overflow-x-auto">
                          {(() => {
                            try {
                              return JSON.stringify(JSON.parse(log.details), null, 2);
                            } catch {
                              return log.details;
                            }
                          })()}
                        </pre>
                      </details>
                    )}
                  </div>
                </div>
              ))}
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

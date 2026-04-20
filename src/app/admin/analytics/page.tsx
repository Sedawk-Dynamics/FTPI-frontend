'use client';

import React, { useEffect, useState } from 'react';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import {
  TrendingUp, Users, MapPin, Briefcase, BarChart3, PieChart,
} from 'lucide-react';

interface AnalyticsData {
  series: { month: string; revenue: number; count: number; approved: number }[];
  statusBreakdown: { status: string; count: number }[];
  topStates: { name: string; count: number }[];
  topProfessions: { name: string; count: number }[];
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: '#eab308',
  PROCESSING: '#3b82f6',
  APPROVED: '#22c55e',
  REJECTED: '#ef4444',
  EXPIRED: '#6b7280',
};

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [months, setMonths] = useState(12);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/admin/analytics?months=${months}`);
        setData(res.data.data);
      } catch {
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [months]);

  if (loading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>;
  if (!data) return <div className="text-center py-20 text-gray-500">Failed to load analytics.</div>;

  const maxRevenue = Math.max(1, ...data.series.map((s) => s.revenue));
  const maxCount = Math.max(1, ...data.series.map((s) => s.count));
  const totalStatus = data.statusBreakdown.reduce((a, b) => a + b.count, 0);

  const revenueSum = data.series.reduce((a, b) => a + b.revenue, 0);
  const countSum = data.series.reduce((a, b) => a + b.count, 0);

  return (
    <div>
      <div className="mb-6 flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Analytics</h1>
          <p className="text-gray-500 mt-1">Revenue trends, status breakdown, and top cohorts</p>
        </div>
        <select
          value={months}
          onChange={(e) => setMonths(Number(e.target.value))}
          className="input-base w-auto"
        >
          <option value={3}>Last 3 months</option>
          <option value={6}>Last 6 months</option>
          <option value={12}>Last 12 months</option>
          <option value={24}>Last 24 months</option>
        </select>
      </div>

      {/* Summary */}
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Revenue (period)</p>
              <p className="text-2xl font-bold text-green-700">{formatCurrency(revenueSum)}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500 opacity-50" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">New Subscriptions</p>
              <p className="text-2xl font-bold text-navy-900">{countSum.toLocaleString()}</p>
            </div>
            <Users className="w-8 h-8 text-blue-500 opacity-50" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg Monthly Revenue</p>
              <p className="text-2xl font-bold text-purple-700">
                {formatCurrency(Math.round(revenueSum / Math.max(1, data.series.length)))}
              </p>
            </div>
            <BarChart3 className="w-8 h-8 text-purple-500 opacity-50" />
          </div>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card className="mb-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-navy-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" /> Monthly Revenue
          </h3>
          <span className="text-xs text-gray-500">Per month · INR</span>
        </div>
        <div className="flex items-end gap-1 h-48 overflow-x-auto">
          {data.series.map((s) => {
            const height = (s.revenue / maxRevenue) * 100;
            return (
              <div key={s.month} className="flex-1 min-w-[30px] flex flex-col items-center group">
                <div className="relative w-full flex-1 flex items-end">
                  <div
                    className="w-full bg-gradient-to-t from-navy-800 to-navy-600 rounded-t transition-all group-hover:opacity-80"
                    style={{ height: `${Math.max(2, height)}%` }}
                  />
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-navy-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap pointer-events-none">
                    {formatCurrency(s.revenue)}
                  </div>
                </div>
                <span className="text-[10px] text-gray-500 mt-1 rotate-45 origin-left whitespace-nowrap">
                  {s.month}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Subscriptions Chart */}
      <Card className="mb-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-navy-900 flex items-center gap-2">
            <Users className="w-5 h-5" /> New Subscriptions vs Approved
          </h3>
          <div className="flex gap-4 text-xs">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-blue-500 rounded"></span> New
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-green-500 rounded"></span> Approved
            </span>
          </div>
        </div>
        <div className="flex items-end gap-1 h-48 overflow-x-auto">
          {data.series.map((s) => {
            const newH = (s.count / maxCount) * 100;
            const appH = (s.approved / maxCount) * 100;
            return (
              <div key={s.month} className="flex-1 min-w-[30px] flex flex-col items-center group">
                <div className="w-full flex-1 flex items-end justify-center gap-0.5">
                  <div
                    className="w-2 bg-blue-500 rounded-t"
                    style={{ height: `${Math.max(2, newH)}%` }}
                    title={`New: ${s.count}`}
                  />
                  <div
                    className="w-2 bg-green-500 rounded-t"
                    style={{ height: `${Math.max(2, appH)}%` }}
                    title={`Approved: ${s.approved}`}
                  />
                </div>
                <span className="text-[10px] text-gray-500 mt-1 rotate-45 origin-left whitespace-nowrap">
                  {s.month}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Grid: Status breakdown + Top States + Top Professions */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <h3 className="font-semibold text-navy-900 mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5" /> Status Breakdown
          </h3>
          {data.statusBreakdown.length > 0 ? (
            <>
              <div className="flex h-6 rounded-full overflow-hidden mb-4">
                {data.statusBreakdown.map((s) => (
                  <div
                    key={s.status}
                    className="h-full"
                    style={{
                      width: `${(s.count / Math.max(1, totalStatus)) * 100}%`,
                      background: STATUS_COLORS[s.status] || '#6b7280',
                    }}
                    title={`${s.status}: ${s.count}`}
                  />
                ))}
              </div>
              <div className="space-y-2">
                {data.statusBreakdown.map((s) => (
                  <div key={s.status} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ background: STATUS_COLORS[s.status] || '#6b7280' }}
                      />
                      {s.status}
                    </span>
                    <span className="font-medium">
                      {s.count} <span className="text-gray-400 text-xs">
                        ({Math.round((s.count / Math.max(1, totalStatus)) * 100)}%)
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm text-gray-500">No data</p>
          )}
        </Card>

        <Card>
          <h3 className="font-semibold text-navy-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5" /> Top States
          </h3>
          {data.topStates.length > 0 ? (
            <div className="space-y-3">
              {data.topStates.map((s, i) => {
                const max = Math.max(1, ...data.topStates.map((x) => x.count));
                return (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700">{s.name}</span>
                      <span className="text-gray-500 font-medium">{s.count}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-navy-700 rounded-full"
                        style={{ width: `${(s.count / max) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No data</p>
          )}
        </Card>

        <Card>
          <h3 className="font-semibold text-navy-900 mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5" /> Top Professions
          </h3>
          {data.topProfessions.length > 0 ? (
            <div className="space-y-3">
              {data.topProfessions.map((p, i) => {
                const max = Math.max(1, ...data.topProfessions.map((x) => x.count));
                return (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700 capitalize">
                        {String(p.name).replace(/_/g, ' ')}
                      </span>
                      <span className="text-gray-500 font-medium">{p.count}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold-500 rounded-full"
                        style={{ width: `${(p.count / max) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No data</p>
          )}
        </Card>
      </div>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { Membership } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import { FileText, Plus, ArrowRight } from 'lucide-react';

export default function MyMembershipsPage() {
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMemberships = async () => {
      try {
        const res = await api.get('/memberships/my');
        setMemberships(res.data.data || []);
      } catch {
        setMemberships([]);
      } finally {
        setLoading(false);
      }
    };
    fetchMemberships();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">My Memberships</h1>
          <p className="text-gray-500 mt-1">View all your membership applications and their status.</p>
        </div>
        <Link href="/dashboard/membership">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Application
          </Button>
        </Link>
      </div>

      {memberships.length === 0 ? (
        <Card className="text-center py-16">
          <FileText className="w-16 h-16 text-gray-200 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-2">No Memberships Yet</h3>
          <p className="text-gray-500 mb-6">You have not applied for any membership yet.</p>
          <Link href="/dashboard/membership">
            <Button variant="secondary">
              Apply for Membership
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {memberships.map((m) => (
            <Card key={m.id} hover>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-navy-50 rounded-xl flex items-center justify-center shrink-0">
                    <FileText className="w-6 h-6 text-navy-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900">
                      Yearly Membership
                    </h3>
                    {m.membershipId && (
                      <p className="text-sm text-gray-500">
                        ID: <span className="font-mono">{m.membershipId}</span>
                      </p>
                    )}
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-gray-400">
                        Applied: {formatDate(m.appliedAt || m.createdAt)}
                      </span>
                      {m.payment && (
                        <span className="text-xs text-gray-400">
                          Amount: {formatCurrency(m.payment.amount)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge status={m.status} />
                  <Link
                    href={`/dashboard/membership/${m.id}`}
                    className="text-sm text-navy-700 hover:text-navy-900 font-medium flex items-center gap-1"
                  >
                    View <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { Membership } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import {
  ArrowLeft,
  Download,
  FileText,
  User,
  Calendar,
  CreditCard,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
} from 'lucide-react';

const statusSteps = [
  { key: 'PENDING', label: 'Applied', icon: FileText },
  { key: 'PROCESSING', label: 'Processing', icon: Clock },
  { key: 'APPROVED', label: 'Approved', icon: CheckCircle },
];

export default function MembershipDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [membership, setMembership] = useState<Membership | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembership = async () => {
      try {
        const res = await api.get(`/memberships/${params.id}`);
        setMembership(res.data.data);
      } catch {
        setMembership(null);
      } finally {
        setLoading(false);
      }
    };
    fetchMembership();
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!membership) {
    return (
      <div className="text-center py-20">
        <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-700">Membership not found</h2>
        <Button variant="outline" className="mt-4" onClick={() => router.push('/dashboard/my-memberships')}>
          Go Back
        </Button>
      </div>
    );
  }

  const getStepStatus = (stepKey: string) => {
    const order = ['PENDING', 'PROCESSING', 'APPROVED'];
    const currentIndex = order.indexOf(membership.status);
    const stepIndex = order.indexOf(stepKey);
    if (membership.status === 'REJECTED') {
      if (stepKey === 'PENDING') return 'completed';
      if (stepKey === 'PROCESSING') return 'rejected';
      return 'upcoming';
    }
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'upcoming';
  };

  return (
    <div className="max-w-3xl">
      <button
        onClick={() => router.push('/dashboard/my-memberships')}
        className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-800 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to My Memberships
      </button>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Membership Details</h1>
          {membership.membershipId && (
            <p className="text-gray-500 mt-1">
              ID: <span className="font-mono font-medium text-navy-700">{membership.membershipId}</span>
            </p>
          )}
        </div>
        <Badge status={membership.status} />
      </div>

      {/* Status Timeline */}
      <Card className="mb-6">
        <h2 className="text-lg font-semibold text-navy-900 mb-6">Application Status</h2>
        <div className="flex items-center justify-between relative">
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200" />
          {statusSteps.map((step) => {
            const status = getStepStatus(step.key);
            return (
              <div key={step.key} className="relative flex flex-col items-center z-10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    status === 'completed'
                      ? 'bg-green-500 text-white'
                      : status === 'current'
                      ? 'bg-navy-800 text-white ring-4 ring-navy-200'
                      : status === 'rejected'
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {status === 'completed' ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : status === 'rejected' ? (
                    <XCircle className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                <span className="text-xs font-medium mt-2 text-gray-600">{step.label}</span>
              </div>
            );
          })}
        </div>
        {membership.status === 'REJECTED' && membership.rejectionReason && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm font-medium text-red-800">Rejection Reason:</p>
            <p className="text-sm text-red-700 mt-1">{membership.rejectionReason}</p>
          </div>
        )}
      </Card>

      {/* Details */}
      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="w-5 h-5 text-navy-600" />
            <h3 className="font-semibold text-navy-900">Membership Info</h3>
          </div>
          <dl className="space-y-3">
            <div className="flex justify-between text-sm">
              <dt className="text-gray-500">Type</dt>
              <dd className="font-medium capitalize">{membership.type}</dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-gray-500">Applied On</dt>
              <dd className="font-medium">{formatDate(membership.appliedAt || membership.createdAt)}</dd>
            </div>
            {membership.approvedAt && (
              <div className="flex justify-between text-sm">
                <dt className="text-gray-500">Approved On</dt>
                <dd className="font-medium">{formatDate(membership.approvedAt)}</dd>
              </div>
            )}
            {membership.expiresAt && (
              <div className="flex justify-between text-sm">
                <dt className="text-gray-500">Expires On</dt>
                <dd className="font-medium">{formatDate(membership.expiresAt)}</dd>
              </div>
            )}
          </dl>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="w-5 h-5 text-navy-600" />
            <h3 className="font-semibold text-navy-900">Payment</h3>
          </div>
          {membership.payment ? (
            <dl className="space-y-3">
              <div className="flex justify-between text-sm">
                <dt className="text-gray-500">Amount</dt>
                <dd className="font-medium">{formatCurrency(membership.payment.amount)}</dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-gray-500">Status</dt>
                <dd className="font-medium capitalize">{membership.payment.status}</dd>
              </div>
              {membership.payment.transactionId && (
                <div className="flex justify-between text-sm">
                  <dt className="text-gray-500">Transaction ID</dt>
                  <dd className="font-mono text-xs">{membership.payment.transactionId}</dd>
                </div>
              )}
            </dl>
          ) : (
            <p className="text-sm text-gray-500">Payment information will appear after processing.</p>
          )}
        </Card>
      </div>

      {/* Uploaded Documents */}
      <Card className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <User className="w-5 h-5 text-navy-600" />
          <h3 className="font-semibold text-navy-900">Uploaded Documents</h3>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { label: 'Aadhar Card', url: membership.aadharUrl },
            { label: 'PAN Card', url: membership.panUrl },
            { label: 'Photo', url: membership.photoUrl },
          ].map((doc) => (
            <div key={doc.label} className="bg-gray-50 rounded-lg p-4 text-center">
              <FileText className="w-8 h-8 text-navy-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700">{doc.label}</p>
              {doc.url && (
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-navy-700 hover:underline mt-1 inline-block"
                >
                  View Document
                </a>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Certificate Download */}
      {membership.status === 'APPROVED' && (
        <Card className="bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Download className="w-6 h-6 text-green-700" />
              </div>
              <div>
                <h3 className="font-semibold text-green-900">Membership Certificate</h3>
                <p className="text-sm text-green-700">Your certificate is ready for download</p>
              </div>
            </div>
            <Button
              variant="primary"
              onClick={() => window.open(`/api/memberships/${membership.id}/certificate`, '_blank')}
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}

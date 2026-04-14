'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { Membership } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  User,
  FileText,
  CreditCard,
  CheckCircle,
  XCircle,
  MapPin,
  Phone,
  Mail,
  Briefcase,
  AlertCircle,
} from 'lucide-react';

export default function AdminMembershipDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [membership, setMembership] = useState<Membership | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    const fetchMembership = async () => {
      try {
        const res = await api.get(`/admin/memberships/${params.id}`);
        setMembership(res.data.data);
      } catch {
        setMembership(null);
      } finally {
        setLoading(false);
      }
    };
    fetchMembership();
  }, [params.id]);

  const handleApprove = async () => {
    if (!membership) return;
    setActionLoading(true);
    try {
      await api.put(`/admin/memberships/${membership.id}/approve`);
      toast.success('Membership approved successfully');
      router.push('/admin/memberships');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to approve');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!membership || !rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }
    setActionLoading(true);
    try {
      await api.put(`/admin/memberships/${membership.id}/reject`, { reason: rejectionReason });
      toast.success('Membership rejected');
      setRejectModalOpen(false);
      router.push('/admin/memberships');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to reject');
    } finally {
      setActionLoading(false);
    }
  };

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
        <Button variant="outline" className="mt-4" onClick={() => router.push('/admin/memberships')}>
          Go Back
        </Button>
      </div>
    );
  }

  const profile = membership.user?.profile;

  return (
    <div className="max-w-4xl">
      <button
        onClick={() => router.push('/admin/memberships')}
        className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-800 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Memberships
      </button>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Membership Review</h1>
          {membership.membershipId && (
            <p className="text-gray-500 mt-1">ID: <span className="font-mono">{membership.membershipId}</span></p>
          )}
        </div>
        <Badge status={membership.status} />
      </div>

      {/* User Info */}
      <Card className="mb-6">
        <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-navy-600" />
          Applicant Information
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <User className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Full Name</p>
                <p className="font-medium">{profile?.firstName} {profile?.lastName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-medium">{membership.user?.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="font-medium">{profile?.phone || 'N/A'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <User className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Father&apos;s Name</p>
                <p className="font-medium">{profile?.fatherName || 'N/A'}</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Address</p>
                <p className="font-medium">
                  {[profile?.address, profile?.city, profile?.district, profile?.state, profile?.pincode]
                    .filter(Boolean)
                    .join(', ') || 'N/A'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Briefcase className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Profession</p>
                <p className="font-medium capitalize">{profile?.profession?.replace('_', ' ') || 'N/A'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Briefcase className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Qualification</p>
                <p className="font-medium uppercase">{profile?.qualification || 'N/A'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CreditCard className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">GST Number</p>
                <p className="font-mono font-medium">{profile?.gstNumber || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Membership Details */}
      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <Card>
          <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-navy-600" />
            Membership Info
          </h3>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Type</dt>
              <dd className="font-medium capitalize">{membership.type}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Applied</dt>
              <dd className="font-medium">{formatDate(membership.appliedAt || membership.createdAt)}</dd>
            </div>
            {membership.approvedAt && (
              <div className="flex justify-between">
                <dt className="text-gray-500">Approved</dt>
                <dd className="font-medium">{formatDate(membership.approvedAt)}</dd>
              </div>
            )}
          </dl>
        </Card>
        <Card>
          <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-navy-600" />
            Payment
          </h3>
          {membership.payment ? (
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Amount</dt>
                <dd className="font-medium">{formatCurrency(membership.payment.amount)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Status</dt>
                <dd className="font-medium capitalize">{membership.payment.status}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-sm text-gray-500">No payment recorded yet.</p>
          )}
        </Card>
      </div>

      {/* Uploaded Documents */}
      <Card className="mb-6">
        <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-navy-600" />
          Uploaded Documents
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { label: 'Aadhar Card', url: membership.aadharUrl },
            { label: 'PAN Card', url: membership.panUrl },
            { label: 'Passport Photo', url: membership.photoUrl },
          ].map((doc) => (
            <div key={doc.label} className="border border-gray-200 rounded-lg overflow-hidden">
              {doc.url ? (
                <>
                  <div className="h-40 bg-gray-100 flex items-center justify-center">
                    {doc.url.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                      <img
                        src={`http://localhost:5000${doc.url}`}
                        alt={doc.label}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <FileText className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <div className="p-3 text-center">
                    <p className="text-sm font-medium text-gray-700">{doc.label}</p>
                    <a
                      href={`http://localhost:5000${doc.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-navy-700 hover:underline"
                    >
                      View Full Document
                    </a>
                  </div>
                </>
              ) : (
                <div className="h-40 bg-gray-50 flex flex-col items-center justify-center p-3">
                  <FileText className="w-8 h-8 text-gray-300 mb-2" />
                  <p className="text-sm text-gray-500">{doc.label}</p>
                  <p className="text-xs text-gray-400">Not uploaded</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Actions */}
      {(membership.status === 'PENDING' || membership.status === 'PROCESSING') && (
        <Card className="bg-gray-50">
          <h2 className="text-lg font-semibold text-navy-900 mb-4">Take Action</h2>
          <div className="flex items-center gap-4">
            <Button onClick={handleApprove} loading={actionLoading} size="lg" className="flex-1">
              <CheckCircle className="w-5 h-5 mr-2" />
              Approve Membership
            </Button>
            <Button
              variant="danger"
              onClick={() => setRejectModalOpen(true)}
              size="lg"
              className="flex-1"
            >
              <XCircle className="w-5 h-5 mr-2" />
              Reject Application
            </Button>
          </div>
        </Card>
      )}

      {/* Rejection Reason (if rejected) */}
      {membership.status === 'REJECTED' && membership.rejectionReason && (
        <Card className="bg-red-50 border-red-200">
          <h3 className="font-semibold text-red-800 mb-2">Rejection Reason</h3>
          <p className="text-sm text-red-700">{membership.rejectionReason}</p>
        </Card>
      )}

      {/* Reject Modal */}
      <Modal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="Reject Membership Application"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Please provide a reason for rejecting this application. The applicant will be notified.
          </p>
          <textarea
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            className="input-base"
            rows={4}
            placeholder="Enter rejection reason..."
          />
          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" onClick={() => setRejectModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleReject} loading={actionLoading}>
              Confirm Rejection
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

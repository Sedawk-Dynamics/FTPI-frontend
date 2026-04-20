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
  ArrowLeft, User, FileText, CreditCard, CheckCircle, XCircle,
  MapPin, Phone, Mail, Briefcase, AlertCircle, Download, Calendar,
  Ban, Trash2, Edit3, Save,
} from 'lucide-react';

export default function AdminMembershipDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [membership, setMembership] = useState<Membership | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [extendModalOpen, setExtendModalOpen] = useState(false);
  const [revokeModalOpen, setRevokeModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [revokeReason, setRevokeReason] = useState('');
  const [extendMonths, setExtendMonths] = useState(12);
  const [editForm, setEditForm] = useState({ expiresAt: '', adminNote: '', status: '' });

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

  useEffect(() => {
    fetchMembership();
  }, [params.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleApprove = async () => {
    if (!membership) return;
    setActionLoading(true);
    try {
      await api.put(`/admin/memberships/${membership.id}/approve`);
      toast.success('Membership approved successfully');
      fetchMembership();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || 'Failed to approve');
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
      fetchMembership();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || 'Failed to reject');
    } finally {
      setActionLoading(false);
    }
  };

  const handleExtend = async () => {
    if (!membership) return;
    setActionLoading(true);
    try {
      await api.put(`/admin/memberships/${membership.id}/extend`, { months: extendMonths });
      toast.success(`Extended by ${extendMonths} months`);
      setExtendModalOpen(false);
      fetchMembership();
    } catch {
      toast.error('Failed to extend');
    } finally {
      setActionLoading(false);
    }
  };

  const handleRevoke = async () => {
    if (!membership) return;
    setActionLoading(true);
    try {
      await api.put(`/admin/memberships/${membership.id}/revoke`, { reason: revokeReason });
      toast.success('Membership revoked');
      setRevokeModalOpen(false);
      fetchMembership();
    } catch {
      toast.error('Failed to revoke');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!membership) return;
    setActionLoading(true);
    try {
      await api.delete(`/admin/memberships/${membership.id}`);
      toast.success('Membership deleted');
      router.push('/admin/memberships');
    } catch {
      toast.error('Failed to delete');
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!membership) return;
    setActionLoading(true);
    try {
      const body: Record<string, unknown> = {};
      if (editForm.expiresAt) body.expiresAt = editForm.expiresAt;
      if (editForm.adminNote !== membership.adminNote) body.adminNote = editForm.adminNote;
      if (editForm.status && editForm.status !== membership.status) body.status = editForm.status;
      await api.put(`/admin/memberships/${membership.id}`, body);
      toast.success('Membership updated');
      setEditModalOpen(false);
      fetchMembership();
    } catch {
      toast.error('Failed to update');
    } finally {
      setActionLoading(false);
    }
  };

  const openEditModal = () => {
    if (!membership) return;
    setEditForm({
      expiresAt: membership.expiresAt ? membership.expiresAt.split('T')[0] : '',
      adminNote: membership.adminNote || '',
      status: membership.status,
    });
    setEditModalOpen(true);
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
  const aadharUrl = profile?.aadharDocUrl || membership.aadharUrl;
  const panUrl = profile?.panDocUrl || membership.panUrl;
  const photoUrl = profile?.photoUrl || membership.photoUrl;

  return (
    <div className="max-w-5xl">
      <button
        onClick={() => router.push('/admin/memberships')}
        className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-800 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Subscriptions
      </button>

      <div className="flex items-start justify-between mb-8 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Subscription Details</h1>
          {membership.membershipId && (
            <p className="text-gray-500 mt-1">
              ID: <span className="font-mono">{membership.membershipId}</span>
            </p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <Badge status={membership.status} />
          <button
            onClick={openEditModal}
            className="p-2 text-gray-500 hover:text-navy-800 hover:bg-gray-100 rounded-lg"
            title="Edit"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Top action bar */}
      <div className="grid sm:grid-cols-4 gap-3 mb-6">
        {(membership.status === 'PENDING' || membership.status === 'PROCESSING') && (
          <>
            <Button onClick={handleApprove} loading={actionLoading}>
              <CheckCircle className="w-4 h-4 mr-2" /> Approve
            </Button>
            <Button variant="danger" onClick={() => setRejectModalOpen(true)}>
              <XCircle className="w-4 h-4 mr-2" /> Reject
            </Button>
          </>
        )}
        {membership.status === 'APPROVED' && (
          <>
            <Button variant="outline" onClick={() => setExtendModalOpen(true)}>
              <Calendar className="w-4 h-4 mr-2" /> Extend
            </Button>
            <Button variant="danger" onClick={() => setRevokeModalOpen(true)}>
              <Ban className="w-4 h-4 mr-2" /> Revoke
            </Button>
          </>
        )}
        {membership.certificateUrl && (
          <a
            href={`http://localhost:5000${membership.certificateUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 border-2 border-navy-800 text-navy-800 hover:bg-navy-50 px-5 py-2.5 text-sm"
          >
            <Download className="w-4 h-4 mr-2" /> Certificate
          </a>
        )}
        <Button variant="ghost" onClick={() => setDeleteModalOpen(true)} className="text-red-600 hover:bg-red-50">
          <Trash2 className="w-4 h-4 mr-2" /> Delete
        </Button>
      </div>

      {/* User Info */}
      <Card className="mb-6">
        <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-navy-600" /> Applicant Information
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-3">
            <Row icon={User} label="Full Name" value={`${profile?.firstName || ''} ${profile?.lastName || ''}`.trim() || 'N/A'} />
            <Row icon={Mail} label="Email" value={membership.user?.email || 'N/A'} />
            <Row icon={Phone} label="Phone" value={profile?.phone || 'N/A'} />
            <Row icon={User} label="Father's Name" value={profile?.fatherName || 'N/A'} />
          </div>
          <div className="space-y-3">
            <Row
              icon={MapPin}
              label="Address"
              value={[profile?.address, profile?.city, profile?.district, profile?.state, profile?.pincode]
                .filter(Boolean).join(', ') || 'N/A'}
            />
            <Row icon={Briefcase} label="Profession" value={profile?.profession?.replace('_', ' ') || 'N/A'} />
            <Row icon={Briefcase} label="Qualification" value={profile?.qualification || 'N/A'} />
            <Row icon={CreditCard} label="GST Number" value={profile?.gstNumber || 'N/A'} mono />
          </div>
        </div>
      </Card>

      {/* Membership Details */}
      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <Card>
          <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-navy-600" /> Subscription Info
          </h3>
          <dl className="space-y-2 text-sm">
            <Meta label="Type" value={membership.type} />
            <Meta label="Applied" value={formatDate(membership.appliedAt || membership.createdAt)} />
            {membership.approvedAt && <Meta label="Approved" value={formatDate(membership.approvedAt)} />}
            {membership.expiresAt && <Meta label="Expires" value={formatDate(membership.expiresAt)} />}
            {membership.adminNote && <Meta label="Admin Note" value={membership.adminNote} />}
          </dl>
        </Card>
        <Card>
          <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-navy-600" /> Payment
          </h3>
          {membership.payment ? (
            <dl className="space-y-2 text-sm">
              <Meta label="Amount" value={formatCurrency(membership.payment.amount)} />
              <Meta label="Status" value={String(membership.payment.status).toLowerCase()} />
              {membership.payment.paymentMethod && (
                <Meta label="Method" value={membership.payment.paymentMethod} />
              )}
              {membership.payment.transactionId && (
                <Meta label="Transaction" value={membership.payment.transactionId} mono />
              )}
              {membership.payment.paidAt && (
                <Meta label="Paid At" value={formatDate(membership.payment.paidAt)} />
              )}
            </dl>
          ) : (
            <p className="text-sm text-gray-500">No payment recorded yet.</p>
          )}
        </Card>
      </div>

      {/* Uploaded Documents */}
      <Card className="mb-6">
        <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-navy-600" /> Uploaded Documents
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { label: 'Aadhar Card', url: aadharUrl },
            { label: 'PAN Card', url: panUrl },
            { label: 'Passport Photo', url: photoUrl },
          ].map((doc) => (
            <div key={doc.label} className="border border-gray-200 rounded-lg overflow-hidden">
              {doc.url ? (
                <>
                  <div className="h-40 bg-gray-100 flex items-center justify-center">
                    {doc.url.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`http://localhost:5000${doc.url}`} alt={doc.label} className="h-full w-full object-cover" />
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
                <div className="h-48 bg-gray-50 flex flex-col items-center justify-center p-3">
                  <FileText className="w-8 h-8 text-gray-300 mb-2" />
                  <p className="text-sm text-gray-500">{doc.label}</p>
                  <p className="text-xs text-gray-400">Not uploaded</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Rejection Reason */}
      {membership.status === 'REJECTED' && membership.rejectionReason && (
        <Card className="bg-red-50 border-red-200">
          <h3 className="font-semibold text-red-800 mb-2">Rejection Reason</h3>
          <p className="text-sm text-red-700">{membership.rejectionReason}</p>
        </Card>
      )}

      {/* Reject Modal */}
      <Modal isOpen={rejectModalOpen} onClose={() => setRejectModalOpen(false)} title="Reject Application">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Please provide a reason for rejection. The applicant will be notified.</p>
          <textarea
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            rows={4}
            className="input-base"
            placeholder="Enter rejection reason..."
          />
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setRejectModalOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleReject} loading={actionLoading}>
              Confirm Rejection
            </Button>
          </div>
        </div>
      </Modal>

      {/* Extend Modal */}
      <Modal isOpen={extendModalOpen} onClose={() => setExtendModalOpen(false)} title="Extend Subscription">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Extend subscription validity. Current expiry: {membership.expiresAt ? formatDate(membership.expiresAt) : '—'}
          </p>
          <label className="block text-sm font-medium text-gray-700">Extend by (months)</label>
          <input
            type="number"
            min={1}
            max={60}
            value={extendMonths}
            onChange={(e) => setExtendMonths(Number(e.target.value))}
            className="input-base"
          />
          <div className="flex gap-2">
            {[3, 6, 12, 24].map((m) => (
              <button
                key={m}
                onClick={() => setExtendMonths(m)}
                className={`px-3 py-1 rounded border text-sm ${
                  extendMonths === m ? 'bg-navy-800 text-white border-navy-800' : 'border-gray-300 text-gray-700'
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setExtendModalOpen(false)}>Cancel</Button>
            <Button onClick={handleExtend} loading={actionLoading}>Confirm Extend</Button>
          </div>
        </div>
      </Modal>

      {/* Revoke Modal */}
      <Modal isOpen={revokeModalOpen} onClose={() => setRevokeModalOpen(false)} title="Revoke Subscription">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Marks the membership as expired immediately.</p>
          <textarea
            value={revokeReason}
            onChange={(e) => setRevokeReason(e.target.value)}
            rows={3}
            className="input-base"
            placeholder="Reason (optional)..."
          />
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setRevokeModalOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleRevoke} loading={actionLoading}>Confirm Revoke</Button>
          </div>
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal isOpen={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Delete Subscription">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            This will permanently delete the subscription record. This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleDelete} loading={actionLoading}>
              Delete Permanently
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={editModalOpen} onClose={() => setEditModalOpen(false)} title="Edit Subscription">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Expires At</label>
            <input
              type="date"
              value={editForm.expiresAt}
              onChange={(e) => setEditForm({ ...editForm, expiresAt: e.target.value })}
              className="input-base"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={editForm.status}
              onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
              className="input-base"
            >
              {['PENDING', 'PROCESSING', 'APPROVED', 'REJECTED', 'EXPIRED'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Admin Note</label>
            <textarea
              value={editForm.adminNote}
              onChange={(e) => setEditForm({ ...editForm, adminNote: e.target.value })}
              rows={3}
              className="input-base"
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setEditModalOpen(false)}>Cancel</Button>
            <Button onClick={handleEdit} loading={actionLoading}>
              <Save className="w-4 h-4 mr-2" /> Save Changes
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function Row({ icon: Icon, label, value, mono = false }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="w-4 h-4 text-gray-400 mt-0.5" />
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className={`font-medium ${mono ? 'font-mono' : ''}`}>{value}</p>
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-gray-500">{label}</dt>
      <dd className="font-medium capitalize">{value}</dd>
    </div>
  );
}

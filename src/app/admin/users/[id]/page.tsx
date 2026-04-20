'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { User, Membership } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import {
  ArrowLeft, Mail, Phone, MapPin, Shield, User as UserIcon,
  CreditCard, Calendar, Briefcase,
} from 'lucide-react';

interface UserDetail extends User {
  memberships?: Membership[];
}

export default function AdminUserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [user, setUser] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(`/admin/users/${params.id}`);
        setUser(res.data.data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [params.id]);

  if (loading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>;
  if (!user) return <div className="text-center py-20 text-gray-500">User not found.</div>;

  const profile = user.profile;
  const role = String(user.role).toUpperCase();

  return (
    <div className="max-w-5xl">
      <button
        onClick={() => router.push('/admin/users')}
        className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-800 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Users
      </button>

      <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-navy-800 text-white flex items-center justify-center text-2xl font-bold">
            {profile?.firstName?.[0] || user.email[0].toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-navy-900">
              {profile ? `${profile.firstName} ${profile.lastName}` : user.email}
            </h1>
            <p className="text-gray-500">{user.email}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
              }`}>
                <Shield className="w-3 h-3" /> {role}
              </span>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                user.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {user.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Info grid */}
      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <Card>
          <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
            <UserIcon className="w-5 h-5" /> Profile Information
          </h3>
          <dl className="space-y-3 text-sm">
            <Row icon={Mail} label="Email" value={user.email} />
            <Row icon={Phone} label="Phone" value={profile?.phone || 'N/A'} />
            <Row icon={UserIcon} label="Father's Name" value={profile?.fatherName || 'N/A'} />
            <Row icon={Calendar} label="Date of Birth" value={profile?.dateOfBirth ? formatDate(profile.dateOfBirth) : 'N/A'} />
            <Row icon={UserIcon} label="Gender" value={profile?.gender || 'N/A'} />
          </dl>
        </Card>
        <Card>
          <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5" /> Address & Professional
          </h3>
          <dl className="space-y-3 text-sm">
            <Row
              icon={MapPin}
              label="Address"
              value={[profile?.address, profile?.city, profile?.district, profile?.state, profile?.pincode]
                .filter(Boolean).join(', ') || 'N/A'}
            />
            <Row icon={Briefcase} label="Profession" value={profile?.profession?.replace('_', ' ') || 'N/A'} />
            <Row icon={Briefcase} label="Qualification" value={profile?.qualification || 'N/A'} />
            <Row icon={Briefcase} label="Practice Area" value={profile?.practiceArea || 'N/A'} />
            <Row icon={CreditCard} label="GST Number" value={profile?.gstNumber || 'N/A'} mono />
          </dl>
        </Card>
      </div>

      {/* Memberships History */}
      <Card className="mb-6">
        <h3 className="font-semibold text-navy-900 mb-4 flex items-center gap-2">
          <CreditCard className="w-5 h-5" /> Subscription History ({user.memberships?.length || 0})
        </h3>
        {user.memberships && user.memberships.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 px-2 font-medium text-gray-500">Subscription ID</th>
                  <th className="text-left py-2 px-2 font-medium text-gray-500">Status</th>
                  <th className="text-left py-2 px-2 font-medium text-gray-500">Applied</th>
                  <th className="text-left py-2 px-2 font-medium text-gray-500">Expires</th>
                  <th className="text-left py-2 px-2 font-medium text-gray-500">Amount</th>
                  <th className="text-right py-2 px-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {user.memberships.map((m) => (
                  <tr key={m.id} className="hover:bg-gray-50">
                    <td className="py-2 px-2 font-mono text-xs">{m.membershipId}</td>
                    <td className="py-2 px-2"><Badge status={m.status} size="sm" /></td>
                    <td className="py-2 px-2 text-gray-500">{formatDate(m.appliedAt || m.createdAt)}</td>
                    <td className="py-2 px-2 text-gray-500">
                      {m.expiresAt ? formatDate(m.expiresAt) : '-'}
                    </td>
                    <td className="py-2 px-2">{m.payment ? formatCurrency(m.payment.amount) : '-'}</td>
                    <td className="py-2 px-2 text-right">
                      <Link href={`/admin/memberships/${m.id}`} className="text-navy-700 hover:underline text-xs">
                        Review →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-gray-500 text-center py-6">No subscriptions yet.</p>
        )}
      </Card>

      <div className="flex justify-end">
        <Button variant="outline" onClick={() => router.push('/admin/users')}>
          Back to list
        </Button>
      </div>
    </div>
  );
}

function Row({ icon: Icon, label, value, mono = false }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className={`font-medium text-sm break-words ${mono ? 'font-mono' : ''}`}>{value}</p>
      </div>
    </div>
  );
}

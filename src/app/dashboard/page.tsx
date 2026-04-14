'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { Membership } from '@/types';
import { formatDate } from '@/lib/utils';
import {
  CreditCard,
  FileText,
  User,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertCircle,
  Sparkles,
  Award,
  CalendarDays,
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/memberships/my');
        setMemberships(res.data.data || []);
      } catch {
        setMemberships([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const activeMembership = memberships.find((m) => m.status === 'APPROVED');
  const pendingMembership = memberships.find((m) => m.status === 'PENDING' || m.status === 'PROCESSING');

  return (
    <div className="max-w-5xl">
      {/* Welcome banner with image */}
      <div className="relative rounded-2xl overflow-hidden mb-8 shadow-lg animate-fade-in">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=300&fit=crop&q=60"
            alt="Dashboard banner"
            width={1200}
            height={300}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-navy-800/60" />
        </div>
        <div className="relative p-8 flex items-center gap-6">
          <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-500 rounded-2xl flex items-center justify-center shadow-lg shadow-gold-400/20 shrink-0 animate-scale-in">
            <span className="text-navy-900 text-2xl font-bold">
              {user?.profile?.firstName?.[0] || user?.email[0].toUpperCase()}
            </span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white animate-slide-up">
              Welcome back, {user?.profile?.firstName || user?.email.split('@')[0]}!
            </h1>
            <p className="text-gray-300 mt-1 animate-slide-up-delay-1">Here is your membership overview and quick actions.</p>
          </div>
        </div>
      </div>

      {/* Membership Status Card */}
      {loading ? (
        <Card className="mb-8">
          <Spinner />
        </Card>
      ) : activeMembership ? (
        <div className="mb-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200 p-6 shadow-sm animate-slide-up">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <CheckCircle className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-navy-900 text-lg">Active Membership</h2>
                <p className="text-sm text-gray-600 mt-1">
                  Member ID: <span className="font-mono font-semibold text-navy-700">{activeMembership.membershipId}</span>
                </p>
                <p className="text-sm text-gray-500">
                  Valid until: {activeMembership.expiresAt ? formatDate(activeMembership.expiresAt) : 'Pending approval'}
                </p>
              </div>
            </div>
            <Badge status="APPROVED" />
          </div>
        </div>
      ) : pendingMembership ? (
        <div className="mb-8 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-2xl border border-yellow-200 p-6 shadow-sm animate-slide-up">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center shadow-lg animate-pulse-glow">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-navy-900 text-lg">Application Under Review</h2>
                <p className="text-sm text-gray-600 mt-1">
                  Applied on: {formatDate(pendingMembership.appliedAt)}
                </p>
                <p className="text-sm text-gray-500">
                  Your application is being reviewed. You will be notified once it is processed.
                </p>
              </div>
            </div>
            <Badge status={pendingMembership.status} />
          </div>
        </div>
      ) : (
        <div className="mb-8 relative rounded-2xl overflow-hidden shadow-sm border border-blue-200 animate-slide-up">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50" />
          <div className="relative p-6 flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-navy-900 text-lg">No Active Membership</h2>
                <p className="text-sm text-gray-600 mt-1">
                  Apply for FTPI membership to access all member benefits and services.
                </p>
              </div>
            </div>
            <Link
              href="/dashboard/membership"
              className="group inline-flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-navy-700 to-navy-900 text-white text-sm font-medium rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 shadow-md"
            >
              Apply Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-gold-500" />
        Quick Actions
      </h2>
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {[
          {
            href: '/dashboard/membership',
            icon: CreditCard,
            title: 'Apply Membership',
            desc: 'Submit new application',
            image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=200&fit=crop&q=70',
            color: 'from-blue-500 to-blue-600',
          },
          {
            href: '/dashboard/my-memberships',
            icon: FileText,
            title: 'My Memberships',
            desc: 'View all applications',
            image: 'https://images.unsplash.com/photo-1586486855514-8c633cc6fd38?w=400&h=200&fit=crop&q=70',
            color: 'from-purple-500 to-purple-600',
          },
          {
            href: '/dashboard/profile',
            icon: User,
            title: 'Edit Profile',
            desc: 'Update your info',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop&q=70',
            color: 'from-emerald-500 to-emerald-600',
          },
        ].map((action) => (
          <Link key={action.href} href={action.href}>
            <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer h-full">
              <div className="h-28 relative overflow-hidden">
                <Image
                  src={action.image}
                  alt={action.title}
                  width={400}
                  height={200}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
              </div>
              <div className="p-4 -mt-5 relative flex items-center gap-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center shadow-lg border-2 border-white shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <action.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 text-sm">{action.title}</h3>
                  <p className="text-xs text-gray-500">{action.desc}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
        <CalendarDays className="w-5 h-5 text-gold-500" />
        Recent Activity
      </h2>
      <Card>
        {memberships.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {memberships.slice(0, 5).map((m) => (
              <div key={m.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0 group hover:bg-gray-50/50 -mx-2 px-2 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-navy-50 rounded-xl flex items-center justify-center group-hover:bg-navy-100 transition-colors">
                    <Award className="w-5 h-5 text-navy-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Membership Application {m.membershipId || ''}
                    </p>
                    <p className="text-xs text-gray-500">{formatDate(m.createdAt)}</p>
                  </div>
                </div>
                <Badge status={m.status} size="sm" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-gray-500">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <FileText className="w-8 h-8 text-gray-300" />
            </div>
            <p className="text-sm font-medium">No recent activity</p>
            <p className="text-xs text-gray-400 mt-1">Your membership activities will appear here</p>
          </div>
        )}
      </Card>
    </div>
  );
}

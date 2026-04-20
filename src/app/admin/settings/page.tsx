'use client';

import React, { useEffect, useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { Save, IndianRupee, Mail, Building2, Globe } from 'lucide-react';

interface SettingsForm {
  membershipPrice: string;
  membershipCurrency: string;
  membershipDurationMonths: string;
  siteName: string;
  siteTagline: string;
  contactEmail: string;
  contactPhone: string;
  organizationAddress: string;
  razorpayMode: string;
  maintenanceMode: string;
  maintenanceMessage: string;
  approvalEmailSubject: string;
  approvalEmailBody: string;
  rejectionEmailSubject: string;
  rejectionEmailBody: string;
}

const defaults: SettingsForm = {
  membershipPrice: '1000',
  membershipCurrency: 'INR',
  membershipDurationMonths: '12',
  siteName: 'FTPI',
  siteTagline: 'Federation of Tax Practitioners India',
  contactEmail: '',
  contactPhone: '',
  organizationAddress: '',
  razorpayMode: 'test',
  maintenanceMode: 'false',
  maintenanceMessage: '',
  approvalEmailSubject: 'Your FTPI membership is approved',
  approvalEmailBody: 'Dear member, your membership application has been approved. You can download your certificate from your dashboard.',
  rejectionEmailSubject: 'FTPI membership application update',
  rejectionEmailBody: 'Dear member, your application requires attention. Please check your dashboard for details.',
};

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SettingsForm>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get('/admin/settings');
        const data = res.data.data || {};
        setForm({ ...defaults, ...data });
      } catch {
        /* keep defaults */
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const update = (key: keyof SettingsForm, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const save = async () => {
    setSaving(true);
    try {
      await api.put('/admin/settings', form);
      toast.success('Settings saved');
    } catch {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-4xl">
      <div className="mb-6 flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Settings</h1>
          <p className="text-gray-500 mt-1">Configure site, membership pricing, and templates</p>
        </div>
        <Button onClick={save} loading={saving}>
          <Save className="w-4 h-4 mr-2" /> Save All
        </Button>
      </div>

      {/* Site */}
      <Card className="mb-6">
        <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
          <Globe className="w-5 h-5" /> Site Information
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Site Name" value={form.siteName} onChange={(v) => update('siteName', v)} />
          <Field label="Tagline" value={form.siteTagline} onChange={(v) => update('siteTagline', v)} />
          <Field label="Contact Email" value={form.contactEmail} onChange={(v) => update('contactEmail', v)} type="email" />
          <Field label="Contact Phone" value={form.contactPhone} onChange={(v) => update('contactPhone', v)} />
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Organization Address</label>
            <textarea
              value={form.organizationAddress}
              onChange={(e) => update('organizationAddress', e.target.value)}
              rows={2}
              className="input-base"
            />
          </div>
        </div>
      </Card>

      {/* Membership */}
      <Card className="mb-6">
        <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
          <IndianRupee className="w-5 h-5" /> Membership & Payments
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <Field label="Membership Price" value={form.membershipPrice} onChange={(v) => update('membershipPrice', v)} type="number" />
          <Field label="Currency" value={form.membershipCurrency} onChange={(v) => update('membershipCurrency', v)} />
          <Field label="Duration (months)" value={form.membershipDurationMonths} onChange={(v) => update('membershipDurationMonths', v)} type="number" />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Razorpay Mode</label>
            <select
              value={form.razorpayMode}
              onChange={(e) => update('razorpayMode', e.target.value)}
              className="input-base"
            >
              <option value="test">Test</option>
              <option value="live">Live</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Maintenance */}
      <Card className="mb-6">
        <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5" /> Maintenance Mode
        </h2>
        <label className="flex items-center gap-2 mb-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.maintenanceMode === 'true'}
            onChange={(e) => update('maintenanceMode', e.target.checked ? 'true' : 'false')}
            className="w-4 h-4 rounded"
          />
          <span className="text-sm">Enable maintenance mode (blocks non-admin traffic)</span>
        </label>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Maintenance Message</label>
          <textarea
            value={form.maintenanceMessage}
            onChange={(e) => update('maintenanceMessage', e.target.value)}
            rows={2}
            className="input-base"
          />
        </div>
      </Card>

      {/* Email templates */}
      <Card className="mb-6">
        <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
          <Mail className="w-5 h-5" /> Email Templates
        </h2>
        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Approval Email</p>
            <div className="grid gap-3">
              <Field label="Subject" value={form.approvalEmailSubject} onChange={(v) => update('approvalEmailSubject', v)} />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Body</label>
                <textarea
                  value={form.approvalEmailBody}
                  onChange={(e) => update('approvalEmailBody', e.target.value)}
                  rows={4}
                  className="input-base"
                />
              </div>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Rejection Email</p>
            <div className="grid gap-3">
              <Field label="Subject" value={form.rejectionEmailSubject} onChange={(v) => update('rejectionEmailSubject', v)} />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Body</label>
                <textarea
                  value={form.rejectionEmailBody}
                  onChange={(e) => update('rejectionEmailBody', e.target.value)}
                  rows={4}
                  className="input-base"
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button onClick={save} loading={saving} size="lg">
          <Save className="w-4 h-4 mr-2" /> Save All Changes
        </Button>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-base"
      />
    </div>
  );
}

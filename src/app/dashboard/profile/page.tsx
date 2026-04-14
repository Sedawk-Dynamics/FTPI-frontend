'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '@/contexts/AuthContext';
import toast from 'react-hot-toast';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import api from '@/lib/api';
import { INDIAN_STATES, DISTRICTS } from '@/lib/utils';
import { User, Mail, Phone, MapPin, Briefcase, Save } from 'lucide-react';

interface ProfileForm {
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  fatherName: string;
  address: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
  qualification: string;
  profession: string;
  practiceArea: string;
  gstNumber: string;
}

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileForm>({
    defaultValues: {
      firstName: user?.profile?.firstName || '',
      lastName: user?.profile?.lastName || '',
      phone: user?.profile?.phone || '',
      dateOfBirth: user?.profile?.dateOfBirth?.split('T')[0] || '',
      gender: user?.profile?.gender || '',
      fatherName: user?.profile?.fatherName || '',
      address: user?.profile?.address || '',
      city: user?.profile?.city || '',
      district: user?.profile?.district || '',
      state: user?.profile?.state || '',
      pincode: user?.profile?.pincode || '',
      qualification: user?.profile?.qualification || '',
      profession: user?.profile?.profession || '',
      practiceArea: user?.profile?.practiceArea || '',
      gstNumber: user?.profile?.gstNumber || '',
    },
  });

  const onSubmit = async (data: ProfileForm) => {
    setLoading(true);
    try {
      await api.put('/auth/profile', data);
      await refreshUser();
      toast.success('Profile updated successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">My Profile</h1>
        <p className="text-gray-500 mt-1">View and update your personal information.</p>
      </div>

      {/* Account Info */}
      <Card className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-navy-100 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-navy-700">
              {user?.profile?.firstName?.[0] || user?.email[0].toUpperCase()}
            </span>
          </div>
          <div>
            <h2 className="font-semibold text-navy-900 text-lg">
              {user?.profile?.firstName} {user?.profile?.lastName}
            </h2>
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <Mail className="w-4 h-4" /> {user?.email}
            </p>
          </div>
        </div>
      </Card>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Personal Info */}
        <Card>
          <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-navy-600" />
            Personal Information
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input {...register('firstName', { required: 'Required' })} className="input-base" />
              {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input {...register('lastName', { required: 'Required' })} className="input-base" />
              {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input {...register('phone', { required: 'Required' })} className="input-base" />
              {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
              <input type="date" {...register('dateOfBirth')} className="input-base" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <select {...register('gender')} className="input-base">
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Father&apos;s Name</label>
              <input {...register('fatherName')} className="input-base" />
            </div>
          </div>
        </Card>

        {/* Address */}
        <Card>
          <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-navy-600" />
            Address
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea {...register('address')} className="input-base" rows={2} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input {...register('city')} className="input-base" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
                <select {...register('district')} className="input-base">
                  <option value="">Select District</option>
                  {DISTRICTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                <select {...register('state')} className="input-base">
                  <option value="">Select State</option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                <input {...register('pincode')} className="input-base" />
              </div>
            </div>
          </div>
        </Card>

        {/* Professional Info */}
        <Card>
          <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-navy-600" />
            Professional Information
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Qualification</label>
              <select {...register('qualification')} className="input-base">
                <option value="">Select</option>
                <option value="ca">CA</option>
                <option value="cs">CS</option>
                <option value="cma">CMA</option>
                <option value="llb">LLB</option>
                <option value="mba">MBA Finance</option>
                <option value="mcom">M.Com</option>
                <option value="bcom">B.Com</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Profession</label>
              <select {...register('profession')} className="input-base">
                <option value="">Select</option>
                <option value="tax_consultant">Tax Consultant</option>
                <option value="chartered_accountant">Chartered Accountant</option>
                <option value="advocate">Advocate</option>
                <option value="company_secretary">Company Secretary</option>
                <option value="tax_practitioner">Tax Practitioner</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Practice Area</label>
              <select {...register('practiceArea')} className="input-base">
                <option value="">Select</option>
                <option value="income_tax">Income Tax</option>
                <option value="gst">GST</option>
                <option value="customs">Customs</option>
                <option value="corporate_tax">Corporate Tax</option>
                <option value="multiple">Multiple Areas</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">GST Number</label>
              <input {...register('gstNumber')} className="input-base" placeholder="22AAAAA0000A1Z5" />
            </div>
          </div>
        </Card>

        <Button type="submit" loading={loading} size="lg">
          <Save className="w-5 h-5 mr-2" />
          Save Changes
        </Button>
      </form>
    </div>
  );
}

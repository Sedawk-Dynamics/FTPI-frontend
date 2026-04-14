'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import FileUpload from '@/components/ui/FileUpload';
import api from '@/lib/api';
import { formatCurrency, INDIAN_STATES, DISTRICTS } from '@/lib/utils';
import {
  User,
  FileText,
  Upload,
  IndianRupee,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Calendar,
  RefreshCw,
  Shield,
  Lock,
  CreditCard,
  MapPin,
  Briefcase,
  Smartphone,
  Landmark,
  Wallet,
  AlertTriangle,
} from 'lucide-react';

const STEPS = [
  { id: 1, title: 'Personal Details', icon: User },
  { id: 2, title: 'Upload Documents', icon: Upload },
  { id: 3, title: 'Payment', icon: CreditCard },
  { id: 4, title: 'Confirmation', icon: CheckCircle },
];

const MEMBERSHIP_FEE = 1000;

interface CheckoutForm {
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  fatherName: string;
  email: string;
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

interface RazorpayConfig {
  keyId: string;
  mode: string;
}

export default function ApplyMembershipPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [razorpayConfig, setRazorpayConfig] = useState<RazorpayConfig | null>(null);

  // Form data
  const [form, setForm] = useState<CheckoutForm>({
    firstName: '',
    lastName: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    fatherName: '',
    email: '',
    address: '',
    city: '',
    district: '',
    state: '',
    pincode: '',
    qualification: '',
    profession: '',
    practiceArea: '',
    gstNumber: '',
  });

  // Document files
  const [aadhar, setAadhar] = useState<File | null>(null);
  const [pan, setPan] = useState<File | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch Razorpay config on mount
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await api.get('/payments/config');
        setRazorpayConfig(res.data.data);
      } catch {
        console.error('Failed to fetch payment config');
      }
    };
    fetchConfig();
  }, []);

  const updateForm = (field: keyof CheckoutForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  // ── Step 1 Validation ──
  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!form.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!form.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(form.phone.trim())) newErrors.phone = 'Enter a valid 10-digit phone number';
    if (!form.gender) newErrors.gender = 'Please select gender';
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    if (!form.state) newErrors.state = 'Please select state';
    if (!form.pincode.trim()) newErrors.pincode = 'Pincode is required';
    else if (!/^\d{6}$/.test(form.pincode.trim())) newErrors.pincode = 'Enter a valid 6-digit pincode';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Step 2 Validation ──
  const validateStep2 = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!aadhar) newErrors.aadhar = 'Aadhar card document is required';
    if (!pan) newErrors.pan = 'PAN card document is required';
    if (!photo) newErrors.photo = 'Passport size photo is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    let valid = false;
    if (currentStep === 1) valid = validateStep1();
    else if (currentStep === 2) valid = validateStep2();
    else valid = true;

    if (valid) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ── Razorpay Payment Flow ──
  const openRazorpayCheckout = (orderId: string, amount: number, membershipId: string) => {
    if (!razorpayConfig?.keyId || !window.Razorpay) {
      toast.error('Payment gateway not loaded. Please refresh and try again.');
      setLoading(false);
      return;
    }

    const options: RazorpayOptions = {
      key: razorpayConfig.keyId,
      amount: amount,
      currency: 'INR',
      name: 'FTPI - Federation of Tax Practitioners India',
      description: 'Yearly Membership Fee',
      order_id: orderId,
      handler: async (response: RazorpayResponse) => {
        // Payment successful - verify on backend
        try {
          await api.post('/payments/verify', {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            membershipId,
          });
          setSubmitted(true);
          toast.success('Payment successful! Application submitted.');
        } catch {
          toast.error('Payment verification failed. Please contact support.');
        } finally {
          setLoading(false);
        }
      },
      prefill: {
        name: `${form.firstName} ${form.lastName}`,
        email: form.email || undefined,
        contact: form.phone,
      },
      theme: {
        color: '#1e3a5f',
      },
      modal: {
        ondismiss: () => {
          setLoading(false);
          toast('Payment cancelled. Your application is saved as pending.', {
            icon: '⚠️',
          });
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // 1. Update profile with checkout form data
      await api.put('/profile', {
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
        dateOfBirth: form.dateOfBirth || undefined,
        gender: form.gender,
        fatherName: form.fatherName || undefined,
        address: form.address,
        city: form.city,
        district: form.district || undefined,
        state: form.state,
        pincode: form.pincode,
        qualification: form.qualification || undefined,
        profession: form.profession || undefined,
        practiceArea: form.practiceArea || undefined,
        gstNumber: form.gstNumber || undefined,
      });

      // 2. Submit membership application with documents
      const formData = new FormData();
      formData.append('type', 'YEARLY');
      formData.append('amount', String(MEMBERSHIP_FEE));
      formData.append('paymentMethod', 'RAZORPAY');
      if (aadhar) formData.append('aadhar', aadhar);
      if (pan) formData.append('pan', pan);
      if (photo) formData.append('photo', photo);

      const membershipRes = await api.post('/memberships', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const membershipId = membershipRes.data.data.id;

      // 3. Create Razorpay order
      const orderRes = await api.post('/payments/create-order', {
        amount: MEMBERSHIP_FEE,
        membershipId,
      });

      const { orderId, amount } = orderRes.data.data;

      // 4. Open Razorpay checkout popup
      openRazorpayCheckout(orderId, amount, membershipId);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to process. Please try again.');
      setLoading(false);
    }
  };

  // ── Success Screen ──
  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-navy-900 mb-3">Payment Successful!</h1>
        <p className="text-gray-600 mb-2 text-lg">
          Your membership application and payment have been received successfully.
        </p>
        <p className="text-gray-500 mb-8">
          Your application status is now <span className="font-semibold text-blue-600">Processing</span>. Our team will review your documents and approve your membership.
        </p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-left">
          <h3 className="font-semibold text-amber-800 mb-2 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            What happens next?
          </h3>
          <ol className="text-sm text-amber-700 space-y-1.5 list-decimal list-inside">
            <li>Payment received ✓</li>
            <li>Admin team reviews your submitted documents</li>
            <li>Upon approval, your membership certificate will be generated</li>
            <li>You can download your certificate from the dashboard</li>
          </ol>
        </div>
        <div className="flex items-center justify-center gap-4">
          <Button onClick={() => router.push('/dashboard/my-memberships')}>
            View My Memberships
          </Button>
          <Button variant="outline" onClick={() => router.push('/dashboard')}>
            Go to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">New Membership Application</h1>
        <p className="text-gray-500 mt-1">Complete the checkout process to apply for FTPI yearly membership.</p>
      </div>

      {/* Step Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;

            return (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      isCompleted
                        ? 'bg-green-500 border-green-500 text-white'
                        : isActive
                        ? 'bg-navy-800 border-navy-800 text-white shadow-lg shadow-navy-800/30'
                        : 'bg-white border-gray-300 text-gray-400'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={`text-xs mt-2 font-medium hidden sm:block ${
                      isActive ? 'text-navy-800' : isCompleted ? 'text-green-600' : 'text-gray-400'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < STEPS.length - 1 && (
                  <div className="flex-1 mx-2 mb-5 sm:mb-0">
                    <div
                      className={`h-1 rounded-full transition-all duration-500 ${
                        currentStep > step.id ? 'bg-green-500' : 'bg-gray-200'
                      }`}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* ══════════════════════════════════════════ */}
      {/* STEP 1: Personal Details / Checkout Form  */}
      {/* ══════════════════════════════════════════ */}
      {currentStep === 1 && (
        <div className="space-y-6">
          {/* Basic Info */}
          <Card>
            <h2 className="text-lg font-semibold text-navy-900 mb-5 flex items-center gap-2">
              <User className="w-5 h-5 text-navy-600" />
              Personal Information
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="First Name *"
                placeholder="Enter first name"
                value={form.firstName}
                onChange={(e) => updateForm('firstName', e.target.value)}
                error={errors.firstName}
              />
              <Input
                label="Last Name *"
                placeholder="Enter last name"
                value={form.lastName}
                onChange={(e) => updateForm('lastName', e.target.value)}
                error={errors.lastName}
              />
              <Input
                label="Phone Number *"
                placeholder="10-digit mobile number"
                value={form.phone}
                onChange={(e) => updateForm('phone', e.target.value)}
                error={errors.phone}
                maxLength={10}
              />
              <Input
                label="Email"
                placeholder="Email address"
                value={form.email}
                onChange={(e) => updateForm('email', e.target.value)}
                error={errors.email}
                helperText="Optional, uses your account email if empty"
              />
              <Input
                label="Date of Birth"
                type="date"
                value={form.dateOfBirth}
                onChange={(e) => updateForm('dateOfBirth', e.target.value)}
                error={errors.dateOfBirth}
              />
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                <select
                  value={form.gender}
                  onChange={(e) => updateForm('gender', e.target.value)}
                  className={`w-full px-4 py-2.5 border rounded-lg text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 ${
                    errors.gender ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {errors.gender && <p className="mt-1 text-sm text-red-600">{errors.gender}</p>}
              </div>
              <Input
                label="Father's / Husband's Name"
                placeholder="Enter father's or husband's name"
                value={form.fatherName}
                onChange={(e) => updateForm('fatherName', e.target.value)}
              />
            </div>
          </Card>

          {/* Address */}
          <Card>
            <h2 className="text-lg font-semibold text-navy-900 mb-5 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-navy-600" />
              Address Details
            </h2>
            <div className="space-y-4">
              <Input
                label="Address *"
                placeholder="House no, Street, Locality"
                value={form.address}
                onChange={(e) => updateForm('address', e.target.value)}
                error={errors.address}
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="City / Town *"
                  placeholder="Enter city"
                  value={form.city}
                  onChange={(e) => updateForm('city', e.target.value)}
                  error={errors.city}
                />
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
                  <select
                    value={form.district}
                    onChange={(e) => updateForm('district', e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500"
                  >
                    <option value="">Select District</option>
                    {DISTRICTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                  <select
                    value={form.state}
                    onChange={(e) => updateForm('state', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-lg text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 ${
                      errors.state ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.state && <p className="mt-1 text-sm text-red-600">{errors.state}</p>}
                </div>
                <Input
                  label="Pincode *"
                  placeholder="6-digit pincode"
                  value={form.pincode}
                  onChange={(e) => updateForm('pincode', e.target.value)}
                  error={errors.pincode}
                  maxLength={6}
                />
              </div>
            </div>
          </Card>

          {/* Professional Info */}
          <Card>
            <h2 className="text-lg font-semibold text-navy-900 mb-5 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-navy-600" />
              Professional Information
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Qualification"
                placeholder="e.g. B.Com, CA, CS, LLB"
                value={form.qualification}
                onChange={(e) => updateForm('qualification', e.target.value)}
              />
              <Input
                label="Profession"
                placeholder="e.g. Tax Consultant"
                value={form.profession}
                onChange={(e) => updateForm('profession', e.target.value)}
              />
              <Input
                label="Practice Area"
                placeholder="e.g. Income Tax, GST"
                value={form.practiceArea}
                onChange={(e) => updateForm('practiceArea', e.target.value)}
              />
              <Input
                label="GST / STP Number"
                placeholder="GST or STP registration number"
                value={form.gstNumber}
                onChange={(e) => updateForm('gstNumber', e.target.value)}
              />
            </div>
          </Card>
        </div>
      )}

      {/* ══════════════════════════════════════════ */}
      {/* STEP 2: Upload Documents                  */}
      {/* ══════════════════════════════════════════ */}
      {currentStep === 2 && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-navy-900 mb-2 flex items-center gap-2">
              <Upload className="w-5 h-5 text-navy-600" />
              Upload Required Documents
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Please upload clear scans or photos of the following documents. Accepted formats: JPG, PNG, PDF (max 5MB each).
            </p>
            <div className="space-y-6">
              <FileUpload
                label="Aadhar Card (Front & Back) *"
                accept="image/*,.pdf"
                onChange={setAadhar}
                error={errors.aadhar}
                helperText="Upload a clear scan or photo of your Aadhar card (both sides)"
              />
              <hr className="border-gray-100" />
              <FileUpload
                label="PAN Card *"
                accept="image/*,.pdf"
                onChange={setPan}
                error={errors.pan}
                helperText="Upload a clear scan or photo of your PAN card"
              />
              <hr className="border-gray-100" />
              <FileUpload
                label="Passport Size Photo *"
                accept="image/*"
                onChange={setPhoto}
                error={errors.photo}
                helperText="Recent passport size photograph with white background"
              />
            </div>
          </Card>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h3 className="font-semibold text-blue-800 mb-1 flex items-center gap-2 text-sm">
              <Shield className="w-4 h-4" />
              Your documents are secure
            </h3>
            <p className="text-xs text-blue-600">
              All uploaded documents are stored securely and are only used for membership verification purposes.
            </p>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════ */}
      {/* STEP 3: Payment                           */}
      {/* ══════════════════════════════════════════ */}
      {currentStep === 3 && (
        <div className="space-y-6">
          {/* Membership Plan Summary */}
          <Card>
            <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-navy-600" />
              Membership Plan
            </h2>
            <div className="border-2 border-navy-800 bg-navy-50 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-bold text-navy-900 text-lg">Yearly Membership</span>
                    <p className="text-sm text-gray-600">Valid for 1 year from approval date</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-navy-800">{formatCurrency(MEMBERSHIP_FEE)}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mt-2 pt-3 border-t border-navy-200">
                <RefreshCw className="w-4 h-4" />
                <span>Renewable annually before expiry date</span>
              </div>
            </div>
          </Card>

          {/* Razorpay Payment Method */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-navy-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-navy-600" />
                Payment via Razorpay
              </h2>
              {razorpayConfig && (
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    razorpayConfig.mode === 'test'
                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                      : 'bg-green-100 text-green-800 border border-green-300'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      razorpayConfig.mode === 'test' ? 'bg-amber-500' : 'bg-green-500'
                    }`}
                  />
                  {razorpayConfig.mode === 'test' ? 'TEST MODE' : 'LIVE'}
                </span>
              )}
            </div>

            <div className="border-2 border-blue-200 bg-blue-50 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="font-semibold text-gray-900">Secure Payment Gateway</span>
                  <p className="text-sm text-gray-600">Powered by Razorpay - India&apos;s trusted payment platform</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: Smartphone, label: 'UPI', desc: 'GPay, PhonePe, Paytm' },
                  { icon: CreditCard, label: 'Cards', desc: 'Debit & Credit Cards' },
                  { icon: Landmark, label: 'Net Banking', desc: 'All major banks' },
                  { icon: Wallet, label: 'Wallets', desc: 'Paytm, Mobikwik' },
                ].map((method) => (
                  <div
                    key={method.label}
                    className="bg-white rounded-lg p-3 text-center border border-blue-100"
                  >
                    <method.icon className="w-6 h-6 mx-auto text-blue-600 mb-1.5" />
                    <p className="text-sm font-semibold text-gray-900">{method.label}</p>
                    <p className="text-xs text-gray-500">{method.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {razorpayConfig?.mode === 'test' && (
              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-amber-800">Test Mode Active</p>
                  <p className="text-xs text-amber-700 mt-0.5">
                    No real money will be charged. Use test card: <code className="bg-amber-100 px-1 rounded">4111 1111 1111 1111</code>,
                    any future expiry, any CVV. For UPI, use <code className="bg-amber-100 px-1 rounded">success@razorpay</code>
                  </p>
                </div>
              </div>
            )}
          </Card>

          {/* Order Summary */}
          <Card>
            <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-navy-600" />
              Order Summary
            </h2>
            <div className="bg-gray-50 rounded-xl p-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Yearly Membership Fee</span>
                <span className="font-medium">{formatCurrency(MEMBERSHIP_FEE)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Processing Fee</span>
                <span className="font-medium text-green-600">FREE</span>
              </div>
              <hr />
              <div className="flex justify-between font-bold text-lg">
                <span className="text-navy-900">Total Payable</span>
                <span className="text-navy-900">{formatCurrency(MEMBERSHIP_FEE)}</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-3 flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Your payment is secured with 256-bit SSL encryption via Razorpay.
            </p>
          </Card>
        </div>
      )}

      {/* ══════════════════════════════════════════ */}
      {/* STEP 4: Review & Confirm                  */}
      {/* ══════════════════════════════════════════ */}
      {currentStep === 4 && (
        <div className="space-y-6">
          {/* Personal Info Summary */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-navy-900 flex items-center gap-2">
                <User className="w-5 h-5 text-navy-600" />
                Personal Details
              </h2>
              <button
                onClick={() => setCurrentStep(1)}
                className="text-sm text-navy-700 hover:text-navy-900 font-medium underline"
              >
                Edit
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div>
                <span className="text-gray-500">Full Name</span>
                <p className="font-medium text-gray-900">{form.firstName} {form.lastName}</p>
              </div>
              <div>
                <span className="text-gray-500">Phone</span>
                <p className="font-medium text-gray-900">{form.phone}</p>
              </div>
              <div>
                <span className="text-gray-500">Gender</span>
                <p className="font-medium text-gray-900 capitalize">{form.gender || '—'}</p>
              </div>
              <div>
                <span className="text-gray-500">Date of Birth</span>
                <p className="font-medium text-gray-900">{form.dateOfBirth || '—'}</p>
              </div>
              <div className="sm:col-span-2">
                <span className="text-gray-500">Address</span>
                <p className="font-medium text-gray-900">
                  {form.address}, {form.city}
                  {form.district ? `, ${form.district}` : ''}, {form.state} - {form.pincode}
                </p>
              </div>
              {form.profession && (
                <div>
                  <span className="text-gray-500">Profession</span>
                  <p className="font-medium text-gray-900">{form.profession}</p>
                </div>
              )}
              {form.gstNumber && (
                <div>
                  <span className="text-gray-500">GST/STP Number</span>
                  <p className="font-medium text-gray-900">{form.gstNumber}</p>
                </div>
              )}
            </div>
          </Card>

          {/* Documents Summary */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-navy-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-navy-600" />
                Uploaded Documents
              </h2>
              <button
                onClick={() => setCurrentStep(2)}
                className="text-sm text-navy-700 hover:text-navy-900 font-medium underline"
              >
                Edit
              </button>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Aadhar Card', file: aadhar },
                { label: 'PAN Card', file: pan },
                { label: 'Photo', file: photo },
              ].map((doc) => (
                <div key={doc.label} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{doc.label}</p>
                      <p className="text-xs text-gray-500">{doc.file?.name}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">
                    {doc.file ? `${(doc.file.size / 1024).toFixed(1)} KB` : ''}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Payment Summary */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-navy-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-navy-600" />
                Payment Details
              </h2>
              <button
                onClick={() => setCurrentStep(3)}
                className="text-sm text-navy-700 hover:text-navy-900 font-medium underline"
              >
                Edit
              </button>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Membership Type</span>
                <span className="font-medium">Yearly (1 Year)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Payment Gateway</span>
                <span className="font-medium flex items-center gap-1.5">
                  Razorpay
                  {razorpayConfig?.mode === 'test' && (
                    <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded">TEST</span>
                  )}
                </span>
              </div>
              <hr />
              <div className="flex justify-between font-bold text-lg">
                <span className="text-navy-900">Total Amount</span>
                <span className="text-navy-900">{formatCurrency(MEMBERSHIP_FEE)}</span>
              </div>
            </div>
          </Card>

          {/* Terms */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="text-sm text-amber-800">
              By clicking &quot;Pay &amp; Submit&quot;, you confirm that all information provided is accurate. A Razorpay payment
              popup will open for secure payment. Your membership will be activated upon admin approval after payment.
            </p>
          </div>
        </div>
      )}

      {/* ── Navigation Buttons ── */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
        {currentStep > 1 ? (
          <Button variant="outline" size="lg" onClick={handleBack} disabled={loading}>
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        ) : (
          <Button variant="outline" size="lg" onClick={() => router.back()}>
            Cancel
          </Button>
        )}

        {currentStep < 4 ? (
          <Button size="lg" onClick={handleNext}>
            Next Step
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        ) : (
          <Button size="lg" loading={loading} onClick={handleSubmit}>
            <Lock className="w-4 h-4 mr-2" />
            Pay {formatCurrency(MEMBERSHIP_FEE)} & Submit Application
          </Button>
        )}
      </div>
    </div>
  );
}

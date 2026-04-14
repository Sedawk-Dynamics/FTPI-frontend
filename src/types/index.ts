export interface User {
  id: string;
  email: string;
  role: 'user' | 'admin';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  profile?: Profile;
}

export interface Profile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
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
  photoUrl?: string;
}

export interface Membership {
  id: string;
  userId: string;
  user?: User;
  membershipId: string;
  type: 'YEARLY';
  status: MembershipStatus;
  appliedAt: string;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  expiresAt?: string;
  aadharUrl: string;
  panUrl: string;
  photoUrl: string;
  payment?: Payment;
  createdAt: string;
  updatedAt: string;
}

export type MembershipStatus = 'PENDING' | 'PROCESSING' | 'APPROVED' | 'REJECTED' | 'EXPIRED';

export interface Payment {
  id: string;
  membershipId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  method: string;
  transactionId?: string;
  paidAt?: string;
  createdAt: string;
}

export interface News {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  imageUrl?: string;
  isPublished: boolean;
  publishedAt?: string;
  authorId: string;
  author?: User;
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  venue: string;
  startDate: string;
  endDate: string;
  imageUrl?: string;
  isPublished: boolean;
  registrationUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phone: string;
}

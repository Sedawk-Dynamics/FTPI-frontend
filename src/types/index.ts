export interface User {
  id: string;
  email: string;
  role: 'USER' | 'ADMIN' | 'user' | 'admin';
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
  profile?: Profile;
  memberships?: Membership[];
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
  aadharNumber?: string;
  panNumber?: string;
  aadharDocUrl?: string;
  panDocUrl?: string;
  photoUrl?: string;
}

export interface Membership {
  id: string;
  userId: string;
  user?: User;
  membershipId: string;
  type: 'YEARLY' | string;
  status: MembershipStatus;
  appliedAt: string;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  adminNote?: string;
  expiresAt?: string;
  certificateUrl?: string;
  aadharUrl?: string;
  panUrl?: string;
  photoUrl?: string;
  payment?: Payment;
  createdAt: string;
  updatedAt: string;
}

export type MembershipStatus = 'PENDING' | 'PROCESSING' | 'APPROVED' | 'REJECTED' | 'EXPIRED';

export interface Payment {
  id: string;
  membershipId: string;
  userId?: string;
  user?: User;
  membership?: Membership;
  amount: number;
  currency: string;
  status: PaymentStatus | 'pending' | 'completed' | 'failed' | 'refunded';
  method?: string;
  paymentMethod?: string;
  transactionId?: string;
  paidAt?: string;
  createdAt: string;
  updatedAt?: string;
}

export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';

export interface ActivityLog {
  id: string;
  actorId?: string;
  actor?: { email: string; role: string };
  action: string;
  entity: string;
  entityId?: string;
  details?: string;
  ipAddress?: string;
  createdAt: string;
}

export interface News {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  isPublished: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  venue?: string;
  imageUrl?: string;
  isPublished: boolean;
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

import api from './api';
import Cookies from 'js-cookie';
import { User, LoginCredentials, RegisterData, ApiResponse } from '@/types';

export async function loginUser(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
  const response = await api.post<ApiResponse<{ user: User; token: string }>>('/auth/login', credentials);
  const { user, token } = response.data.data;
  Cookies.set('token', token, { expires: 7 });
  return { user, token };
}

export async function registerUser(data: RegisterData): Promise<{ user: User; token: string }> {
  const response = await api.post<ApiResponse<{ user: User; token: string }>>('/auth/register', data);
  const { user, token } = response.data.data;
  Cookies.set('token', token, { expires: 7 });
  return { user, token };
}

export async function getCurrentUser(): Promise<User> {
  const response = await api.get<ApiResponse<User>>('/auth/me');
  return response.data.data;
}

export async function logoutUser(): Promise<void> {
  Cookies.remove('token');
}

export async function updateProfile(data: Partial<RegisterData>): Promise<User> {
  const response = await api.put<ApiResponse<User>>('/auth/profile', data);
  return response.data.data;
}

export function isAuthenticated(): boolean {
  return !!Cookies.get('token');
}

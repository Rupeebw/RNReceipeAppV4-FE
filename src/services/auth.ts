import axios from 'axios';
import { User } from '../contexts/AuthContext';

// You can change this to your actual API base URL
const API_BASE_URL = 'https://your-api-url.com/api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

class AuthService {
  private api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await this.api.post<AuthResponse>('/auth/login', credentials);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          throw new Error('Invalid email or password');
        }
        if (error.response?.status === 400) {
          throw new Error('Please check your input and try again');
        }
        throw new Error('Login failed. Please try again.');
      }
      throw new Error('Network error. Please check your connection.');
    }
  }

  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    try {
      const response = await this.api.post<AuthResponse>('/auth/signup', credentials);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 409) {
          throw new Error('Email already exists');
        }
        if (error.response?.status === 400) {
          throw new Error('Please check your input and try again');
        }
        throw new Error('Signup failed. Please try again.');
      }
      throw new Error('Network error. Please check your connection.');
    }
  }

  async forgotPassword(request: ForgotPasswordRequest): Promise<void> {
    try {
      await this.api.post('/auth/forgot-password', request);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          throw new Error('Email not found');
        }
        throw new Error('Failed to send reset email. Please try again.');
      }
      throw new Error('Network error. Please check your connection.');
    }
  }

  async resetPassword(request: ResetPasswordRequest): Promise<void> {
    try {
      await this.api.post('/auth/reset-password', request);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 400) {
          throw new Error('Invalid or expired reset token');
        }
        throw new Error('Failed to reset password. Please try again.');
      }
      throw new Error('Network error. Please check your connection.');
    }
  }

  async getUserProfile(token: string): Promise<User> {
    try {
      const response = await this.api.get<User>('/users/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          throw new Error('Authentication required');
        }
        throw new Error('Failed to load user profile');
      }
      throw new Error('Network error. Please check your connection.');
    }
  }

  async updateUserProfile(token: string, updates: Partial<User>): Promise<User> {
    try {
      const response = await this.api.put<User>('/users/me', updates, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          throw new Error('Authentication required');
        }
        throw new Error('Failed to update profile');
      }
      throw new Error('Network error. Please check your connection.');
    }
  }
}

export const authService = new AuthService(); 
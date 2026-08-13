import BaseApiService from './BaseApiService';
import apiClient from './client';
import { mockUsers } from './mockData';
import { storageService } from '../core/StorageService';
import { ApiError } from '../core/AppError';

class AuthService extends BaseApiService {
  constructor() {
    super('/auth', mockUsers, 'Auth');
  }

  async login(email, password) {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      if (response?.data?.accessToken) {
        storageService.set('access_token', response.data.accessToken);
        storageService.set('current_user', response.data.user);
      }
      return response;
    } catch (error) {
      if (this.useMock) {
        const found = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (found) {
          const fakeToken = `mock_token_${found.role}_${Date.now()}`;
          storageService.set('access_token', fakeToken);
          storageService.set('current_user', found);
          return {
            success: true,
            data: {
              accessToken: fakeToken,
              user: found,
            },
            message: 'Login successful (Mock Mode)',
          };
        }
        throw new ApiError('Invalid email or password', 400);
      }
      throw error;
    }
  }

  async register(patientData) {
    try {
      const response = await apiClient.post('/auth/register', patientData);
      return response;
    } catch (error) {
      if (this.useMock) {
        const newUser = {
          _id: `usr_${Date.now()}`,
          name: patientData.name,
          email: patientData.email,
          phone: patientData.phone,
          role: 'patient',
          permissions: [],
          status: 'active',
          createdAt: new Date().toISOString(),
        };
        mockUsers.push(newUser);
        const fakeToken = `mock_token_patient_${Date.now()}`;
        storageService.set('access_token', fakeToken);
        storageService.set('current_user', newUser);
        return {
          success: true,
          data: {
            accessToken: fakeToken,
            user: newUser,
          },
          message: 'Registration successful (Mock Mode)',
        };
      }
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      const response = await apiClient.get('/auth/me');
      if (response?.data) {
        storageService.set('current_user', response.data);
      }
      return response;
    } catch (error) {
      const cached = storageService.get('current_user');
      if (cached) {
        return { success: true, data: cached };
      }
      throw error;
    }
  }

  async logout() {
    try {
      await apiClient.post('/auth/logout');
    } catch (err) {
      console.warn('[AuthService] Logout API request skipped/failed:', err);
    } finally {
      storageService.remove('access_token');
      storageService.remove('current_user');
    }
  }
}

export const authService = new AuthService();
export default authService;

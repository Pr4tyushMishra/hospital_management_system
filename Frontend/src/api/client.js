import axios from 'axios';
import { ApiError, AuthError, ForbiddenError, NetworkError } from '../core/AppError';
import { storageService } from '../core/StorageService';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';

export const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Request Interceptor: Attach Access Token
apiClient.interceptors.request.use(
  (config) => {
    const token = storageService.get('access_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(new NetworkError(error.message))
);

// Response Interceptor: Normalize Errors & Handle 401 Silent Refresh
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle Network / Connection Errors
    if (!error.response) {
      return Promise.reject(
        new NetworkError(
          error.message || 'Cannot reach the hospital server. Please check your connection.'
        )
      );
    }

    const { status, data } = error.response;
    const errorMessage = data?.message || error.message || 'An error occurred';

    // If 401 and not already retrying, attempt silent refresh
    if (
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/auth/login') &&
      !originalRequest.url?.includes('/auth/register')
    ) {
      const currentToken = storageService.get('access_token');
      const isMockToken = typeof currentToken === 'string' && currentToken.startsWith('mock_token_');
      const enableMock = import.meta.env.VITE_ENABLE_MOCK_FALLBACK === 'true';

      // If in mock mode or using mock token, do NOT destroy session or trigger forced logout
      if (isMockToken || enableMock) {
        return Promise.reject(new AuthError(errorMessage));
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`;
            return apiClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshResponse = await axios.post(
          `${baseURL}/auth/refresh`,
          {},
          { withCredentials: true }
        );
        const newToken = refreshResponse.data?.data?.accessToken;

        if (newToken) {
          storageService.set('access_token', newToken);
          apiClient.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
          processQueue(null, newToken);
          return apiClient(originalRequest);
        }
      } catch (refreshErr) {
        processQueue(refreshErr, null);
        // Only force logout for real backend sessions if mock fallback is disabled
        if (!enableMock) {
          storageService.remove('access_token');
          storageService.remove('current_user');
          window.dispatchEvent(new CustomEvent('hms_auth_logout'));
        }
        return Promise.reject(new AuthError('Session expired. Please sign in again.'));
      } finally {
        isRefreshing = false;
      }
    }

    if (status === 403) {
      return Promise.reject(new ForbiddenError(errorMessage));
    }

    if (status === 401) {
      return Promise.reject(new AuthError(errorMessage));
    }

    return Promise.reject(new ApiError(errorMessage, status, data?.errors || []));
  }
);

export default apiClient;

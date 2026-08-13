import React, { createContext, useState, useEffect, useCallback, useRef } from 'react';
import { authService } from '../api/auth.service';
import { storageService } from '../core/StorageService';
import { UserModel } from '../models/User.model';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const cachedUser = storageService.get('current_user');
    return cachedUser ? new UserModel(cachedUser) : null;
  });
  const [token, setToken] = useState(() => storageService.get('access_token'));
  const [loading, setLoading] = useState(false);
  // Guard so initAuth only ever runs once per mount
  const initialized = useRef(false);

  // Initialize auth state from storage only — no silent refresh on load
  // (avoids the 401 → logout event → re-render → 401 infinite loop in production)
  const initAuth = useCallback(async () => {
    if (initialized.current) return;
    initialized.current = true;

    try {
      const storedToken = storageService.get('access_token');
      const storedUser = storageService.get('current_user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(new UserModel(storedUser));
      }
      // Do NOT attempt silent refresh on init — it causes an infinite loop
      // when there is no valid session (401 → hms_auth_logout → re-render → repeat)
    } catch (err) {
      console.error('[AuthContext] Init error:', err);
    }
  }, []);

  useEffect(() => {
    initAuth();

    const handleForcedLogout = () => {
      setUser(null);
      setToken(null);
      storageService.remove('access_token');
      storageService.remove('current_user');
      // Replace the current history entry so back/forward cannot restore the session
      window.location.replace('/login');
    };

    window.addEventListener('hms_auth_logout', handleForcedLogout);
    return () => window.removeEventListener('hms_auth_logout', handleForcedLogout);
  }, [initAuth]);

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    if (response?.data?.user) {
      const userModel = new UserModel(response.data.user);
      const accessToken = response.data.accessToken || `mock_token_${userModel.role}_${Date.now()}`;
      
      setUser(userModel);
      setToken(accessToken);
      storageService.set('current_user', response.data.user);
      storageService.set('access_token', accessToken);
      return userModel;
    }
    return null;
  };

  const register = async (patientData) => {
    const response = await authService.register(patientData);
    if (response?.data?.user) {
      const userModel = new UserModel(response.data.user);
      const accessToken = response.data.accessToken || `mock_token_patient_${Date.now()}`;
      
      setUser(userModel);
      setToken(accessToken);
      storageService.set('current_user', response.data.user);
      storageService.set('access_token', accessToken);
      return userModel;
    }
    return null;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      setUser(null);
      setToken(null);
      storageService.remove('access_token');
      storageService.remove('current_user');
    }
  };

  const switchRoleDemo = (role) => {
    const demoProfiles = {
      super_admin: {
        _id: 'usr_superadmin',
        name: 'Dr. Sarah Jenkins',
        email: 'superadmin@demo.com',
        role: 'super_admin',
        permissions: ['all'],
        status: 'active',
      },
      admin: {
        _id: 'usr_admin',
        name: 'Michael Chang',
        email: 'admin@demo.com',
        role: 'admin',
        permissions: ['manage_patients', 'manage_appointments', 'manage_billing', 'manage_enquiries', 'manage_content', 'manage_reports'],
        status: 'active',
      },
      patient: {
        _id: 'usr_patient',
        name: 'Jane Doe',
        email: 'patient@demo.com',
        role: 'patient',
        permissions: [],
        status: 'active',
      },
    };

    const targetUser = demoProfiles[role] || demoProfiles.patient;
    const fakeToken = `mock_token_${role}`;
    const userModel = new UserModel(targetUser);

    storageService.set('current_user', targetUser);
    storageService.set('access_token', fakeToken);
    setUser(userModel);
    setToken(fakeToken);

    return userModel;
  };

  const isAuthenticated = Boolean(
    user && (typeof user.isActive === 'function' ? user.isActive() : user.status === 'active')
  );

  const value = {
    user,
    token,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    switchRoleDemo,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;

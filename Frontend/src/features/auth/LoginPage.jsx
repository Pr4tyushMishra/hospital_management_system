import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Activity, LogIn, ShieldCheck, Mail, Lock, AlertCircle } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import { validateLoginForm } from '../../utils/validators';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, switchRoleDemo } = useAuth();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState(null);

  const redirectAfterLogin = (user) => {
    const role = user.role;
    let targetPath = '/patient';
    if (role === 'super_admin') targetPath = '/super-admin';
    else if (role === 'admin') targetPath = '/admin';

    const from = location.state?.from?.pathname;
    if (from && !from.includes('/login') && !from.includes('/register') && !from.includes('/unauthorized')) {
      // Validate role suitability for stored 'from' path
      if (from.startsWith('/super-admin') && role !== 'super_admin') {
        navigate(targetPath, { replace: true });
        return;
      }
      if (from.startsWith('/admin') && role !== 'admin' && role !== 'super_admin') {
        navigate(targetPath, { replace: true });
        return;
      }
      navigate(from, { replace: true });
      return;
    }

    navigate(targetPath, { replace: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError(null);
    const validation = validateLoginForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    try {
      const loggedUser = await login(formData.email, formData.password);
      if (loggedUser) {
        addToast(`Welcome back, ${loggedUser.name}!`, 'success');
        redirectAfterLogin(loggedUser);
      }
    } catch (err) {
      setAuthError(err.message || 'Invalid credentials. Please verify your email and password.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = (role) => {
    const demoUser = switchRoleDemo(role);
    addToast(`Signed in as ${demoUser.getFormattedRole()} (${demoUser.name})`, 'info');
    redirectAfterLogin(demoUser);
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 140px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 1.5rem',
        background: 'linear-gradient(135deg, #f8fafc 0%, #f0fdf4 100%)',
      }}
    >
      <div style={{ maxWidth: '480px', width: '100%' }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--primary-gradient)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              marginBottom: '1rem',
              boxShadow: '0 4px 10px rgba(2, 132, 199, 0.3)',
            }}
          >
            <Activity size={28} />
          </div>
          <h2 style={{ fontSize: '1.75rem', margin: 0 }}>Portal Access Sign In</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.35rem' }}>
            Enter your credentials to access your hospital dashboard.
          </p>
        </div>

        {/* Quick Demo Credentials Panel */}
        <div
          style={{
            backgroundColor: 'var(--primary-50)',
            border: '1px solid var(--primary-200)',
            borderRadius: 'var(--radius-lg)',
            padding: '1rem',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-700)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <ShieldCheck size={14} /> Quick Evaluation One-Click Logins:
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
            <Button
              variant="secondary"
              size="sm"
              style={{ fontSize: '0.75rem', padding: '0.35rem' }}
              onClick={() => handleQuickDemoLogin('super_admin')}
            >
              Super Admin
            </Button>
            <Button
              variant="secondary"
              size="sm"
              style={{ fontSize: '0.75rem', padding: '0.35rem' }}
              onClick={() => handleQuickDemoLogin('admin')}
            >
              Admin / Staff
            </Button>
            <Button
              variant="secondary"
              size="sm"
              style={{ fontSize: '0.75rem', padding: '0.35rem' }}
              onClick={() => handleQuickDemoLogin('patient')}
            >
              Patient
            </Button>
          </div>
        </div>

        {/* Login Form Card */}
        <Card className="card-elevated">
          {authError && (
            <div
              style={{
                backgroundColor: 'var(--danger-50)',
                border: '1px solid var(--danger-100)',
                color: 'var(--danger-700)',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '1.25rem',
              }}
            >
              <AlertCircle size={16} />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Email Address"
              type="email"
              required
              icon={Mail}
              placeholder="e.g. superadmin@demo.com"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: null });
              }}
              error={errors.email}
            />

            <Input
              label="Password"
              type="password"
              required
              icon={Lock}
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => {
                setFormData({ ...formData, password: e.target.value });
                if (errors.password) setErrors({ ...errors, password: null });
              }}
              error={errors.password}
            />

            <div style={{ marginTop: '1.5rem' }}>
              <Button type="submit" variant="primary" size="lg" style={{ width: '100%' }} loading={loading} icon={LogIn}>
                Sign In
              </Button>
            </div>
          </form>

          <div
            style={{
              marginTop: '1.5rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid var(--border-subtle)',
              textAlign: 'center',
              fontSize: '0.875rem',
              color: 'var(--text-secondary)',
            }}
          >
            New patient?{' '}
            <Link to="/register" style={{ fontWeight: 600 }}>
              Create a Patient Account
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, UserPlus, Mail, Lock, Phone, User, Calendar, Droplets } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dob: '',
    gender: 'male',
    bloodGroup: 'O+',
    address: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email address is required';
    if (!formData.password || formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const registeredUser = await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        dob: formData.dob,
        gender: formData.gender,
        bloodGroup: formData.bloodGroup,
        address: formData.address,
        emergencyContact: {
          name: formData.emergencyContactName,
          phone: formData.emergencyContactPhone,
        },
      });

      if (registeredUser) {
        addToast('Patient account created successfully!', 'success');
        navigate('/patient', { replace: true });
      }
    } catch (err) {
      addToast(err.message || 'Registration failed. Please check your information.', 'error');
    } finally {
      setLoading(false);
    }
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
      <div style={{ maxWidth: '640px', width: '100%' }}>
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
          <h2 style={{ fontSize: '1.75rem', margin: 0 }}>Register New Patient Account</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.35rem' }}>
            Create your personal medical health record to manage appointments and billing.
          </p>
        </div>

        <Card className="card-elevated">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md-grid-cols-2 gap-4">
              <Input
                label="Full Legal Name"
                name="name"
                required
                icon={User}
                placeholder="Sarah Jenkins"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
              />
              <Input
                label="Email Address"
                type="email"
                name="email"
                required
                icon={Mail}
                placeholder="patient@example.com"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
            </div>

            <div className="grid grid-cols-1 md-grid-cols-2 gap-4">
              <Input
                label="Phone Number"
                name="phone"
                required
                icon={Phone}
                placeholder="+1 (555) 018-7744"
                value={formData.phone}
                onChange={handleChange}
              />
              <Input
                label="Date of Birth"
                type="date"
                name="dob"
                icon={Calendar}
                value={formData.dob}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-1 md-grid-cols-2 gap-4">
              <Select
                label="Gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                options={[
                  { value: 'female', label: 'Female' },
                  { value: 'male', label: 'Male' },
                  { value: 'other', label: 'Other / Non-Binary' },
                ]}
              />
              <Select
                label="Blood Group"
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                options={['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-']}
              />
            </div>

            <div className="grid grid-cols-1 md-grid-cols-2 gap-4">
              <Input
                label="Password"
                type="password"
                name="password"
                required
                icon={Lock}
                placeholder="Min 6 characters"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
              />
              <Input
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                required
                icon={Lock}
                placeholder="Re-enter password"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
              />
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <Button type="submit" variant="primary" size="lg" style={{ width: '100%' }} loading={loading} icon={UserPlus}>
                Complete Patient Registration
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
            Already registered?{' '}
            <Link to="/login" style={{ fontWeight: 600 }}>
              Sign In
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default RegisterPage;

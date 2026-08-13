import React, { useState } from 'react';
import { User, Lock, Save, Shield } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import SectionHeader from '../../components/shared/SectionHeader';

export const StaffProfile = () => {
  const { user } = useAuth();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    currentPassword: '',
    newPassword: '',
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    addToast('Profile & security credentials updated successfully', 'success');
  };

  return (
    <div style={{ maxWidth: '720px' }}>
      <SectionHeader
        badge="Account Settings"
        title="Staff Profile & Security"
        subtitle="Manage your operator credentials, contact phone, and security password."
      />

      <Card className="card-elevated">
        <form onSubmit={handleUpdate}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-600)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 700,
              }}
            >
              {user?.getInitials()}
            </div>
            <div>
              <h3 style={{ margin: 0 }}>{user?.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '4px' }}>
                <Badge variant={`role-${user?.role}`}>{user?.getFormattedRole()}</Badge>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status: Active</span>
              </div>
            </div>
          </div>

          <h4 style={{ marginBottom: '1rem' }}>Personal Contact Info</h4>
          <div className="grid grid-cols-1 sm-grid-cols-2 gap-4" style={{ marginBottom: '1.5rem' }}>
            <Input
              label="Staff Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <Input
              label="Official Email"
              type="email"
              value={formData.email}
              disabled
              helperText="Assigned by hospital administration"
            />
          </div>

          <h4 style={{ marginBottom: '1rem' }}>Change Security Password</h4>
          <div className="grid grid-cols-1 sm-grid-cols-2 gap-4" style={{ marginBottom: '1.5rem' }}>
            <Input
              label="Current Password"
              type="password"
              placeholder="••••••••"
              value={formData.currentPassword}
              onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
            />
            <Input
              label="New Password"
              type="password"
              placeholder="Min 6 characters"
              value={formData.newPassword}
              onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
            <Button type="submit" variant="primary" icon={Save}>
              Save Profile Changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default StaffProfile;

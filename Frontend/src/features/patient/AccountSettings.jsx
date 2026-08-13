import React, { useState } from 'react';
import { Lock, Bell, Shield, Save } from 'lucide-react';
import useToast from '../../hooks/useToast';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import SectionHeader from '../../components/shared/SectionHeader';

export const AccountSettings = () => {
  const { addToast } = useToast();
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      addToast('New passwords do not match', 'warning');
      return;
    }
    addToast('Password updated successfully.', 'success');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <div style={{ maxWidth: '720px' }}>
      <SectionHeader
        badge="Security & Access"
        title="Account & Privacy Settings"
        subtitle="Manage login security, update authentication passwords, and configure notification preferences."
      />

      <Card className="card-elevated">
        <form onSubmit={handlePasswordChange}>
          <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <Lock size={20} color="var(--primary-600)" /> Update Password
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <Input
              label="Current Password"
              type="password"
              required
              placeholder="••••••••"
              value={passwordData.currentPassword}
              onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
            />
            <Input
              label="New Password"
              type="password"
              required
              placeholder="Minimum 6 characters"
              value={passwordData.newPassword}
              onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
            />
            <Input
              label="Confirm New Password"
              type="password"
              required
              placeholder="Re-type new password"
              value={passwordData.confirmPassword}
              onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
            <Button type="submit" variant="primary" icon={Save}>
              Update Password
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AccountSettings;

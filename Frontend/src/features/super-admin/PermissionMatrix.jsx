import React, { useState, useEffect } from 'react';
import { Shield, Check, X, Save } from 'lucide-react';
import { usersService } from '../../api/reports.service';
import useToast from '../../hooks/useToast';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SectionHeader from '../../components/shared/SectionHeader';
import Badge from '../../components/ui/Badge';

export const PermissionMatrix = () => {
  const { addToast } = useToast();
  const [staff, setStaff] = useState([]);
  const [matrix, setMatrix] = useState({}); // { [userId]: string[] }
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const permissionsList = [
    { key: 'manage_patients', label: 'Patient Registry', desc: 'Create & update clinical patient records' },
    { key: 'manage_appointments', label: 'Appointment Desk', desc: 'Confirm, reschedule & cancel bookings' },
    { key: 'manage_billing', label: 'Billing & Invoicing', desc: 'Generate bills & process patient settlements' },
    { key: 'manage_enquiries', label: 'Enquiry CRM', desc: 'Read & respond to public patient enquiries' },
    { key: 'manage_content', label: 'Website Content', desc: 'Post bulletins, notices, and update FAQs' },
    { key: 'manage_reports', label: 'Clinical Reports', desc: 'Export department & occupancy analytics' },
  ];

  useEffect(() => {
    usersService.list({ role: 'admin' }).then((res) => {
      const staffMembers = (res.data || []).filter((u) => u.role === 'admin');
      setStaff(staffMembers);

      const initialMatrix = {};
      staffMembers.forEach((s) => {
        initialMatrix[s._id] = s.permissions || [];
      });
      setMatrix(initialMatrix);
      setLoading(false);
    });
  }, []);

  const handleToggle = (userId, permKey) => {
    setMatrix((prev) => {
      const userPerms = prev[userId] || [];
      const hasPerm = userPerms.includes(permKey);
      const updated = hasPerm
        ? userPerms.filter((p) => p !== permKey)
        : [...userPerms, permKey];
      return { ...prev, [userId]: updated };
    });
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      await Promise.all(
        Object.entries(matrix).map(([userId, perms]) =>
          usersService.updatePermissions(userId, perms)
        )
      );
      addToast('Role permission matrix synchronized successfully.', 'success');
    } catch (err) {
      addToast('Failed to save permission matrix.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <SectionHeader
        badge="Access Control"
        title="Role & Staff Permission Matrix"
        subtitle="Configure granular operational access rights for Admin and Staff operators across hospital modules."
        action={
          <Button variant="primary" icon={Save} loading={saving} onClick={handleSaveAll}>
            Save Matrix Changes
          </Button>
        }
      />

      <Card className="card-elevated" style={{ padding: 0 }}>
        <div className="table-container" style={{ border: 'none' }}>
          <table className="table">
            <thead>
              <tr>
                <th style={{ minWidth: '220px' }}>Staff Member</th>
                {permissionsList.map((perm) => (
                  <th key={perm.key} style={{ textAlign: 'center', minWidth: '130px' }}>
                    <div style={{ fontWeight: 600 }}>{perm.label}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 400 }}>
                      {perm.desc.substring(0, 24)}...
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staff.map((user) => (
                <tr key={user._id}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{user.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user.email}</div>
                  </td>
                  {permissionsList.map((perm) => {
                    const isGranted = (matrix[user._id] || []).includes(perm.key);
                    return (
                      <td key={perm.key} style={{ textAlign: 'center' }}>
                        <button
                          type="button"
                          onClick={() => handleToggle(user._id, perm.key)}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: 'var(--radius-md)',
                            border: isGranted ? '2px solid var(--primary-600)' : '1px solid var(--border-subtle)',
                            backgroundColor: isGranted ? 'var(--primary-50)' : 'var(--bg-subtle)',
                            color: isGranted ? 'var(--primary-600)' : 'var(--text-muted)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            transition: 'all var(--transition-fast)',
                          }}
                        >
                          {isGranted ? <Check size={18} /> : <X size={14} />}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default PermissionMatrix;

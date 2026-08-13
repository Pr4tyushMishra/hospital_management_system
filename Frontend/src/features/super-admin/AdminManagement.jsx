import React, { useState, useEffect } from 'react';
import { Shield, UserPlus, Edit2, Check, X, Trash2, Power } from 'lucide-react';
import { usersService } from '../../api/reports.service';
import useToast from '../../hooks/useToast';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import { formatDate } from '../../utils/formatters';

export const AdminManagement = () => {
  const { addToast } = useToast();
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'admin',
    status: 'active',
  });

  const fetchAdmins = async () => {
    setLoading(true);
    try {
      const res = await usersService.list({ search });
      const staffOnly = (res?.data || []).filter(
        (u) => u.role === 'admin' || u.role === 'super_admin'
      );
      setAdmins(staffOnly);
    } catch (err) {
      addToast('Failed to load administrative staff.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, [search]);

  const handleOpenCreate = () => {
    setEditingAdmin(null);
    setFormData({ name: '', email: '', phone: '', role: 'admin', status: 'active' });
    setModalOpen(true);
  };

  const handleOpenEdit = (admin) => {
    setEditingAdmin(admin);
    setFormData({
      name: admin.name,
      email: admin.email,
      phone: admin.phone || '',
      role: admin.role,
      status: admin.status || 'active',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingAdmin) {
        await usersService.update(editingAdmin._id, formData);
        addToast('Staff member updated successfully.', 'success');
      } else {
        await usersService.create(formData);
        addToast('New staff member added.', 'success');
      }
      setModalOpen(false);
      fetchAdmins();
    } catch (err) {
      addToast(err.message || 'Action failed', 'error');
    }
  };

  const handleToggleStatus = async (admin) => {
    const nextStatus = admin.status === 'active' ? 'inactive' : 'active';
    try {
      await usersService.toggleStatus(admin._id, nextStatus);
      addToast(`User ${admin.name} is now ${nextStatus}`, 'info');
      fetchAdmins();
    } catch (err) {
      addToast('Failed to change status', 'error');
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    try {
      await usersService.delete(confirmDelete._id);
      addToast('Staff member removed.', 'info');
      setConfirmDelete(null);
      fetchAdmins();
    } catch (err) {
      addToast('Failed to remove staff', 'error');
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Staff Member',
      sortable: true,
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.name}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.email}</div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      render: (row) => <Badge variant={`role-${row.role}`}>{row.role.replace('_', ' ')}</Badge>,
    },
    {
      key: 'status',
      header: 'Account Status',
      render: (row) => <Badge variant={row.status}>{row.status}</Badge>,
    },
    {
      key: 'createdAt',
      header: 'Enrolled On',
      render: (row) => formatDate(row.createdAt),
    },
    {
      key: 'actions',
      header: 'Actions',
      headerStyle: { textAlign: 'right' },
      cellStyle: { textAlign: 'right' },
      render: (row) => (
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleToggleStatus(row)}
            title={row.status === 'active' ? 'Deactivate account' : 'Activate account'}
          >
            <Power size={14} color={row.status === 'active' ? 'var(--warning-600)' : 'var(--success-600)'} />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(row)}>
            <Edit2 size={14} />
          </Button>
          {row.role !== 'super_admin' && (
            <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(row)}>
              <Trash2 size={14} color="var(--danger-600)" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <SectionHeader
        badge="Staff Administration"
        title="Admin & Staff Management"
        subtitle="Provision accounts, allocate roles, and manage authorization levels across hospital operators."
        action={
          <Button variant="primary" icon={UserPlus} onClick={handleOpenCreate}>
            Create Staff Account
          </Button>
        }
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search staff by name or email..."
      />

      <Table columns={columns} data={admins} loading={loading} />

      {/* Create / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingAdmin ? 'Edit Staff Member' : 'Provision Staff Account'}
      >
        <form onSubmit={handleSave}>
          <Input
            label="Full Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Eleanor Vance"
          />
          <Input
            label="Email Address"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="staff@carepulse.org"
          />
          <Input
            label="Phone Number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+1 (555) 000-0000"
          />
          <Select
            label="System Role"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            options={[
              { value: 'admin', label: 'Admin / Staff' },
              { value: 'super_admin', label: 'Super Admin' },
            ]}
          />
          <Select
            label="Status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            options={[
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
            ]}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingAdmin ? 'Save Changes' : 'Create Account'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(confirmDelete)}
        onClose={() => setConfirmDelete(null)}
        onConfirm={handleDelete}
        title="Revoke Staff Member"
        message={`Are you sure you want to permanently delete ${confirmDelete?.name}? All administrative permissions will be instantly revoked.`}
      />
    </div>
  );
};

export default AdminManagement;

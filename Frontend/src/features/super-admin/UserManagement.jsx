import React, { useState, useEffect } from 'react';
import { Users, Power, Search } from 'lucide-react';
import { usersService } from '../../api/reports.service';
import useToast from '../../hooks/useToast';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import { formatDate } from '../../utils/formatters';

export const UserManagement = () => {
  const { addToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await usersService.list({ search, role: roleFilter });
      setUsers(res.data || []);
    } catch (err) {
      addToast('Failed to fetch user directory', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, roleFilter]);

  const handleToggleStatus = async (user) => {
    const nextStatus = user.status === 'active' ? 'inactive' : 'active';
    try {
      await usersService.toggleStatus(user._id, nextStatus);
      addToast(`User ${user.name} is now ${nextStatus}`, 'info');
      fetchUsers();
    } catch (err) {
      addToast('Failed to change user status', 'error');
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Full Name & Email',
      sortable: true,
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.name}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.email}</div>
        </div>
      ),
    },
    {
      key: 'phone',
      header: 'Phone Number',
      render: (row) => row.phone || '—',
    },
    {
      key: 'role',
      header: 'Role',
      render: (row) => <Badge variant={`role-${row.role}`}>{row.role.replace('_', ' ')}</Badge>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Badge variant={row.status}>{row.status}</Badge>,
    },
    {
      key: 'createdAt',
      header: 'Registered',
      render: (row) => formatDate(row.createdAt),
    },
    {
      key: 'actions',
      header: 'Controls',
      headerStyle: { textAlign: 'right' },
      cellStyle: { textAlign: 'right' },
      render: (row) => (
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
          <Button
            variant={row.status === 'active' ? 'secondary' : 'primary'}
            size="sm"
            onClick={() => handleToggleStatus(row)}
          >
            <Power size={13} style={{ marginRight: '4px' }} />
            {row.status === 'active' ? 'Deactivate' : 'Activate'}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <SectionHeader
        badge="Directory"
        title="Hospital Users & Patient Accounts"
        subtitle="Manage active accounts, view self-registered patients, and enforce authentication locks."
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search users by name or email..."
        filterOptions={[
          {
            key: 'role',
            label: 'All Roles',
            options: [
              { value: 'patient', label: 'Patients' },
              { value: 'admin', label: 'Admin / Staff' },
              { value: 'super_admin', label: 'Super Admins' },
            ],
          },
        ]}
        filters={{ role: roleFilter }}
        onFilterChange={(k, v) => setRoleFilter(v)}
      />

      <Table columns={columns} data={users} loading={loading} />
    </div>
  );
};

export default UserManagement;

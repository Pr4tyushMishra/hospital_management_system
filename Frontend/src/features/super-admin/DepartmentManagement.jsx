import React, { useState, useEffect } from 'react';
import { Building2, Plus, Edit2, Trash2 } from 'lucide-react';
import { departmentsService } from '../../api/departments.service';
import useToast from '../../hooks/useToast';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Select from '../../components/ui/Select';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import ConfirmDialog from '../../components/ui/ConfirmDialog';

export const DepartmentManagement = () => {
  const { addToast } = useToast();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    headOfDepartment: '',
    doctorsCount: 1,
    status: 'active',
  });

  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const res = await departmentsService.list({ search });
      setDepartments(res.data || []);
    } catch (err) {
      addToast('Failed to load departments', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, [search]);

  const handleOpenCreate = () => {
    setEditingDept(null);
    setFormData({ name: '', description: '', headOfDepartment: '', doctorsCount: 1, status: 'active' });
    setModalOpen(true);
  };

  const handleOpenEdit = (dept) => {
    setEditingDept(dept);
    setFormData({
      name: dept.name,
      description: dept.description,
      headOfDepartment: dept.headOfDepartment,
      doctorsCount: dept.doctorsCount || 1,
      status: dept.status || 'active',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingDept) {
        await departmentsService.update(editingDept._id, formData);
        addToast('Department updated', 'success');
      } else {
        await departmentsService.create(formData);
        addToast('Department created', 'success');
      }
      setModalOpen(false);
      fetchDepartments();
    } catch (err) {
      addToast('Operation failed', 'error');
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    try {
      await departmentsService.delete(confirmDelete._id);
      addToast('Department deleted', 'info');
      setConfirmDelete(null);
      fetchDepartments();
    } catch (err) {
      addToast('Failed to delete department', 'error');
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Department Name',
      sortable: true,
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.name}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.description?.substring(0, 50)}...</div>
        </div>
      ),
    },
    {
      key: 'headOfDepartment',
      header: 'Head of Dept',
      render: (row) => row.headOfDepartment || '—',
    },
    {
      key: 'doctorsCount',
      header: 'Specialists',
      render: (row) => `${row.doctorsCount || 0} Doctors`,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Badge variant={row.status}>{row.status}</Badge>,
    },
    {
      key: 'actions',
      header: 'Actions',
      headerStyle: { textAlign: 'right' },
      cellStyle: { textAlign: 'right' },
      render: (row) => (
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(row)}>
            <Edit2 size={14} />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(row)}>
            <Trash2 size={14} color="var(--danger-600)" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <SectionHeader
        badge="Hospital Centers"
        title="Department Management"
        subtitle="Manage clinical specialties, directors, and departmental infrastructure."
        action={
          <Button variant="primary" icon={Plus} onClick={handleOpenCreate}>
            Add Department
          </Button>
        }
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search departments..."
      />

      <Table columns={columns} data={departments} loading={loading} />

      {/* Create / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingDept ? 'Edit Department' : 'Create Medical Department'}
      >
        <form onSubmit={handleSave}>
          <Input
            label="Department Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Cardiology"
          />
          <Input
            label="Head of Department"
            required
            value={formData.headOfDepartment}
            onChange={(e) => setFormData({ ...formData, headOfDepartment: e.target.value })}
            placeholder="e.g. Dr. Evelyn Reed"
          />
          <Textarea
            label="Department Scope & Description"
            required
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe clinical capabilities..."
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
              {editingDept ? 'Save Changes' : 'Create Department'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(confirmDelete)}
        onClose={() => setConfirmDelete(null)}
        onConfirm={handleDelete}
        title="Delete Department"
        message={`Are you sure you want to remove ${confirmDelete?.name}?`}
      />
    </div>
  );
};

export default DepartmentManagement;

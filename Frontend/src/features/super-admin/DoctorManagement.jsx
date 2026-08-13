import React, { useState, useEffect } from 'react';
import { Stethoscope, Plus, Edit2, Trash2, Calendar, Star } from 'lucide-react';
import { doctorsService } from '../../api/doctors.service';
import { departmentsService } from '../../api/departments.service';
import useToast from '../../hooks/useToast';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import ConfirmDialog from '../../components/ui/ConfirmDialog';

export const DoctorManagement = () => {
  const { addToast } = useToast();
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    departmentId: '',
    specialization: '',
    qualification: '',
    experience: 5,
    consultationFee: 100,
    status: 'active',
  });

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const [docRes, deptRes] = await Promise.all([
        doctorsService.list({ search }),
        departmentsService.list(),
      ]);
      setDoctors(docRes.data || []);
      setDepartments(deptRes.data || []);
    } catch (err) {
      addToast('Failed to load doctors list', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, [search]);

  const handleOpenCreate = () => {
    setEditingDoc(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      departmentId: departments[0]?._id || '',
      specialization: '',
      qualification: 'MBBS, MD',
      experience: 5,
      consultationFee: 100,
      status: 'active',
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (doc) => {
    setEditingDoc(doc);
    setFormData({
      name: doc.name,
      email: doc.email,
      phone: doc.phone || '',
      departmentId: doc.departmentId?._id || doc.departmentId || '',
      specialization: doc.specialization,
      qualification: doc.qualification,
      experience: doc.experience || 5,
      consultationFee: doc.consultationFee || 100,
      status: doc.status || 'active',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const selectedDept = departments.find((d) => d._id === formData.departmentId);
      const payload = {
        ...formData,
        departmentName: selectedDept?.name || 'General',
      };
      if (editingDoc) {
        await doctorsService.update(editingDoc._id, payload);
        addToast('Doctor details updated', 'success');
      } else {
        await doctorsService.create(payload);
        addToast('New physician onboarded', 'success');
      }
      setModalOpen(false);
      fetchDoctors();
    } catch (err) {
      addToast('Operation failed', 'error');
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    try {
      await doctorsService.delete(confirmDelete._id);
      addToast('Doctor profile removed', 'info');
      setConfirmDelete(null);
      fetchDoctors();
    } catch (err) {
      addToast('Failed to delete physician', 'error');
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Doctor Name',
      sortable: true,
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img
            src={row.avatar || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200'}
            alt=""
            style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }}
          />
          <div>
            <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.name}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.qualification}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'departmentName',
      header: 'Specialty & Dept',
      render: (row) => (
        <div>
          <div style={{ fontWeight: 500, color: 'var(--primary-700)' }}>{row.departmentName}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.specialization}</div>
        </div>
      ),
    },
    {
      key: 'consultationFee',
      header: 'Fee',
      render: (row) => <strong style={{ color: 'var(--text-primary)' }}>${row.consultationFee}</strong>,
    },
    {
      key: 'experience',
      header: 'Experience',
      render: (row) => `${row.experience} Years`,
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
        badge="Physician Directory"
        title="Doctor & Specialist Management"
        subtitle="Manage physician roster, departmental allocations, and consultation fees."
        action={
          <Button variant="primary" icon={Plus} onClick={handleOpenCreate}>
            Add Physician
          </Button>
        }
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search doctors..."
      />

      <Table columns={columns} data={doctors} loading={loading} />

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingDoc ? 'Edit Physician' : 'Onboard New Physician'}
      >
        <form onSubmit={handleSave}>
          <div className="grid grid-cols-1 sm-grid-cols-2 gap-4">
            <Input
              label="Doctor Full Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Dr. Arthur Pendelton"
            />
            <Input
              label="Email Address"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="doctor@carepulse.org"
            />
          </div>

          <div className="grid grid-cols-1 sm-grid-cols-2 gap-4">
            <Select
              label="Department"
              required
              value={formData.departmentId}
              onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
              options={departments.map((d) => ({ value: d._id, label: d.name }))}
            />
            <Input
              label="Specialization"
              required
              value={formData.specialization}
              onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
              placeholder="e.g. Pediatric Cardiology"
            />
          </div>

          <div className="grid grid-cols-1 sm-grid-cols-3 gap-4">
            <Input
              label="Qualifications"
              required
              value={formData.qualification}
              onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
              placeholder="MD, FACC"
            />
            <Input
              label="Experience (Yrs)"
              type="number"
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: Number(e.target.value) })}
            />
            <Input
              label="Fee ($)"
              type="number"
              value={formData.consultationFee}
              onChange={(e) => setFormData({ ...formData, consultationFee: Number(e.target.value) })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingDoc ? 'Save Changes' : 'Onboard Doctor'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(confirmDelete)}
        onClose={() => setConfirmDelete(null)}
        onConfirm={handleDelete}
        title="Remove Doctor Profile"
        message={`Are you sure you want to remove ${confirmDelete?.name}?`}
      />
    </div>
  );
};

export default DoctorManagement;

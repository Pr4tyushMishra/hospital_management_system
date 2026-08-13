import React, { useState, useEffect } from 'react';
import { Users, UserPlus, Edit2, Eye, Calendar, Droplets } from 'lucide-react';
import { patientsService } from '../../api/patients.service';
import useToast from '../../hooks/useToast';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import { formatDate } from '../../utils/formatters';

export const PatientManagement = () => {
  const { addToast } = useToast();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [viewingPatient, setViewingPatient] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    gender: 'female',
    bloodGroup: 'O+',
    address: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    status: 'active',
  });

  const fetchPatients = async () => {
    setLoading(true);
    try {
      const res = await patientsService.list({ search });
      setPatients(res.data || []);
    } catch (err) {
      addToast('Failed to load patient records', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, [search]);

  const handleOpenCreate = () => {
    setEditingPatient(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      dob: '1990-01-01',
      gender: 'female',
      bloodGroup: 'O+',
      address: '',
      emergencyContactName: '',
      emergencyContactPhone: '',
      status: 'active',
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (pat) => {
    setEditingPatient(pat);
    setFormData({
      name: pat.name,
      email: pat.email,
      phone: pat.phone || '',
      dob: pat.dob || '',
      gender: pat.gender || 'female',
      bloodGroup: pat.bloodGroup || 'O+',
      address: pat.address || '',
      emergencyContactName: pat.emergencyContact?.name || '',
      emergencyContactPhone: pat.emergencyContact?.phone || '',
      status: pat.status || 'active',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        dob: formData.dob,
        gender: formData.gender,
        bloodGroup: formData.bloodGroup,
        address: formData.address,
        emergencyContact: {
          name: formData.emergencyContactName,
          phone: formData.emergencyContactPhone,
        },
        status: formData.status,
      };

      if (editingPatient) {
        await patientsService.update(editingPatient._id, payload);
        addToast('Patient record updated', 'success');
      } else {
        await patientsService.create(payload);
        addToast('New patient registered successfully', 'success');
      }
      setModalOpen(false);
      fetchPatients();
    } catch (err) {
      addToast('Operation failed', 'error');
    }
  };

  const columns = [
    {
      key: 'patientId',
      header: 'Patient ID',
      sortable: true,
      render: (row) => <strong style={{ color: 'var(--primary-700)' }}>{row.patientId}</strong>,
    },
    {
      key: 'name',
      header: 'Patient Name & Email',
      sortable: true,
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.name}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.email}</div>
        </div>
      ),
    },
    {
      key: 'bloodGroup',
      header: 'Blood Group',
      render: (row) => (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: 'var(--danger-700)' }}>
          <Droplets size={13} /> {row.bloodGroup || 'N/A'}
        </span>
      ),
    },
    {
      key: 'phone',
      header: 'Phone Number',
      render: (row) => row.phone || '—',
    },
    {
      key: 'gender',
      header: 'Gender',
      render: (row) => <span style={{ textTransform: 'capitalize' }}>{row.gender}</span>,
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
        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setViewingPatient(row)}>
            <Eye size={14} />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(row)}>
            <Edit2 size={14} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <SectionHeader
        badge="Clinical Registry"
        title="Patient Management"
        subtitle="Manage hospital patient demographic records, medical history, and emergency contacts."
        action={
          <Button variant="primary" icon={UserPlus} onClick={handleOpenCreate}>
            Register New Patient
          </Button>
        }
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search patients by name, ID, phone, or email..."
      />

      <Table columns={columns} data={patients} loading={loading} />

      {/* Create / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingPatient ? 'Edit Patient Record' : 'Register New Patient'}
        maxWidth="680px"
      >
        <form onSubmit={handleSave}>
          <div className="grid grid-cols-1 sm-grid-cols-2 gap-4">
            <Input
              label="Full Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Sarah Jenkins"
            />
            <Input
              label="Email Address"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="patient@example.com"
            />
          </div>

          <div className="grid grid-cols-1 sm-grid-cols-3 gap-4">
            <Input
              label="Contact Phone"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
            <Input
              label="Date of Birth"
              type="date"
              value={formData.dob}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
            />
            <Select
              label="Blood Group"
              value={formData.bloodGroup}
              onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
              options={['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-']}
            />
          </div>

          <div className="grid grid-cols-1 sm-grid-cols-2 gap-4">
            <Select
              label="Gender"
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              options={[
                { value: 'female', label: 'Female' },
                { value: 'male', label: 'Male' },
                { value: 'other', label: 'Other' },
              ]}
            />
            <Input
              label="Home Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Street, City, State"
            />
          </div>

          <div className="grid grid-cols-1 sm-grid-cols-2 gap-4">
            <Input
              label="Emergency Contact Name"
              value={formData.emergencyContactName}
              onChange={(e) => setFormData({ ...formData, emergencyContactName: e.target.value })}
              placeholder="e.g. Robert Jenkins (Spouse)"
            />
            <Input
              label="Emergency Contact Phone"
              value={formData.emergencyContactPhone}
              onChange={(e) => setFormData({ ...formData, emergencyContactPhone: e.target.value })}
              placeholder="+1 (555) 000-0000"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingPatient ? 'Save Record' : 'Register Patient'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Patient Detail Modal */}
      <Modal
        isOpen={Boolean(viewingPatient)}
        onClose={() => setViewingPatient(null)}
        title="Patient Medical Profile"
      >
        {viewingPatient && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: 0 }}>{viewingPatient.name}</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--primary-600)', fontWeight: 600 }}>
                  Hospital ID: {viewingPatient.patientId}
                </span>
              </div>
              <Badge variant={viewingPatient.status}>{viewingPatient.status}</Badge>
            </div>

            <div style={{ padding: '1rem', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', fontSize: '0.875rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Email:</span>
                <div style={{ fontWeight: 600 }}>{viewingPatient.email}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Phone:</span>
                <div style={{ fontWeight: 600 }}>{viewingPatient.phone || '—'}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Blood Group:</span>
                <div style={{ fontWeight: 600, color: 'var(--danger-600)' }}>{viewingPatient.bloodGroup}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>DOB / Age:</span>
                <div style={{ fontWeight: 600 }}>{viewingPatient.dob || '—'}</div>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '0.35rem' }}>Emergency Contact</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
                {viewingPatient.emergencyContact?.name || 'None listed'} • {viewingPatient.emergencyContact?.phone || 'No phone'}
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
              <Button variant="secondary" onClick={() => setViewingPatient(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default PatientManagement;

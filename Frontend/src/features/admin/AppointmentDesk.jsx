import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Clock, XCircle, Check, Eye } from 'lucide-react';
import { appointmentsService } from '../../api/appointments.service';
import useToast from '../../hooks/useToast';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/shared/StatusBadge';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import Modal from '../../components/ui/Modal';
import { formatDate } from '../../utils/formatters';

export const AppointmentDesk = () => {
  const { addToast } = useToast();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedApt, setSelectedApt] = useState(null);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await appointmentsService.list({ search, status: statusFilter });
      setAppointments(res.data || []);
    } catch (err) {
      addToast('Failed to load appointments', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [search, statusFilter]);

  const handleUpdateStatus = async (id, status) => {
    try {
      await appointmentsService.updateStatus(id, status);
      addToast(`Appointment transitioned to ${status}`, 'success');
      fetchAppointments();
      if (selectedApt) setSelectedApt(null);
    } catch (err) {
      addToast('Failed to update status', 'error');
    }
  };

  const columns = [
    {
      key: 'patientName',
      header: 'Patient Name',
      sortable: true,
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.patientName}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.reason?.substring(0, 30)}...</div>
        </div>
      ),
    },
    {
      key: 'doctorName',
      header: 'Doctor & Dept',
      render: (row) => (
        <div>
          <div style={{ fontWeight: 500, color: 'var(--primary-700)' }}>{row.doctorName}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.departmentName}</div>
        </div>
      ),
    },
    {
      key: 'appointmentDate',
      header: 'Schedule',
      render: (row) => (
        <div>
          <div style={{ fontWeight: 500 }}>{formatDate(row.appointmentDate)}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.slot}</div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'State Action',
      headerStyle: { textAlign: 'right' },
      cellStyle: { textAlign: 'right' },
      render: (row) => (
        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setSelectedApt(row)}>
            <Eye size={14} />
          </Button>
          {row.status === 'pending' && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleUpdateStatus(row._id, 'confirmed')}
            >
              <Check size={13} style={{ marginRight: '2px' }} /> Confirm
            </Button>
          )}
          {row.status === 'confirmed' && (
            <Button
              variant="secondary"
              size="sm"
              style={{ color: 'var(--success-600)' }}
              onClick={() => handleUpdateStatus(row._id, 'completed')}
            >
              <CheckCircle2 size={13} style={{ marginRight: '2px' }} /> Complete
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <SectionHeader
        badge="OPD Desk"
        title="Appointment Desk & Triage"
        subtitle="Manage the clinical check-in queue, confirm requested slots, and log completed consultations."
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search patient, doctor, or department..."
        filterOptions={[
          {
            key: 'status',
            label: 'All Statuses',
            options: [
              { value: 'pending', label: 'Pending' },
              { value: 'confirmed', label: 'Confirmed' },
              { value: 'completed', label: 'Completed' },
              { value: 'cancelled', label: 'Cancelled' },
            ],
          },
        ]}
        filters={{ status: statusFilter }}
        onFilterChange={(k, v) => setStatusFilter(v)}
      />

      <Table columns={columns} data={appointments} loading={loading} />

      {/* Modal */}
      <Modal
        isOpen={Boolean(selectedApt)}
        onClose={() => setSelectedApt(null)}
        title="Appointment Verification"
      >
        {selectedApt && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>{selectedApt.patientName}</h3>
              <StatusBadge status={selectedApt.status} />
            </div>

            <div style={{ padding: '1rem', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', fontSize: '0.875rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Attending Doctor:</span>
                <div style={{ fontWeight: 600 }}>{selectedApt.doctorName}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Department:</span>
                <div style={{ fontWeight: 600 }}>{selectedApt.departmentName}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Date:</span>
                <div style={{ fontWeight: 600 }}>{formatDate(selectedApt.appointmentDate)}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Slot:</span>
                <div style={{ fontWeight: 600 }}>{selectedApt.slot}</div>
              </div>
            </div>

            <div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Symptoms / Visit Notes:</span>
              <p style={{ margin: '4px 0 0', color: 'var(--text-primary)', fontSize: '0.9rem' }}>{selectedApt.reason || 'None specified.'}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
              {selectedApt.status === 'pending' && (
                <Button variant="primary" size="sm" onClick={() => handleUpdateStatus(selectedApt._id, 'confirmed')}>
                  Confirm Booking
                </Button>
              )}
              {selectedApt.status === 'confirmed' && (
                <Button variant="primary" size="sm" onClick={() => handleUpdateStatus(selectedApt._id, 'completed')}>
                  Mark Consultation Complete
                </Button>
              )}
              <Button variant="secondary" size="sm" onClick={() => setSelectedApt(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AppointmentDesk;

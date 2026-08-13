import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, XCircle, Clock, Check, Eye } from 'lucide-react';
import { appointmentsService } from '../../api/appointments.service';
import useToast from '../../hooks/useToast';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/shared/StatusBadge';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import Modal from '../../components/ui/Modal';
import { formatDate } from '../../utils/formatters';

export const AppointmentManagement = () => {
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
      addToast('Failed to load appointments list', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [search, statusFilter]);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await appointmentsService.updateStatus(id, newStatus);
      addToast(`Appointment status updated to ${newStatus}`, 'success');
      fetchAppointments();
      if (selectedApt) setSelectedApt(null);
    } catch (err) {
      addToast('Failed to update status', 'error');
    }
  };

  const columns = [
    {
      key: 'patientName',
      header: 'Patient Details',
      sortable: true,
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.patientName}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.reason?.substring(0, 35)}...</div>
        </div>
      ),
    },
    {
      key: 'doctorName',
      header: 'Assigned Physician',
      render: (row) => (
        <div>
          <div style={{ fontWeight: 500, color: 'var(--primary-700)' }}>{row.doctorName}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.departmentName}</div>
        </div>
      ),
    },
    {
      key: 'appointmentDate',
      header: 'Date & Slot',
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
      header: 'Master Override',
      headerStyle: { textAlign: 'right' },
      cellStyle: { textAlign: 'right' },
      render: (row) => (
        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setSelectedApt(row)}>
            <Eye size={14} />
          </Button>
          {row.status === 'pending' && (
            <Button
              variant="secondary"
              size="sm"
              style={{ color: 'var(--primary-600)' }}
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
          {row.status !== 'cancelled' && row.status !== 'completed' && (
            <Button
              variant="ghost"
              size="sm"
              style={{ color: 'var(--danger-600)' }}
              onClick={() => handleUpdateStatus(row._id, 'cancelled')}
            >
              <XCircle size={14} />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <SectionHeader
        badge="Clinical Scheduling"
        title="Global Appointments Oversight"
        subtitle="Review hospital-wide bookings, enforce state machine transitions, and resolve scheduling conflicts."
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search by patient, physician, or department..."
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

      {/* Appointment Detail Modal */}
      <Modal
        isOpen={Boolean(selectedApt)}
        onClose={() => setSelectedApt(null)}
        title="Appointment Summary"
      >
        {selectedApt && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{selectedApt.patientName}</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>ID: {selectedApt._id}</span>
              </div>
              <StatusBadge status={selectedApt.status} />
            </div>

            <div style={{ padding: '1rem', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', fontSize: '0.875rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Doctor:</span>
                <div style={{ fontWeight: 600 }}>{selectedApt.doctorName}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Department:</span>
                <div style={{ fontWeight: 600 }}>{selectedApt.departmentName}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Scheduled Date:</span>
                <div style={{ fontWeight: 600 }}>{formatDate(selectedApt.appointmentDate)}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Time Slot:</span>
                <div style={{ fontWeight: 600 }}>{selectedApt.slot}</div>
              </div>
            </div>

            <div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Chief Complaint / Symptoms:</span>
              <p style={{ marginTop: '4px', color: 'var(--text-primary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                {selectedApt.reason || 'None specified.'}
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
              {selectedApt.status === 'pending' && (
                <Button variant="primary" size="sm" onClick={() => handleUpdateStatus(selectedApt._id, 'confirmed')}>
                  Confirm Appointment
                </Button>
              )}
              {selectedApt.status === 'confirmed' && (
                <Button variant="primary" size="sm" onClick={() => handleUpdateStatus(selectedApt._id, 'completed')}>
                  Mark as Completed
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

export default AppointmentManagement;

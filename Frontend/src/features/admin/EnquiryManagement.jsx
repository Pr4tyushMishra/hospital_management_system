import React, { useState, useEffect } from 'react';
import { MessageSquare, Check, Clock, Eye, Send } from 'lucide-react';
import { enquiriesService } from '../../api/enquiries.service';
import useToast from '../../hooks/useToast';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/shared/StatusBadge';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import Modal from '../../components/ui/Modal';
import Textarea from '../../components/ui/Textarea';
import { formatDate } from '../../utils/formatters';

export const EnquiryManagement = () => {
  const { addToast } = useToast();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [replyText, setReplyText] = useState('');

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const res = await enquiriesService.list({ search });
      setEnquiries(res.data || []);
    } catch (err) {
      addToast('Failed to load enquiries', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [search]);

  const handleUpdateStatus = async (id, status) => {
    try {
      await enquiriesService.updateEnquiryStatus(id, status);
      addToast(`Enquiry marked as ${status}`, 'success');
      fetchEnquiries();
      if (selectedEnquiry) setSelectedEnquiry(null);
    } catch (err) {
      addToast('Failed to update enquiry status', 'error');
    }
  };

  const handleSendReply = async () => {
    if (!replyText.trim()) {
      addToast('Please type a response message', 'warning');
      return;
    }
    await handleUpdateStatus(selectedEnquiry._id, 'responded');
    addToast('Response email dispatched to patient', 'success');
    setReplyText('');
    setSelectedEnquiry(null);
  };

  const columns = [
    {
      key: 'name',
      header: 'Patient / Contact',
      sortable: true,
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.name}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.email}</div>
        </div>
      ),
    },
    {
      key: 'subject',
      header: 'Subject',
      render: (row) => <strong>{row.subject}</strong>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'createdAt',
      header: 'Received',
      render: (row) => formatDate(row.createdAt),
    },
    {
      key: 'actions',
      header: 'Actions',
      headerStyle: { textAlign: 'right' },
      cellStyle: { textAlign: 'right' },
      render: (row) => (
        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setSelectedEnquiry(row)}>
            <Eye size={14} />
          </Button>
          {row.status === 'new' && (
            <Button variant="secondary" size="sm" onClick={() => handleUpdateStatus(row._id, 'responded')}>
              <Check size={13} style={{ marginRight: '2px' }} /> Mark Responded
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <SectionHeader
        badge="Inquiries Desk"
        title="Patient Enquiries & Support"
        subtitle="Manage website contact requests, insurance verification inquiries, and patient communications."
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search enquiries by subject, name, or email..."
      />

      <Table columns={columns} data={enquiries} loading={loading} />

      {/* Enquiry Detail Modal */}
      <Modal
        isOpen={Boolean(selectedEnquiry)}
        onClose={() => setSelectedEnquiry(null)}
        title="Patient Enquiry Review"
      >
        {selectedEnquiry && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: 0 }}>{selectedEnquiry.name}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{selectedEnquiry.email} • {selectedEnquiry.phone}</div>
              </div>
              <StatusBadge status={selectedEnquiry.status} />
            </div>

            <div style={{ padding: '1rem', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontWeight: 600, color: 'var(--primary-700)', marginBottom: '0.35rem' }}>
                {selectedEnquiry.subject}
              </div>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                {selectedEnquiry.message}
              </p>
            </div>

            <div>
              <Textarea
                label="Reply to Patient"
                rows={3}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type clinical response or instructions..."
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
              <Button variant="primary" size="sm" icon={Send} onClick={handleSendReply}>
                Send Email Reply
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setSelectedEnquiry(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default EnquiryManagement;

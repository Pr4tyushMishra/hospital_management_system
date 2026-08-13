import React, { useState, useEffect } from 'react';
import { ScrollText, Shield, Eye, Clock, User } from 'lucide-react';
import { auditLogsService } from '../../api/audit.service';
import useToast from '../../hooks/useToast';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import { formatDateTime } from '../../utils/formatters';

export const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await auditLogsService.list({ search });
      setLogs(res.data || []);
    } catch (err) {
      console.warn('Failed to load audit logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [search]);

  const columns = [
    {
      key: 'action',
      header: 'Action Taken',
      sortable: true,
      render: (row) => <strong style={{ color: 'var(--primary-700)' }}>{row.action}</strong>,
    },
    {
      key: 'actorId',
      header: 'Actor & Role',
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600 }}>{row.actorId}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Role: {row.actorRole}</div>
        </div>
      ),
    },
    {
      key: 'module',
      header: 'Target Module',
      render: (row) => <Badge variant="confirmed">{row.module}</Badge>,
    },
    {
      key: 'ip',
      header: 'IP Origin',
      render: (row) => <span style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{row.ip || '127.0.0.1'}</span>,
    },
    {
      key: 'createdAt',
      header: 'Timestamp',
      render: (row) => formatDateTime(row.createdAt),
    },
    {
      key: 'actions',
      header: 'Details',
      headerStyle: { textAlign: 'right' },
      cellStyle: { textAlign: 'right' },
      render: (row) => (
        <Button variant="ghost" size="sm" onClick={() => setSelectedLog(row)}>
          <Eye size={14} />
        </Button>
      ),
    },
  ];

  return (
    <div>
      <SectionHeader
        badge="Security & Compliance"
        title="Audit & Activity Logs"
        subtitle="Immutable security trail logging all administrative actions, permission mutations, and status overrides."
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search audit actions, actors, or modules..."
      />

      <Table columns={columns} data={logs} loading={loading} />

      {/* Log Detail Modal */}
      <Modal
        isOpen={Boolean(selectedLog)}
        onClose={() => setSelectedLog(null)}
        title="Security Audit Inspector"
      >
        {selectedLog && (
          <div>
            <div style={{ padding: '1rem', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', fontSize: '0.875rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Action:</span>
                  <div style={{ fontWeight: 700, color: 'var(--primary-700)' }}>{selectedLog.action}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Module:</span>
                  <div style={{ fontWeight: 600 }}>{selectedLog.module}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Actor:</span>
                  <div style={{ fontWeight: 600 }}>{selectedLog.actorId}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>IP Address:</span>
                  <div style={{ fontFamily: 'monospace' }}>{selectedLog.ip || '127.0.0.1'}</div>
                </div>
              </div>
            </div>

            <h4 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Action Metadata</h4>
            <pre
              style={{
                backgroundColor: '#0f172a',
                color: '#38bdf8',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.8rem',
                overflowX: 'auto',
              }}
            >
              {JSON.stringify(selectedLog.metadata || {}, null, 2)}
            </pre>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AuditLogs;

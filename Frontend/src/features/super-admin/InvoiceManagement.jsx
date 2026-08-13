import React, { useState, useEffect } from 'react';
import { CreditCard, DollarSign, CheckCircle2, Eye, Printer } from 'lucide-react';
import { invoicesService } from '../../api/invoices.service';
import useToast from '../../hooks/useToast';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/shared/StatusBadge';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import Modal from '../../components/ui/Modal';
import { formatCurrency, formatDate } from '../../utils/formatters';

export const InvoiceManagement = () => {
  const { addToast } = useToast();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const fetchInvoices = async () => {
    setLoading(true);
    try {
      const res = await invoicesService.list({ search, paymentStatus: paymentFilter });
      setInvoices(res.data || []);
    } catch (err) {
      addToast('Failed to load invoices', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, [search, paymentFilter]);

  const handleMarkPaid = async (inv) => {
    try {
      await invoicesService.markAsPaid(inv._id);
      addToast(`Invoice ${inv.invoiceNumber} marked as paid`, 'success');
      fetchInvoices();
      if (selectedInvoice) setSelectedInvoice(null);
    } catch (err) {
      addToast('Failed to update payment status', 'error');
    }
  };

  const columns = [
    {
      key: 'invoiceNumber',
      header: 'Invoice #',
      sortable: true,
      render: (row) => <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.invoiceNumber}</span>,
    },
    {
      key: 'patientName',
      header: 'Patient Name',
      sortable: true,
      render: (row) => row.patientName,
    },
    {
      key: 'total',
      header: 'Total Amount',
      render: (row) => <strong style={{ color: 'var(--text-primary)' }}>{formatCurrency(row.total)}</strong>,
    },
    {
      key: 'paymentStatus',
      header: 'Payment Status',
      render: (row) => <StatusBadge status={row.paymentStatus} />,
    },
    {
      key: 'createdAt',
      header: 'Billed Date',
      render: (row) => formatDate(row.createdAt),
    },
    {
      key: 'actions',
      header: 'Actions',
      headerStyle: { textAlign: 'right' },
      cellStyle: { textAlign: 'right' },
      render: (row) => (
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setSelectedInvoice(row)}>
            <Eye size={14} />
          </Button>
          {row.paymentStatus !== 'paid' && (
            <Button variant="secondary" size="sm" onClick={() => handleMarkPaid(row)}>
              <CheckCircle2 size={13} style={{ marginRight: '2px' }} /> Mark Paid
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <SectionHeader
        badge="Hospital Finance"
        title="Billing & Invoices Ledger"
        subtitle="Track patient billing accounts, record payment settlements, and audit revenue transactions."
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search invoice number or patient..."
        filterOptions={[
          {
            key: 'paymentStatus',
            label: 'All Payments',
            options: [
              { value: 'paid', label: 'Paid' },
              { value: 'unpaid', label: 'Unpaid' },
              { value: 'partial', label: 'Partial' },
            ],
          },
        ]}
        filters={{ paymentStatus: paymentFilter }}
        onFilterChange={(k, v) => setPaymentFilter(v)}
      />

      <Table columns={columns} data={invoices} loading={loading} />

      {/* Invoice Modal */}
      <Modal
        isOpen={Boolean(selectedInvoice)}
        onClose={() => setSelectedInvoice(null)}
        title={`Invoice ${selectedInvoice?.invoiceNumber}`}
        footer={
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            <Button variant="secondary" icon={Printer} onClick={() => window.print()}>
              Print Statement
            </Button>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {selectedInvoice?.paymentStatus !== 'paid' && (
                <Button variant="primary" onClick={() => handleMarkPaid(selectedInvoice)}>
                  Confirm Payment
                </Button>
              )}
              <Button variant="ghost" onClick={() => setSelectedInvoice(null)}>
                Close
              </Button>
            </div>
          </div>
        }
      >
        {selectedInvoice && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div>
                <h4 style={{ margin: 0 }}>{selectedInvoice.patientName}</h4>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Date: {formatDate(selectedInvoice.createdAt)}</div>
              </div>
              <StatusBadge status={selectedInvoice.paymentStatus} />
            </div>

            <div className="table-container" style={{ marginBottom: '1rem' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Item Description</th>
                    <th style={{ textAlign: 'right' }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedInvoice.items?.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.description}</td>
                      <td style={{ textAlign: 'right', fontWeight: 600 }}>{formatCurrency(item.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', alignItems: 'flex-end', fontSize: '0.875rem' }}>
              <div>Subtotal: {formatCurrency(selectedInvoice.subtotal)}</div>
              <div>Tax: {formatCurrency(selectedInvoice.tax)}</div>
              <div>Discount: -{formatCurrency(selectedInvoice.discount)}</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-700)', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem', marginTop: '0.25rem' }}>
                Total: {formatCurrency(selectedInvoice.total)}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default InvoiceManagement;

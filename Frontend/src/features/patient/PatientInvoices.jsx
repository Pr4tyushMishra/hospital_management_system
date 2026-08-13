import React, { useState, useEffect } from 'react';
import { CreditCard, DollarSign, Eye, Printer, CheckCircle } from 'lucide-react';
import { invoicesService } from '../../api/invoices.service';
import useToast from '../../hooks/useToast';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/shared/StatusBadge';
import SectionHeader from '../../components/shared/SectionHeader';
import Modal from '../../components/ui/Modal';
import { formatCurrency, formatDate } from '../../utils/formatters';

export const PatientInvoices = () => {
  const { addToast } = useToast();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [paying, setPaying] = useState(false);

  const fetchInvoices = async () => {
    setLoading(true);
    try {
      const res = await invoicesService.getMyInvoices();
      setInvoices(res.data || []);
    } catch (err) {
      addToast('Failed to load invoices', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const handlePayNow = async (invoiceId) => {
    setPaying(true);
    try {
      await invoicesService.markAsPaid(invoiceId);
      addToast('Payment processed successfully. Receipt generated.', 'success');
      fetchInvoices();
      if (selectedInvoice) setSelectedInvoice(null);
    } catch (err) {
      addToast('Payment failed. Please retry.', 'error');
    } finally {
      setPaying(false);
    }
  };

  const columns = [
    {
      key: 'invoiceNumber',
      header: 'Invoice #',
      sortable: true,
      render: (row) => <span style={{ fontWeight: 600 }}>{row.invoiceNumber}</span>,
    },
    {
      key: 'total',
      header: 'Total Amount',
      render: (row) => <strong>{formatCurrency(row.total)}</strong>,
    },
    {
      key: 'paymentStatus',
      header: 'Status',
      render: (row) => <StatusBadge status={row.paymentStatus} />,
    },
    {
      key: 'createdAt',
      header: 'Billing Date',
      render: (row) => formatDate(row.createdAt),
    },
    {
      key: 'actions',
      header: 'Actions',
      headerStyle: { textAlign: 'right' },
      cellStyle: { textAlign: 'right' },
      render: (row) => (
        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setSelectedInvoice(row)}>
            <Eye size={14} /> Receipt
          </Button>
          {row.paymentStatus !== 'paid' && (
            <Button variant="primary" size="sm" onClick={() => handlePayNow(row._id)}>
              Pay Now
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <SectionHeader
        badge="Financial Statements"
        title="My Medical Invoices & Billing"
        subtitle="Review treatment itemization, download payment receipts, and settle outstanding balances."
      />

      <Table columns={columns} data={invoices} loading={loading} />

      {/* Printable Receipt Modal */}
      <Modal
        isOpen={Boolean(selectedInvoice)}
        onClose={() => setSelectedInvoice(null)}
        title={`Medical Invoice: ${selectedInvoice?.invoiceNumber}`}
        footer={
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            <Button variant="secondary" icon={Printer} onClick={() => window.print()}>
              Print Statement
            </Button>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {selectedInvoice?.paymentStatus !== 'paid' && (
                <Button variant="primary" loading={paying} onClick={() => handlePayNow(selectedInvoice._id)}>
                  Settle Balance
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
                <h4 style={{ margin: 0 }}>CarePulse Hospital Medical Center</h4>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Date: {formatDate(selectedInvoice.createdAt)}</div>
              </div>
              <StatusBadge status={selectedInvoice.paymentStatus} />
            </div>

            <div className="table-container" style={{ marginBottom: '1rem' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Service Description</th>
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
              <div>Hospital Surcharge & Tax: {formatCurrency(selectedInvoice.tax)}</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary-700)', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem', marginTop: '0.25rem' }}>
                Total Due: {formatCurrency(selectedInvoice.total)}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default PatientInvoices;

import React, { useState, useEffect } from 'react';
import { CreditCard, Plus, CheckCircle2, Eye, Printer, FileText } from 'lucide-react';
import { invoicesService } from '../../api/invoices.service';
import { patientsService } from '../../api/patients.service';
import useToast from '../../hooks/useToast';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/shared/StatusBadge';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { formatCurrency, formatDate } from '../../utils/formatters';

export const BillingDesk = () => {
  const { addToast } = useToast();
  const [invoices, setInvoices] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [createModal, setCreateModal] = useState(false);

  const [formData, setFormData] = useState({
    patientId: '',
    description: 'Specialist Consultation & Labs',
    amount: 150,
    paymentMethod: 'Credit Card',
    paymentStatus: 'unpaid',
  });

  const fetchBilling = async () => {
    setLoading(true);
    try {
      const [invRes, patRes] = await Promise.all([
        invoicesService.list({ search }),
        patientsService.list(),
      ]);
      setInvoices(invRes.data || []);
      setPatients(patRes.data || []);
    } catch (err) {
      addToast('Failed to load billing ledger', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBilling();
  }, [search]);

  const handleCreateInvoice = async (e) => {
    e.preventDefault();
    try {
      const targetPatient = patients.find((p) => p._id === formData.patientId);
      const subtotal = Number(formData.amount);
      const tax = Number((subtotal * 0.08).toFixed(2));
      const total = subtotal + tax;

      const payload = {
        patientId: formData.patientId,
        patientName: targetPatient?.name || 'Patient',
        items: [{ description: formData.description, amount: subtotal }],
        subtotal,
        tax,
        discount: 0,
        total,
        paymentStatus: formData.paymentStatus,
        paymentMethod: formData.paymentMethod,
      };

      await invoicesService.create(payload);
      addToast('Invoice generated successfully', 'success');
      setCreateModal(false);
      fetchBilling();
    } catch (err) {
      addToast('Failed to create invoice', 'error');
    }
  };

  const handleMarkPaid = async (inv) => {
    try {
      await invoicesService.markAsPaid(inv._id);
      addToast(`Invoice ${inv.invoiceNumber} marked as paid`, 'success');
      fetchBilling();
      if (selectedInvoice) setSelectedInvoice(null);
    } catch (err) {
      addToast('Failed to update payment', 'error');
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
      key: 'patientName',
      header: 'Patient Name',
      render: (row) => row.patientName,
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
      header: 'Date',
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
            <Eye size={14} />
          </Button>
          {row.paymentStatus !== 'paid' && (
            <Button variant="secondary" size="sm" onClick={() => handleMarkPaid(row)}>
              <CheckCircle2 size={13} style={{ marginRight: '2px' }} /> Settle
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <SectionHeader
        badge="Invoicing"
        title="Hospital Billing & Cashier Desk"
        subtitle="Generate patient invoices, calculate taxes, and record settlements."
        action={
          <Button variant="primary" icon={Plus} onClick={() => setCreateModal(true)}>
            Generate Invoice
          </Button>
        }
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search invoices by patient or number..."
      />

      <Table columns={columns} data={invoices} loading={loading} />

      {/* Generate Invoice Modal */}
      <Modal
        isOpen={createModal}
        onClose={() => setCreateModal(false)}
        title="Generate Patient Invoice"
      >
        <form onSubmit={handleCreateInvoice}>
          <Select
            label="Select Patient"
            required
            value={formData.patientId}
            onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
            options={patients.map((p) => ({ value: p._id, label: `${p.name} (${p.patientId})` }))}
          />
          <Input
            label="Service / Consultation Description"
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <Input
            label="Base Amount ($ USD)"
            type="number"
            required
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
          />
          <Select
            label="Initial Payment Status"
            value={formData.paymentStatus}
            onChange={(e) => setFormData({ ...formData, paymentStatus: e.target.value })}
            options={[
              { value: 'unpaid', label: 'Unpaid / Pending' },
              { value: 'paid', label: 'Paid in Full' },
            ]}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
            <Button variant="secondary" onClick={() => setCreateModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Generate & Record
            </Button>
          </div>
        </form>
      </Modal>

      {/* Invoice View Modal */}
      <Modal
        isOpen={Boolean(selectedInvoice)}
        onClose={() => setSelectedInvoice(null)}
        title={`Invoice ${selectedInvoice?.invoiceNumber}`}
        footer={
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            <Button variant="secondary" icon={Printer} onClick={() => window.print()}>
              Print Receipt
            </Button>
            <Button variant="ghost" onClick={() => setSelectedInvoice(null)}>
              Close
            </Button>
          </div>
        }
      >
        {selectedInvoice && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div>
                <h4 style={{ margin: 0 }}>{selectedInvoice.patientName}</h4>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Date: {formatDate(selectedInvoice.createdAt)}</span>
              </div>
              <StatusBadge status={selectedInvoice.paymentStatus} />
            </div>

            <div className="table-container" style={{ marginBottom: '1rem' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Item</th>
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', alignItems: 'flex-end', fontSize: '0.875rem' }}>
              <div>Subtotal: {formatCurrency(selectedInvoice.subtotal)}</div>
              <div>Tax: {formatCurrency(selectedInvoice.tax)}</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-700)', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.4rem', marginTop: '0.25rem' }}>
                Total: {formatCurrency(selectedInvoice.total)}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default BillingDesk;

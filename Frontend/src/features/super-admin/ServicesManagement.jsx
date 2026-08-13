import React, { useState, useEffect } from 'react';
import { Activity, Plus, Edit2, Trash2 } from 'lucide-react';
import { servicesService } from '../../api/services.service';
import useToast from '../../hooks/useToast';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import { formatCurrency } from '../../utils/formatters';

export const ServicesManagement = () => {
  const { addToast } = useToast();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 100,
    status: 'active',
  });

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await servicesService.list({ search });
      setServices(res.data || []);
    } catch (err) {
      addToast('Failed to load services', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, [search]);

  const handleOpenCreate = () => {
    setEditingService(null);
    setFormData({ name: '', description: '', price: 100, status: 'active' });
    setModalOpen(true);
  };

  const handleOpenEdit = (srv) => {
    setEditingService(srv);
    setFormData({
      name: srv.name,
      description: srv.description,
      price: srv.price,
      status: srv.status || 'active',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingService) {
        await servicesService.update(editingService._id, formData);
        addToast('Service updated', 'success');
      } else {
        await servicesService.create(formData);
        addToast('Service created', 'success');
      }
      setModalOpen(false);
      fetchServices();
    } catch (err) {
      addToast('Operation failed', 'error');
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    try {
      await servicesService.delete(confirmDelete._id);
      addToast('Service deleted', 'info');
      setConfirmDelete(null);
      fetchServices();
    } catch (err) {
      addToast('Failed to delete service', 'error');
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Clinical Service / Test',
      sortable: true,
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.name}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.description?.substring(0, 50)}...</div>
        </div>
      ),
    },
    {
      key: 'price',
      header: 'Tariff Price',
      sortable: true,
      render: (row) => <strong>{formatCurrency(row.price)}</strong>,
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
        badge="Tariff Catalog"
        title="Services & Pricing Master"
        subtitle="Manage diagnostic investigations, laboratory fees, and hospital procedures."
        action={
          <Button variant="primary" icon={Plus} onClick={handleOpenCreate}>
            Add Service
          </Button>
        }
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search diagnostic services or scans..."
      />

      <Table columns={columns} data={services} loading={loading} />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingService ? 'Edit Clinical Service' : 'Add Clinical Service'}
      >
        <form onSubmit={handleSave}>
          <Input
            label="Service / Procedure Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. MRI Brain Scan"
          />
          <Input
            label="Tariff Price ($ USD)"
            type="number"
            required
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
          />
          <Textarea
            label="Description & Scope"
            required
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Detailed description..."
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingService ? 'Save Changes' : 'Create Service'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(confirmDelete)}
        onClose={() => setConfirmDelete(null)}
        onConfirm={handleDelete}
        title="Delete Service"
        message={`Are you sure you want to remove ${confirmDelete?.name}?`}
      />
    </div>
  );
};

export default ServicesManagement;

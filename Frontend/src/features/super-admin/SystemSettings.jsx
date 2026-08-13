import React, { useState, useEffect } from 'react';
import { Settings, Save, Building, Phone, Mail, DollarSign } from 'lucide-react';
import { settingsService } from '../../api/reports.service';
import useToast from '../../hooks/useToast';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import SectionHeader from '../../components/shared/SectionHeader';

export const SystemSettings = () => {
  const { addToast } = useToast();
  const [settings, setSettings] = useState({
    hospitalName: '',
    tagline: '',
    emergencyPhone: '',
    generalPhone: '',
    email: '',
    address: '',
    taxRatePercent: 8,
    cancellationCutoffHours: 4,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsService.getSettings().then((res) => {
      if (res?.data) setSettings(res.data);
    });
  }, []);

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await settingsService.updateSettings(settings);
      addToast('System settings saved successfully.', 'success');
    } catch (err) {
      addToast('Failed to save settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px' }}>
      <SectionHeader
        badge="System Configuration"
        title="Hospital System Settings"
        subtitle="Configure hospital branding, emergency contact routing, tax rates, and clinical policies."
      />

      <Card className="card-elevated">
        <form onSubmit={handleSave}>
          <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <Building size={20} color="var(--primary-600)" /> Hospital Identity & Branding
          </h3>
          <div className="grid grid-cols-1 sm-grid-cols-2 gap-4" style={{ marginBottom: '1.5rem' }}>
            <Input
              label="Hospital Legal Name"
              name="hospitalName"
              value={settings.hospitalName}
              onChange={handleChange}
            />
            <Input
              label="Hospital Tagline"
              name="tagline"
              value={settings.tagline}
              onChange={handleChange}
            />
          </div>

          <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <Phone size={20} color="var(--primary-600)" /> Communications & Emergency Routing
          </h3>
          <div className="grid grid-cols-1 sm-grid-cols-3 gap-4" style={{ marginBottom: '1.5rem' }}>
            <Input
              label="Emergency 24x7 Hotline"
              name="emergencyPhone"
              value={settings.emergencyPhone}
              onChange={handleChange}
            />
            <Input
              label="General Enquiry Phone"
              name="generalPhone"
              value={settings.generalPhone}
              onChange={handleChange}
            />
            <Input
              label="Official Contact Email"
              name="email"
              type="email"
              value={settings.email}
              onChange={handleChange}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <Input
              label="Campus Street Address"
              name="address"
              value={settings.address}
              onChange={handleChange}
            />
          </div>

          <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <DollarSign size={20} color="var(--primary-600)" /> Operational & Billing Rules
          </h3>
          <div className="grid grid-cols-1 sm-grid-cols-2 gap-4" style={{ marginBottom: '2rem' }}>
            <Input
              label="Tax Rate Percentage (%)"
              type="number"
              name="taxRatePercent"
              value={settings.taxRatePercent}
              onChange={handleChange}
            />
            <Input
              label="Appointment Cancellation Cutoff (Hours)"
              type="number"
              name="cancellationCutoffHours"
              value={settings.cancellationCutoffHours}
              onChange={handleChange}
              helperText="Minimum hours notice required for patient self-cancellation"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
            <Button type="submit" variant="primary" loading={saving} icon={Save}>
              Save Hospital Configuration
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default SystemSettings;

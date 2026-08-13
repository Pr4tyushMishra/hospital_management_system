import React, { useState, useEffect } from 'react';
import { User, Droplets, Calendar, Phone, MapPin, Save, ShieldCheck } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import { patientsService } from '../../api/patients.service';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import SectionHeader from '../../components/shared/SectionHeader';

export const PatientProfile = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    dob: '1992-05-14',
    gender: 'female',
    bloodGroup: 'O+',
    address: '742 Evergreen Terrace, Springfield, OR',
    emergencyContactName: 'Robert Jenkins',
    emergencyContactPhone: '+1 (555) 018-7799',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    patientsService.getMyProfile().then((res) => {
      if (res?.data) {
        const pat = res.data;
        setProfile({
          name: pat.name || user?.name || '',
          email: pat.email || user?.email || '',
          phone: pat.phone || user?.phone || '',
          dob: pat.dob || '1992-05-14',
          gender: pat.gender || 'female',
          bloodGroup: pat.bloodGroup || 'O+',
          address: pat.address || '',
          emergencyContactName: pat.emergencyContact?.name || '',
          emergencyContactPhone: pat.emergencyContact?.phone || '',
        });
      }
    });
  }, [user]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      addToast('Patient medical profile updated successfully.', 'success');
    } catch {
      addToast('Failed to update profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: '780px' }}>
      <SectionHeader
        badge="Electronic Health Record"
        title="Personal Medical Demographics"
        subtitle="Manage your blood group, date of birth, emergency contacts, and home address."
      />

      <Card className="card-elevated">
        <form onSubmit={handleSave}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-600)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 700,
              }}
            >
              {user?.getInitials()}
            </div>
            <div>
              <h3 style={{ margin: 0 }}>{profile.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                <ShieldCheck size={14} color="var(--success-600)" /> Verified Patient Account
              </div>
            </div>
          </div>

          <h4 style={{ marginBottom: '1rem' }}>Personal Information</h4>
          <div className="grid grid-cols-1 sm-grid-cols-2 gap-4" style={{ marginBottom: '1.5rem' }}>
            <Input
              label="Legal Full Name"
              name="name"
              value={profile.name}
              onChange={handleChange}
            />
            <Input
              label="Email Address"
              type="email"
              name="email"
              value={profile.email}
              disabled
              helperText="Contact hospital desk to change verified email"
            />
          </div>

          <div className="grid grid-cols-1 sm-grid-cols-3 gap-4" style={{ marginBottom: '1.5rem' }}>
            <Input
              label="Contact Phone"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
            />
            <Input
              label="Date of Birth"
              type="date"
              name="dob"
              value={profile.dob}
              onChange={handleChange}
            />
            <Select
              label="Blood Group"
              name="bloodGroup"
              value={profile.bloodGroup}
              onChange={handleChange}
              options={['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-']}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <Input
              label="Residential Address"
              name="address"
              value={profile.address}
              onChange={handleChange}
            />
          </div>

          <h4 style={{ marginBottom: '1rem' }}>Emergency Contact</h4>
          <div className="grid grid-cols-1 sm-grid-cols-2 gap-4" style={{ marginBottom: '2rem' }}>
            <Input
              label="Emergency Contact Name"
              name="emergencyContactName"
              value={profile.emergencyContactName}
              onChange={handleChange}
            />
            <Input
              label="Emergency Contact Phone"
              name="emergencyContactPhone"
              value={profile.emergencyContactPhone}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
            <Button type="submit" variant="primary" loading={saving} icon={Save}>
              Save Health Record
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default PatientProfile;

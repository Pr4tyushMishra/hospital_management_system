import React, { useState, useEffect } from 'react';
import { Stethoscope, Calendar, Clock, Search } from 'lucide-react';
import { doctorsService } from '../../api/doctors.service';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';

export const DoctorSchedule = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    doctorsService.list({ search }).then((res) => {
      setDoctors(res.data || []);
      setLoading(false);
    });
  }, [search]);

  return (
    <div>
      <SectionHeader
        badge="Physician Rosters"
        title="Doctor Schedules & Availability"
        subtitle="Review clinical shifts, outpatient consultation timings, and physician day-wise slots."
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search physician schedule..."
      />

      <div className="grid grid-cols-1 md-grid-cols-2 gap-6">
        {doctors.map((doc) => (
          <Card key={doc._id} className="card-elevated">
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
              <img
                src={doc.avatar}
                alt=""
                style={{ width: '56px', height: '56px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
              />
              <div>
                <h3 style={{ fontSize: '1.15rem', margin: 0 }}>{doc.name}</h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--primary-600)', fontWeight: 600 }}>
                  {doc.departmentName} • {doc.specialization}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Fee: ${doc.consultationFee}
                </div>
              </div>
            </div>

            <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
              Weekly Outpatient Shifts:
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {doc.availability?.map((avail, aIdx) => (
                <div
                  key={aIdx}
                  style={{
                    padding: '0.5rem 0.75rem',
                    backgroundColor: 'var(--bg-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.825rem',
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{avail.day}</span>
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    {avail.slots?.map((slot, sIdx) => (
                      <span
                        key={sIdx}
                        style={{
                          padding: '0.15rem 0.45rem',
                          backgroundColor: '#ffffff',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border-subtle)',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          color: 'var(--primary-700)',
                        }}
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DoctorSchedule;

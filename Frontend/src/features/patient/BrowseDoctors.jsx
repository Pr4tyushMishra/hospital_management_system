import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Star, Calendar } from 'lucide-react';
import { doctorsService } from '../../api/doctors.service';
import { departmentsService } from '../../api/departments.service';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import SectionHeader from '../../components/shared/SectionHeader';
import Skeleton from '../../components/ui/Skeleton';

export const BrowseDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');

  useEffect(() => {
    departmentsService.list().then((res) => setDepartments(res.data || []));
  }, []);

  useEffect(() => {
    setLoading(true);
    doctorsService
      .list({ search, departmentId: deptFilter })
      .then((res) => {
        setDoctors(res.data || []);
      })
      .finally(() => setLoading(false));
  }, [search, deptFilter]);

  return (
    <div>
      <SectionHeader
        badge="Physician Directory"
        title="Find a Doctor & Book Consultation"
        subtitle="Search specialists across all clinical departments and reserve open outpatient slots."
      />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search by physician name or specialty..."
        filterOptions={[
          {
            key: 'department',
            label: 'All Specialties',
            options: departments.map((d) => ({ value: d._id, label: d.name })),
          },
        ]}
        filters={{ department: deptFilter }}
        onFilterChange={(k, v) => setDeptFilter(v)}
      />

      {loading ? (
        <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6">
          <Skeleton type="card" />
          <Skeleton type="card" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <Card key={doc._id} className="card-elevated" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <img
                  src={doc.avatar}
                  alt=""
                  style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-lg)', objectFit: 'cover' }}
                />
                <div>
                  <h3 style={{ fontSize: '1.15rem', margin: 0 }}>{doc.name}</h3>
                  <div style={{ fontSize: '0.85rem', color: 'var(--primary-600)', fontWeight: 600 }}>
                    {doc.departmentName}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.775rem', color: 'var(--warning-600)', marginTop: '2px' }}>
                    <Star size={13} fill="currentColor" /> {doc.rating || 4.9} ({doc.experience} yrs)
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', flex: 1, marginBottom: '1rem' }}>
                {doc.specialization}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Fee</span>
                  <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>${doc.consultationFee}</div>
                </div>
                <Link to={`/patient/book?doctor=${doc._id}`}>
                  <Button variant="primary" size="sm" icon={Calendar}>
                    Book Slot
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default BrowseDoctors;

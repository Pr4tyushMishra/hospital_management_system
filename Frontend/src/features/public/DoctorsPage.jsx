import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Star, Calendar, ArrowRight } from 'lucide-react';
import { doctorsService } from '../../api/doctors.service';
import { departmentsService } from '../../api/departments.service';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SectionHeader from '../../components/shared/SectionHeader';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import Skeleton from '../../components/ui/Skeleton';
import EmptyState from '../../components/shared/EmptyState';
import ErrorBoundary from '../../core/ErrorBoundary';

export const DoctorsPage = () => {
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
        setDoctors(res?.data || []);
      })
      .finally(() => setLoading(false));
  }, [search, deptFilter]);

  const filterOptions = [
    {
      key: 'department',
      label: 'All Departments',
      options: departments.map((d) => ({ value: d._id, label: d.name })),
    },
  ];

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Banner */}
      <section style={{ backgroundColor: 'var(--primary-50)', padding: '3rem 0', borderBottom: '1px solid var(--border-subtle)', marginBottom: '3rem' }}>
        <div className="container">
          <SectionHeader
            badge="Medical Faculty"
            title="Our Doctors & Specialists"
            subtitle="Search and connect with our experienced board-certified physicians across all healthcare disciplines."
          />
          <SearchFilterBar
            searchValue={search}
            onSearchChange={setSearch}
            placeholder="Search doctors by name, specialty, or qualification..."
            filterOptions={filterOptions}
            filters={{ department: deptFilter }}
            onFilterChange={(key, val) => setDeptFilter(val)}
          />
        </div>
      </section>

      {/* Doctor Grid */}
      <div className="container">
        {loading ? (
          <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6">
            <Skeleton type="card" />
            <Skeleton type="card" />
            <Skeleton type="card" />
          </div>
        ) : doctors.length === 0 ? (
          <EmptyState
            icon={Stethoscope}
            title="No physicians found"
            description="No doctors match your selected filters. Please broaden your search criteria."
            actionLabel="Clear Filters"
            onAction={() => {
              setSearch('');
              setDeptFilter('');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6">
            {doctors.map((doc) => (
              <ErrorBoundary key={doc._id} level="widget" title={doc.name}>
                <Card className="card-elevated" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      style={{
                        width: '72px',
                        height: '72px',
                        borderRadius: 'var(--radius-lg)',
                        objectFit: 'cover',
                        border: '2px solid var(--primary-100)',
                      }}
                    />
                    <div>
                      <h3 style={{ fontSize: '1.15rem', margin: 0 }}>{doc.name}</h3>
                      <div style={{ fontSize: '0.85rem', color: 'var(--primary-600)', fontWeight: 600, marginTop: '2px' }}>
                        {doc.departmentName || 'Specialist'}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: 'var(--warning-600)', marginTop: '3px' }}>
                        <Star size={14} fill="currentColor" /> {doc.rating || 4.9} • {doc.experience} yrs exp
                      </div>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1, marginBottom: '1rem' }}>
                    <strong>Specialization:</strong> {doc.specialization}
                    <br />
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{doc.qualification}</span>
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderTop: '1px solid var(--border-subtle)',
                      paddingTop: '0.85rem',
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Consultation</span>
                      <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        ${doc.consultationFee}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link to={`/doctors/${doc._id}`}>
                        <Button variant="secondary" size="sm">
                          Profile
                        </Button>
                      </Link>
                      <Link to={`/appointment?doctor=${doc._id}`}>
                        <Button variant="primary" size="sm" icon={Calendar}>
                          Book
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </ErrorBoundary>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorsPage;

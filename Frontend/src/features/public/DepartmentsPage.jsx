import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Users } from 'lucide-react';
import { departmentsService } from '../../api/departments.service';
import Card from '../../components/ui/Card';
import SectionHeader from '../../components/shared/SectionHeader';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import Skeleton from '../../components/ui/Skeleton';
import EmptyState from '../../components/shared/EmptyState';
import ErrorBoundary from '../../core/ErrorBoundary';

export const DepartmentsPage = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    departmentsService
      .list({ search })
      .then((res) => {
        setDepartments(res?.data || []);
      })
      .finally(() => setLoading(false));
  }, [search]);

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Banner */}
      <section style={{ backgroundColor: 'var(--primary-50)', padding: '3rem 0', borderBottom: '1px solid var(--border-subtle)', marginBottom: '3rem' }}>
        <div className="container">
          <SectionHeader
            badge="Medical Specialties"
            title="Clinical Departments & Centers"
            subtitle="Explore our fully integrated medical departments equipped with advanced technologies and board-certified specialists."
          />
          <SearchFilterBar
            searchValue={search}
            onSearchChange={setSearch}
            placeholder="Search departments by name or medical specialty..."
          />
        </div>
      </section>

      {/* Grid */}
      <div className="container">
        {loading ? (
          <div className="grid grid-cols-1 sm-grid-cols-2 lg-grid-cols-3 gap-6">
            <Skeleton type="card" />
            <Skeleton type="card" />
            <Skeleton type="card" />
          </div>
        ) : departments.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="No departments found"
            description="No medical departments matched your search term."
            actionLabel="Reset Search"
            onAction={() => setSearch('')}
          />
        ) : (
          <div className="grid grid-cols-1 sm-grid-cols-2 lg-grid-cols-3 gap-6">
            {departments.map((dept) => (
              <ErrorBoundary key={dept._id} level="widget" title={dept.name}>
                <Link to={`/departments/${dept._id}`} style={{ textDecoration: 'none' }}>
                  <Card className="card-elevated" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div
                      style={{
                        height: '180px',
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        marginBottom: '1.25rem',
                      }}
                    >
                      <img
                        src={dept.image}
                        alt={dept.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                      {dept.name}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1, marginBottom: '1.25rem' }}>
                      {dept.description}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderTop: '1px solid var(--border-subtle)',
                        paddingTop: '0.85rem',
                        fontSize: '0.85rem',
                        color: 'var(--primary-600)',
                        fontWeight: 600,
                      }}
                    >
                      <span>Head: {dept.headOfDepartment}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <span>View Details</span>
                        <ArrowRight size={14} />
                      </div>
                    </div>
                  </Card>
                </Link>
              </ErrorBoundary>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DepartmentsPage;

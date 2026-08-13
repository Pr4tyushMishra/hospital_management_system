import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Check, Calendar, ArrowRight } from 'lucide-react';
import { servicesService } from '../../api/services.service';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SectionHeader from '../../components/shared/SectionHeader';
import SearchFilterBar from '../../components/shared/SearchFilterBar';
import Skeleton from '../../components/ui/Skeleton';
import EmptyState from '../../components/shared/EmptyState';
import ErrorBoundary from '../../core/ErrorBoundary';

export const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    servicesService
      .list({ search })
      .then((res) => setServices(res?.data || []))
      .finally(() => setLoading(false));
  }, [search]);

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Header */}
      <section style={{ backgroundColor: 'var(--primary-50)', padding: '3rem 0', borderBottom: '1px solid var(--border-subtle)', marginBottom: '3rem' }}>
        <div className="container">
          <SectionHeader
            badge="Hospital Services & Diagnostics"
            title="Diagnostic & Clinical Services"
            subtitle="Transparent pricing and cutting-edge medical investigations performed by our accredited laboratories."
          />
          <SearchFilterBar
            searchValue={search}
            onSearchChange={setSearch}
            placeholder="Search diagnostic tests, scans, procedures..."
          />
        </div>
      </section>

      {/* Grid */}
      <div className="container">
        {loading ? (
          <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6">
            <Skeleton type="card" />
            <Skeleton type="card" />
            <Skeleton type="card" />
          </div>
        ) : services.length === 0 ? (
          <EmptyState
            icon={Activity}
            title="No services found"
            description="No medical services matched your query."
            actionLabel="Reset Search"
            onAction={() => setSearch('')}
          />
        ) : (
          <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6">
            {services.map((srv) => (
              <ErrorBoundary key={srv._id} level="widget" title={srv.name}>
                <Card className="card-elevated" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <h3 style={{ fontSize: '1.15rem', margin: 0, color: 'var(--text-primary)' }}>{srv.name}</h3>
                    <div
                      style={{
                        padding: '0.35rem 0.65rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--primary-50)',
                        color: 'var(--primary-700)',
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        flexShrink: 0,
                      }}
                    >
                      ${srv.price}
                    </div>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1, marginBottom: '1.25rem' }}>
                    {srv.description}
                  </p>

                  <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.85rem' }}>
                    <Link to="/appointment">
                      <Button variant="primary" size="sm" style={{ width: '100%' }} icon={Calendar}>
                        Book Procedure / Test
                      </Button>
                    </Link>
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

export default ServicesPage;

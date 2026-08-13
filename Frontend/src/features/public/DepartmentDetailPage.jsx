import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Stethoscope, Calendar, CheckCircle2, ShieldCheck } from 'lucide-react';
import { departmentsService } from '../../api/departments.service';
import { doctorsService } from '../../api/doctors.service';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Loader from '../../components/ui/Loader';
import ErrorState from '../../components/shared/ErrorState';

export const DepartmentDetailPage = () => {
  const { id } = useParams();
  const [department, setDepartment] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const deptRes = await departmentsService.getById(id);
      setDepartment(deptRes.data);
      const docRes = await doctorsService.list();
      setDoctors(docRes.data || []);
    } catch (err) {
      setError(err.message || 'Department could not be loaded');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  if (loading) return <Loader fullPage message="Loading department details..." />;
  if (error || !department) {
    return (
      <div className="container" style={{ padding: '4rem 0' }}>
        <ErrorState message={error || 'Department not found.'} onRetry={fetchData} />
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Top Breadcrumb Header */}
      <div style={{ backgroundColor: 'var(--bg-subtle)', padding: '1.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <Link to="/departments" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-600)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem' }}>
            <ArrowLeft size={16} /> Back to all departments
          </Link>
          <h1 style={{ fontSize: '2.25rem', margin: 0 }}>{department.name}</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Directed by <strong>{department.headOfDepartment}</strong>
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '2.5rem' }}>
        <div className="grid grid-cols-1 md-grid-cols-3 gap-8">
          {/* Main Info */}
          <div style={{ gridColumn: 'span 2' }}>
            <div
              style={{
                height: '320px',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                marginBottom: '2rem',
              }}
            >
              <img
                src={department.image}
                alt={department.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Overview & Clinical Scope</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1rem', marginBottom: '2rem' }}>
              {department.description} Our department operates advanced clinical diagnostics, state-of-the-art operative units, and intensive recovery facilities. All procedures follow internationally accredited safety protocols.
            </p>

            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Specialized Treatments & Procedures</h3>
            <div className="grid grid-cols-1 sm-grid-cols-2 gap-3" style={{ marginBottom: '2.5rem' }}>
              {['Comprehensive Diagnostic Evaluations', 'Minimally Invasive Interventions', 'Post-Operative Rehabilitation', 'Emergency Critical Care', '24/7 Outpatient Consultations', 'Preventative Screenings'].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="var(--primary-600)" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Specialists in {department.name}</h3>
            <div className="grid grid-cols-1 sm-grid-cols-2 gap-4">
              {doctors.slice(0, 2).map((doc) => (
                <Card key={doc._id} className="card-elevated">
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                    />
                    <div>
                      <h4 style={{ fontSize: '1rem', margin: 0 }}>{doc.name}</h4>
                      <div style={{ fontSize: '0.8rem', color: 'var(--primary-600)' }}>{doc.specialization}</div>
                    </div>
                  </div>
                  <Link to={`/appointment?doctor=${doc._id}`}>
                    <Button variant="secondary" size="sm" style={{ width: '100%' }} icon={Calendar}>
                      Book with {doc.name.split(' ')[1]}
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar Card */}
          <div>
            <div className="card-elevated" style={{ padding: '1.75rem', position: 'sticky', top: '100px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-600)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                <ShieldCheck size={18} /> Direct Clinical Scheduling
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Schedule Consultation</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Online booking provides instant slot confirmation with our senior faculty.
              </p>
              <Link to={`/appointment?department=${department._id}`}>
                <Button variant="primary" style={{ width: '100%', marginBottom: '1rem' }} icon={Calendar}>
                  Book in {department.name}
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="secondary" style={{ width: '100%' }}>
                  Enquire with Staff
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentDetailPage;

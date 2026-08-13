import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Calendar, Clock, Award, ShieldCheck, Mail, Phone } from 'lucide-react';
import { doctorsService } from '../../api/doctors.service';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Loader from '../../components/ui/Loader';
import ErrorState from '../../components/shared/ErrorState';

export const DoctorDetailPage = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDoctor = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await doctorsService.getById(id);
      setDoctor(res.data);
    } catch (err) {
      setError(err.message || 'Physician details could not be found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctor();
  }, [id]);

  if (loading) return <Loader fullPage message="Loading doctor profile..." />;
  if (error || !doctor) {
    return (
      <div className="container" style={{ padding: '4rem 0' }}>
        <ErrorState message={error || 'Doctor not found.'} onRetry={fetchDoctor} />
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Top Header */}
      <div style={{ backgroundColor: 'var(--bg-subtle)', padding: '1.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <Link to="/doctors" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-600)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem' }}>
            <ArrowLeft size={16} /> Back to all physicians
          </Link>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
            <img
              src={doctor.avatar}
              alt={doctor.name}
              style={{ width: '100px', height: '100px', borderRadius: 'var(--radius-xl)', objectFit: 'cover', border: '3px solid #ffffff', boxShadow: 'var(--shadow-md)' }}
            />
            <div>
              <h1 style={{ fontSize: '2rem', margin: 0 }}>{doctor.name}</h1>
              <div style={{ fontSize: '1rem', color: 'var(--primary-600)', fontWeight: 600, marginTop: '2px' }}>
                {doctor.departmentName} • {doctor.specialization}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--warning-600)', fontWeight: 600 }}>
                  <Star size={15} fill="currentColor" /> {doctor.rating || 4.9} (120+ reviews)
                </span>
                <span>•</span>
                <span>{doctor.experience} Years Clinical Experience</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: '2.5rem' }}>
        <div className="grid grid-cols-1 md-grid-cols-3 gap-8">
          {/* Main Info */}
          <div style={{ gridColumn: 'span 2' }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Biography & Background</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2rem' }}>
              {doctor.name} is a senior clinical faculty member at CarePulse Hospital, specializing in {doctor.specialization}. Holding advanced credentials ({doctor.qualification}), they have performed hundreds of successful procedures and consult across complex diagnostic cases.
            </p>

            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Weekly Clinical Availability</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem' }}>
              {doctor.availability?.map((avail, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1.25rem',
                    backgroundColor: 'var(--bg-surface)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', width: '120px' }}>
                    {avail.day}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {avail.slots.map((slot, sIdx) => (
                      <span
                        key={sIdx}
                        style={{
                          padding: '0.2rem 0.6rem',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--primary-50)',
                          color: 'var(--primary-700)',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                        }}
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Card */}
          <div>
            <div className="card-elevated" style={{ padding: '1.75rem', position: 'sticky', top: '100px' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Initial Consultation</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0.25rem 0 1rem' }}>
                ${doctor.consultationFee}
              </div>
              <Link to={`/appointment?doctor=${doctor._id}`}>
                <Button variant="primary" style={{ width: '100%', marginBottom: '0.75rem' }} size="lg" icon={Calendar}>
                  Book Appointment
                </Button>
              </Link>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                Instant confirmation • No booking fees
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetailPage;

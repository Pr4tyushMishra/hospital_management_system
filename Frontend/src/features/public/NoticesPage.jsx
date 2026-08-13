import React, { useState, useEffect } from 'react';
import { Bell, Calendar, Tag } from 'lucide-react';
import { contentService } from '../../api/content.service';
import Card from '../../components/ui/Card';
import SectionHeader from '../../components/shared/SectionHeader';
import Skeleton from '../../components/ui/Skeleton';
import Badge from '../../components/ui/Badge';
import { formatDate } from '../../utils/formatters';

export const NoticesPage = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contentService
      .getNotices()
      .then((res) => setNotices(res?.data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ paddingBottom: '5rem' }}>
      <section style={{ backgroundColor: 'var(--primary-50)', padding: '3rem 0', borderBottom: '1px solid var(--border-subtle)', marginBottom: '3rem' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '720px' }}>
          <SectionHeader
            centered
            badge="Public Health Bulletin"
            title="Hospital Notices & Announcements"
            subtitle="Stay informed on clinic hours, new medical equipment launches, community health camps, and hospital updates."
          />
        </div>
      </section>

      <div className="container" style={{ maxWidth: '840px' }}>
        {loading ? (
          <Skeleton type="card" rows={3} />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {notices.map((n) => (
              <Card key={n._id} className="card-elevated">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <Badge variant="confirmed">{n.category || 'Announcement'}</Badge>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={13} /> {formatDate(n.publishedAt || n.createdAt)}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                  {n.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {n.content}
                </p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NoticesPage;

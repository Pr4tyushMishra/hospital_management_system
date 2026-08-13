import React, { useState, useEffect } from 'react';
import { Bell, Check, CheckCheck } from 'lucide-react';
import { notificationsService } from '../../api/notifications.service';
import useToast from '../../hooks/useToast';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SectionHeader from '../../components/shared/SectionHeader';
import { formatDateTime } from '../../utils/formatters';

export const PatientNotifications = () => {
  const { addToast } = useToast();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifs = async () => {
    setLoading(true);
    try {
      const res = await notificationsService.list();
      setNotifications(res.data || []);
    } catch (err) {
      addToast('Failed to load notifications', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifs();
  }, []);

  const handleMarkRead = async (id) => {
    await notificationsService.markAsRead(id);
    setNotifications((prev) =>
      prev.map((n) => (n._id === id ? { ...n, readAt: new Date().toISOString() } : n))
    );
  };

  const handleMarkAllRead = async () => {
    await notificationsService.markAllAsRead();
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, readAt: new Date().toISOString() }))
    );
    addToast('All notifications marked as read', 'info');
  };

  return (
    <div style={{ maxWidth: '780px' }}>
      <SectionHeader
        badge="Alerts & Reminders"
        title="Patient Notifications"
        subtitle="Stay updated on appointment status updates, physician reminders, and billing receipts."
        action={
          <Button variant="secondary" size="sm" icon={CheckCheck} onClick={handleMarkAllRead}>
            Mark All Read
          </Button>
        }
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {notifications.length === 0 ? (
          <Card className="card-elevated" style={{ textAlign: 'center', padding: '3rem' }}>
            <Bell size={36} color="var(--text-muted)" style={{ margin: '0 auto 0.75rem' }} />
            <h4>No active notifications</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              You are all caught up! Important health alerts will appear here.
            </p>
          </Card>
        ) : (
          notifications.map((notif) => {
            const isUnread = !notif.readAt;
            return (
              <Card
                key={notif._id}
                className="card-elevated"
                style={{
                  backgroundColor: isUnread ? '#f0f9ff' : 'var(--bg-surface)',
                  borderLeft: isUnread ? '4px solid var(--primary-500)' : '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.05rem', color: isUnread ? 'var(--primary-700)' : 'var(--text-primary)' }}>
                      {notif.title}
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.35rem', margin: 0 }}>
                      {notif.message}
                    </p>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                      {formatDateTime(notif.createdAt)}
                    </div>
                  </div>

                  {isUnread && (
                    <Button variant="ghost" size="sm" onClick={() => handleMarkRead(notif._id)}>
                      <Check size={14} style={{ marginRight: '2px' }} /> Read
                    </Button>
                  )}
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default PatientNotifications;

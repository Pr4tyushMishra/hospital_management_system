import React, { useState, useEffect } from 'react';
import { FileText, Plus, Trash2, HelpCircle, Bell } from 'lucide-react';
import { contentService } from '../../api/content.service';
import useToast from '../../hooks/useToast';
import Tabs from '../../components/ui/Tabs';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Modal from '../../components/ui/Modal';
import SectionHeader from '../../components/shared/SectionHeader';

export const ContentManagement = () => {
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState('notices');
  const [notices, setNotices] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);

  // Form states
  const [noticeForm, setNoticeForm] = useState({ title: '', content: '', category: 'Hospital News' });
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', category: 'General' });

  const fetchContent = () => {
    contentService.getNotices().then((res) => setNotices(res.data || []));
    contentService.getFaqs().then((res) => setFaqs(res.data || []));
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const handleSaveNotice = async (e) => {
    e.preventDefault();
    try {
      await contentService.createNotice(noticeForm);
      addToast('Notice published', 'success');
      setModalOpen(false);
      setNoticeForm({ title: '', content: '', category: 'Hospital News' });
      fetchContent();
    } catch (err) {
      addToast('Failed to publish notice', 'error');
    }
  };

  const handleSaveFaq = async (e) => {
    e.preventDefault();
    try {
      await contentService.createFaq(faqForm);
      addToast('FAQ published', 'success');
      setModalOpen(false);
      setFaqForm({ question: '', answer: '', category: 'General' });
      fetchContent();
    } catch (err) {
      addToast('Failed to publish FAQ', 'error');
    }
  };

  const handleDeleteNotice = async (id) => {
    await contentService.deleteNotice(id);
    addToast('Notice removed', 'info');
    fetchContent();
  };

  const handleDeleteFaq = async (id) => {
    await contentService.deleteFaq(id);
    addToast('FAQ removed', 'info');
    fetchContent();
  };

  return (
    <div>
      <SectionHeader
        badge="Public Information"
        title="Website Content Management"
        subtitle="Publish hospital announcements, notices, and update patient knowledge base questions."
        action={
          <Button variant="primary" icon={Plus} onClick={() => setModalOpen(true)}>
            {activeTab === 'notices' ? 'Publish Notice' : 'Add FAQ'}
          </Button>
        }
      />

      <Tabs
        tabs={[
          { id: 'notices', label: 'Hospital Notices', count: notices.length, icon: Bell },
          { id: 'faqs', label: 'Frequently Asked Questions', count: faqs.length, icon: HelpCircle },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
        className="mb-4"
      />

      {activeTab === 'notices' ? (
        <div className="grid grid-cols-1 md-grid-cols-2 gap-6" style={{ marginTop: '1.5rem' }}>
          {notices.map((n) => (
            <Card key={n._id} className="card-elevated">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-600)', textTransform: 'uppercase' }}>
                  {n.category}
                </span>
                <Button variant="ghost" size="sm" onClick={() => handleDeleteNotice(n._id)}>
                  <Trash2 size={14} color="var(--danger-600)" />
                </Button>
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{n.title}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{n.content}</p>
            </Card>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
          {faqs.map((f) => (
            <Card key={f._id} className="card-elevated">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={{ fontSize: '1.05rem', margin: 0, color: 'var(--text-primary)' }}>{f.question}</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.5rem', marginBottom: 0 }}>
                    {f.answer}
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => handleDeleteFaq(f._id)}>
                  <Trash2 size={14} color="var(--danger-600)" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={activeTab === 'notices' ? 'Publish Hospital Notice' : 'Add FAQ'}
      >
        {activeTab === 'notices' ? (
          <form onSubmit={handleSaveNotice}>
            <Input
              label="Notice Title"
              required
              value={noticeForm.title}
              onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
              placeholder="e.g. Health Camp Announcement"
            />
            <Input
              label="Category"
              value={noticeForm.category}
              onChange={(e) => setNoticeForm({ ...noticeForm, category: e.target.value })}
              placeholder="e.g. Hospital News, Public Health"
            />
            <Textarea
              label="Content"
              required
              rows={4}
              value={noticeForm.content}
              onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
              placeholder="Full announcement body..."
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Publish
              </Button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSaveFaq}>
            <Input
              label="Question"
              required
              value={faqForm.question}
              onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
              placeholder="e.g. What are OPD visiting hours?"
            />
            <Input
              label="Category"
              value={faqForm.category}
              onChange={(e) => setFaqForm({ ...faqForm, category: e.target.value })}
              placeholder="e.g. Appointments, Insurance"
            />
            <Textarea
              label="Answer"
              required
              rows={4}
              value={faqForm.answer}
              onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
              placeholder="Detailed explanation..."
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Add FAQ
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default ContentManagement;

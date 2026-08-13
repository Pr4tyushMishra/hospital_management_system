import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { contentService } from '../../api/content.service';
import Card from '../../components/ui/Card';
import SectionHeader from '../../components/shared/SectionHeader';
import Skeleton from '../../components/ui/Skeleton';

export const FAQPage = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    contentService
      .getFaqs()
      .then((res) => setFaqs(res?.data || []))
      .finally(() => setLoading(false));
  }, []);

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div style={{ paddingBottom: '5rem' }}>
      <section style={{ backgroundColor: 'var(--primary-50)', padding: '3rem 0', borderBottom: '1px solid var(--border-subtle)', marginBottom: '3rem' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '720px' }}>
          <SectionHeader
            centered
            badge="Patient Knowledge Base"
            title="Frequently Asked Questions"
            subtitle="Find answers to common questions about appointments, hospital admissions, billing, and insurance."
          />
        </div>
      </section>

      <div className="container" style={{ maxWidth: '800px' }}>
        {loading ? (
          <Skeleton type="card" />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq._id || idx}
                  className="card-elevated"
                  style={{ overflow: 'hidden' }}
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    style={{
                      width: '100%',
                      padding: '1.25rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'transparent',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontSize: '1.05rem',
                      fontWeight: 600,
                      color: isOpen ? 'var(--primary-600)' : 'var(--text-primary)',
                    }}
                  >
                    <span>{faq.question}</span>
                    <span style={{ color: 'var(--text-muted)', marginLeft: '1rem', flexShrink: 0 }}>
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        padding: '0 1.5rem 1.25rem',
                        color: 'var(--text-secondary)',
                        fontSize: '0.925rem',
                        lineHeight: 1.6,
                        borderTop: '1px solid var(--border-subtle)',
                        paddingTop: '1rem',
                        animation: 'fadeIn 0.2s ease-out',
                      }}
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default FAQPage;

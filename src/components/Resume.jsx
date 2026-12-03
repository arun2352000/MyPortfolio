import React, { useState } from 'react';
import { Download, FileText, ExternalLink, Loader2 } from 'lucide-react';
import { fetchPublicResume } from '../services/aalyApi';
import { defaultProfile } from '../data/defaultPortfolioData';

const Resume = ({ profile, addToast }) => {
  const [loading, setLoading] = useState(false);

  const fallbackUrl = profile?.resumeExternalUrl || defaultProfile.resumeExternalUrl;
  const previewUrl = profile?.resumePreviewUrl || defaultProfile.resumePreviewUrl;
  const uploadedFileName = profile?.resumeFile?.filename;

  const handleOpenResume = async () => {
    setLoading(true);
    try {
      const res = await fetchPublicResume();
      const targetUrl = res?.downloadUrl || res?.externalUrl || fallbackUrl;
      if (targetUrl) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      } else if (addToast) {
        addToast('No resume link is configured yet.');
      }
    } catch {
      if (fallbackUrl) {
        window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
      } else if (addToast) {
        addToast('Could not fetch resume right now.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="resume" className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="bg-glow" style={{ top: '15%', left: '30%' }} />

      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
          My <span style={{ color: 'var(--accent-color)' }}>Resume</span>
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto', borderRadius: '2px' }} />
        <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>
          View or download my latest AI Full-Stack &amp; Quality Engineering resume.
        </p>
      </div>

      <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', padding: '32px', overflow: 'hidden' }}>
        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                position: 'relative',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
                border: '1px solid var(--border-color)',
                maxWidth: '240px',
              }}
            >
              <img src={previewUrl} alt="Resume Preview" style={{ width: '100%', height: 'auto', display: 'block' }} />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'rgba(0,0,0,0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  cursor: 'pointer',
                }}
                className="resume-overlay"
                onClick={handleOpenResume}
              >
                <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '6px', border: '2px solid #fff', padding: '8px 16px', borderRadius: '20px' }}>
                  Open PDF <ExternalLink size={14} />
                </span>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText style={{ color: 'var(--accent-color)' }} /> Curriculum Vitae
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '16px' }}>
              Includes full details of my work at Albert Invent, AI &amp; agentic systems projects, automated Playwright &amp; Postman QA suites, and academic credentials.
            </p>
            {uploadedFileName && (
              <p style={{ fontSize: '0.82rem', color: 'var(--accent-color)', fontWeight: 600, marginBottom: '20px' }}>
                Latest file: {uploadedFileName}
              </p>
            )}

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleOpenResume}
                disabled={loading}
                className="btn btn-primary"
                style={{ fontSize: '0.9rem' }}
              >
                {loading ? <Loader2 size={16} /> : <Download size={16} />}
                {loading ? 'Preparing Link...' : 'Download / Open Resume'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .resume-overlay:hover {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
};

export default Resume;

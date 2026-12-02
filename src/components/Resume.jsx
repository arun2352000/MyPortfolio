import React from 'react';
import { Download, FileText, ExternalLink } from 'lucide-react';

const Resume = () => {
  const resumeLink = 'https://drive.google.com/file/d/1e6eUtAtjTUFhzh8RuWSMbWrhRntQqlSC/view?usp=sharing';

  return (
    <section id="resume" className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="bg-glow" style={{ top: '15%', left: '30%' }} />

      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
          My <span style={{ color: 'var(--accent-color)' }}>Resume</span>
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto', borderRadius: '2px' }} />
        <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>
          View or download my full credentials and technical career profile.
        </p>
      </div>

      <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', padding: '32px', overflow: 'hidden' }}>
        <div className="grid-2" style={{ alignItems: 'center' }}>
          {/* Left - Preview graphic */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ 
              position: 'relative', 
              borderRadius: '12px', 
              overflow: 'hidden', 
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
              border: '1px solid var(--border-color)',
              maxWidth: '240px'
            }}>
              <img 
                src="/assets/Resume.png" 
                alt="Resume Preview" 
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <div style={{ 
                position: 'absolute', 
                inset: 0, 
                backgroundColor: 'rgba(0,0,0,0.4)', 
                display: 'flex', 
                alignItems: 'center', 
                justify: 'center',
                opacity: 0,
                transition: 'opacity 0.3s ease',
                cursor: 'pointer'
              }}
              className="resume-overlay"
              onClick={() => window.open(resumeLink, '_blank')}
              >
                <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '6px', border: '2px solid #fff', padding: '8px 16px', borderRadius: '20px' }}>
                  Open PDF <ExternalLink size={14} />
                </span>
              </div>
            </div>
          </div>

          {/* Right - Text and Buttons */}
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText style={{ color: 'var(--accent-color)' }} /> Curriculum Vitae
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
              My resume contains detailed accounts of my academic background, complete skill competencies, and milestones reached building full-stack applications. Click below to preview or download a copy.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a 
                href={resumeLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary"
                style={{ fontSize: '0.9rem' }}
              >
                <ExternalLink size={16} /> Open Document
              </a>
              <a 
                href={resumeLink} 
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ fontSize: '0.9rem' }}
              >
                <Download size={16} /> Download
              </a>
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

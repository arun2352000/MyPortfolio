import React from 'react';
import { Shield, Award, GraduationCap, BadgeCheck } from 'lucide-react';
import { defaultProfile } from '../data/defaultPortfolioData';

const About = ({ profile }) => {
  const data = profile || defaultProfile;
  const paragraphs = data.bioParagraphs?.length ? data.bioParagraphs : defaultProfile.bioParagraphs;
  const education = data.education?.length ? data.education : defaultProfile.education;
  const certifications = data.certifications?.length ? data.certifications : defaultProfile.certifications;

  return (
    <section id="about" className="section">
      <div className="bg-glow" style={{ top: '30%', right: '-20%' }} />

      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
          About <span style={{ color: 'var(--accent-color)' }}>Me</span>
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto', borderRadius: '2px' }} />
      </div>

      <div className="grid-2">
        {/* Left Column - Graphic/Avatar */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '380px' }}>
            <div
              style={{
                position: 'absolute',
                top: '-15px',
                left: '-15px',
                right: '15px',
                bottom: '15px',
                border: '3px solid var(--accent-color)',
                borderRadius: '24px',
                zIndex: 0,
                opacity: 0.5,
              }}
            />
            <div className="glass-card" style={{ position: 'relative', zIndex: 1, padding: '12px', overflow: 'hidden', borderRadius: '24px' }}>
              <img
                src={data.avatarUrl || '/assets/avatar-image_2.png'}
                alt={data.fullName || 'Arunachalam P'}
                style={{ width: '100%', height: 'auto', borderRadius: '16px', display: 'block', transition: 'transform 0.5s ease' }}
                className="about-avatar-img"
              />
            </div>
          </div>
        </div>

        {/* Right Column - Text Bio & Highlights */}
        <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '20px', fontWeight: 700 }}>
            AI Full-Stack Engineering &amp; Automated Quality Architecture
          </h3>

          {paragraphs.map((p, idx) => (
            <p key={idx} style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.8 }}>
              {p}
            </p>
          ))}

          {/* Quick Highlight Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '28px' }}>
            <div className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-color)', flexShrink: 0 }}>
                <Shield size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>Agentic &amp; SaaS</h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Antigravity SDK, ADK &amp; Multi-Tenant</p>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-color)', flexShrink: 0 }}>
                <Award size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>Quality Gates</h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Playwright E2E &amp; Postman</p>
              </div>
            </div>
          </div>

          {/* Education & Certifications */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
            <div className="glass-card" style={{ padding: '20px' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <GraduationCap size={18} style={{ color: 'var(--accent-color)' }} /> Education
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {education.map((edu, i) => (
                  <div key={i} style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>{edu.degree}</strong> — {edu.institution} ({edu.years})
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card" style={{ padding: '20px' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BadgeCheck size={18} style={{ color: 'var(--accent-color)' }} /> Certifications
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {certifications.map((cert, i) => (
                  <span key={i} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-tertiary)', padding: '6px 12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-avatar-img:hover {
          transform: scale(1.03);
        }
      `}</style>
    </section>
  );
};

export default About;

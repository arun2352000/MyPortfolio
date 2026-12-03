import React, { useState } from 'react';
import { Calendar, Briefcase, Award, GraduationCap } from 'lucide-react';
import { defaultExperiences } from '../data/defaultPortfolioData';

const Experience = ({ experiences }) => {
  const [activeItem, setActiveItem] = useState(0);

  const timelineData = experiences?.length ? experiences : defaultExperiences;

  const getIcon = (iconType) => {
    if (iconType === 'award') return <Award size={18} />;
    if (iconType === 'education') return <GraduationCap size={18} />;
    return <Briefcase size={18} />;
  };

  return (
    <section id="experience" className="section">
      <div className="bg-glow" style={{ top: '40%', right: '-15%' }} />

      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
          Professional <span style={{ color: 'var(--accent-color)' }}>Experience</span>
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto', borderRadius: '2px' }} />
        <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>
          My engineering journey across full-stack SaaS product development, agentic workflows, and automated QA.
        </p>
      </div>

      <div className="timeline">
        {timelineData.map((item, index) => {
          const isActive = activeItem === index;
          return (
            <div
              key={item.id || index}
              className="timeline-item"
              onClick={() => setActiveItem(index)}
              style={{ cursor: 'pointer' }}
            >
              <div
                className="timeline-dot"
                style={{
                  backgroundColor: isActive ? 'var(--accent-color)' : 'var(--bg-primary)',
                  borderColor: 'var(--accent-color)',
                }}
              />

              <div
                className="glass-card timeline-card"
                style={{
                  borderColor: isActive ? 'var(--accent-color)' : 'var(--glass-border)',
                  boxShadow: isActive ? '0 10px 30px rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.12)' : 'none',
                  transform: isActive ? 'translateX(4px)' : 'none',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  textAlign: 'left',
                }}
              >
                <div className="timeline-header">
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--accent-color)' }}>{getIcon(item.iconType)}</span> {item.title}
                    </h3>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)', marginTop: '4px' }}>
                      {item.subtitle}
                    </h4>
                  </div>
                  <span className="timeline-date" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={12} /> {item.dateRange}
                  </span>
                </div>

                {item.techStack?.length > 0 && (
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-secondary)',
                          backgroundColor: 'var(--bg-tertiary)',
                          padding: '3px 10px',
                          borderRadius: '6px',
                          border: '1px solid var(--border-color)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div
                  style={{
                    marginTop: '16px',
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '16px',
                    maxHeight: isActive ? '500px' : '0px',
                    opacity: isActive ? 1 : 0,
                    overflow: 'hidden',
                    transition: 'max-height 0.4s ease, opacity 0.4s ease',
                  }}
                >
                  <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    {(item.details || []).map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>
                </div>

                {!isActive && (
                  <p style={{ fontSize: '0.75rem', color: 'var(--accent-color)', fontWeight: 600, marginTop: '12px' }}>
                    Click to expand responsibilities &amp; impact
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Experience;

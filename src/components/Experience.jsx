import React, { useState } from 'react';
import { Calendar, Briefcase, Award, GraduationCap } from 'lucide-react';

const Experience = () => {
  const [activeItem, setActiveItem] = useState(0);

  const timelineData = [
    {
      id: 0,
      title: 'Full Stack MERN Developer',
      subtitle: 'Freelance & Personal Contract Projects',
      date: '2024 - Present',
      icon: <Briefcase size={18} />,
      details: [
        'Developed full-stack web applications, including an E-Commerce portal and a custom Inventory Billing system with PDF invoice generation.',
        'Created secure REST APIs with Node.js & Express, deploying them successfully to Render.',
        'Designed database schemas and ran aggregation queries in MongoDB for quick, relational-like data queries.',
        'Managed frontend global states using Redux Toolkit to optimize page updates.'
      ]
    },
    {
      id: 1,
      title: 'MERN Stack Training & Bootcamp Certification',
      subtitle: 'Professional Web Development Program',
      date: '2023 - 2024',
      icon: <Award size={18} />,
      details: [
        'Completed comprehensive curriculum in web design foundations, building responsive pages using HTML5, CSS3, Tailwind CSS, and Bootstrap.',
        'Mastered JavaScript ES6+ features, REST API structures, JWT security standards, and Git version control.',
        'Built over 10+ frontend and backend portfolio projects with strict code quality validation.'
      ]
    },
    {
      id: 2,
      title: 'Academic Foundations',
      subtitle: 'Computer Applications & Engineering Core',
      date: '2020 - 2023',
      icon: <GraduationCap size={18} />,
      details: [
        'Gained strong grounding in computer science principles, database modeling, and software engineering cycles.',
        'Acquired expertise in algorithms, structures, and basic software lifecycle standards.'
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="bg-glow" style={{ top: '40%', right: '-15%' }} />

      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
          My <span style={{ color: 'var(--accent-color)' }}>Journey</span>
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto', borderRadius: '2px' }} />
        <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>
          A timeline of my professional training, milestones, and development experience.
        </p>
      </div>

      <div className="timeline">
        {timelineData.map((item, index) => {
          const isActive = activeItem === index;
          return (
            <div 
              key={item.id} 
              className="timeline-item"
              onClick={() => setActiveItem(index)}
              style={{ cursor: 'pointer' }}
            >
              {/* Point on timeline */}
              <div 
                className="timeline-dot" 
                style={{ 
                  backgroundColor: isActive ? 'var(--accent-color)' : 'var(--bg-primary)',
                  borderColor: 'var(--accent-color)' 
                }} 
              />
              
              {/* Card content */}
              <div 
                className="glass-card timeline-card"
                style={{
                  borderColor: isActive ? 'var(--accent-color)' : 'var(--glass-border)',
                  boxShadow: isActive ? '0 10px 30px rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.12)' : 'none',
                  transform: isActive ? 'translateX(4px)' : 'none',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                <div className="timeline-header">
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--accent-color)' }}>{item.icon}</span> {item.title}
                    </h3>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)', marginTop: '4px' }}>
                      {item.subtitle}
                    </h4>
                  </div>
                  <span className="timeline-date" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={12} /> {item.date}
                  </span>
                </div>

                {/* Details list (shown always, but styled differently if active) */}
                <div style={{ 
                  marginTop: '16px', 
                  borderTop: '1px solid var(--border-color)', 
                  paddingTop: '16px',
                  maxHeight: isActive ? '400px' : '0px',
                  opacity: isActive ? 1 : 0,
                  overflow: 'hidden',
                  transition: 'max-height 0.4s ease, opacity 0.4s ease'
                }}>
                  <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    {item.details.map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>
                </div>
                
                {!isActive && (
                  <p style={{ fontSize: '0.75rem', color: 'var(--accent-color)', fontWeight: 600, marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Click to expand achievements 🗃️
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

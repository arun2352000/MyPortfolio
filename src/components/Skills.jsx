import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  Route,
  Radio,
  Shield,
  Database,
  Code2,
  TestTube2,
  Send,
  Cloud,
} from 'lucide-react';
import { defaultSkills } from '../data/defaultPortfolioData';

const GeminiIcon = ({ size = 32, color = 'var(--accent-color)' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M7.05 7.05l2.83 2.83M14.12 14.12l2.83 2.83M7.05 16.95l2.83-2.83M14.12 9.88l2.83-2.83" />
    <path d="M12 8a4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0-4-4z" fill={color} opacity="0.2" />
  </svg>
);

const AntigravityIcon = ({ size = 32, color = 'var(--accent-color)' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="6" fill={color} opacity="0.1" />
    <path d="M12 2a10 10 0 0 1 10 10" />
    <path d="M12 22a10 10 0 0 1-10-10" />
    <path d="m12 6-4 4h8z" fill={color} />
    <circle cx="12" cy="18" r="2" fill={color} />
  </svg>
);

const ClaudeIcon = ({ size = 32, color = 'var(--accent-color)' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22C12 17 8 13 8 10a4 4 0 0 1 8 0c0 3-4 7-4 12z" />
    <path d="M12 22c-5 0-9-4-9-7a4 4 0 0 1 7.2-2.4" />
    <path d="M12 22c5 0 9-4 9-7a4 4 0 0 0-7.2-2.4" />
    <circle cx="12" cy="10" r="1.5" fill={color} />
  </svg>
);

const CursorIcon = ({ size = 32, color = 'var(--accent-color)' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
    <path d="m17 17 2-2M15 19l2-2" />
  </svg>
);

const ChatGptIcon = ({ size = 32, color = 'var(--accent-color)' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8a4 4 0 1 1-4 4M12 12a4 4 0 1 1-4-4M12 12a4 4 0 1 1 4 4M12 16a4 4 0 1 1 4-4" />
  </svg>
);

const ICON_MAP = {
  antigravity: AntigravityIcon,
  gemini: GeminiIcon,
  claude: ClaudeIcon,
  cursor: CursorIcon,
  chatgpt: ChatGptIcon,
  adk: Bot,
  sparkles: Sparkles,
  router: Route,
  websocket: Radio,
  shield: Shield,
  database: Database,
  code: Code2,
  playwright: TestTube2,
  postman: Send,
  cloud: Cloud,
};

const Skills = ({ skills }) => {
  const [activeFilter, setActiveFilter] = useState('all');

  const skillsList = skills?.length ? skills : defaultSkills;

  const categories = [
    { id: 'all', label: 'All Tech' },
    { id: 'ai', label: 'AI & Agentic' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend & Real-Time' },
    { id: 'databases', label: 'Databases & Languages' },
    { id: 'tools', label: 'Testing & Dev Tools' },
  ];

  const filteredSkills =
    activeFilter === 'all' ? skillsList : skillsList.filter((s) => s.category === activeFilter);

  return (
    <section id="skills" className="section">
      <div className="bg-glow" style={{ bottom: '10%', left: '-15%' }} />

      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
          Skills &amp; <span style={{ color: 'var(--accent-color)' }}>Stack</span>
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto', borderRadius: '2px' }} />
        <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>
          AI &amp; agentic toolkits, full-stack frameworks, and automated quality gates I use to build and ship reliable software.
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={`btn ${activeFilter === cat.id ? 'btn-primary' : 'btn-secondary'}`}
            style={{
              padding: '8px 18px',
              fontSize: '0.86rem',
              borderRadius: '20px',
              backgroundColor: activeFilter === cat.id ? 'var(--accent-color)' : 'transparent',
              borderColor: activeFilter === cat.id ? 'transparent' : 'var(--border-color)',
              color: activeFilter === cat.id ? '#fff' : 'var(--text-primary)',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid-3" style={{ transition: 'all 0.3s ease' }}>
        {filteredSkills.map((skill, idx) => {
          const glow = skill.glowColor || skill.glow || 'var(--accent-color)';
          const IconComp = skill.iconKey ? ICON_MAP[skill.iconKey] || Sparkles : null;

          return (
            <div
              key={skill.id || skill.name}
              className="glass-card skill-card"
              style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'default',
                animation: `fadeInUp 0.3s ease-out forwards ${idx * 0.03}s`,
                opacity: 0,
                transform: 'translateY(15px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 12px 30px -10px ${glow}50`;
                e.currentTarget.style.borderColor = glow;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.borderColor = '';
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                  padding: '8px',
                  boxShadow: 'inset 0 0 10px rgba(255,255,255,0.05)',
                }}
              >
                {skill.iconUrl ? (
                  <img
                    src={skill.iconUrl}
                    alt={`${skill.name} logo`}
                    style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                  />
                ) : IconComp ? (
                  <IconComp size={34} color={glow} />
                ) : (
                  <Sparkles size={32} color={glow} />
                )}
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>{skill.name}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {skill.description}
              </p>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .skill-card {
          transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease !important;
        }
        .skill-card:hover {
          transform: translateY(-5px) !important;
        }
      `}</style>
    </section>
  );
};

export default Skills;

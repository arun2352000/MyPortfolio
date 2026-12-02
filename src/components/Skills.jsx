import React, { useState } from 'react';
import { Sparkles, Activity, Layers, Target, Compass, CircleHelp } from 'lucide-react';

// Custom AI Icon Components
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
    <path d="m13 13 1.5-1.5M13 15.5l2.5-2.5" />
  </svg>
);

const CopilotIcon = ({ size = 32, color = 'var(--accent-color)' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="10" rx="2" />
    <path d="M12 2v9M8 5h8M21 16h-3M3 16h3" />
    <circle cx="9" cy="16" r="1.5" fill={color} />
    <circle cx="15" cy="16" r="1.5" fill={color} />
  </svg>
);

const ChatGptIcon = ({ size = 32, color = 'var(--accent-color)' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8a4 4 0 1 1-4 4M12 12a4 4 0 1 1-4-4M12 12a4 4 0 1 1 4 4M12 16a4 4 0 1 1 4-4" />
  </svg>
);

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const skillsData = [
    // Frontend
    { name: 'HTML5', category: 'frontend', src: '/assets/htmllogo.png', glow: '#e34f26', desc: 'Structuring semantic and SEO-friendly document layouts.' },
    { name: 'CSS3', category: 'frontend', src: '/assets/CSSlogo.png', glow: '#1572b6', desc: 'Crafting responsive designs and layouts using Flexbox/Grid.' },
    { name: 'JavaScript', category: 'frontend', src: '/assets/jslogo.png', glow: '#e5c128', desc: 'Writing asynchronous scripts, event handlers, and data structures.' },
    { name: 'React.js', category: 'frontend', src: '/assets/reactlogo.png', glow: '#61dafb', desc: 'Building modular component states and hooks-driven web structures.' },
    { name: 'Redux', category: 'frontend', src: '/assets/reduxLogo.png', glow: '#764abc', desc: 'Managing global app states across deeply nested React nodes.' },
    { name: 'Tailwind CSS', category: 'frontend', src: '/assets/tailwind.png', glow: '#38bdf8', desc: 'Rapid utility styling for custom, lightweight component skins.' },
    { name: 'Bootstrap', category: 'frontend', src: '/assets/bootstrap.png', glow: '#7952b3', desc: 'Quick prototyping using responsive grids and standard modules.' },
    
    // Backend
    { name: 'Node.js', category: 'backend', src: '/assets/nodejslogo.png', glow: '#339933', desc: 'Writing fast, event-driven server runtime environments.' },
    { name: 'Express.js', category: 'backend', src: '/assets/expresslogo.png', glow: '#9ca3af', desc: 'Architecting modular web API routers and middleware layers.' },
    { name: 'MongoDB', category: 'backend', src: '/assets/mongodblogo.png', glow: '#47a248', desc: 'Creating schemas, aggregation pipelines, and NoSQL databases.' },
    
    // Tools
    { name: 'GitHub', category: 'tools', src: '/assets/gitlogo.png', glow: '#f05032', desc: 'Hosting repositories, branching, and synchronizing codebases.' },
    
    // AI Tools
    { name: 'Gemini', category: 'ai', icon: GeminiIcon, glow: '#4285f4', desc: 'Leveraging Google\'s multimodal models for codebase translation and research.' },
    { name: 'Antigravity', category: 'ai', icon: AntigravityIcon, glow: '#8b5cf6', desc: 'Utilizing autonomous agentic workflows and local IDE customizations.' },
    { name: 'Claude', category: 'ai', icon: ClaudeIcon, glow: '#d97706', desc: 'Synthesizing technical solutions and refactoring modules using Anthropic Claude.' },
    { name: 'Cursor', category: 'ai', icon: CursorIcon, glow: '#00f2fe', desc: 'AI-first code editing and agent-driven file editing in Cursor.' },
    { name: 'GitHub Copilot', category: 'ai', icon: CopilotIcon, glow: '#5a29e3', desc: 'Contextual AI pair programming for micro-completions and unit tests.' },
    { name: 'ChatGPT', category: 'ai', icon: ChatGptIcon, glow: '#10a37f', desc: 'Utilizing OpenAI models for code brainstorming, scripting, and QA.' }
  ];

  const categories = [
    { id: 'all', label: 'All Tech' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'tools', label: 'Tools & Git' },
    { id: 'ai', label: 'AI Assistants' }
  ];

  const filteredSkills = activeFilter === 'all' 
    ? skillsData 
    : skillsData.filter(s => s.category === activeFilter);

  return (
    <section id="skills" className="section">
      <div className="bg-glow" style={{ bottom: '10%', left: '-15%' }} />

      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
          Skills &amp; <span style={{ color: 'var(--accent-color)' }}>Stack</span>
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto', borderRadius: '2px' }} />
        <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>
          Here are the technologies and artificial intelligence tools I actively use to accelerate my developer output and structure responsive apps.
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={`btn ${activeFilter === cat.id ? 'btn-primary' : 'btn-secondary'}`}
            style={{ 
              padding: '8px 20px', 
              fontSize: '0.88rem', 
              borderRadius: '20px',
              backgroundColor: activeFilter === cat.id ? 'var(--accent-color)' : 'transparent',
              borderColor: activeFilter === cat.id ? 'transparent' : 'var(--border-color)',
              color: activeFilter === cat.id ? '#fff' : 'var(--text-primary)'
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid-3" style={{ transition: 'all 0.3s ease' }}>
        {filteredSkills.map((skill, idx) => (
          <div 
            key={skill.name}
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
              animation: `fadeInUp 0.3s ease-out forwards ${idx * 0.04}s`,
              opacity: 0,
              transform: 'translateY(15px)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 12px 30px -10px ${skill.glow}50`;
              e.currentTarget.style.borderColor = skill.glow;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '';
              e.currentTarget.style.borderColor = '';
            }}
          >
            {/* Skill Icon Container */}
            <div style={{ 
              width: '64px', 
              height: '64px', 
              borderRadius: '16px', 
              backgroundColor: 'rgba(255,255,255,0.05)', 
              display: 'flex', 
              alignItems: 'center', 
              justify: 'center', 
              marginBottom: '16px',
              padding: '8px',
              boxShadow: 'inset 0 0 10px rgba(255,255,255,0.05)'
            }}>
              {skill.icon ? (
                <skill.icon size={36} color={skill.glow} />
              ) : (
                <img 
                  src={skill.src} 
                  alt={`${skill.name} logo`} 
                  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                />
              )}
            </div>

            {/* Skill Title */}
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>{skill.name}</h3>

            {/* Skill Desc */}
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {skill.desc}
            </p>
          </div>
        ))}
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

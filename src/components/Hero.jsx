import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, FileCode, Copy, BookOpen } from 'lucide-react';

const Hero = ({ profile, addToast }) => {
  const [activeTab, setActiveTab] = useState('about');
  const [typedRole, setTypedRole] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = profile?.taglines?.length
    ? profile.taglines
    : [
        'AI Full-Stack Developer',
        'Agentic Workflow Engineer',
        'MERN & Multi-Tenant Architect',
        'Playwright & API Automation Specialist',
      ];

  useEffect(() => {
    let timer;
    const currentRole = roles[roleIndex % roles.length];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedRole(currentRole.substring(0, typedRole.length - 1));
      }, 45);
    } else {
      timer = setTimeout(() => {
        setTypedRole(currentRole.substring(0, typedRole.length + 1));
      }, 90);
    }

    if (!isDeleting && typedRole === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedRole === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedRole, isDeleting, roleIndex, roles]);

  const jsonContent = {
    about: `{
  "name": "${profile?.fullName || 'Arunachalam P'}",
  "role": "${profile?.headline || 'AI Full-Stack Developer & Associate Engineer'}",
  "company": "Albert Invent (Associate Engineer)",
  "location": "${profile?.location || 'Mylapore, Chennai, India'}",
  "focus": "Multi-Tenant SaaS & Real-Time Agentic Workflows"
}`,
    skills: `{
  "aiAndAgents": [
    "Google Antigravity SDK", "AI Agents (ADK)",
    "Claude Cowork", "Cursor", "Gemini", "Copilot"
  ],
  "fullStack": [
    "React.js", "React Router", "Node.js",
    "Express.js", "WebSockets", "MongoDB", "MySQL"
  ],
  "qualityGates": [
    "Playwright E2E", "Postman API Suites", "Cloudflare Tunnels"
  ]
}`,
    agentic: `{
  "flagshipBuild": "Remote Agentic IDE Bridge",
  "protocols": [
    "Encrypted Cloudflare Tunneling",
    "WebSocket Diff & Log Streaming",
    "Human-in-the-Loop Approval Checkpoints"
  ],
  "certifications": [
    "Engineer AI Agents with ADK",
    "Introduction to Claude Cowork"
  ]
}`,
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    if (addToast) {
      addToast('JSON profile data copied to clipboard!');
    }
  };

  const renderHighlightedCode = (text) => {
    return text.split('\n').map((line, idx) => {
      const parts = [];
      let currentLine = line;

      const keyMatch = currentLine.match(/^(\s*)"([^"]+)"\s*:/);
      if (keyMatch) {
        const indent = keyMatch[1];
        const key = keyMatch[2];
        parts.push(<span key={`indent-${idx}`} style={{ whiteSpace: 'pre' }}>{indent}</span>);
        parts.push(<span key={`key-${idx}`} className="syntax-prop">"{key}"</span>);
        parts.push(<span key={`colon-${idx}`}>: </span>);
        currentLine = currentLine.substring(keyMatch[0].length);
      } else {
        const startBracketMatch = currentLine.match(/^(\s*)([{}[\],]+)/);
        if (startBracketMatch) {
          parts.push(<span key={`bracket-${idx}`} style={{ whiteSpace: 'pre' }}>{startBracketMatch[1]}</span>);
          parts.push(<span key={`symbol-${idx}`} style={{ color: 'var(--text-muted)' }}>{startBracketMatch[2]}</span>);
          currentLine = '';
        }
      }

      if (currentLine.trim() !== '') {
        const stringValMatch = currentLine.match(/^\s*"([^"]+)"([,\s]*)$/);
        if (stringValMatch) {
          parts.push(<span key={`str-${idx}`} className="syntax-str">"{stringValMatch[1]}"</span>);
          parts.push(<span key={`comma-${idx}`} style={{ color: 'var(--text-muted)' }}>{stringValMatch[2]}</span>);
        } else if (currentLine.includes('[')) {
          parts.push(<span key={`arr-start-${idx}`} style={{ color: 'var(--text-muted)' }}>[</span>);
        } else {
          parts.push(<span key={`plain-${idx}`} style={{ whiteSpace: 'pre' }}>{currentLine}</span>);
        }
      }

      return (
        <div className="code-line" key={idx}>
          <span className="code-ln">{idx + 1}</span>
          <span className="code-txt">{parts.length > 0 ? parts : line}</span>
        </div>
      );
    });
  };

  return (
    <section id="home" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '120px' }}>
      <div className="bg-glow" style={{ top: '10%', left: '-10%' }} />
      <div className="bg-glow" style={{ bottom: '10%', right: '-10%' }} />

      <div className="grid-2">
        {/* Left Column */}
        <div style={{ textAlign: 'left' }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--accent-color)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="animate-pulse-slow">●</span> {profile?.headline || 'AI Full-Stack Developer & Associate Engineer'}
          </h2>
          <h1 style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '20px', fontWeight: 800 }}>
            Hi, I'm <span style={{ background: 'linear-gradient(135deg, var(--accent-color) 0%, #a855f7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{profile?.fullName || 'Arunachalam P'}</span>
          </h1>

          <div style={{ minHeight: '48px', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              <span style={{ borderRight: '2px solid var(--accent-color)', paddingRight: '4px', animation: 'blink 0.75s step-end infinite' }}>{typedRole}</span>
            </h3>
          </div>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '36px', maxWidth: '560px', lineHeight: 1.7 }}>
            {profile?.summary ||
              'Specializing in responsive React applications, multi-tenant SaaS architecture, real-time agentic workflows with Google Antigravity & ADK, and automated Playwright + Postman quality gates.'}
          </p>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary">
              <Play size={16} fill="currentColor" /> View Projects
            </a>
            <Link to="/blog" className="btn btn-secondary">
              <BookOpen size={16} /> Read Blog
            </Link>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>

        {/* Right Column - Interactive VS Code Mockup */}
        <div className="animate-float" style={{ display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
          <div className="code-editor">
            <div className="code-header">
              <div className="code-dots">
                <span className="code-dot red" />
                <span className="code-dot yellow" />
                <span className="code-dot green" />
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileCode size={14} /> AgenticWorkspace — Arunachalam P
              </div>
              <button
                onClick={() => copyToClipboard(jsonContent[activeTab])}
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '4px', borderRadius: '4px' }}
                title="Copy JSON"
                className="btn-secondary"
              >
                <Copy size={16} />
              </button>
            </div>

            <div className="code-tabs">
              <button className={`code-tab ${activeTab === 'about' ? 'active' : ''}`} onClick={() => setActiveTab('about')}>
                AboutMe.json
              </button>
              <button className={`code-tab ${activeTab === 'skills' ? 'active' : ''}`} onClick={() => setActiveTab('skills')}>
                SkillsMatrix.json
              </button>
              <button className={`code-tab ${activeTab === 'agentic' ? 'active' : ''}`} onClick={() => setActiveTab('agentic')}>
                AgenticFocus.json
              </button>
            </div>

            <div className="code-content">
              {renderHighlightedCode(jsonContent[activeTab])}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          from, to { border-color: transparent }
          50% { border-color: var(--accent-color); }
        }
        @media (max-width: 768px) {
          h1 {
            font-size: 2.5rem !important;
          }
          h3 {
            font-size: 1.35rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;

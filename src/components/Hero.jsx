import React, { useState, useEffect } from 'react';
import { Play, FileCode, Check, Copy } from 'lucide-react';

const Hero = ({ addToast }) => {
  const [activeTab, setActiveTab] = useState('about');
  const [typedRole, setTypedRole] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'MERN Stack Developer',
    'React.js Specialist',
    'JavaScript Architect',
    'UI/UX Developer'
  ];

  // Typing animation effect
  useEffect(() => {
    let timer;
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedRole(currentRole.substring(0, typedRole.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypedRole(currentRole.substring(0, typedRole.length + 1));
      }, 100);
    }

    if (!isDeleting && typedRole === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedRole === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedRole, isDeleting, roleIndex]);

  // Content for VS Code JSON mockups
  const jsonContent = {
    about: `{
  "name": "Arunachalam",
  "role": "MERN Stack Web Developer",
  "location": "Chennai, Tamil Nadu, India",
  "mission": "Bringing a fresh perspective to web design",
  "experience": "MERN app construction & deployment",
  "codePhilosophy": "Clean structures, high user responsiveness"
}`,
    skills: `{
  "frontend": [
    "HTML5", "CSS3", "JavaScript", 
    "React.js", "Redux", "Tailwind", "Bootstrap"
  ],
  "backend": [
    "Node.js", "Express.js", "MongoDB"
  ],
  "versionControl": [
    "Git", "GitHub"
  ],
  "aiTools": [
    "Gemini", "Antigravity", "Claude", 
    "Cursor", "GitHub Copilot", "ChatGPT"
  ]
}`,
    interests: `{
  "learning": [
    "Advanced System Architecture",
    "Cloud Integrations"
  ],
  "interests": [
    "Open Source Contributing",
    "UI Glassmorphism",
    "Web Performance Optimizations"
  ],
  "coffeeType": "Filter Coffee"
}`
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    if (addToast) {
      addToast('JSON profile data copied to clipboard!');
    }
  };

  // Syntax highlighting helper for mock JSON
  const renderHighlightedCode = (text) => {
    return text.split('\n').map((line, idx) => {
      // Find keys, strings, arrays, numbers for coloring
      const parts = [];
      let currentLine = line;

      // Key matching
      const keyMatch = currentLine.match(/^(\s*)"([^"]+)"\s*:/);
      if (keyMatch) {
        const indent = keyMatch[1];
        const key = keyMatch[2];
        parts.push(<span key={`indent-${idx}`} style={{ whiteSpace: 'pre' }}>{indent}</span>);
        parts.push(<span key={`key-${idx}`} className="syntax-prop">"{key}"</span>);
        parts.push(<span key={`colon-${idx}`}>: </span>);
        currentLine = currentLine.substring(keyMatch[0].length);
      } else {
        // Check for opening brace/bracket at start of line
        const startBracketMatch = currentLine.match(/^(\s*)([{}[\],]+)/);
        if (startBracketMatch) {
          parts.push(<span key={`bracket-${idx}`} style={{ whiteSpace: 'pre' }}>{startBracketMatch[1]}</span>);
          parts.push(<span key={`symbol-${idx}`} style={{ color: 'var(--text-muted)' }}>{startBracketMatch[2]}</span>);
          currentLine = '';
        }
      }

      if (currentLine.trim() !== '') {
        // Value matching
        const stringValMatch = currentLine.match(/^\s*"([^"]+)"([,\s]*)$/);
        const arrayValMatch = currentLine.match(/^\s*\[([\s\S]*?)\]([,\s]*)$/);
        
        if (stringValMatch) {
          parts.push(<span key={`str-${idx}`} className="syntax-str">"{stringValMatch[1]}"</span>);
          parts.push(<span key={`comma-${idx}`} style={{ color: 'var(--text-muted)' }}>{stringValMatch[2]}</span>);
        } else if (currentLine.includes('[')) {
          parts.push(<span key={`arr-start-${idx}`} style={{ color: 'var(--text-muted)' }}>[</span>);
          currentLine = '';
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
        {/* Left Column - Intro */}
        <div style={{ textAlign: 'left' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--accent-color)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="animate-pulse-slow">●</span> Available for Freelance &amp; Roles
          </h2>
          <h1 style={{ fontSize: '3.75rem', lineHeight: 1.1, marginBottom: '20px', fontWeight: 800 }}>
            Hi, I'm <span style={{ background: 'linear-gradient(135deg, var(--accent-color) 0%, #a855f7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Arunachalam</span>
          </h1>
          
          <div style={{ height: '50px', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              a <span style={{ borderRight: '2px solid var(--accent-color)', paddingRight: '4px', animation: 'blink 0.75s step-end infinite' }}>{typedRole}</span>
            </h3>
          </div>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '36px', maxWidth: '540px', lineHeight: 1.7 }}>
            Passionate MERN stack web developer dedicated to building responsive, dynamic, and performant web applications with sleek interactive UI aesthetics.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary">
              <Play size={16} fill="currentColor" /> View Projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>

        {/* Right Column - Interactive VS Code Mockup */}
        <div className="animate-float" style={{ display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
          <div className="code-editor">
            {/* Window bar */}
            <div className="code-header">
              <div className="code-dots">
                <span className="code-dot red" />
                <span className="code-dot yellow" />
                <span className="code-dot green" />
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileCode size={14} /> DeveloperWorkspace - Arunachalam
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

            {/* Editor File Tabs */}
            <div className="code-tabs">
              <button 
                className={`code-tab ${activeTab === 'about' ? 'active' : ''}`}
                onClick={() => setActiveTab('about')}
              >
                AboutMe.json
              </button>
              <button 
                className={`code-tab ${activeTab === 'skills' ? 'active' : ''}`}
                onClick={() => setActiveTab('skills')}
              >
                SkillsMatrix.json
              </button>
              <button 
                className={`code-tab ${activeTab === 'interests' ? 'active' : ''}`}
                onClick={() => setActiveTab('interests')}
              >
                Interests.json
              </button>
            </div>

            {/* Code Panel */}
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
            font-size: 2.75rem !important;
          }
          h3 {
            font-size: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;

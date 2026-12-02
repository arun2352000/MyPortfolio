import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Palette } from 'lucide-react';

const Header = ({ theme, setTheme, accent, setAccent }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  const handleAccentChange = (newAccent) => {
    setAccent(newAccent);
  };

  return (
    <header className="glass-nav" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, transition: 'all 0.3s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', padding: '16px 24px' }}>
        {/* Logo */}
        <a href="#home" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ color: 'var(--accent-color)' }}>&lt;</span>
          <span>AP</span>
          <span style={{ color: 'var(--accent-color)' }}> /&gt;</span>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="desktop-only">
          <ul style={{ display: 'flex', listStyle: 'none', gap: '24px', margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a 
                  href={`#${link.id}`} 
                  style={{ 
                    fontSize: '0.95rem', 
                    fontWeight: 600, 
                    color: activeSection === link.id ? 'var(--accent-color)' : 'var(--text-secondary)',
                    position: 'relative',
                    padding: '4px 0'
                  }}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <span style={{ 
                      position: 'absolute', 
                      bottom: 0, 
                      left: 0, 
                      right: 0, 
                      height: '2px', 
                      backgroundColor: 'var(--accent-color)',
                      borderRadius: '2px'
                    }} />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '1px solid var(--border-color)', paddingLeft: '20px' }}>
            {/* Accent selection */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button 
                onClick={() => handleAccentChange('violet')} 
                style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#8b5cf6', border: accent === 'violet' ? '2px solid var(--text-primary)' : 'none', cursor: 'pointer' }}
                title="Violet"
              />
              <button 
                onClick={() => handleAccentChange('teal')} 
                style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#14b8a6', border: accent === 'teal' ? '2px solid var(--text-primary)' : 'none', cursor: 'pointer' }}
                title="Teal"
              />
              <button 
                onClick={() => handleAccentChange('emerald')} 
                style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#10b981', border: accent === 'emerald' ? '2px solid var(--text-primary)' : 'none', cursor: 'pointer' }}
                title="Emerald"
              />
            </div>

            {/* Dark / Light Toggle */}
            <button onClick={toggleTheme} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)', display: 'flex', padding: '4px' }}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu trigger */}
        <div style={{ display: 'none', alignItems: 'center', gap: '16px' }} className="mobile-menu-controls">
          <button onClick={toggleTheme} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)' }}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)' }}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="glass-nav" style={{ position: 'fixed', top: '70px', left: 0, right: 0, padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', borderBottom: '1px solid var(--border-color)' }}>
          <ul style={{ display: 'flex', flexDirection: 'column', listStyle: 'none', gap: '16px', margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a 
                  href={`#${link.id}`} 
                  onClick={() => setIsOpen(false)}
                  style={{ 
                    fontSize: '1.1rem', 
                    fontWeight: 600, 
                    color: activeSection === link.id ? 'var(--accent-color)' : 'var(--text-secondary)' 
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Palette size={14} /> Color Accent:
            </span>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => handleAccentChange('violet')} 
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--border-color)', backgroundColor: accent === 'violet' ? 'var(--bg-tertiary)' : 'transparent', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.8rem' }}
              >
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#8b5cf6' }} /> Violet
              </button>
              <button 
                onClick={() => handleAccentChange('teal')} 
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--border-color)', backgroundColor: accent === 'teal' ? 'var(--bg-tertiary)' : 'transparent', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.8rem' }}
              >
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#14b8a6' }} /> Teal
              </button>
              <button 
                onClick={() => handleAccentChange('emerald')} 
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--border-color)', backgroundColor: accent === 'emerald' ? 'var(--bg-tertiary)' : 'transparent', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.8rem' }}
              >
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} /> Emerald
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSS overrides for responsive header layout */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-only {
            display: none !important;
          }
          .mobile-menu-controls {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;

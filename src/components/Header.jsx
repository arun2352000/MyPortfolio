import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon, Palette, BookOpen, ShieldCheck } from 'lucide-react';

const Header = ({ theme, setTheme, accent, setAccent }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    if (!isHomePage) return;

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
  }, [isHomePage]);

  const handleSectionClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    if (!isHomePage) {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="glass-nav" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, transition: 'all 0.3s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', padding: '16px 24px' }}>
        {/* Logo */}
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ color: 'var(--accent-color)' }}>&lt;</span>
          <span>AP</span>
          <span style={{ color: 'var(--accent-color)' }}> /&gt;</span>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }} className="desktop-only">
          <ul style={{ display: 'flex', listStyle: 'none', gap: '22px', margin: 0, padding: 0, alignItems: 'center' }}>
            {navLinks.map((link) => {
              const isActive = isHomePage && activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    onClick={(e) => handleSectionClick(e, link.id)}
                    style={{
                      fontSize: '0.92rem',
                      fontWeight: 600,
                      color: isActive ? 'var(--accent-color)' : 'var(--text-secondary)',
                      position: 'relative',
                      padding: '4px 0',
                    }}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        style={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: '2px',
                          backgroundColor: 'var(--accent-color)',
                          borderRadius: '2px',
                        }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
            <li>
              <Link
                to="/blog"
                style={{
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  color: location.pathname.startsWith('/blog') ? 'var(--accent-color)' : 'var(--text-secondary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  position: 'relative',
                  padding: '4px 0',
                }}
              >
                <BookOpen size={15} /> Blog
              </Link>
            </li>
            <li>
              <Link
                to="/admin"
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: location.pathname.startsWith('/admin') ? '#fff' : 'var(--accent-color)',
                  backgroundColor: location.pathname.startsWith('/admin')
                    ? 'var(--accent-color)'
                    : 'rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.1)',
                  border: '1px solid rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.3)',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <ShieldCheck size={14} /> Admin
              </Link>
            </li>
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '1px solid var(--border-color)', paddingLeft: '20px' }}>
            {/* Accent selection */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                onClick={() => setAccent('violet')}
                style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#8b5cf6', border: accent === 'violet' ? '2px solid var(--text-primary)' : 'none', cursor: 'pointer' }}
                title="Violet"
              />
              <button
                onClick={() => setAccent('teal')}
                style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#14b8a6', border: accent === 'teal' ? '2px solid var(--text-primary)' : 'none', cursor: 'pointer' }}
                title="Teal"
              />
              <button
                onClick={() => setAccent('emerald')}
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
        <div className="glass-nav" style={{ position: 'fixed', top: '68px', left: 0, right: 0, padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', borderBottom: '1px solid var(--border-color)' }}>
          <ul style={{ display: 'flex', flexDirection: 'column', listStyle: 'none', gap: '16px', margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`/#${link.id}`}
                  onClick={(e) => handleSectionClick(e, link.id)}
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    color: isHomePage && activeSection === link.id ? 'var(--accent-color)' : 'var(--text-secondary)',
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                to="/blog"
                onClick={() => setIsOpen(false)}
                style={{ fontSize: '1.05rem', fontWeight: 600, color: location.pathname.startsWith('/blog') ? 'var(--accent-color)' : 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <BookOpen size={16} /> Blog
              </Link>
            </li>
            <li>
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--accent-color)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <ShieldCheck size={16} /> Admin Panel
              </Link>
            </li>
          </ul>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Palette size={14} /> Color Accent:
            </span>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {['violet', 'teal', 'emerald'].map((item) => (
                <button
                  key={item}
                  onClick={() => setAccent(item)}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--border-color)', backgroundColor: accent === item ? 'var(--bg-tertiary)' : 'transparent', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.8rem', textTransform: 'capitalize' }}
                >
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item === 'violet' ? '#8b5cf6' : item === 'teal' ? '#14b8a6' : '#10b981' }} /> {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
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

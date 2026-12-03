import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail } from 'lucide-react';

const GithubIcon = ({ size = 20, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ size = 20, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Footer = ({ profile }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const githubUrl = profile?.githubUrl || 'https://github.com/arun2352000';
  const linkedinUrl = profile?.linkedinUrl || 'https://www.linkedin.com/in/arunachalam2352000';
  const email = profile?.email || 'arunachalam2352000@gmail.com';
  const name = profile?.fullName || 'Arunachalam P';

  return (
    <footer style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', padding: '40px 24px', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
        <button
          onClick={scrollToTop}
          style={{
            position: 'absolute',
            top: '-20px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'var(--accent-color)',
            border: 'none',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          }}
          className="btn-primary"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </button>

        {/* Social Icons */}
        <div style={{ display: 'flex', gap: '20px', marginTop: '10px' }}>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} className="social-icon-link">
            <GithubIcon size={20} />
          </a>
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} className="social-icon-link">
            <LinkedinIcon size={20} />
          </a>
          <a href={`mailto:${email}`} style={{ color: 'var(--text-secondary)' }} className="social-icon-link">
            <Mail size={20} />
          </a>
        </div>

        {/* Mini links */}
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Portfolio</Link>
          <Link to="/blog" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Blog</Link>
          <a href="/#projects" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Projects</a>
          <a href="/#contact" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Contact</a>
          <Link to="/admin" style={{ fontSize: '0.9rem', color: 'var(--accent-color)', fontWeight: 600 }}>Admin Panel</Link>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center' }}>
          &copy; {new Date().getFullYear()} {name}. Powered by React &amp; Aaly Backend.
        </p>
      </div>

      <style>{`
        .social-icon-link:hover {
          color: var(--accent-color) !important;
          transform: translateY(-2px);
          transition: all 0.2s ease;
        }
      `}</style>
    </footer>
  );
};

export default Footer;

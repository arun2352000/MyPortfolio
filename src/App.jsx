import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Resume from './components/Resume.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import { Terminal } from 'lucide-react';

function App() {
  const [theme, setTheme] = useState('dark');
  const [accent, setAccent] = useState('violet');
  const [toasts, setToasts] = useState([]);
  const glowRef = useRef(null);

  // Sync theme and accent with HTML attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  // Mouse spotlight glow tracker effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (glowRef.current) {
        const x = e.clientX - 300;
        const y = e.clientY - 300;
        // Pinned with translate3d for smooth hardware acceleration
        glowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Toast Notification System
  const addToast = (message) => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message }]);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  return (
    <div className="app-container">
      {/* Pinned custom cursor effect */}
      <CustomCursor />

      {/* Repeating background grid */}
      <div className="app-bg-grid" />

      {/* Ambient background drifting blobs */}
      <div className="blob-container">
        <div className="drifting-blob blob-1" />
        <div className="drifting-blob blob-2" />
      </div>

      {/* Interactive spotlight follower background glow */}
      <div ref={glowRef} className="mouse-glow" />

      {/* Navbar Header */}
      <Header 
        theme={theme} 
        setTheme={setTheme} 
        accent={accent} 
        setAccent={setAccent} 
      />

      {/* Main sections */}
      <main style={{ flex: '1 0 auto', position: 'relative', zIndex: 10 }}>
        <Hero addToast={addToast} />
        
        <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
        <About />
        
        <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
        <Skills />
        
        <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
        <Projects />
        
        <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
        <Experience />
        
        <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
        <Resume />
        
        <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
        <Contact addToast={addToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Toast Notification Container */}
      {toasts.length > 0 && (
        <div className="toast-container">
          {toasts.map((toast) => (
            <div key={toast.id} className="toast">
              <Terminal size={18} style={{ color: 'var(--accent-color)' }} />
              <span>{toast.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;

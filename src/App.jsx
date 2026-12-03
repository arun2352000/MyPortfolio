import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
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
import Blog from './pages/Blog.jsx';
import BlogPost from './pages/BlogPost.jsx';
import Admin from './pages/Admin.jsx';
import { Terminal } from 'lucide-react';
import { fetchPublicPortfolio } from './services/aalyApi';
import {
  defaultProfile,
  defaultSkills,
  defaultProjects,
  defaultExperiences,
  defaultBlogPosts,
} from './data/defaultPortfolioData';

function AppContent() {
  const [theme, setTheme] = useState('dark');
  const [accent, setAccent] = useState('violet');
  const [toasts, setToasts] = useState([]);
  const glowRef = useRef(null);

  const [portfolioData, setPortfolioData] = useState({
    profile: defaultProfile,
    skills: defaultSkills,
    projects: defaultProjects,
    experiences: defaultExperiences,
    blogPosts: defaultBlogPosts,
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (glowRef.current) {
        const x = e.clientX - 300;
        const y = e.clientY - 300;
        glowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const loadPortfolio = useCallback(async () => {
    try {
      const res = await fetchPublicPortfolio();
      if (res) {
        setPortfolioData({
          profile: res.profile || defaultProfile,
          skills: res.skills?.length ? res.skills : defaultSkills,
          projects: res.projects?.length ? res.projects : defaultProjects,
          experiences: res.experiences?.length ? res.experiences : defaultExperiences,
          blogPosts: res.blogPosts?.length ? res.blogPosts : defaultBlogPosts,
        });
      }
    } catch {
      // Fallback to defaultPortfolioData if backend key isn't configured yet
    }
  }, []);

  useEffect(() => {
    loadPortfolio();
  }, [loadPortfolio]);

  const addToast = useCallback((message) => {
    const id = Date.now() + Math.random().toString(36).slice(2, 9);
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  return (
    <div className="app-container">
      <CustomCursor />
      <div className="app-bg-grid" />
      <div className="blob-container">
        <div className="drifting-blob blob-1" />
        <div className="drifting-blob blob-2" />
      </div>
      <div ref={glowRef} className="mouse-glow" />

      <Header theme={theme} setTheme={setTheme} accent={accent} setAccent={setAccent} />

      <main style={{ flex: '1 0 auto', position: 'relative', zIndex: 10 }}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero profile={portfolioData.profile} addToast={addToast} />
                <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
                <About profile={portfolioData.profile} />
                <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
                <Skills skills={portfolioData.skills} />
                <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
                <Projects projects={portfolioData.projects} />
                <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
                <Experience experiences={portfolioData.experiences} />
                <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
                <Resume profile={portfolioData.profile} addToast={addToast} />
                <div className="section-divider" style={{ borderTop: '1px solid var(--border-color)' }} />
                <Contact profile={portfolioData.profile} addToast={addToast} />
              </>
            }
          />
          <Route path="/blog" element={<Blog blogPosts={portfolioData.blogPosts} />} />
          <Route path="/blog/:slug" element={<BlogPost blogPosts={portfolioData.blogPosts} />} />
          <Route path="/admin" element={<Admin addToast={addToast} onDataChanged={loadPortfolio} />} />
        </Routes>
      </main>

      <Footer profile={portfolioData.profile} />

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

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

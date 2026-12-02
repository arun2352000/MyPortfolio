import React from 'react';
import { User, Shield, Briefcase, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="bg-glow" style={{ top: '30%', right: '-20%' }} />

      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
          About <span style={{ color: 'var(--accent-color)' }}>Me</span>
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto', borderRadius: '2px' }} />
      </div>

      <div className="grid-2">
        {/* Left Column - Graphic/Avatar */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '380px' }}>
            {/* Outline Glow Border */}
            <div style={{ 
              position: 'absolute', 
              top: '-15px', 
              left: '-15px', 
              right: '15px', 
              bottom: '15px', 
              border: '3px solid var(--accent-color)', 
              borderRadius: '24px', 
              zIndex: 0,
              opacity: 0.5
            }} />
            
            {/* Glassmorphic image frame */}
            <div className="glass-card" style={{ 
              position: 'relative', 
              zIndex: 1, 
              padding: '12px', 
              overflow: 'hidden',
              borderRadius: '24px'
            }}>
              <img 
                src="/assets/avatar-image_2.png" 
                alt="Arunachalam Avatar" 
                style={{ 
                  width: '100%', 
                  height: 'auto', 
                  borderRadius: '16px',
                  display: 'block',
                  transition: 'transform 0.5s ease'
                }}
                className="about-avatar-img"
              />
            </div>
          </div>
        </div>

        {/* Right Column - Text Bio & Highlights */}
        <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '20px', fontWeight: 700 }}>
            Crafting Scalable MERN Stack Products with Precision
          </h3>
          
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.8 }}>
            Hello! I'm <strong style={{ color: 'var(--text-primary)' }}>Arunachalam</strong>, a passionate web developer focused on the MERN stack (MongoDB, Express.js, React, Node.js). I thrive on creating robust web software, from structured backend database integrations to highly interactive, pixel-perfect frontend experiences.
          </p>
          
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: 1.8 }}>
            Dedicated to writing clean, maintainable code and solving complex bugs, I am always seeking ways to improve my development workflow and learn emerging technologies in the fast-paced modern web ecosystem.
          </p>

          {/* Quick Highlight Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.1)', display: 'flex', alignItems: 'center', justify: 'center', color: 'var(--accent-color)' }}>
                <Shield size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>Reliable Architect</h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>MERN Standard Protocols</p>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.1)', display: 'flex', alignItems: 'center', justify: 'center', color: 'var(--accent-color)' }}>
                <Award size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>Problem Solver</h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Algorithmic Adaptability</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-avatar-img:hover {
          transform: scale(1.03);
        }
      `}</style>
    </section>
  );
};

export default About;

import React, { useState } from 'react';
import { ExternalLink, Layers, X, Server, Layout, Cpu } from 'lucide-react';
import { defaultProjects } from '../data/defaultPortfolioData';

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

const Projects = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const projectsList = projects?.length ? projects : defaultProjects;

  const filteredProjects =
    activeFilter === 'all' ? projectsList : projectsList.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="bg-glow" style={{ top: '20%', left: '-10%' }} />

      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
          Technical <span style={{ color: 'var(--accent-color)' }}>Projects</span>
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto', borderRadius: '2px' }} />
        <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>
          Agentic control planes, multi-tenant SaaS architectures, and full-stack MERN applications.
        </p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {[
          { id: 'all', label: 'All Projects' },
          { id: 'ai-systems', label: 'AI & Security Systems' },
          { id: 'featured', label: 'SaaS & Featured' },
          { id: 'mern', label: 'MERN Apps' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            className={`btn ${activeFilter === f.id ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 20px', borderRadius: '20px', fontSize: '0.85rem' }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid-2">
        {filteredProjects.map((project, idx) => (
          <div
            key={project.id || idx}
            className="glass-card project-card"
            style={{
              borderRadius: '16px',
              overflow: 'hidden',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={() => setSelectedProject(project)}
          >
            {project.imageUrl ? (
              <div style={{ height: '210px', overflow: 'hidden', position: 'relative', backgroundColor: 'var(--bg-secondary)' }}>
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  className="project-banner-img"
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)' }} />
              </div>
            ) : (
              <div
                style={{
                  height: '210px',
                  background: 'linear-gradient(135deg, rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.25) 0%, var(--bg-secondary) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                {project.category === 'ai-systems' ? (
                  <Cpu size={48} style={{ color: 'var(--accent-color)', opacity: 0.7 }} />
                ) : (
                  <Layers size={48} style={{ color: 'var(--accent-color)', opacity: 0.6 }} />
                )}
                <div style={{ position: 'absolute', bottom: '14px', left: '16px', fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {project.category === 'ai-systems' ? 'AI & Agentic Architecture' : project.category === 'featured' ? 'Multi-Tenant SaaS' : 'MERN Application'}
                </div>
              </div>
            )}

            <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '8px' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>{project.title}</h3>
              </div>
              {project.roleSubtitle && (
                <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-color)', marginBottom: '12px' }}>
                  {project.roleSubtitle}
                </p>
              )}
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '20px', flex: 1 }}>
                {project.shortDescription}
              </p>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                {(project.tags || []).slice(0, 3).map((tag) => (
                  <span key={tag} style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                    {tag}
                  </span>
                ))}
                {(project.tags || []).length > 3 && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
                    +{project.tags.length - 3} more
                  </span>
                )}
              </div>

              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent-color)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                Quick View &amp; Links <ExternalLink size={14} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(5, 8, 16, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-modal"
            style={{ width: '100%', maxWidth: '680px', maxHeight: '90vh', overflowY: 'auto', position: 'relative', textAlign: 'left' }}
            onClick={(e) => e.stopPropagation()}
          >
            {selectedProject.imageUrl ? (
              <div style={{ height: '240px', overflow: 'hidden', position: 'relative', borderTopLeftRadius: '24px', borderTopRightRadius: '24px' }}>
                <img src={selectedProject.imageUrl} alt={selectedProject.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,15,25,0.9) 0%, transparent 100%)' }} />
              </div>
            ) : (
              <div
                style={{
                  height: '150px',
                  background: 'linear-gradient(135deg, var(--accent-color) 0%, var(--bg-secondary) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderTopLeftRadius: '24px',
                  borderTopRightRadius: '24px',
                }}
              >
                <Cpu size={40} style={{ color: '#fff', opacity: 0.85 }} />
              </div>
            )}

            <button
              onClick={() => setSelectedProject(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                backgroundColor: 'rgba(11, 15, 25, 0.6)',
                color: '#fff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <X size={20} />
            </button>

            <div style={{ padding: '32px' }}>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '6px' }}>{selectedProject.title}</h3>
              {selectedProject.roleSubtitle && (
                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent-color)', marginBottom: '16px' }}>
                  {selectedProject.roleSubtitle}
                </p>
              )}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                {(selectedProject.tags || []).map((tag) => (
                  <span key={tag} style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                    {tag}
                  </span>
                ))}
              </div>

              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '10px' }}>Architecture &amp; Summary</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '28px' }}>
                {selectedProject.detailedDescription || selectedProject.shortDescription}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Repository &amp; Live Actions</h4>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {selectedProject.frontendLink && (
                    <a href={selectedProject.frontendLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ fontSize: '0.88rem' }}>
                      <Layout size={16} /> Source / Frontend <GithubIcon size={16} />
                    </a>
                  )}
                  {selectedProject.backendLink && (
                    <a href={selectedProject.backendLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ fontSize: '0.88rem' }}>
                      <Server size={16} /> Backend Code <GithubIcon size={16} />
                    </a>
                  )}
                  {selectedProject.deploymentLink && (
                    <a href={selectedProject.deploymentLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: '0.88rem' }}>
                      <ExternalLink size={16} /> View Live URL
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .project-card {
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s ease, box-shadow 0.3s ease !important;
        }
        .project-card:hover {
          transform: translateY(-6px) !important;
        }
        .project-card:hover .project-banner-img {
          transform: scale(1.05);
        }
      `}</style>
    </section>
  );
};

export default Projects;

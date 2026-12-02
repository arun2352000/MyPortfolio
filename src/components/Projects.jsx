import React, { useState } from 'react';
import { ExternalLink, Layers, X, Server, Layout } from 'lucide-react';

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

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const projectsData = [
    {
      id: 1,
      title: 'Inventory Billing System',
      image: '/assets/inventry.png',
      description: 'A robust and scalable business invoice generator and storage management system.',
      detailedDesc: 'This application is built for businesses to track inventory, auto-calculate tax invoices, manage user profiles, and record logs of billing records. Features an intuitive dashboard showing financial statistics and real-time generation of PDF printable invoices.',
      frontendLink: 'https://github.com/arun2352000/Front-end-Arunachalamwd55T-inventory-billing-app-frontend',
      backendLink: 'https://github.com/arun2352000/Back-end-Arunachalamwd55T-inventry-billing-app--backend',
      deploymentLink: 'https://inventrybillingappwd55fe.netlify.app/',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap', 'PDF Generator'],
      category: 'featured'
    },
    {
      id: 2,
      title: 'Premium E-Commerce Platform',
      image: '/assets/cool avatar with a beard for a web developer.png', // fallback logo/avatar
      description: 'A feature-rich shopping cart platform with fully integrated state management.',
      detailedDesc: 'An e-commerce suite featuring complete product categories, cart systems, user profiles, and responsive checkouts. The application includes Redux state management to cache product lists, persist cart sessions, and connect order requests with backends.',
      frontendLink: 'https://github.com/arun2352000/ecommerce_AP',
      backendLink: 'https://github.com/arun2352000/AP-Ecommerce-Backend',
      deploymentLink: 'https://ap-ecommerce-23.netlify.app/',
      tags: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      category: 'featured'
    },
    {
      id: 3,
      title: 'Collaborative ToDo App',
      image: '/assets/todo .png',
      description: 'A productivity manager with user authentication and real-time state synchronization.',
      detailedDesc: 'A task organization tool that allows users to create custom categories, check tasks off, filter by status, and receive alerts. Complete with account registration, password encryption on backend, and responsive viewport sizing.',
      frontendLink: 'https://github.com/arun2352000/todo',
      backendLink: 'https://github.com/arun2352000/ToDo-Backend',
      deploymentLink: 'https://aptodos.netlify.app/',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'CSS Transitions'],
      category: 'utility'
    },
    {
      id: 4,
      title: 'Dynamic Blog Site',
      image: '', // will show gradient placeholder
      description: 'A content management platform featuring articles lookup, filtering, and publishing.',
      detailedDesc: 'A responsive blogging platform enabling registered authors to publish markdown posts, add review scores, and organize tags. It features full CRUD operations on backend and responsive design matching modern newsletter designs.',
      frontendLink: 'https://github.com/arun2352000/blog-page',
      backendLink: 'https://github.com/arun2352000/BlogPage-backend',
      deploymentLink: 'https://apblogpage.netlify.app/',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PostCSS', 'REST APIs'],
      category: 'utility'
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="bg-glow" style={{ top: '20%', left: '-10%' }} />

      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
          My <span style={{ color: 'var(--accent-color)' }}>Projects</span>
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto', borderRadius: '2px' }} />
        <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>
          A selection of full-stack MERN applications demonstrating responsive API integrations and state management.
        </p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '40px' }}>
        <button 
          onClick={() => setActiveFilter('all')}
          className={`btn ${activeFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '8px 20px', borderRadius: '20px', fontSize: '0.85rem' }}
        >
          All Projects
        </button>
        <button 
          onClick={() => setActiveFilter('featured')}
          className={`btn ${activeFilter === 'featured' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '8px 20px', borderRadius: '20px', fontSize: '0.85rem' }}
        >
          Featured Apps
        </button>
        <button 
          onClick={() => setActiveFilter('utility')}
          className={`btn ${activeFilter === 'utility' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '8px 20px', borderRadius: '20px', fontSize: '0.85rem' }}
        >
          Micro Services &amp; Tools
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid-2">
        {filteredProjects.map((project) => (
          <div 
            key={project.id}
            className="glass-card project-card"
            style={{ 
              borderRadius: '16px', 
              overflow: 'hidden', 
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column'
            }}
            onClick={() => setSelectedProject(project)}
          >
            {/* Image banner or custom gradient fallback */}
            {project.image ? (
              <div style={{ height: '220px', overflow: 'hidden', position: 'relative', backgroundColor: 'var(--bg-secondary)' }}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  className="project-banner-img"
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)' }} />
              </div>
            ) : (
              <div style={{ 
                height: '220px', 
                background: 'linear-gradient(135deg, rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.3) 0%, var(--bg-secondary) 100%)', 
                display: 'flex', 
                alignItems: 'center', 
                justify: 'center', 
                position: 'relative'
              }}>
                <Layers size={48} style={{ color: 'var(--accent-color)', opacity: 0.5 }} />
                <div style={{ position: 'absolute', bottom: '16px', left: '16px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>MERN APPLICATION</div>
              </div>
            )}

            {/* Description */}
            <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 700 }}>{project.title}</h3>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-color)', backgroundColor: 'rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.08)', padding: '4px 10px', borderRadius: '12px', border: '1px solid rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.15)' }}>MERN</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px', flex: 1 }}>
                {project.description}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                {project.tags.slice(0, 3).map((tag) => (
                  <span key={tag} style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
                    +{project.tags.length - 3} more
                  </span>
                )}
              </div>

              {/* Action */}
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent-color)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                Quick View &amp; Source Codes <ExternalLink size={14} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal Overlay */}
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
            justify: 'center', 
            padding: '16px' 
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="glass-modal" 
            style={{ 
              width: '100%', 
              maxWidth: '680px', 
              maxHeight: '90vh', 
              overflowY: 'auto', 
              position: 'relative',
              textAlign: 'left'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Banner */}
            {selectedProject.image ? (
              <div style={{ height: '240px', overflow: 'hidden', position: 'relative', borderTopLeftRadius: '24px', borderTopRightRadius: '24px' }}>
                <img src={selectedProject.image} alt={selectedProject.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,15,25,0.9) 0%, transparent 100%)' }} />
              </div>
            ) : (
              <div style={{ 
                height: '160px', 
                background: 'linear-gradient(135deg, var(--accent-color) 0%, var(--bg-secondary) 100%)', 
                display: 'flex', 
                alignItems: 'center', 
                justify: 'center',
                borderTopLeftRadius: '24px', 
                borderTopRightRadius: '24px'
              }}>
                <Layers size={40} style={{ color: '#fff', opacity: 0.8 }} />
              </div>
            )}

            {/* Close Button */}
            <button 
              onClick={() => setSelectedProject(null)}
              style={{ 
                position: 'absolute', 
                top: '16px', 
                right: '16px', 
                backgroundColor: 'rgba(11, 15, 25, 0.6)', 
                border: 'none', 
                color: '#fff', 
                width: '36px', 
                height: '36px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justify: 'center', 
                cursor: 'pointer',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <X size={20} />
            </button>

            {/* Modal Body */}
            <div style={{ padding: '32px' }}>
              <h3 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '8px' }}>{selectedProject.title}</h3>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                {selectedProject.tags.map((tag) => (
                  <span key={tag} style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                    {tag}
                  </span>
                ))}
              </div>

              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '10px' }}>Project Summary</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '28px' }}>
                {selectedProject.detailedDesc}
              </p>

              {/* Interactive Code & Live Links */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Repository &amp; Live Actions</h4>
                
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {selectedProject.frontendLink && (
                    <a 
                      href={selectedProject.frontendLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-secondary" 
                      style={{ fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
                      <Layout size={16} /> Frontend Code <GithubIcon size={16} />
                    </a>
                  )}

                  {selectedProject.backendLink && (
                    <a 
                      href={selectedProject.backendLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-secondary" 
                      style={{ fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
                      <Server size={16} /> Backend Code <GithubIcon size={16} />
                    </a>
                  )}

                  {selectedProject.deploymentLink && (
                    <a 
                      href={selectedProject.deploymentLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-primary" 
                      style={{ fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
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

import React, { useState, useEffect, useCallback } from 'react';
import {
  Mail,
  BookOpen,
  User,
  Cpu,
  FolderGit2,
  Briefcase,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Upload,
  Check,
  KeyRound,
  Sparkles,
  RefreshCw,
  Eye,
  Send,
} from 'lucide-react';
import {
  getStoredSession,
  signIn,
  signOut,
  forgotPassword,
  resetPassword,
  listEntity,
  createRecord,
  updateRecord,
  deleteRecord,
  uploadFileToAaly,
  createApiKey,
} from '../services/aalyApi';
import {
  defaultProfile,
  defaultSkills,
  defaultProjects,
  defaultExperiences,
  defaultBlogPosts,
} from '../data/defaultPortfolioData';

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: '8px',
  border: '1px solid var(--border-color)',
  backgroundColor: 'rgba(0,0,0,0.06)',
  color: 'var(--text-primary)',
  outline: 'none',
  fontSize: '0.92rem',
};

const labelStyle = {
  display: 'block',
  fontSize: '0.8rem',
  fontWeight: 600,
  marginBottom: '6px',
  color: 'var(--text-secondary)',
};

const Admin = ({ addToast, onDataChanged }) => {
  const [session, setSession] = useState(() => getStoredSession());
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'forgot' | 'reset'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState('inbox');
  const [loadingData, setLoadingData] = useState(false);
  const [seeding, setSeeding] = useState(false);

  // Admin Data States
  const [profileDoc, setProfileDoc] = useState(null);
  const [profileForm, setProfileForm] = useState(defaultProfile);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [posts, setPosts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [inboxFilter, setInboxFilter] = useState('all');

  // Resume Upload State
  const [uploadingResume, setUploadingResume] = useState(false);

  // Generated Service Key display (shown once)
  const [generatedKey, setGeneratedKey] = useState('');

  // Modal/Form Editors
  const [editingPost, setEditingPost] = useState(null);
  const [editingSkill, setEditingSkill] = useState(null);
  const [editingProject, setEditingProject] = useState(null);
  const [editingExp, setEditingExp] = useState(null);

  const loadAllAdminData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [profRes, skillRes, projRes, expRes, postRes, msgRes] = await Promise.all([
        listEntity('site_profiles', 'limit=1'),
        listEntity('skills', 'limit=100'),
        listEntity('projects', 'limit=100'),
        listEntity('experiences', 'limit=100'),
        listEntity('blog_posts', 'limit=100'),
        listEntity('contact_messages', 'limit=100'),
      ]);

      const prof = profRes?.items?.[0] || null;
      setProfileDoc(prof);
      if (prof) {
        setProfileForm({
          ...defaultProfile,
          ...prof,
          bioParagraphsText: (prof.bioParagraphs || []).join('\n\n'),
          taglinesText: (prof.taglines || []).join(', '),
          certificationsText: (prof.certifications || []).join('\n'),
        });
      } else {
        setProfileForm({
          ...defaultProfile,
          bioParagraphsText: defaultProfile.bioParagraphs.join('\n\n'),
          taglinesText: defaultProfile.taglines.join(', '),
          certificationsText: defaultProfile.certifications.join('\n'),
        });
      }

      setSkills((skillRes?.items || []).sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999)));
      setProjects((projRes?.items || []).sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999)));
      setExperiences((expRes?.items || []).sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999)));
      setPosts(postRes?.items || []);
      setMessages(msgRes?.items || []);
    } catch (err) {
      if (err.status === 401) {
        setSession(null);
      }
      addToast?.(err.message || 'Failed to load admin data');
    } finally {
      setLoadingData(false);
    }
  }, [addToast]);

  useEffect(() => {
    if (session?.jwt) {
      loadAllAdminData();
    }
  }, [session?.jwt, loadAllAdminData]);

  // ---------- Auth Handlers ----------
  const handleSignIn = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      const s = await signIn(email, password);
      setSession(s);
      addToast?.('Signed in to Admin Panel!');
    } catch (err) {
      addToast?.(err.message || 'Sign in failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      await forgotPassword(email);
      addToast?.('Reset code sent to your email.');
      setAuthMode('reset');
    } catch (err) {
      addToast?.(err.message || 'Could not send reset code');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      await resetPassword(email, resetCode, password);
      addToast?.('Password updated! You can now sign in.');
      setAuthMode('signin');
    } catch (err) {
      addToast?.(err.message || 'Password reset failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    setSession(null);
    addToast?.('Signed out.');
  };

  // ---------- One-Click Seed ----------
  const handleSeedLiveData = async () => {
    setSeeding(true);
    try {
      if (!profileDoc) await createRecord('site_profiles', defaultProfile);
      if (skills.length === 0) await createRecord('skills', defaultSkills);
      if (projects.length === 0) await createRecord('projects', defaultProjects);
      if (experiences.length === 0) await createRecord('experiences', defaultExperiences);
      if (posts.length === 0) await createRecord('blog_posts', defaultBlogPosts);
      addToast?.('Resume & AI portfolio data imported!');
      await loadAllAdminData();
      onDataChanged?.();
    } catch (err) {
      addToast?.(err.message || 'Could not seed data');
    } finally {
      setSeeding(false);
    }
  };

  const handleGenerateServiceKey = async () => {
    try {
      const res = await createApiKey('portfolio-public-service');
      const key = res?.apiKey || res?.key || res?.token || JSON.stringify(res);
      setGeneratedKey(key);
      addToast?.('Service API key created! Copy it to Aaly Secrets.');
    } catch (err) {
      addToast?.(err.message || 'Failed to create API key');
    }
  };

  // ---------- Profile & Resume Handlers ----------
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        fullName: profileForm.fullName,
        headline: profileForm.headline,
        location: profileForm.location,
        email: profileForm.email,
        phone: profileForm.phone,
        githubUrl: profileForm.githubUrl,
        linkedinUrl: profileForm.linkedinUrl,
        summary: profileForm.summary,
        resumeExternalUrl: profileForm.resumeExternalUrl,
        avatarUrl: profileForm.avatarUrl,
        bioParagraphs: (profileForm.bioParagraphsText || '')
          .split('\n\n')
          .map((s) => s.trim())
          .filter(Boolean),
        taglines: (profileForm.taglinesText || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        certifications: (profileForm.certificationsText || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      };

      if (profileDoc?.id) {
        await updateRecord('site_profiles', profileDoc.id, payload);
      } else {
        await createRecord('site_profiles', payload);
      }
      addToast?.('Profile updated!');
      await loadAllAdminData();
      onDataChanged?.();
    } catch (err) {
      addToast?.(err.message || 'Failed to save profile');
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingResume(true);
    try {
      const uploaded = await uploadFileToAaly(file);
      if (profileDoc?.id) {
        await updateRecord('site_profiles', profileDoc.id, {
          resumeFile: { id: uploaded.id },
        });
      } else {
        await createRecord('site_profiles', {
          ...defaultProfile,
          resumeFile: { id: uploaded.id },
        });
      }
      addToast?.(`Resume "${uploaded.filename}" uploaded & linked!`);
      await loadAllAdminData();
      onDataChanged?.();
    } catch (err) {
      addToast?.(err.message || 'Resume upload failed');
    } finally {
      setUploadingResume(false);
    }
  };

  // ---------- Inbox Handlers ----------
  const handleUpdateMessageStatus = async (id, status) => {
    try {
      await updateRecord('contact_messages', id, { status });
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
      addToast?.(`Marked as ${status}`);
    } catch (err) {
      addToast?.(err.message || 'Failed to update message');
    }
  };

  const handleDeleteMessage = async (id) => {
    try {
      await deleteRecord('contact_messages', id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      addToast?.('Message deleted');
    } catch (err) {
      addToast?.(err.message || 'Failed to delete message');
    }
  };

  // ---------- Blog Handlers ----------
  const handleSavePost = async (e) => {
    e.preventDefault();
    try {
      const slug =
        editingPost.slug?.trim() ||
        editingPost.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
      const payload = {
        title: editingPost.title,
        slug,
        excerpt: editingPost.excerpt || '',
        coverImageUrl: editingPost.coverImageUrl || '',
        content: editingPost.content,
        tags: (editingPost.tagsText || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        status: editingPost.status || 'draft',
        publishedAt:
          editingPost.status === 'published'
            ? editingPost.publishedAt || new Date().toISOString()
            : editingPost.publishedAt || undefined,
      };
      if (editingPost.id) {
        await updateRecord('blog_posts', editingPost.id, payload);
      } else {
        await createRecord('blog_posts', payload);
      }
      setEditingPost(null);
      addToast?.('Blog post saved!');
      await loadAllAdminData();
      onDataChanged?.();
    } catch (err) {
      addToast?.(err.message || 'Failed to save blog post');
    }
  };

  // ---------- Skills Handlers ----------
  const handleSaveSkill = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: editingSkill.name,
        category: editingSkill.category || 'ai',
        glowColor: editingSkill.glowColor || '#8b5cf6',
        description: editingSkill.description || '',
        iconKey: editingSkill.iconKey || 'sparkles',
        iconUrl: editingSkill.iconUrl || '',
        sortOrder: Number(editingSkill.sortOrder) || 99,
      };
      if (editingSkill.id) {
        await updateRecord('skills', editingSkill.id, payload);
      } else {
        await createRecord('skills', payload);
      }
      setEditingSkill(null);
      addToast?.('Skill saved!');
      await loadAllAdminData();
      onDataChanged?.();
    } catch (err) {
      addToast?.(err.message || 'Failed to save skill');
    }
  };

  // ---------- Projects Handlers ----------
  const handleSaveProject = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: editingProject.title,
        roleSubtitle: editingProject.roleSubtitle || '',
        shortDescription: editingProject.shortDescription,
        detailedDescription: editingProject.detailedDescription || '',
        imageUrl: editingProject.imageUrl || '',
        category: editingProject.category || 'featured',
        tags: (editingProject.tagsText || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        frontendLink: editingProject.frontendLink || '',
        backendLink: editingProject.backendLink || '',
        deploymentLink: editingProject.deploymentLink || '',
        sortOrder: Number(editingProject.sortOrder) || 99,
      };
      if (editingProject.id) {
        await updateRecord('projects', editingProject.id, payload);
      } else {
        await createRecord('projects', payload);
      }
      setEditingProject(null);
      addToast?.('Project saved!');
      await loadAllAdminData();
      onDataChanged?.();
    } catch (err) {
      addToast?.(err.message || 'Failed to save project');
    }
  };

  // ---------- Experience Handlers ----------
  const handleSaveExp = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: editingExp.title,
        subtitle: editingExp.subtitle,
        dateRange: editingExp.dateRange,
        iconType: editingExp.iconType || 'work',
        techStack: (editingExp.techStackText || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        details: (editingExp.detailsText || '')
          .split('\n')
          .map((d) => d.trim())
          .filter(Boolean),
        sortOrder: Number(editingExp.sortOrder) || 99,
      };
      if (editingExp.id) {
        await updateRecord('experiences', editingExp.id, payload);
      } else {
        await createRecord('experiences', payload);
      }
      setEditingExp(null);
      addToast?.('Experience saved!');
      await loadAllAdminData();
      onDataChanged?.();
    } catch (err) {
      addToast?.(err.message || 'Failed to save experience');
    }
  };

  // ---------- Auth Screen ----------
  if (!session?.jwt) {
    return (
      <section className="section" style={{ paddingTop: '140px', minHeight: '85vh', maxWidth: '480px' }}>
        <div className="glass-card" style={{ padding: '36px', textAlign: 'left' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '8px' }}>
            Admin <span style={{ color: 'var(--accent-color)' }}>Panel</span>
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            {authMode === 'signin' && 'Sign in with your Aaly account to manage portfolio content, resume, blog, and inbox.'}
            {authMode === 'forgot' && 'Enter your owner email to receive a one-time password setup/reset code.'}
            {authMode === 'reset' && 'Enter the code from your email and choose a new password.'}
          </p>

          {authMode === 'signin' && (
            <form onSubmit={handleSignIn} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={labelStyle}>Email</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} placeholder="poorvaja10@gmail.com" />
              </div>
              <div>
                <label style={labelStyle}>Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} />
              </div>
              <button type="submit" disabled={authLoading} className="btn btn-primary" style={{ width: '100%' }}>
                {authLoading ? 'Signing in...' : 'Sign In'}
              </button>
              <button type="button" onClick={() => setAuthMode('forgot')} style={{ background: 'none', border: 'none', color: 'var(--accent-color)', fontSize: '0.85rem', cursor: 'pointer', textAlign: 'center', marginTop: '4px' }}>
                First time signing in or forgot password?
              </button>
            </form>
          )}

          {authMode === 'forgot' && (
            <form onSubmit={handleForgot} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={labelStyle}>Owner Email</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
              </div>
              <button type="submit" disabled={authLoading} className="btn btn-primary" style={{ width: '100%' }}>
                {authLoading ? 'Sending Code...' : 'Send Reset Code'}
              </button>
              <button type="button" onClick={() => setAuthMode('signin')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer' }}>
                Back to Sign In
              </button>
            </form>
          )}

          {authMode === 'reset' && (
            <form onSubmit={handleReset} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={labelStyle}>One-Time Code</label>
                <input type="text" required value={resetCode} onChange={(e) => setResetCode(e.target.value)} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>New Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} />
              </div>
              <button type="submit" disabled={authLoading} className="btn btn-primary" style={{ width: '100%' }}>
                {authLoading ? 'Updating...' : 'Set Password'}
              </button>
            </form>
          )}
        </div>
      </section>
    );
  }

  const unreadCount = messages.filter((m) => m.status === 'new').length;
  const filteredMessages = inboxFilter === 'all' ? messages : messages.filter((m) => m.status === inboxFilter);

  const tabs = [
    { id: 'inbox', label: `Mail Inbox${unreadCount ? ` (${unreadCount})` : ''}`, icon: Mail },
    { id: 'blog', label: `Blog (${posts.length})`, icon: BookOpen },
    { id: 'profile', label: 'About & Resume', icon: User },
    { id: 'skills', label: `Skills (${skills.length})`, icon: Cpu },
    { id: 'projects', label: `Projects (${projects.length})`, icon: FolderGit2 },
    { id: 'experience', label: `Experience (${experiences.length})`, icon: Briefcase },
  ];

  return (
    <section className="section" style={{ paddingTop: '115px', minHeight: '90vh', textAlign: 'left' }}>
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '28px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>
            Portfolio <span style={{ color: 'var(--accent-color)' }}>Admin</span>
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Signed in as {session.user?.email || 'Owner'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {(!profileDoc || skills.length === 0) && (
            <button onClick={handleSeedLiveData} disabled={seeding} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>
              <Sparkles size={15} /> {seeding ? 'Importing...' : 'Import Resume Data'}
            </button>
          )}
          <button onClick={handleGenerateServiceKey} className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
            <KeyRound size={15} /> Public API Key
          </button>
          <button onClick={loadAllAdminData} disabled={loadingData} className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
            <RefreshCw size={15} /> Refresh
          </button>
          <button onClick={handleSignOut} className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>

      {generatedKey && (
        <div className="glass-card" style={{ padding: '16px', marginBottom: '24px', borderColor: 'var(--accent-color)' }}>
          <p style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '6px' }}>
            Copy this key once and paste it into Aaly Console Secrets as <code>SERVICE_API_KEY</code>:
          </p>
          <code style={{ display: 'block', wordBreak: 'break-all', padding: '8px', background: 'rgba(0,0,0,0.2)', borderRadius: '6px', fontSize: '0.82rem' }}>
            {generatedKey}
          </code>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`btn ${active ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '9px 16px', fontSize: '0.86rem', borderRadius: '10px' }}
            >
              <Icon size={15} /> {t.label}
            </button>
          );
        })}
      </div>

      {/* 1. MAIL INBOX */}
      {activeTab === 'inbox' && (
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Contact Mail Inbox</h2>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['all', 'new', 'read', 'replied'].map((f) => (
                <button
                  key={f}
                  onClick={() => setInboxFilter(f)}
                  className={`btn ${inboxFilter === f ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '6px 14px', fontSize: '0.8rem', borderRadius: '20px', textTransform: 'capitalize' }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {filteredMessages.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', padding: '24px 0' }}>No messages in this view.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {filteredMessages.map((msg) => (
                <div key={msg.id} style={{ padding: '18px', borderRadius: '12px', border: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                    <div>
                      <strong style={{ fontSize: '1.02rem' }}>{msg.name}</strong>{' '}
                      <span style={{ fontSize: '0.86rem', color: 'var(--accent-color)' }}>({msg.email})</span>
                      {msg.phone && <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}> • {msg.phone}</span>}
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', padding: '3px 10px', borderRadius: '12px', backgroundColor: msg.status === 'new' ? 'var(--accent-color)' : 'var(--bg-tertiary)', color: msg.status === 'new' ? '#fff' : 'var(--text-secondary)' }}>
                      {msg.status || 'new'}
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '12px' }}>{msg.message}</p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button onClick={() => handleUpdateMessageStatus(msg.id, 'read')} className="btn btn-secondary" style={{ padding: '5px 12px', fontSize: '0.78rem' }}>
                      <Eye size={13} /> Mark Read
                    </button>
                    <button onClick={() => handleUpdateMessageStatus(msg.id, 'replied')} className="btn btn-secondary" style={{ padding: '5px 12px', fontSize: '0.78rem' }}>
                      <Send size={13} /> Mark Replied
                    </button>
                    <button onClick={() => handleDeleteMessage(msg.id)} className="btn btn-secondary" style={{ padding: '5px 12px', fontSize: '0.78rem', color: '#ef4444' }}>
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. BLOG MANAGER */}
      {activeTab === 'blog' && (
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Blog Posts</h2>
            <button
              onClick={() => setEditingPost({ title: '', slug: '', excerpt: '', coverImageUrl: '', content: '', tagsText: '', status: 'draft' })}
              className="btn btn-primary"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <Plus size={15} /> New Post
            </button>
          </div>

          {editingPost && (
            <form onSubmit={handleSavePost} style={{ padding: '20px', borderRadius: '12px', border: '1px solid var(--accent-color)', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <h3 style={{ fontSize: '1.1rem' }}>{editingPost.id ? 'Edit Post' : 'Create Blog Post'}</h3>
              <div className="grid-2" style={{ gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Title</label>
                  <input required value={editingPost.title} onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>URL Slug</label>
                  <input value={editingPost.slug} onChange={(e) => setEditingPost({ ...editingPost, slug: e.target.value })} placeholder="auto-generated-from-title" style={inputStyle} />
                </div>
              </div>
              <div className="grid-2" style={{ gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Tags (comma-separated)</label>
                  <input value={editingPost.tagsText} onChange={(e) => setEditingPost({ ...editingPost, tagsText: e.target.value })} placeholder="AI Agents, React, Playwright" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Status</label>
                  <select value={editingPost.status} onChange={(e) => setEditingPost({ ...editingPost, status: e.target.value })} style={inputStyle}>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={labelStyle}>Excerpt</label>
                <input value={editingPost.excerpt} onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Content (Markdown supported)</label>
                <textarea required rows={8} value={editingPost.content} onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })} style={inputStyle} />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.86rem' }}>
                  <Check size={15} /> Save Post
                </button>
                <button type="button" onClick={() => setEditingPost(null)} className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: '0.86rem' }}>
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {posts.map((post) => (
              <div key={post.id} style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <strong style={{ fontSize: '1.02rem' }}>{post.title}</strong>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    /{post.slug} • <span style={{ color: post.status === 'published' ? '#10b981' : '#f59e0b', fontWeight: 700 }}>{post.status}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setEditingPost({ ...post, tagsText: (post.tags || []).join(', ') })}
                    className="btn btn-secondary"
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                  >
                    <Edit3 size={14} /> Edit
                  </button>
                  <button
                    onClick={async () => {
                      await deleteRecord('blog_posts', post.id);
                      await loadAllAdminData();
                      onDataChanged?.();
                    }}
                    className="btn btn-secondary"
                    style={{ padding: '6px 12px', fontSize: '0.8rem', color: '#ef4444' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. ABOUT, PROFILE & RESUME */}
      {activeTab === 'profile' && (
        <div className="glass-card" style={{ padding: '24px' }}>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '20px' }}>About, Profile &amp; Resume</h2>

          {/* Resume Upload Box */}
          <div style={{ padding: '20px', borderRadius: '12px', border: '1px dashed var(--accent-color)', marginBottom: '24px', backgroundColor: 'rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.05)' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Upload size={18} style={{ color: 'var(--accent-color)' }} /> Upload / Replace Resume PDF
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Current uploaded file: <strong>{profileDoc?.resumeFile?.filename || 'None uploaded yet (using external URL fallback)'}</strong>
            </p>
            <input type="file" accept=".pdf,application/pdf" onChange={handleResumeUpload} disabled={uploadingResume} />
            {uploadingResume && <p style={{ fontSize: '0.85rem', color: 'var(--accent-color)', marginTop: '8px' }}>Uploading resume to Aaly storage...</p>}
          </div>

          <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="grid-2" style={{ gap: '16px' }}>
              <div>
                <label style={labelStyle}>Full Name</label>
                <input required value={profileForm.fullName || ''} onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Headline / Role</label>
                <input required value={profileForm.headline || ''} onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })} style={inputStyle} />
              </div>
            </div>
            <div className="grid-2" style={{ gap: '16px' }}>
              <div>
                <label style={labelStyle}>Email</label>
                <input required value={profileForm.email || ''} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Phone</label>
                <input value={profileForm.phone || ''} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} style={inputStyle} />
              </div>
            </div>
            <div className="grid-2" style={{ gap: '16px' }}>
              <div>
                <label style={labelStyle}>Location</label>
                <input value={profileForm.location || ''} onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>External Resume URL (Fallback)</label>
                <input value={profileForm.resumeExternalUrl || ''} onChange={(e) => setProfileForm({ ...profileForm, resumeExternalUrl: e.target.value })} style={inputStyle} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Hero Summary</label>
              <textarea rows={3} value={profileForm.summary || ''} onChange={(e) => setProfileForm({ ...profileForm, summary: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>About Paragraphs (separate with blank line)</label>
              <textarea rows={4} value={profileForm.bioParagraphsText || ''} onChange={(e) => setProfileForm({ ...profileForm, bioParagraphsText: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Rotating Taglines (comma-separated)</label>
              <input value={profileForm.taglinesText || ''} onChange={(e) => setProfileForm({ ...profileForm, taglinesText: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Certifications (one per line)</label>
              <textarea rows={3} value={profileForm.certificationsText || ''} onChange={(e) => setProfileForm({ ...profileForm, certificationsText: e.target.value })} style={inputStyle} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              <Check size={16} /> Save Profile &amp; About
            </button>
          </form>
        </div>
      )}

      {/* 4. SKILLS MANAGER */}
      {activeTab === 'skills' && (
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Skills Manager</h2>
            <button
              onClick={() => setEditingSkill({ name: '', category: 'ai', glowColor: '#8b5cf6', description: '', iconKey: 'sparkles', sortOrder: skills.length + 1 })}
              className="btn btn-primary"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <Plus size={15} /> Add Skill
            </button>
          </div>

          {editingSkill && (
            <form onSubmit={handleSaveSkill} style={{ padding: '20px', borderRadius: '12px', border: '1px solid var(--accent-color)', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="grid-3" style={{ gap: '12px' }}>
                <div>
                  <label style={labelStyle}>Name</label>
                  <input required value={editingSkill.name} onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Category</label>
                  <select value={editingSkill.category} onChange={(e) => setEditingSkill({ ...editingSkill, category: e.target.value })} style={inputStyle}>
                    <option value="ai">AI &amp; Agentic</option>
                    <option value="frontend">Frontend</option>
                    <option value="backend">Backend &amp; Real-Time</option>
                    <option value="databases">Databases &amp; Languages</option>
                    <option value="tools">Testing &amp; Dev Tools</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Glow Color (Hex)</label>
                  <input value={editingSkill.glowColor} onChange={(e) => setEditingSkill({ ...editingSkill, glowColor: e.target.value })} style={inputStyle} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Description</label>
                <input value={editingSkill.description} onChange={(e) => setEditingSkill({ ...editingSkill, description: e.target.value })} style={inputStyle} />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>Save Skill</button>
                <button type="button" onClick={() => setEditingSkill(null)} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>Cancel</button>
              </div>
            </form>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {skills.map((sk) => (
              <div key={sk.id} style={{ padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <div>
                  <strong>{sk.name}</strong> <span style={{ fontSize: '0.78rem', color: 'var(--accent-color)', textTransform: 'uppercase' }}>[{sk.category}]</span>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{sk.description}</div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => setEditingSkill(sk)} className="btn btn-secondary" style={{ padding: '6px 10px', fontSize: '0.78rem' }}><Edit3 size={14} /></button>
                  <button onClick={async () => { await deleteRecord('skills', sk.id); await loadAllAdminData(); onDataChanged?.(); }} className="btn btn-secondary" style={{ padding: '6px 10px', fontSize: '0.78rem', color: '#ef4444' }}><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. PROJECTS MANAGER */}
      {activeTab === 'projects' && (
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Projects Manager</h2>
            <button
              onClick={() => setEditingProject({ title: '', roleSubtitle: '', shortDescription: '', detailedDescription: '', category: 'featured', tagsText: '', frontendLink: '', backendLink: '', deploymentLink: '', sortOrder: projects.length + 1 })}
              className="btn btn-primary"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <Plus size={15} /> Add Project
            </button>
          </div>

          {editingProject && (
            <form onSubmit={handleSaveProject} style={{ padding: '20px', borderRadius: '12px', border: '1px solid var(--accent-color)', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="grid-2" style={{ gap: '12px' }}>
                <div>
                  <label style={labelStyle}>Title</label>
                  <input required value={editingProject.title} onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Role / Subtitle</label>
                  <input value={editingProject.roleSubtitle} onChange={(e) => setEditingProject({ ...editingProject, roleSubtitle: e.target.value })} style={inputStyle} />
                </div>
              </div>
              <div className="grid-2" style={{ gap: '12px' }}>
                <div>
                  <label style={labelStyle}>Category</label>
                  <select value={editingProject.category} onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })} style={inputStyle}>
                    <option value="ai-systems">AI &amp; Security Systems</option>
                    <option value="featured">SaaS &amp; Featured</option>
                    <option value="mern">MERN Apps</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Tags (comma-separated)</label>
                  <input value={editingProject.tagsText} onChange={(e) => setEditingProject({ ...editingProject, tagsText: e.target.value })} style={inputStyle} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Short Description</label>
                <input required value={editingProject.shortDescription} onChange={(e) => setEditingProject({ ...editingProject, shortDescription: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Detailed Description</label>
                <textarea rows={3} value={editingProject.detailedDescription} onChange={(e) => setEditingProject({ ...editingProject, detailedDescription: e.target.value })} style={inputStyle} />
              </div>
              <div className="grid-3" style={{ gap: '12px' }}>
                <div>
                  <label style={labelStyle}>Frontend / Repo URL</label>
                  <input value={editingProject.frontendLink} onChange={(e) => setEditingProject({ ...editingProject, frontendLink: e.target.value })} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Backend URL</label>
                  <input value={editingProject.backendLink} onChange={(e) => setEditingProject({ ...editingProject, backendLink: e.target.value })} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Live Demo URL</label>
                  <input value={editingProject.deploymentLink} onChange={(e) => setEditingProject({ ...editingProject, deploymentLink: e.target.value })} style={inputStyle} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>Save Project</button>
                <button type="button" onClick={() => setEditingProject(null)} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>Cancel</button>
              </div>
            </form>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {projects.map((p) => (
              <div key={p.id} style={{ padding: '14px 16px', borderRadius: '10px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <div>
                  <strong>{p.title}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{p.shortDescription}</div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => setEditingProject({ ...p, tagsText: (p.tags || []).join(', ') })} className="btn btn-secondary" style={{ padding: '6px 10px', fontSize: '0.78rem' }}><Edit3 size={14} /></button>
                  <button onClick={async () => { await deleteRecord('projects', p.id); await loadAllAdminData(); onDataChanged?.(); }} className="btn btn-secondary" style={{ padding: '6px 10px', fontSize: '0.78rem', color: '#ef4444' }}><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. EXPERIENCE MANAGER */}
      {activeTab === 'experience' && (
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Experience Manager</h2>
            <button
              onClick={() => setEditingExp({ title: '', subtitle: '', dateRange: '', iconType: 'work', techStackText: '', detailsText: '', sortOrder: experiences.length + 1 })}
              className="btn btn-primary"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <Plus size={15} /> Add Experience
            </button>
          </div>

          {editingExp && (
            <form onSubmit={handleSaveExp} style={{ padding: '20px', borderRadius: '12px', border: '1px solid var(--accent-color)', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="grid-2" style={{ gap: '12px' }}>
                <div>
                  <label style={labelStyle}>Role / Title</label>
                  <input required value={editingExp.title} onChange={(e) => setEditingExp({ ...editingExp, title: e.target.value })} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Company / Subtitle</label>
                  <input required value={editingExp.subtitle} onChange={(e) => setEditingExp({ ...editingExp, subtitle: e.target.value })} style={inputStyle} />
                </div>
              </div>
              <div className="grid-2" style={{ gap: '12px' }}>
                <div>
                  <label style={labelStyle}>Date Range</label>
                  <input required value={editingExp.dateRange} onChange={(e) => setEditingExp({ ...editingExp, dateRange: e.target.value })} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Icon Type</label>
                  <select value={editingExp.iconType} onChange={(e) => setEditingExp({ ...editingExp, iconType: e.target.value })} style={inputStyle}>
                    <option value="work">Work</option>
                    <option value="award">Achievement / Intern</option>
                    <option value="education">Education</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={labelStyle}>Tech Stack (comma-separated)</label>
                <input value={editingExp.techStackText} onChange={(e) => setEditingExp({ ...editingExp, techStackText: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Bullet Points (one per line)</label>
                <textarea rows={4} value={editingExp.detailsText} onChange={(e) => setEditingExp({ ...editingExp, detailsText: e.target.value })} style={inputStyle} />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>Save Experience</button>
                <button type="button" onClick={() => setEditingExp(null)} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>Cancel</button>
              </div>
            </form>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {experiences.map((ex) => (
              <div key={ex.id} style={{ padding: '14px 16px', borderRadius: '10px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <div>
                  <strong>{ex.title}</strong> — <span style={{ color: 'var(--text-secondary)' }}>{ex.subtitle}</span>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-color)' }}>{ex.dateRange}</div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => setEditingExp({ ...ex, techStackText: (ex.techStack || []).join(', '), detailsText: (ex.details || []).join('\n') })} className="btn btn-secondary" style={{ padding: '6px 10px', fontSize: '0.78rem' }}><Edit3 size={14} /></button>
                  <button onClick={async () => { await deleteRecord('experiences', ex.id); await loadAllAdminData(); onDataChanged?.(); }} className="btn btn-secondary" style={{ padding: '6px 10px', fontSize: '0.78rem', color: '#ef4444' }}><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Admin;

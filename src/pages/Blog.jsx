import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, ArrowRight, BookOpen, Tag } from 'lucide-react';
import { defaultBlogPosts } from '../data/defaultPortfolioData';

const Blog = ({ blogPosts }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');

  const posts = useMemo(() => {
    const list = blogPosts?.length ? blogPosts : defaultBlogPosts;
    return list.filter((p) => !p.status || p.status === 'published');
  }, [blogPosts]);

  const allTags = useMemo(() => {
    const tagSet = new Set();
    posts.forEach((p) => (p.tags || []).forEach((t) => tagSet.add(t)));
    return ['all', ...Array.from(tagSet)];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesTag = selectedTag === 'all' || (post.tags || []).includes(selectedTag);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title?.toLowerCase().includes(q) ||
        post.excerpt?.toLowerCase().includes(q) ||
        (post.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesSearch;
    });
  }, [posts, selectedTag, searchQuery]);

  const formatDate = (iso) => {
    if (!iso) return 'Recent';
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return 'Recent';
    }
  };

  return (
    <section className="section" style={{ paddingTop: '130px', minHeight: '85vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h1 style={{ fontSize: '2.75rem', fontWeight: 800, marginBottom: '12px' }}>
          Engineering <span style={{ color: 'var(--accent-color)' }}>Blog</span>
        </h1>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto 16px', borderRadius: '2px' }} />
        <p style={{ color: 'var(--text-secondary)', maxWidth: '620px', margin: '0 auto' }}>
          Notes on AI coding agents, multi-tenant SaaS architecture, full-stack React/Node patterns, and Playwright test automation.
        </p>
      </div>

      {/* Search & Tag Filter */}
      <div className="glass-card" style={{ padding: '20px', marginBottom: '40px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search articles by title, topic, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 14px 12px 42px',
              borderRadius: '10px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'rgba(0,0,0,0.06)',
              color: 'var(--text-primary)',
              outline: 'none',
              fontSize: '0.95rem',
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Tag size={14} style={{ color: 'var(--text-muted)', marginRight: '4px' }} />
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`btn ${selectedTag === tag ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '6px 14px', fontSize: '0.8rem', borderRadius: '20px', textTransform: tag === 'all' ? 'capitalize' : 'none' }}
            >
              {tag === 'all' ? 'All Posts' : tag}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      {filteredPosts.length === 0 ? (
        <div className="glass-card" style={{ padding: '48px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <BookOpen size={36} style={{ color: 'var(--accent-color)', marginBottom: '12px', opacity: 0.7 }} />
          <p>No published articles match your filter yet.</p>
        </div>
      ) : (
        <div className="grid-2">
          {filteredPosts.map((post, idx) => (
            <Link
              key={post.id || post.slug || idx}
              to={`/blog/${post.slug}`}
              className="glass-card"
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', textAlign: 'left' }}
            >
              {post.coverImageUrl ? (
                <div style={{ height: '200px', overflow: 'hidden' }}>
                  <img src={post.coverImageUrl} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ) : (
                <div
                  style={{
                    height: '160px',
                    background: 'linear-gradient(135deg, rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.25) 0%, var(--bg-secondary) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <BookOpen size={40} style={{ color: 'var(--accent-color)', opacity: 0.6 }} />
                </div>
              )}

              <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
                  <Calendar size={14} /> {formatDate(post.publishedAt || post._createdAt)}
                </div>

                <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '10px', lineHeight: 1.35 }}>
                  {post.title}
                </h2>

                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '18px', flex: 1 }}>
                  {post.excerpt || `${(post.content || '').slice(0, 140)}...`}
                </p>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                  {(post.tags || []).slice(0, 3).map((t) => (
                    <span key={t} style={{ fontSize: '0.74rem', padding: '4px 10px', borderRadius: '6px', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>
                      {t}
                    </span>
                  ))}
                </div>

                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent-color)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  Read Article <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default Blog;

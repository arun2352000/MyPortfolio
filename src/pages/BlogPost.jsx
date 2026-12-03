import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { defaultBlogPosts } from '../data/defaultPortfolioData';

const BlogPost = ({ blogPosts }) => {
  const { slug } = useParams();

  const post = useMemo(() => {
    const list = blogPosts?.length ? blogPosts : defaultBlogPosts;
    return list.find((p) => p.slug === slug);
  }, [blogPosts, slug]);

  if (!post) {
    return (
      <section className="section" style={{ paddingTop: '140px', minHeight: '80vh', textAlign: 'center' }}>
        <div className="glass-card" style={{ padding: '48px', maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '12px' }}>Article Not Found</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            The blog post you are looking for may have been moved or is still in draft.
          </p>
          <Link to="/blog" className="btn btn-primary">
            <ArrowLeft size={16} /> Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  const words = (post.content || '').trim().split(/\s+/).length;
  const readMins = Math.max(1, Math.ceil(words / 200));

  const formatDate = (iso) => {
    if (!iso) return 'Recent';
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return 'Recent';
    }
  };

  // Lightweight markdown-style paragraph & heading renderer
  const renderContent = (content) => {
    return (content || '').split('\n\n').map((block, idx) => {
      const trimmed = block.trim();
      if (trimmed.startsWith('### ')) {
        return (
          <h3 key={idx} style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: '24px', marginBottom: '10px' }}>
            {trimmed.replace(/^###\s+/, '')}
          </h3>
        );
      }
      if (trimmed.startsWith('## ')) {
        return (
          <h2 key={idx} style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '28px', marginBottom: '12px' }}>
            {trimmed.replace(/^##\s+/, '')}
          </h2>
        );
      }
      if (trimmed.includes('\n1. ') || trimmed.startsWith('1. ') || trimmed.startsWith('- ')) {
        const items = trimmed.split('\n').filter(Boolean);
        return (
          <ul key={idx} style={{ paddingLeft: '22px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            {items.map((item, i) => (
              <li key={i}>{item.replace(/^(\d+\.|-)\s+/, '').replace(/\*\*/g, '')}</li>
            ))}
          </ul>
        );
      }
      return (
        <p key={idx} style={{ color: 'var(--text-secondary)', fontSize: '1.03rem', lineHeight: 1.8, marginBottom: '16px' }}>
          {trimmed.replace(/\*\*/g, '')}
        </p>
      );
    });
  };

  return (
    <section className="section" style={{ paddingTop: '130px', minHeight: '85vh', maxWidth: '860px' }}>
      <div style={{ textAlign: 'left', marginBottom: '24px' }}>
        <Link to="/blog" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.86rem' }}>
          <ArrowLeft size={15} /> All Articles
        </Link>
      </div>

      <article className="glass-card" style={{ overflow: 'hidden', textAlign: 'left' }}>
        {post.coverImageUrl && (
          <div style={{ height: '300px', overflow: 'hidden' }}>
            <img src={post.coverImageUrl} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}

        <div style={{ padding: '36px' }}>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={15} /> {formatDate(post.publishedAt || post._createdAt)}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={15} /> {readMins} min read
            </span>
          </div>

          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, lineHeight: 1.25, marginBottom: '18px' }}>
            {post.title}
          </h1>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px', paddingBottom: '24px', borderBottom: '1px solid var(--border-color)' }}>
            {(post.tags || []).map((t) => (
              <span key={t} style={{ fontSize: '0.78rem', padding: '4px 12px', borderRadius: '6px', backgroundColor: 'var(--bg-tertiary)', color: 'var(--accent-color)', fontWeight: 600, border: '1px solid var(--border-color)' }}>
                {t}
              </span>
            ))}
          </div>

          <div>{renderContent(post.content)}</div>
        </div>
      </article>
    </section>
  );
};

export default BlogPost;

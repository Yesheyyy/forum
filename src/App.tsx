import React, { useState, useMemo } from 'react';
import { Search, TrendingUp, Users, FileText } from 'lucide-react';
import Navbar from './components/Navbar';
import PostCard from './components/PostCard';
import PostModal from './components/PostModal';
import AuthModal from './components/AuthModal';
import NewPostModal from './components/NewPostModal';
import { usePosts } from './store/PostsContext';
import { useAuth } from './store/AuthContext';
import type { Post, Category } from './types';

export default function App() {
  const { posts } = usePosts();
  const { isAuthenticated } = useAuth();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: 'login' | 'register' }>({ open: false, mode: 'login' });
  const [newPostOpen, setNewPostOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = posts;
    if (activeCategory !== 'all') result = result.filter((p) => p.category === activeCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) =>
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q) ||
        (p.tags ?? []).some((t) => t.toLowerCase().includes(q))
      );
    }
    // Pinned first
    return [...result].sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [posts, activeCategory, searchQuery]);

  const stats = useMemo(() => ({
    total: posts.length,
    categories: new Set(posts.map((p) => p.category)).size,
    totalLikes: posts.reduce((s, p) => s + p.likes.length, 0),
    totalComments: posts.reduce((s, p) => s + p.comments.length, 0),
  }), [posts]);

  const handleNewPost = () => {
    if (!isAuthenticated) { setAuthModal({ open: true, mode: 'login' }); return; }
    setNewPostOpen(true);
  };

  const CATEGORY_COUNTS = useMemo(() => {
    const map: Record<string, number> = {};
    posts.forEach((p) => { map[p.category] = (map[p.category] || 0) + 1; });
    return map;
  }, [posts]);

  return (
    <>
      <Navbar
        onLoginClick={() => setAuthModal({ open: true, mode: 'login' })}
        onRegisterClick={() => setAuthModal({ open: true, mode: 'register' })}
        onNewPost={handleNewPost}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main style={styles.main}>
        <div style={styles.container}>
          {/* Sidebar */}
          <aside style={styles.sidebar}>
            {/* Hero */}
            <div style={styles.heroCard}>
              <div style={styles.heroIcon}>🐉</div>
              <h1 style={styles.heroTitle}>Druk Forum</h1>
              <p style={styles.heroSub}>The digital hearth of Bhutan — where every voice matters in building our nation's future.</p>
              {!isAuthenticated && (
                <button style={styles.joinBtn} onClick={() => setAuthModal({ open: true, mode: 'register' })}>
                  Join the Community
                </button>
              )}
            </div>

            {/* Stats */}
            <div style={styles.statsCard}>
              <h3 style={styles.sectionTitle}>Community Stats</h3>
              <div style={styles.statRow}><TrendingUp size={15} style={{ color: 'var(--gold)' }} /><span>Posts</span><strong>{stats.total}</strong></div>
              <div style={styles.statRow}><FileText size={15} style={{ color: 'var(--saffron)' }} /><span>Categories</span><strong>{stats.categories}</strong></div>
              <div style={styles.statRow}><Users size={15} style={{ color: 'var(--sky)' }} /><span>Total Likes</span><strong>{stats.totalLikes}</strong></div>
            </div>

            {/* Categories breakdown */}
            <div style={styles.statsCard}>
              <h3 style={styles.sectionTitle}>Browse Categories</h3>
              {[
                { id: 'announcements', emoji: '📢', label: 'Announcements' },
                { id: 'suggestions', emoji: '💡', label: 'Suggestions' },
                { id: 'general', emoji: '💬', label: 'General' },
                { id: 'events', emoji: '🎉', label: 'Events' },
                { id: 'policies', emoji: '📜', label: 'Policies' },
                { id: 'creativity', emoji: '🎨', label: 'Creativity' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  style={{ ...styles.catRow, ...(activeCategory === cat.id ? styles.catRowActive : {}) }}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span>{cat.emoji}</span>
                  <span style={{ flex: 1, textAlign: 'left' }}>{cat.label}</span>
                  <span style={styles.catCount}>{CATEGORY_COUNTS[cat.id] ?? 0}</span>
                </button>
              ))}
            </div>
          </aside>

          {/* Feed */}
          <section style={styles.feed}>
            {/* Search */}
            <div style={styles.searchWrap}>
              <Search size={16} style={styles.searchIcon} />
              <input
                style={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts, authors, tags…"
              />
              {searchQuery && (
                <button style={styles.clearSearch} onClick={() => setSearchQuery('')}>✕</button>
              )}
            </div>

            {/* Results count */}
            <div style={styles.resultsInfo}>
              {searchQuery
                ? `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${searchQuery}"`
                : activeCategory === 'all'
                ? `All posts (${filtered.length})`
                : `${filtered.length} post${filtered.length !== 1 ? 's' : ''}`}
            </div>

            {/* Posts grid */}
            {filtered.length === 0 ? (
              <div style={styles.empty}>
                <div style={styles.emptyIcon}>🏔️</div>
                <h3 style={styles.emptyTitle}>No posts found</h3>
                <p style={styles.emptySub}>
                  {searchQuery ? 'Try different keywords.' : 'Be the first to post in this category!'}
                </p>
                {isAuthenticated && (
                  <button style={styles.emptyBtn} onClick={() => setNewPostOpen(true)}>Create Post</button>
                )}
              </div>
            ) : (
              <div style={styles.grid}>
                {filtered.map((post) => (
                  <PostCard key={post.id} post={post} onClick={() => setSelectedPost(post)} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <span>🐉 Druk Forum — Tashi Delek</span>
          <span style={{ color: 'var(--text-3)' }}>Built for the people of Bhutan</span>
        </div>
      </footer>

      {/* Modals */}
      {selectedPost && (
        <PostModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          onLoginPrompt={() => { setSelectedPost(null); setAuthModal({ open: true, mode: 'login' }); }}
        />
      )}
      {authModal.open && (
        <AuthModal
          initialMode={authModal.mode}
          onClose={() => setAuthModal({ open: false, mode: 'login' })}
        />
      )}
      {newPostOpen && <NewPostModal onClose={() => setNewPostOpen(false)} />}
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: { padding: '24px 16px', maxWidth: '1400px', margin: '0 auto' },
  container: { display: 'flex', gap: '24px', alignItems: 'flex-start' },
  sidebar: { width: '280px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '16px', position: 'sticky', top: '100px' },
  heroCard: {
    background: 'linear-gradient(135deg, rgba(201,168,76,0.12), rgba(192,57,43,0.08))',
    border: '1px solid var(--gold-dim)',
    borderRadius: 'var(--radius-lg)', padding: '24px',
    textAlign: 'center',
  },
  heroIcon: { fontSize: '3rem', marginBottom: '12px' },
  heroTitle: { fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--gold)', marginBottom: '8px' },
  heroSub: { fontSize: '0.825rem', color: 'var(--text-2)', lineHeight: 1.6, marginBottom: '16px' },
  joinBtn: {
    width: '100%', padding: '10px',
    background: 'linear-gradient(135deg, var(--gold-dim), var(--gold))',
    color: '#0a0805', fontWeight: 700, fontSize: '0.875rem',
    borderRadius: '8px',
  },
  statsCard: {
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', padding: '16px',
  },
  sectionTitle: {
    fontFamily: 'var(--font-display)', fontSize: '0.8rem',
    color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase',
    marginBottom: '12px',
  },
  statRow: {
    display: 'flex', alignItems: 'center', gap: '8px',
    padding: '6px 0', borderBottom: '1px solid var(--border)',
    fontSize: '0.85rem', color: 'var(--text-2)',
  },
  catRow: {
    display: 'flex', alignItems: 'center', gap: '8px',
    padding: '8px', borderRadius: '8px',
    fontSize: '0.85rem', color: 'var(--text-2)',
    width: '100%', transition: 'all var(--transition)',
  },
  catRowActive: { background: 'rgba(201,168,76,0.1)', color: 'var(--gold)' },
  catCount: {
    fontSize: '0.75rem', color: 'var(--text-3)',
    background: 'var(--bg-3)', padding: '2px 8px', borderRadius: '10px',
  },
  feed: { flex: 1, minWidth: 0 },
  searchWrap: {
    position: 'relative', marginBottom: '16px',
  },
  searchIcon: { position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' },
  searchInput: {
    width: '100%',
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: '10px', padding: '11px 16px 11px 42px',
    color: 'var(--text)', fontSize: '0.9rem', outline: 'none',
  },
  clearSearch: {
    position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
    color: 'var(--text-3)', fontSize: '0.85rem',
  },
  resultsInfo: { fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: '16px' },
  grid: { display: 'flex', flexDirection: 'column', gap: '12px' },
  empty: {
    textAlign: 'center', padding: '60px 20px',
    background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
    border: '1px solid var(--border)',
  },
  emptyIcon: { fontSize: '3rem', marginBottom: '16px' },
  emptyTitle: { fontFamily: 'var(--font-display)', color: 'var(--text-2)', marginBottom: '8px' },
  emptySub: { color: 'var(--text-3)', fontSize: '0.875rem', marginBottom: '20px' },
  emptyBtn: {
    background: 'linear-gradient(135deg, var(--gold-dim), var(--gold))',
    color: '#0a0805', fontWeight: 700,
    padding: '10px 24px', borderRadius: '8px',
    fontSize: '0.875rem',
  },
  footer: {
    borderTop: '1px solid var(--border)',
    padding: '20px 24px', marginTop: '40px',
  },
  footerInner: {
    maxWidth: '1400px', margin: '0 auto',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    fontSize: '0.825rem', color: 'var(--text-2)',
  },
};

import React, { useState } from 'react';
import { LogOut, PenSquare, User, Menu, X } from 'lucide-react';
import { useAuth } from '../store/AuthContext';

interface NavbarProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
  onNewPost: () => void;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

const CATEGORIES = [
  { id: 'all', label: 'All Posts', emoji: '🏠' },
  { id: 'announcements', label: 'Announcements', emoji: '📢' },
  { id: 'suggestions', label: 'Suggestions', emoji: '💡' },
  { id: 'general', label: 'General', emoji: '💬' },
  { id: 'events', label: 'Events', emoji: '🎉' },
  { id: 'policies', label: 'Policies', emoji: '📜' },
  { id: 'creativity', label: 'Creativity', emoji: '🎨' },
];

export default function Navbar({ onLoginClick, onRegisterClick, onNewPost, activeCategory, onCategoryChange }: NavbarProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header style={styles.header}>
      <div style={styles.top}>
        <div style={styles.brand}>
          <span style={styles.dragon}>🐉</span>
          <div>
            <div style={styles.brandName}>Druk Forum</div>
            <div style={styles.brandSub}>Voice of Bhutan</div>
          </div>
        </div>

        {/* Desktop auth */}
        <div style={{ ...styles.authArea, display: 'flex' }}>
          {isAuthenticated && user ? (
            <>
              <div style={styles.userChip}>
                <span style={styles.avatarBadge}>{user.avatar}</span>
                <span style={styles.username}>{user.username}</span>
              </div>
              <button style={styles.primaryBtn} onClick={onNewPost}>
                <PenSquare size={15} /> New Post
              </button>
              <button style={styles.iconBtn} onClick={logout} title="Logout">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <button style={styles.ghostBtn} onClick={onLoginClick}>
                <User size={15} /> Sign In
              </button>
              <button style={styles.primaryBtn} onClick={onRegisterClick}>
                Join Forum
              </button>
            </>
          )}
          <button style={styles.menuBtn} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Category nav */}
      <nav style={styles.nav}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            style={{ ...styles.navBtn, ...(activeCategory === cat.id ? styles.navBtnActive : {}) }}
            onClick={() => { onCategoryChange(cat.id); setMobileOpen(false); }}
          >
            <span>{cat.emoji}</span> {cat.label}
          </button>
        ))}
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={styles.mobileMenu}>
          {!isAuthenticated && (
            <div style={styles.mobileAuth}>
              <button style={styles.ghostBtn} onClick={() => { onLoginClick(); setMobileOpen(false); }}>Sign In</button>
              <button style={styles.primaryBtn} onClick={() => { onRegisterClick(); setMobileOpen(false); }}>Join Forum</button>
            </div>
          )}
          {isAuthenticated && (
            <div style={styles.mobileAuth}>
              <button style={styles.primaryBtn} onClick={() => { onNewPost(); setMobileOpen(false); }}>
                <PenSquare size={15} /> New Post
              </button>
              <button style={styles.ghostBtn} onClick={() => { logout(); setMobileOpen(false); }}>
                <LogOut size={15} /> Logout
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    position: 'sticky', top: 0, zIndex: 100,
    background: 'rgba(10,10,15,0.95)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border)',
    boxShadow: '0 2px 20px rgba(0,0,0,0.4)',
  },
  top: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '14px 24px',
    maxWidth: '1400px', margin: '0 auto',
  },
  brand: { display: 'flex', alignItems: 'center', gap: '12px' },
  dragon: { fontSize: '2rem', lineHeight: 1 },
  brandName: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.25rem', color: 'var(--gold)',
    letterSpacing: '0.05em',
  },
  brandSub: { fontSize: '0.7rem', color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase' },
  authArea: { display: 'flex', alignItems: 'center', gap: '10px' },
  userChip: {
    display: 'flex', alignItems: 'center', gap: '8px',
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    borderRadius: '20px', padding: '6px 14px',
  },
  avatarBadge: { fontSize: '1.1rem' },
  username: { fontSize: '0.875rem', color: 'var(--text)', fontWeight: 600 },
  primaryBtn: {
    background: 'linear-gradient(135deg, var(--gold-dim), var(--gold))',
    color: '#0a0805', fontWeight: 700, fontSize: '0.85rem',
    padding: '8px 16px', borderRadius: '8px',
    display: 'flex', alignItems: 'center', gap: '6px',
    transition: 'opacity var(--transition)',
  },
  ghostBtn: {
    background: 'transparent', border: '1px solid var(--border)',
    color: 'var(--text-2)', fontSize: '0.85rem',
    padding: '8px 16px', borderRadius: '8px',
    display: 'flex', alignItems: 'center', gap: '6px',
    transition: 'border-color var(--transition), color var(--transition)',
  },
  iconBtn: {
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    color: 'var(--text-3)', padding: '8px', borderRadius: '8px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'color var(--transition)',
  },
  menuBtn: {
    display: 'none',
    color: 'var(--text-2)', padding: '6px',
    '@media (max-width: 768px)': { display: 'flex' },
  },
  nav: {
    display: 'flex', gap: '4px', padding: '0 24px 12px',
    maxWidth: '1400px', margin: '0 auto',
    overflowX: 'auto',
  },
  navBtn: {
    padding: '7px 14px', borderRadius: '20px',
    fontSize: '0.82rem', color: 'var(--text-2)',
    display: 'flex', alignItems: 'center', gap: '5px',
    whiteSpace: 'nowrap',
    transition: 'all var(--transition)',
    border: '1px solid transparent',
  },
  navBtnActive: {
    background: 'rgba(201,168,76,0.12)',
    border: '1px solid var(--gold-dim)',
    color: 'var(--gold)',
  },
  mobileMenu: {
    padding: '12px 24px 16px',
    borderTop: '1px solid var(--border)',
  },
  mobileAuth: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
};

import React, { useState } from 'react';
import { Heart, MessageCircle, Trash2, Pin, Tag } from 'lucide-react';
import type { Post } from '../types';
import { useAuth } from '../store/AuthContext';
import { usePosts } from '../store/PostsContext';
import { formatDistanceToNow } from 'date-fns';

interface PostCardProps {
  post: Post;
  onClick: () => void;
}

const CATEGORY_META: Record<string, { label: string; color: string; emoji: string }> = {
  announcements: { label: 'Announcement', color: '#c0392b', emoji: '📢' },
  suggestions: { label: 'Suggestion', color: '#e67e22', emoji: '💡' },
  general: { label: 'General', color: '#2980b9', emoji: '💬' },
  events: { label: 'Event', color: '#27ae60', emoji: '🎉' },
  policies: { label: 'Policy', color: '#8e44ad', emoji: '📜' },
  creativity: { label: 'Creativity', color: '#c9a84c', emoji: '🎨' },
};

export default function PostCard({ post, onClick }: PostCardProps) {
  const { user, isAuthenticated } = useAuth();
  const { likePost, deletePost } = usePosts();
  const [likeAnim, setLikeAnim] = useState(false);

  const meta = CATEGORY_META[post.category] ?? CATEGORY_META.general;
  const isLiked = user ? post.likes.includes(user.id) : false;
  const canDelete = user && (user.id === post.authorId || user.email === 'admin@drukforum.bt');

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) return;
    setLikeAnim(true);
    likePost(post.id);
    setTimeout(() => setLikeAnim(false), 300);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Delete this post?')) deletePost(post.id);
  };

  const timeAgo = formatDistanceToNow(new Date(post.createdAt), { addSuffix: true });

  return (
    <article style={styles.card} onClick={onClick} className="animate-fade">
      {post.pinned && (
        <div style={styles.pinnedBanner}>
          <Pin size={12} /> Pinned Post
        </div>
      )}
      <div style={styles.cardTop}>
        <span style={{ ...styles.categoryBadge, background: `${meta.color}22`, color: meta.color, borderColor: `${meta.color}44` }}>
          {meta.emoji} {meta.label}
        </span>
        {canDelete && (
          <button style={styles.deleteBtn} onClick={handleDelete} title="Delete post">
            <Trash2 size={14} />
          </button>
        )}
      </div>

      <h3 style={styles.title}>{post.title}</h3>
      <p style={styles.excerpt}>{post.content.slice(0, 180)}{post.content.length > 180 ? '…' : ''}</p>

      {post.tags && post.tags.length > 0 && (
        <div style={styles.tags}>
          <Tag size={12} style={{ color: 'var(--text-3)' }} />
          {post.tags.slice(0, 4).map((tag) => (
            <span key={tag} style={styles.tag}>#{tag}</span>
          ))}
        </div>
      )}

      <div style={styles.footer}>
        <div style={styles.author}>
          <span style={styles.avatar}>{post.authorAvatar}</span>
          <span style={styles.authorName}>{post.authorName}</span>
          <span style={styles.dot}>·</span>
          <span style={styles.time}>{timeAgo}</span>
        </div>
        <div style={styles.actions}>
          <button
            style={{ ...styles.actionBtn, ...(isLiked ? styles.actionLiked : {}), transform: likeAnim ? 'scale(1.3)' : 'scale(1)' }}
            onClick={handleLike}
          >
            <Heart size={14} fill={isLiked ? 'currentColor' : 'none'} /> {post.likes.length}
          </button>
          <div style={styles.actionBtn}>
            <MessageCircle size={14} /> {post.comments.length}
          </div>
        </div>
      </div>
    </article>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: '20px',
    cursor: 'pointer',
    transition: 'border-color 200ms, transform 200ms, box-shadow 200ms',
    position: 'relative',
    overflow: 'hidden',
  },
  pinnedBanner: {
    display: 'flex', alignItems: 'center', gap: '5px',
    background: 'rgba(201,168,76,0.1)', borderBottom: '1px solid rgba(201,168,76,0.2)',
    color: 'var(--gold)', fontSize: '0.72rem', fontWeight: 600,
    padding: '5px 20px', margin: '-20px -20px 16px',
    letterSpacing: '0.05em', textTransform: 'uppercase',
  },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
  categoryBadge: {
    display: 'inline-flex', alignItems: 'center', gap: '5px',
    padding: '3px 10px', borderRadius: '12px',
    fontSize: '0.75rem', fontWeight: 600, border: '1px solid',
  },
  deleteBtn: {
    color: 'var(--text-3)', padding: '4px',
    borderRadius: '6px',
    transition: 'color var(--transition)',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: '1rem', color: 'var(--text)',
    marginBottom: '10px', lineHeight: 1.4,
  },
  excerpt: { color: 'var(--text-2)', fontSize: '0.875rem', lineHeight: 1.65, marginBottom: '12px' },
  tags: { display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' },
  tag: { fontSize: '0.72rem', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' },
  footer: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  author: { display: 'flex', alignItems: 'center', gap: '6px' },
  avatar: { fontSize: '1rem' },
  authorName: { fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-2)' },
  dot: { color: 'var(--text-3)' },
  time: { fontSize: '0.78rem', color: 'var(--text-3)' },
  actions: { display: 'flex', gap: '12px' },
  actionBtn: {
    display: 'flex', alignItems: 'center', gap: '5px',
    color: 'var(--text-3)', fontSize: '0.8rem',
    transition: 'all var(--transition)',
  },
  actionLiked: { color: 'var(--crimson-light)' },
};

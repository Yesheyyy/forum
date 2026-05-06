import React, { useState } from 'react';
import { X, Heart, Send } from 'lucide-react';
import type { Post } from '../types';
import { useAuth } from '../store/AuthContext';
import { usePosts } from '../store/PostsContext';
import { CommentSchema } from '../lib/schemas';
import { formatDistanceToNow } from 'date-fns';

interface PostModalProps {
  post: Post;
  onClose: () => void;
  onLoginPrompt: () => void;
}

const CATEGORY_META: Record<string, { label: string; color: string; emoji: string }> = {
  announcements: { label: 'Announcement', color: '#c0392b', emoji: '📢' },
  suggestions: { label: 'Suggestion', color: '#e67e22', emoji: '💡' },
  general: { label: 'General', color: '#2980b9', emoji: '💬' },
  events: { label: 'Event', color: '#27ae60', emoji: '🎉' },
  policies: { label: 'Policy', color: '#8e44ad', emoji: '📜' },
  creativity: { label: 'Creativity', color: '#c9a84c', emoji: '🎨' },
};

export default function PostModal({ post, onClose, onLoginPrompt }: PostModalProps) {
  const { user, isAuthenticated } = useAuth();
  const { likePost, addComment, likeComment, posts } = usePosts();
  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState('');

  // Always get fresh post from context
  const livePost = posts.find((p) => p.id === post.id) ?? post;
  const meta = CATEGORY_META[livePost.category] ?? CATEGORY_META.general;
  const isLiked = user ? livePost.likes.includes(user.id) : false;

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) { onLoginPrompt(); return; }
    const result = CommentSchema.safeParse({ content: commentText });
    if (!result.success) { setCommentError(result.error.errors[0].message); return; }
    addComment(livePost.id, commentText.trim());
    setCommentText('');
    setCommentError('');
  };

  return (
    <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={styles.modal} className="animate-fade">
        <div style={styles.header}>
          <span style={{ ...styles.catBadge, background: `${meta.color}22`, color: meta.color }}>
            {meta.emoji} {meta.label}
          </span>
          <button style={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <div style={styles.body}>
          <h2 style={styles.title}>{livePost.title}</h2>
          <div style={styles.authorRow}>
            <span style={styles.avatar}>{livePost.authorAvatar}</span>
            <div>
              <div style={styles.authorName}>{livePost.authorName}</div>
              <div style={styles.time}>{formatDistanceToNow(new Date(livePost.createdAt), { addSuffix: true })}</div>
            </div>
          </div>

          <div style={styles.content}>
            {livePost.content.split('\n').map((para, i) => (
              <p key={i} style={{ marginBottom: '12px' }}>{para}</p>
            ))}
          </div>

          {livePost.tags && livePost.tags.length > 0 && (
            <div style={styles.tags}>
              {livePost.tags.map((tag) => <span key={tag} style={styles.tag}>#{tag}</span>)}
            </div>
          )}

          <div style={styles.likeRow}>
            <button
              style={{ ...styles.likeBtn, ...(isLiked ? styles.likeBtnActive : {}) }}
              onClick={() => isAuthenticated ? likePost(livePost.id) : onLoginPrompt()}
            >
              <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
              {livePost.likes.length} {livePost.likes.length === 1 ? 'like' : 'likes'}
            </button>
          </div>

          {/* Comments */}
          <div style={styles.commentsSection}>
            <h3 style={styles.commentsTitle}>
              Comments ({livePost.comments.length})
            </h3>

            {livePost.comments.length === 0 && (
              <div style={styles.noComments}>No comments yet. Be the first to share your thoughts!</div>
            )}

            {livePost.comments.map((comment) => {
              const commentLiked = user ? comment.likes.includes(user.id) : false;
              return (
                <div key={comment.id} style={styles.comment}>
                  <div style={styles.commentHeader}>
                    <span style={styles.cAvatar}>{comment.authorAvatar}</span>
                    <span style={styles.cName}>{comment.authorName}</span>
                    <span style={styles.cTime}>{formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}</span>
                    <button
                      style={{ ...styles.cLike, ...(commentLiked ? styles.cLikeActive : {}) }}
                      onClick={() => isAuthenticated ? likeComment(livePost.id, comment.id) : onLoginPrompt()}
                    >
                      <Heart size={12} fill={commentLiked ? 'currentColor' : 'none'} /> {comment.likes.length}
                    </button>
                  </div>
                  <p style={styles.cContent}>{comment.content}</p>
                </div>
              );
            })}

            {/* Comment form */}
            {isAuthenticated ? (
              <form onSubmit={handleComment} style={styles.commentForm}>
                <div style={styles.commentInputWrap}>
                  <span style={styles.avatar}>{user?.avatar}</span>
                  <textarea
                    style={styles.commentInput}
                    value={commentText}
                    onChange={(e) => { setCommentText(e.target.value); setCommentError(''); }}
                    placeholder="Share your thoughts…"
                    rows={2}
                  />
                </div>
                {commentError && <span style={styles.error}>{commentError}</span>}
                <button type="submit" style={styles.sendBtn}>
                  <Send size={14} /> Post Comment
                </button>
              </form>
            ) : (
              <div style={styles.loginPrompt}>
                <button style={styles.loginLink} onClick={onLoginPrompt}>Sign in</button> to leave a comment
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed', inset: 0, zIndex: 200,
    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '16px',
  },
  modal: {
    background: 'var(--bg-2)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '680px',
    maxHeight: '90vh', overflowY: 'auto',
    boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
  },
  header: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '16px 20px', borderBottom: '1px solid var(--border)',
    position: 'sticky', top: 0, background: 'var(--bg-2)', zIndex: 1,
  },
  catBadge: {
    padding: '4px 12px', borderRadius: '12px',
    fontSize: '0.78rem', fontWeight: 600,
  },
  closeBtn: { color: 'var(--text-3)', padding: '4px', borderRadius: '6px' },
  body: { padding: '24px' },
  title: { fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: 'var(--gold)', marginBottom: '16px', lineHeight: 1.3 },
  authorRow: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' },
  avatar: { fontSize: '1.4rem' },
  authorName: { fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)' },
  time: { fontSize: '0.78rem', color: 'var(--text-3)' },
  content: { color: 'var(--text)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '16px' },
  tags: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' },
  tag: { fontSize: '0.75rem', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', background: 'var(--bg-3)', padding: '2px 8px', borderRadius: '4px' },
  likeRow: { display: 'flex', paddingBottom: '20px', borderBottom: '1px solid var(--border)', marginBottom: '20px' },
  likeBtn: {
    display: 'flex', alignItems: 'center', gap: '6px',
    padding: '8px 16px', borderRadius: '8px',
    border: '1px solid var(--border)',
    color: 'var(--text-2)', fontSize: '0.875rem',
    transition: 'all var(--transition)',
  },
  likeBtnActive: { background: 'rgba(192,57,43,0.15)', borderColor: 'var(--crimson)', color: 'var(--crimson-light)' },
  commentsSection: {},
  commentsTitle: {
    fontFamily: 'var(--font-display)', fontSize: '1rem',
    color: 'var(--text-2)', marginBottom: '16px',
  },
  noComments: { color: 'var(--text-3)', fontSize: '0.875rem', fontStyle: 'italic', marginBottom: '20px' },
  comment: {
    padding: '14px',
    background: 'var(--bg-3)', borderRadius: '10px',
    marginBottom: '10px', border: '1px solid var(--border)',
  },
  commentHeader: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' },
  cAvatar: { fontSize: '1rem' },
  cName: { fontWeight: 700, fontSize: '0.8rem', color: 'var(--text)', flex: 1 },
  cTime: { fontSize: '0.72rem', color: 'var(--text-3)' },
  cLike: {
    display: 'flex', alignItems: 'center', gap: '4px',
    color: 'var(--text-3)', fontSize: '0.75rem',
    transition: 'color var(--transition)',
  },
  cLikeActive: { color: 'var(--crimson-light)' },
  cContent: { color: 'var(--text-2)', fontSize: '0.875rem', lineHeight: 1.6 },
  commentForm: { marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' },
  commentInputWrap: { display: 'flex', gap: '10px', alignItems: 'flex-start' },
  commentInput: {
    flex: 1,
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    borderRadius: '8px', padding: '10px 14px',
    color: 'var(--text)', fontSize: '0.875rem',
    resize: 'vertical', outline: 'none',
  },
  error: { color: 'var(--crimson-light)', fontSize: '0.78rem' },
  sendBtn: {
    alignSelf: 'flex-end',
    display: 'flex', alignItems: 'center', gap: '6px',
    background: 'linear-gradient(135deg, var(--gold-dim), var(--gold))',
    color: '#0a0805', fontWeight: 700, fontSize: '0.85rem',
    padding: '8px 18px', borderRadius: '8px',
  },
  loginPrompt: {
    marginTop: '16px',
    padding: '16px', background: 'var(--bg-3)',
    borderRadius: '8px', textAlign: 'center',
    color: 'var(--text-2)', fontSize: '0.875rem',
  },
  loginLink: {
    color: 'var(--gold)', fontWeight: 700,
    textDecoration: 'underline',
  },
};

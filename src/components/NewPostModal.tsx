import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { usePosts } from '../store/PostsContext';
import { PostSchema } from '../lib/schemas';
import type { Category } from '../types';

interface NewPostModalProps {
  onClose: () => void;
}

const CATEGORIES: { id: Category; label: string; emoji: string }[] = [
  { id: 'announcements', label: 'Announcement', emoji: '📢' },
  { id: 'suggestions', label: 'Suggestion', emoji: '💡' },
  { id: 'general', label: 'General', emoji: '💬' },
  { id: 'events', label: 'Event', emoji: '🎉' },
  { id: 'policies', label: 'Policy', emoji: '📜' },
  { id: 'creativity', label: 'Creativity', emoji: '🎨' },
];

export default function NewPostModal({ onClose }: NewPostModalProps) {
  const { createPost } = usePosts();
  const [form, setForm] = useState({ title: '', content: '', category: 'general' as Category, tags: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = PostSchema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.errors.forEach((err) => { if (err.path[0]) errs[String(err.path[0])] = err.message; });
      setErrors(errs);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      createPost(form.title, form.content, form.category, form.tags);
      setLoading(false);
      onClose();
    }, 400);
  };

  return (
    <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={styles.modal} className="animate-fade">
        <div style={styles.header}>
          <h2 style={styles.title}>Create New Post</h2>
          <button style={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} style={styles.body}>
          {/* Category */}
          <div style={styles.field}>
            <label style={styles.label}>Category</label>
            <div style={styles.catGrid}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  style={{ ...styles.catBtn, ...(form.category === cat.id ? styles.catBtnActive : {}) }}
                  onClick={() => setForm({ ...form, category: cat.id })}
                >
                  {cat.emoji} {cat.label}
                </button>
              ))}
            </div>
            {errors.category && <span style={styles.error}>{errors.category}</span>}
          </div>

          {/* Title */}
          <div style={styles.field}>
            <label style={styles.label}>Title</label>
            <input
              style={{ ...styles.input, ...(errors.title ? styles.inputError : {}) }}
              value={form.title}
              placeholder="Give your post a clear, descriptive title…"
              onChange={(e) => { setForm({ ...form, title: e.target.value }); setErrors({ ...errors, title: '' }); }}
            />
            <div style={styles.hint}>{form.title.length}/120 characters</div>
            {errors.title && <span style={styles.error}>{errors.title}</span>}
          </div>

          {/* Content */}
          <div style={styles.field}>
            <label style={styles.label}>Content</label>
            <textarea
              style={{ ...styles.input, ...styles.textarea, ...(errors.content ? styles.inputError : {}) }}
              value={form.content}
              placeholder="Share your thoughts, ideas, or information with the Bhutanese community…"
              rows={8}
              onChange={(e) => { setForm({ ...form, content: e.target.value }); setErrors({ ...errors, content: '' }); }}
            />
            <div style={styles.hint}>{form.content.length}/5000 characters</div>
            {errors.content && <span style={styles.error}>{errors.content}</span>}
          </div>

          {/* Tags */}
          <div style={styles.field}>
            <label style={styles.label}>Tags <span style={{ color: 'var(--text-3)' }}>(optional, comma-separated)</span></label>
            <input
              style={styles.input}
              value={form.tags}
              placeholder="culture, thimphu, festival…"
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
            />
          </div>

          <div style={styles.footer}>
            <button type="button" style={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" style={styles.submitBtn} disabled={loading}>
              <Send size={15} /> {loading ? 'Publishing…' : 'Publish Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed', inset: 0, zIndex: 300,
    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '16px',
  },
  modal: {
    background: 'var(--bg-2)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '640px',
    maxHeight: '92vh', overflowY: 'auto',
    boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
  },
  header: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '20px 24px', borderBottom: '1px solid var(--border)',
    position: 'sticky', top: 0, background: 'var(--bg-2)', zIndex: 1,
  },
  title: { fontFamily: 'var(--font-display)', color: 'var(--gold)', fontSize: '1.2rem' },
  closeBtn: { color: 'var(--text-3)', padding: '4px', borderRadius: '6px' },
  body: { padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' },
  field: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-2)' },
  catGrid: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  catBtn: {
    padding: '7px 14px', borderRadius: '20px',
    border: '1px solid var(--border)', color: 'var(--text-2)',
    fontSize: '0.8rem', transition: 'all var(--transition)',
  },
  catBtnActive: {
    background: 'rgba(201,168,76,0.15)', border: '1px solid var(--gold)',
    color: 'var(--gold)',
  },
  input: {
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    borderRadius: '8px', padding: '10px 14px',
    color: 'var(--text)', fontSize: '0.9rem',
    outline: 'none', width: '100%',
  },
  inputError: { borderColor: 'var(--crimson)' },
  textarea: { resize: 'vertical' },
  hint: { fontSize: '0.75rem', color: 'var(--text-3)', textAlign: 'right' as const },
  error: { fontSize: '0.78rem', color: 'var(--crimson-light)' },
  footer: { display: 'flex', gap: '12px', justifyContent: 'flex-end' },
  cancelBtn: {
    padding: '10px 20px', borderRadius: '8px',
    border: '1px solid var(--border)', color: 'var(--text-2)',
    fontSize: '0.875rem',
  },
  submitBtn: {
    display: 'flex', alignItems: 'center', gap: '8px',
    background: 'linear-gradient(135deg, var(--gold-dim), var(--gold))',
    color: '#0a0805', fontWeight: 700, fontSize: '0.875rem',
    padding: '10px 24px', borderRadius: '8px',
  },
};

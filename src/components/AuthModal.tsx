import React, { useState } from 'react';
import { X, Eye, EyeOff, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../store/AuthContext';
import { LoginSchema, RegisterSchema } from '../lib/schemas';
import type { LoginFormData, RegisterFormData } from '../lib/schemas';

interface AuthModalProps {
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

type Mode = 'login' | 'register';

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <span style={{ color: 'var(--crimson-light)', fontSize: '0.78rem', marginTop: '4px', display: 'block' }}>{msg}</span>;
}

export default function AuthModal({ onClose, initialMode = 'login' }: AuthModalProps) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [loginData, setLoginData] = useState<LoginFormData>({ email: '', password: '', keepLoggedIn: false });
  const [regData, setRegData] = useState<RegisterFormData>({ username: '', email: '', password: '', confirmPassword: '', bio: '' });

  const clearErrors = () => { setFieldErrors({}); setServerError(''); };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();
    const result = LoginSchema.safeParse(loginData);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.errors.forEach((err) => { if (err.path[0]) errs[String(err.path[0])] = err.message; });
      setFieldErrors(errs);
      return;
    }
    setLoading(true);
    const res = await login(result.data);
    setLoading(false);
    if (!res.success) { setServerError(res.error ?? 'Login failed'); return; }
    onClose();
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();
    const result = RegisterSchema.safeParse(regData);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.errors.forEach((err) => { if (err.path[0]) errs[String(err.path[0])] = err.message; });
      setFieldErrors(errs);
      return;
    }
    setLoading(true);
    const res = await register(result.data);
    setLoading(false);
    if (!res.success) { setServerError(res.error ?? 'Registration failed'); return; }
    onClose();
  };

  return (
    <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={styles.modal} className="animate-fade">
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.dragonIcon}>🐉</div>
          <h2 style={styles.title}>{mode === 'login' ? 'Welcome Back' : 'Join Druk Forum'}</h2>
          <p style={styles.subtitle}>{mode === 'login' ? 'Sign in to your account' : 'Create your account'}</p>
          <button style={styles.closeBtn} onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button style={{ ...styles.tab, ...(mode === 'login' ? styles.tabActive : {}) }} onClick={() => { setMode('login'); clearErrors(); }}>
            <LogIn size={15} /> Sign In
          </button>
          <button style={{ ...styles.tab, ...(mode === 'register' ? styles.tabActive : {}) }} onClick={() => { setMode('register'); clearErrors(); }}>
            <UserPlus size={15} /> Register
          </button>
        </div>

        {/* Forms */}
        <div style={styles.body}>
          {serverError && <div style={styles.serverError}>{serverError}</div>}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} style={styles.form}>
              <div style={styles.field}>
                <label style={styles.label}>Email Address</label>
                <input style={{ ...styles.input, ...(fieldErrors.email ? styles.inputError : {}) }}
                  type="email" value={loginData.email} placeholder="you@example.bt"
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} />
                <FieldError msg={fieldErrors.email} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Password</label>
                <div style={styles.passWrap}>
                  <input style={{ ...styles.input, ...styles.inputPass, ...(fieldErrors.password ? styles.inputError : {}) }}
                    type={showPass ? 'text' : 'password'} value={loginData.password} placeholder="••••••••"
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} />
                  <button type="button" style={styles.eyeBtn} onClick={() => setShowPass(!showPass)}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <FieldError msg={fieldErrors.password} />
              </div>
              <label style={styles.checkLabel}>
                <input type="checkbox" checked={loginData.keepLoggedIn}
                  onChange={(e) => setLoginData({ ...loginData, keepLoggedIn: e.target.checked })} style={styles.checkbox} />
                <span>Keep me logged in</span>
              </label>
              <button type="submit" style={styles.submitBtn} disabled={loading}>
                {loading ? 'Signing in…' : 'Sign In'}
              </button>
              <p style={styles.hint}>Demo: admin@drukforum.bt / Admin1234</p>
            </form>
          ) : (
            <form onSubmit={handleRegister} style={styles.form}>
              <div style={styles.field}>
                <label style={styles.label}>Username</label>
                <input style={{ ...styles.input, ...(fieldErrors.username ? styles.inputError : {}) }}
                  type="text" value={regData.username} placeholder="YourDrukName"
                  onChange={(e) => setRegData({ ...regData, username: e.target.value })} />
                <FieldError msg={fieldErrors.username} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Email Address</label>
                <input style={{ ...styles.input, ...(fieldErrors.email ? styles.inputError : {}) }}
                  type="email" value={regData.email} placeholder="you@example.bt"
                  onChange={(e) => setRegData({ ...regData, email: e.target.value })} />
                <FieldError msg={fieldErrors.email} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Password</label>
                <div style={styles.passWrap}>
                  <input style={{ ...styles.input, ...styles.inputPass, ...(fieldErrors.password ? styles.inputError : {}) }}
                    type={showPass ? 'text' : 'password'} value={regData.password} placeholder="Min 8 chars, 1 uppercase, 1 number"
                    onChange={(e) => setRegData({ ...regData, password: e.target.value })} />
                  <button type="button" style={styles.eyeBtn} onClick={() => setShowPass(!showPass)}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <FieldError msg={fieldErrors.password} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Confirm Password</label>
                <div style={styles.passWrap}>
                  <input style={{ ...styles.input, ...styles.inputPass, ...(fieldErrors.confirmPassword ? styles.inputError : {}) }}
                    type={showConfirm ? 'text' : 'password'} value={regData.confirmPassword} placeholder="••••••••"
                    onChange={(e) => setRegData({ ...regData, confirmPassword: e.target.value })} />
                  <button type="button" style={styles.eyeBtn} onClick={() => setShowConfirm(!showConfirm)}>
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <FieldError msg={fieldErrors.confirmPassword} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Bio <span style={{ color: 'var(--text-3)' }}>(optional)</span></label>
                <textarea style={{ ...styles.input, ...styles.textarea }}
                  value={regData.bio} placeholder="Tell the community about yourself…" rows={2}
                  onChange={(e) => setRegData({ ...regData, bio: e.target.value })} />
                <FieldError msg={fieldErrors.bio} />
              </div>
              <button type="submit" style={styles.submitBtn} disabled={loading}>
                {loading ? 'Creating account…' : 'Create Account'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed', inset: 0, zIndex: 1000,
    background: 'rgba(0,0,0,0.75)',
    backdropFilter: 'blur(8px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '16px',
  },
  modal: {
    background: 'var(--bg-2)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    width: '100%', maxWidth: '440px',
    maxHeight: '90vh', overflowY: 'auto',
    boxShadow: '0 24px 80px rgba(0,0,0,0.6), var(--shadow-gold)',
  },
  header: {
    padding: '32px 32px 0',
    position: 'relative',
    textAlign: 'center',
  },
  dragonIcon: { fontSize: '2.5rem', marginBottom: '12px', display: 'block' },
  title: { fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--gold)', marginBottom: '6px' },
  subtitle: { color: 'var(--text-2)', fontSize: '0.9rem' },
  closeBtn: {
    position: 'absolute', top: '16px', right: '16px',
    color: 'var(--text-3)', padding: '6px',
    borderRadius: '6px',
    transition: 'color var(--transition), background var(--transition)',
  },
  tabs: {
    display: 'flex', margin: '24px 32px 0',
    background: 'var(--bg-3)', borderRadius: '8px', padding: '4px',
  },
  tab: {
    flex: 1, padding: '8px 16px', borderRadius: '6px',
    color: 'var(--text-2)', fontSize: '0.875rem', fontFamily: 'var(--font-body)',
    transition: 'all var(--transition)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
  },
  tabActive: {
    background: 'var(--bg-card)', color: 'var(--gold)',
    boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
  },
  body: { padding: '24px 32px 32px' },
  serverError: {
    background: 'rgba(192,57,43,0.15)', border: '1px solid var(--crimson)',
    borderRadius: '8px', padding: '10px 14px',
    color: 'var(--crimson-light)', fontSize: '0.875rem',
    marginBottom: '16px',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  field: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '0.85rem', color: 'var(--text-2)', fontWeight: 600 },
  input: {
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    borderRadius: '8px', padding: '10px 14px',
    color: 'var(--text)', fontSize: '0.9rem',
    outline: 'none', width: '100%',
    transition: 'border-color var(--transition)',
  },
  inputError: { borderColor: 'var(--crimson)' },
  textarea: { resize: 'vertical', minHeight: '64px' },
  passWrap: { position: 'relative' },
  inputPass: { paddingRight: '42px' },
  eyeBtn: {
    position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
    color: 'var(--text-3)', padding: '2px',
    transition: 'color var(--transition)',
  },
  checkLabel: {
    display: 'flex', alignItems: 'center', gap: '10px',
    fontSize: '0.875rem', color: 'var(--text-2)', cursor: 'pointer',
  },
  checkbox: { width: '16px', height: '16px', accentColor: 'var(--gold)', cursor: 'pointer' },
  submitBtn: {
    background: 'linear-gradient(135deg, var(--gold-dim), var(--gold))',
    color: '#0a0805', fontWeight: 700, fontSize: '0.95rem',
    padding: '12px', borderRadius: '8px',
    transition: 'opacity var(--transition), transform var(--transition)',
    marginTop: '4px',
  },
  hint: { textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-3)' },
};

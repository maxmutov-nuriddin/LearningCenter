import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import './Login.css';

// mode: 'login' | 'register' | 'forgot'

const FIREBASE_ERRORS = {
  'auth/invalid-credential':    'Неверный email или пароль',
  'auth/wrong-password':        'Неверный пароль',
  'auth/user-not-found':        'Пользователь с таким email не найден',
  'auth/email-already-in-use':  'Этот email уже зарегистрирован',
  'auth/weak-password':         'Пароль слишком слабый (минимум 6 символов)',
  'auth/invalid-email':         'Неверный формат email',
  'auth/too-many-requests':     'Слишком много попыток. Подождите немного',
  'auth/provider-already-linked': 'Email/пароль уже привязан к этому аккаунту',
  'auth/credential-already-in-use': 'Этот email уже используется другим аккаунтом',
  'auth/popup-closed-by-user':  'Окно Google было закрыто. Попробуйте снова',
};

function getErrorMsg(err) {
  return FIREBASE_ERRORS[err.code] || err.message || 'Произошла ошибка';
}

export default function Login() {
  const { t } = useTranslation();
  const { loginWithEmail, registerWithEmail, loginWithGoogle, resetPassword } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
    setSuccess('');
  };

  const switchMode = (m) => {
    setMode(m);
    setError('');
    setSuccess('');
  };

  // ─── LOGIN / REGISTER ──────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (mode === 'login') {
        await loginWithEmail(form.email, form.password);
        navigate('/dashboard');
      } else {
        if (form.password !== form.confirm) {
          setError('Пароли не совпадают');
          return;
        }
        await registerWithEmail(form.name, form.email, form.password);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(getErrorMsg(err));
    } finally {
      setLoading(false);
    }
  };

  // ─── GOOGLE ────────────────────────────────────────────────
  const handleGoogle = async () => {
    setLoading(true);
    setError('');
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      setError(getErrorMsg(err));
    } finally {
      setLoading(false);
    }
  };

  // ─── FORGOT PASSWORD ───────────────────────────────────────
  const handleForgot = async (e) => {
    e.preventDefault();
    if (!form.email) { setError('Введите email'); return; }
    setLoading(true);
    setError('');
    try {
      await resetPassword(form.email);
      setSuccess(`Письмо отправлено на ${form.email}. Проверьте почту (и папку «Спам»).`);
    } catch (err) {
      setError(getErrorMsg(err));
    } finally {
      setLoading(false);
    }
  };

  // ─── TITLES ────────────────────────────────────────────────
  const titles = {
    login:    { h1: 'Войти в DevLearn',      sub: 'Продолжи своё обучение' },
    register: { h1: 'Создать аккаунт',       sub: 'Начни учиться бесплатно' },
    forgot:   { h1: 'Восстановить пароль',   sub: 'Мы пришлём письмо со ссылкой для сброса' },
  };

  return (
    <div className="login-page">
      <div className="login-bg-grid" />

      <motion.div
        className="login-card"
        key={mode}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        {/* Logo */}
        <div className="login-logo">
          <span className="logo-icon">{'</>'}</span>
          <span>DevLearn</span>
        </div>

        {/* Back button for forgot mode */}
        {mode === 'forgot' && (
          <button className="back-btn" onClick={() => switchMode('login')}>
            ← Назад
          </button>
        )}

        <h1 className="login-title">{titles[mode].h1}</h1>
        <p className="login-subtitle">{titles[mode].sub}</p>

        {/* ── FORGOT PASSWORD FORM ── */}
        {mode === 'forgot' && (
          <form onSubmit={handleForgot} className="login-form">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email" name="email"
                value={form.email} onChange={handleChange}
                placeholder="example@mail.com"
                autoFocus required
              />
            </div>

            <AnimatePresence>
              {error && <AlertBox type="error" msg={error} />}
              {success && <AlertBox type="success" msg={success} />}
            </AnimatePresence>

            {!success && (
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? 'Отправка...' : '📧 Отправить письмо'}
              </button>
            )}

            {success && (
              <button type="button" className="btn-submit" onClick={() => switchMode('login')}>
                Вернуться к входу
              </button>
            )}
          </form>
        )}

        {/* ── LOGIN / REGISTER FORMS ── */}
        {mode !== 'forgot' && (
          <>
            {/* Google */}
            <button className="btn-google" onClick={handleGoogle} disabled={loading}>
              <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" width="20" />
              Войти через Google
            </button>

            <div className="divider"><span>или</span></div>

            <form onSubmit={handleSubmit} className="login-form">
              {mode === 'register' && (
                <div className="form-group">
                  <label>Имя</label>
                  <input
                    type="text" name="name"
                    value={form.name} onChange={handleChange}
                    placeholder="Alisher Umarov" required
                  />
                </div>
              )}

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email" name="email"
                  value={form.email} onChange={handleChange}
                  placeholder="example@mail.com" required
                />
              </div>

              <div className="form-group">
                <div className="label-row">
                  <label>Пароль</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      className="forgot-link"
                      onClick={() => switchMode('forgot')}
                    >
                      Забыли пароль?
                    </button>
                  )}
                </div>
                <input
                  type="password" name="password"
                  value={form.password} onChange={handleChange}
                  placeholder="••••••••" minLength={6} required
                />
              </div>

              {mode === 'register' && (
                <div className="form-group">
                  <label>Подтвердите пароль</label>
                  <input
                    type="password" name="confirm"
                    value={form.confirm} onChange={handleChange}
                    placeholder="••••••••" required
                  />
                </div>
              )}

              <AnimatePresence>
                {error && <AlertBox type="error" msg={error} />}
              </AnimatePresence>

              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? 'Загрузка...' : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
              </button>
            </form>

            {/* Switch mode */}
            <p className="login-switch">
              {mode === 'login' ? (
                <>
                  Нет аккаунта?{' '}
                  <button className="link-btn" onClick={() => switchMode('register')}>
                    Зарегистрироваться
                  </button>
                </>
              ) : (
                <>
                  Уже есть аккаунт?{' '}
                  <button className="link-btn" onClick={() => switchMode('login')}>
                    Войти
                  </button>
                </>
              )}
            </p>

            {/* Google users hint */}
            {mode === 'login' && (
              <p className="google-hint">
                💡 Входили через Google? Используйте <button className="link-btn" onClick={() => switchMode('forgot')}>
                  «Забыли пароль»
                </button> чтобы установить пароль для вашего email.
              </p>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}

function AlertBox({ type, msg }) {
  return (
    <motion.div
      className={`login-alert ${type}`}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      {type === 'error' ? '⚠️' : '✅'} {msg}
    </motion.div>
  );
}

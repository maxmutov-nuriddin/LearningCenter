import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import './SetPasswordModal.css';

export default function SetPasswordModal({ onClose }) {
  const { linkEmailPassword, resetPassword, user } = useAuth();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [usedReset, setUsedReset] = useState(false);

  const handleLink = async (e) => {
    e.preventDefault();
    if (password !== confirm) { setError('Пароли не совпадают'); return; }
    if (password.length < 6)  { setError('Минимум 6 символов'); return; }
    setLoading(true);
    setError('');
    try {
      await linkEmailPassword(password);
      setSuccess('Пароль установлен! Теперь вы можете входить через email + пароль.');
    } catch (err) {
      const msgs = {
        'auth/provider-already-linked': 'Пароль уже установлен для этого аккаунта',
        'auth/weak-password':           'Пароль слишком слабый',
        'auth/requires-recent-login':   'Сессия истекла. Выйдите и войдите снова через Google',
      };
      setError(msgs[err.code] || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetLink = async () => {
    setLoading(true);
    setError('');
    try {
      await resetPassword(user.email);
      setUsedReset(true);
      setSuccess(`Письмо отправлено на ${user.email}. Перейдите по ссылке в письме чтобы установить пароль.`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-card"
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          onClick={e => e.stopPropagation()}
        >
          <div className="modal-header">
            <h2>🔑 Установить пароль</h2>
            <button className="modal-close" onClick={onClose}>✕</button>
          </div>

          <p className="modal-desc">
            Ваш аккаунт: <strong>{user?.email}</strong><br/>
            После установки пароля вы сможете входить через email + пароль, не только через Google.
          </p>

          {!success && (
            <>
              {/* Вариант 1: ввести пароль прямо здесь */}
              <form onSubmit={handleLink} className="modal-form">
                <div className="form-group">
                  <label>Новый пароль</label>
                  <input
                    type="password"
                    value={password}
                    onChange={e => { setPassword(e.target.value); setError(''); }}
                    placeholder="Минимум 6 символов"
                    minLength={6}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Подтвердите пароль</label>
                  <input
                    type="password"
                    value={confirm}
                    onChange={e => { setConfirm(e.target.value); setError(''); }}
                    placeholder="••••••••"
                    required
                  />
                </div>

                {error && (
                  <div className="modal-alert error">⚠️ {error}</div>
                )}

                <button type="submit" className="btn-modal-primary" disabled={loading}>
                  {loading ? 'Сохранение...' : '✅ Установить пароль'}
                </button>
              </form>

              <div className="modal-divider"><span>или</span></div>

              {/* Вариант 2: через письмо */}
              <button
                className="btn-modal-secondary"
                onClick={handleResetLink}
                disabled={loading || usedReset}
              >
                📧 Получить ссылку на email
              </button>
            </>
          )}

          {success && (
            <div className="modal-alert success">
              ✅ {success}
              <button className="btn-modal-primary" style={{ marginTop: 14 }} onClick={onClose}>
                Закрыть
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

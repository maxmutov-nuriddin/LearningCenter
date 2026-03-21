import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import './Navbar.css';

const LANGS = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'uz', label: 'UZ' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const setLang = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem('devlearn_lang', code);
  };

  // Если уже на / — плавно скроллим, иначе переходим на / и скроллим
  const handleCoursesClick = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      // Ждём рендера страницы, потом скроллим
      setTimeout(() => {
        document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Link to="/" className="navbar-logo">
        <span className="logo-icon">{'</>'}</span>
        <span className="logo-text">DevLearn</span>
      </Link>

      <div className="navbar-center">
        <Link to="/" className="nav-link">{t('nav.home')}</Link>
        {user && <Link to="/dashboard" className="nav-link">{t('nav.dashboard')}</Link>}
        <a href="#courses" className="nav-link" onClick={handleCoursesClick}>{t('nav.courses')}</a>
      </div>

      <div className="navbar-right">
        {/* Language switcher */}
        <div className="lang-switcher">
          {LANGS.map((l) => (
            <button
              key={l.code}
              className={`lang-btn ${i18n.language === l.code ? 'active' : ''}`}
              onClick={() => setLang(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>

        {user ? (
          <div className="user-menu">
            <div className="user-avatar">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName} />
              ) : (
                <span>{user.displayName?.[0] || user.email?.[0] || '?'}</span>
              )}
            </div>
            <button className="btn-ghost" onClick={handleLogout}>
              {t('nav.logout')}
            </button>
          </div>
        ) : (
          <Link to="/login" className="btn-primary-sm">
            {t('nav.login')}
          </Link>
        )}
      </div>
    </motion.nav>
  );
}

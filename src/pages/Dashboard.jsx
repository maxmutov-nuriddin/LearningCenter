import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getAllTopics } from '../data/index';
import { useAuth } from '../hooks/useAuth';
import useStore from '../store/useStore';
import SetPasswordModal from '../components/SetPasswordModal';
import './Dashboard.css';

export default function Dashboard() {
  const { t } = useTranslation();
  const { user, progress } = useStore();
  const { hasPasswordProvider } = useAuth();
  const [showSetPassword, setShowSetPassword] = useState(false);

  // Показать баннер если нет email/password провайдера
  const isGoogleOnly = user && !hasPasswordProvider();
  const topics = getAllTopics();

  const totalLessons = topics.reduce((sum, t) => sum + t.lessons.length, 0);
  const totalCompleted = topics.reduce((sum, topic) => {
    const tp = progress[topic.id];
    return sum + (tp?.completedLessons?.length || 0);
  }, 0);
  const overallPercent = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;

  const getStatus = (topic) => {
    const tp = progress[topic.id];
    const completed = tp?.completedLessons?.length || 0;
    if (completed === 0) return 'not_started';
    if (completed === topic.lessons.length) return 'completed';
    return 'in_progress';
  };

  const getPercent = (topic) => {
    const tp = progress[topic.id];
    const completed = tp?.completedLessons?.length || 0;
    return Math.round((completed / topic.lessons.length) * 100);
  };

  const getLastLesson = (topic) => {
    const tp = progress[topic.id];
    if (!tp?.lastLesson) return null;
    return topic.lessons.findIndex((l) => l.id === tp.lastLesson);
  };

  return (
    <div className="dashboard">
      <div className="container">
        {/* Header */}
        <motion.div
          className="dashboard-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="dashboard-title">
              {t('dashboard.welcome')}, {user?.displayName?.split(' ')[0] || 'Developer'}! 👋
            </h1>
            <p className="dashboard-subtitle">{t('dashboard.title')}</p>
          </div>

          <div className="overall-progress">
            <div className="overall-circle">
              <svg viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="32" fill="none" stroke="#1e293b" strokeWidth="8" />
                <motion.circle
                  cx="40" cy="40" r="32" fill="none"
                  stroke="#3b82f6" strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 32}`}
                  strokeDashoffset={`${2 * Math.PI * 32 * (1 - overallPercent / 100)}`}
                  style={{ transformOrigin: 'center', rotate: '-90deg' }}
                  initial={{ strokeDashoffset: 2 * Math.PI * 32 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 32 * (1 - overallPercent / 100) }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </svg>
              <span className="overall-percent">{overallPercent}%</span>
            </div>
            <div>
              <p className="overall-label">{t('dashboard.total_progress')}</p>
              <p className="overall-count">
                {totalCompleted}/{totalLessons} {t('dashboard.completed_lessons')}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Google-only banner */}
        {isGoogleOnly && (
          <motion.div
            className="google-only-banner"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span>🔑 Вы вошли через Google. Хотите также входить через email + пароль?</span>
            <button className="banner-btn" onClick={() => setShowSetPassword(true)}>
              Установить пароль
            </button>
          </motion.div>
        )}

        {showSetPassword && (
          <SetPasswordModal onClose={() => setShowSetPassword(false)} />
        )}

        {/* Topics Grid */}
        <div className="dashboard-grid">
          {topics.map((topic, i) => {
            const status = getStatus(topic);
            const percent = getPercent(topic);
            const tp = progress[topic.id];
            const completedCount = tp?.completedLessons?.length || 0;
            const lastIdx = getLastLesson(topic);

            return (
              <motion.div
                key={topic.id}
                className={`topic-card status-${status}`}
                style={{ '--accent': topic.color }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
              >
                <div className="topic-card-top">
                  <div className="topic-icon-big" style={{ background: topic.bgColor, color: topic.color }}>
                    {topic.icon}
                  </div>
                  <div className="topic-status-badge" data-status={status}>
                    {status === 'completed' && '✓ Завершён'}
                    {status === 'in_progress' && '▶ В процессе'}
                    {status === 'not_started' && '○ Не начато'}
                  </div>
                </div>

                <h3 className="topic-card-title" style={{ color: topic.color }}>
                  {topic.title}
                </h3>
                <p className="topic-card-desc">{topic.description}</p>

                <div className="topic-card-stats">
                  <span>{completedCount}/{topic.lessons.length}</span>
                  <span>{percent}%</span>
                </div>

                <div className="topic-progress-track">
                  <motion.div
                    className="topic-progress-fill"
                    style={{ backgroundColor: topic.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${percent}%` }}
                    transition={{ duration: 0.8, delay: i * 0.06 + 0.3 }}
                  />
                </div>

                <Link
                  to={`/learn/${topic.id}${lastIdx > 0 ? `?lesson=${lastIdx}` : ''}`}
                  className="topic-card-btn"
                  style={{ borderColor: topic.color, color: topic.color }}
                >
                  {status === 'not_started' ? t('dashboard.start_course') : t('dashboard.resume_course')} →
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

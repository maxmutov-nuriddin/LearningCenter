import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getAllTopics } from '../data/index';
import useStore from '../store/useStore';
import './Landing.css';

const STATS = [
  { key: 'stats_learners', value: '12,000+' },
  { key: 'stats_lessons', value: '120+' },
  { key: 'stats_courses', value: '9' },
  { key: 'stats_hours', value: '80+' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function Landing() {
  const { t } = useTranslation();
  const { user } = useStore();
  const topics = getAllTopics();

  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg-grid" />
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <motion.div className="hero-badge" variants={fadeUp} custom={0}>
            ✨ Бесплатная платформа для разработчиков
          </motion.div>

          <motion.h1 className="hero-title" variants={fadeUp} custom={1}>
            {t('landing.hero_title')}
            <span className="hero-title-accent"> с нуля</span>
          </motion.h1>

          <motion.p className="hero-subtitle" variants={fadeUp} custom={2}>
            {t('landing.hero_subtitle')}
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp} custom={3}>
            <Link to={user ? '/dashboard' : '/login'} className="btn-hero-primary">
              🚀 {t('landing.start_learning')}
            </Link>
            <a href="#courses" className="btn-hero-ghost">
              {t('landing.view_courses')}
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div className="hero-stats" variants={fadeUp} custom={4}>
            {STATS.map((s) => (
              <div key={s.key} className="stat-item">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{t(`landing.${s.key}`)}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating code snippet */}
        <motion.div
          className="hero-code-float"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="code-float-dots">
            <span style={{ background: '#ff5f57' }} />
            <span style={{ background: '#ffbd2e' }} />
            <span style={{ background: '#28c840' }} />
          </div>
          <pre className="code-float-content">{`const learn = async () => {
  const skills = await Promise.all([
    master('HTML'),
    master('CSS'),
    master('JavaScript'),
    master('React'),
  ]);
  return skills.map(s => s.level);
};`}</pre>
        </motion.div>
      </section>

      {/* Courses */}
      <section className="courses-section" id="courses">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">{t('landing.topics_title')}</h2>
            <p className="section-subtitle">{t('landing.topics_subtitle')}</p>
          </motion.div>

          <div className="courses-grid">
            {topics.map((topic, i) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -6 }}
              >
                <Link to={`/learn/${topic.id}`} className="course-card" style={{ '--accent': topic.color }}>
                  <div className="course-card-inner">
                    <div className="course-icon" style={{ background: topic.bgColor, color: topic.color }}>
                      {topic.icon}
                    </div>
                    <div className="course-info">
                      <h3 className="course-title" style={{ color: topic.color }}>{topic.title}</h3>
                      <p className="course-desc">{topic.description}</p>
                      <div className="course-meta">
                        <span className="course-lessons">
                          📚 {topic.lessons.length} {t('landing.lessons')}
                        </span>
                        <span className="course-free" style={{ color: topic.color }}>
                          {t('landing.free')}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="course-arrow" style={{ color: topic.color }}>→</div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-card"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>Начни учиться прямо сейчас</h2>
            <p>Более 120 интерактивных уроков, редактор кода, живые превью и тесты</p>
            <Link to={user ? '/dashboard' : '/login'} className="btn-hero-primary">
              🚀 {t('landing.start_learning')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

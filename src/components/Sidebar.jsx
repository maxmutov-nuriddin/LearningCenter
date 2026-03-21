import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import useStore from '../store/useStore';
import './Sidebar.css';

export default function Sidebar({ topic, lessons, currentIndex, onSelect }) {
  const { t } = useTranslation();
  const { progress } = useStore();

  const topicProgress = progress[topic?.id] || { completedLessons: [] };
  const completedCount = topicProgress.completedLessons?.length || 0;
  const totalCount = lessons.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <aside className="sidebar">
      {/* Topic header */}
      <div className="sidebar-header" style={{ borderColor: topic?.color }}>
        <div className="sidebar-topic-icon" style={{ color: topic?.color }}>
          {topic?.icon}
        </div>
        <div>
          <h2 className="sidebar-topic-title">{topic?.title}</h2>
          <p className="sidebar-topic-stats">
            {completedCount}/{totalCount} {t('sidebar.completed')}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="sidebar-progress">
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            style={{ backgroundColor: topic?.color }}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
        <span className="progress-label">{percentage}%</span>
      </div>

      {/* Lesson list */}
      <nav className="sidebar-lessons">
        {lessons.map((lesson, index) => {
          const isCompleted = topicProgress.completedLessons?.includes(lesson.id);
          const isCurrent = index === currentIndex;

          return (
            <motion.button
              key={lesson.id}
              className={`sidebar-lesson-item ${isCurrent ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
              onClick={() => onSelect(index)}
              style={isCurrent ? { borderColor: topic?.color, color: topic?.color } : {}}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.15 }}
            >
              <span className="lesson-num">{String(index + 1).padStart(2, '0')}</span>
              <span className="lesson-name">{lesson.title}</span>
              {isCompleted && (
                <span className="lesson-check" style={{ color: topic?.color }}>✓</span>
              )}
            </motion.button>
          );
        })}
      </nav>
    </aside>
  );
}

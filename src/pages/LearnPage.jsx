import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getTopic } from '../data/index';
import { useProgress } from '../hooks/useProgress';
import useStore from '../store/useStore';
import Sidebar from '../components/Sidebar';
import LessonContent from '../components/LessonContent';
import './LearnPage.css';

export default function LearnPage() {
  const { topic: topicId } = useParams();
  const [searchParams] = useSearchParams();
  const { user } = useStore();
  const { progress, markLessonComplete } = useProgress();

  const topic = getTopic(topicId);
  const lessons = topic?.lessons || [];

  const initialLesson = parseInt(searchParams.get('lesson') || '0', 10);
  const [currentIndex, setCurrentIndex] = useState(Math.min(initialLesson, lessons.length - 1));
  const [sidebarVisible, setSidebarVisible] = useState(true);

  if (!topic) return <Navigate to="/" replace />;

  const currentLesson = lessons[currentIndex];
  const topicProgress = progress[topicId] || { completedLessons: [] };
  const isCompleted = topicProgress.completedLessons?.includes(currentLesson?.id);

  const handleComplete = () => {
    if (!user) return;
    markLessonComplete(topicId, currentLesson.id);
  };

  const handleNext = () => {
    if (currentIndex < lessons.length - 1) {
      setCurrentIndex(currentIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.altKey && e.key === 'ArrowRight') handleNext();
      if (e.altKey && e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [currentIndex]);

  return (
    <div className="learn-page">
      {/* Mobile sidebar toggle */}
      <button
        className="sidebar-toggle-btn"
        onClick={() => setSidebarVisible((v) => !v)}
        style={{ color: topic.color }}
      >
        {sidebarVisible ? '◀' : '▶'}
      </button>

      <div className={`learn-layout ${sidebarVisible ? '' : 'sidebar-hidden'}`}>
        <AnimatePresence>
          {sidebarVisible && (
            <motion.div
              className="sidebar-wrapper"
              initial={{ x: -280, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -280, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Sidebar
                topic={topic}
                lessons={lessons}
                currentIndex={currentIndex}
                onSelect={setCurrentIndex}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <main className="learn-main">
          <AnimatePresence mode="wait">
            <LessonContent
              key={currentLesson?.id}
              lesson={currentLesson}
              topic={topic}
              isCompleted={isCompleted}
              onComplete={handleComplete}
              onNext={handleNext}
              onPrev={handlePrev}
              hasNext={currentIndex < lessons.length - 1}
              hasPrev={currentIndex > 0}
            />
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

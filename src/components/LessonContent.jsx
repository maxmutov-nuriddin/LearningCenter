import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import CodeBlock from './CodeBlock';
import LivePreview from './LivePreview';
import CodeEditor from './CodeEditor';
import Quiz from './Quiz';
import './LessonContent.css';

export default function LessonContent({
  lesson,
  topic,
  isCompleted,
  onComplete,
  onNext,
  onPrev,
  hasNext,
  hasPrev,
}) {
  const { t } = useTranslation();

  if (!lesson) return (
    <div className="lesson-empty">
      <p>Выберите урок из списка слева</p>
    </div>
  );

  return (
    <motion.div
      className="lesson-content"
      key={lesson.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Lesson Header */}
      <div className="lesson-header" style={{ borderColor: topic?.color }}>
        <div className="lesson-breadcrumb">
          <span style={{ color: topic?.color }}>{topic?.icon} {topic?.title}</span>
          <span className="breadcrumb-sep">›</span>
          <span>{lesson.title}</span>
        </div>
        <h1 className="lesson-title">{lesson.title}</h1>
        <p className="lesson-description">{lesson.description}</p>
      </div>

      {/* Code Example */}
      <section className="lesson-section">
        <h2 className="section-title">
          <span>📄</span> {t('lesson.code_example')}
        </h2>
        <CodeBlock
          code={lesson.code}
          language={lesson.language}
          showAnnotations={true}
          annotations={lesson.annotations}
        />
      </section>

      {/* Live Preview */}
      {lesson.livePreview && (lesson.language === 'html' || lesson.language === 'css') && (
        <section className="lesson-section">
          <h2 className="section-title">
            <span>👁️</span> {t('lesson.live_preview')}
          </h2>
          <LivePreview code={lesson.code} language={lesson.language} />
        </section>
      )}

      {/* JS Output Preview */}
      {lesson.livePreview === false && lesson.language === 'javascript' && (
        <section className="lesson-section">
          <h2 className="section-title">
            <span>🖥️</span> {t('lesson.output')}
          </h2>
          <LivePreview code={lesson.code} language={lesson.language} />
        </section>
      )}

      {/* Try It Yourself */}
      {lesson.tryIt && (
        <section className="lesson-section">
          <CodeEditor
            starterCode={lesson.tryIt.starterCode}
            language={lesson.language}
            task={lesson.tryIt.task}
          />
        </section>
      )}

      {/* Quiz */}
      {lesson.quiz && lesson.quiz.length > 0 && (
        <section className="lesson-section">
          <Quiz questions={lesson.quiz} accentColor={topic?.color} />
        </section>
      )}

      {/* Complete & Navigation */}
      <div className="lesson-footer">
        <button
          className={`btn-complete ${isCompleted ? 'completed' : ''}`}
          style={isCompleted ? {} : { backgroundColor: topic?.color, borderColor: topic?.color }}
          onClick={onComplete}
          disabled={isCompleted}
        >
          {isCompleted ? `✓ ${t('lesson.completed')}` : `✅ ${t('lesson.mark_complete')}`}
        </button>

        <div className="lesson-nav">
          <button
            className="btn-nav prev"
            onClick={onPrev}
            disabled={!hasPrev}
          >
            {t('lesson.prev_lesson')}
          </button>
          <button
            className="btn-nav next"
            style={{ borderColor: topic?.color, color: topic?.color }}
            onClick={onNext}
            disabled={!hasNext}
          >
            {t('lesson.next_lesson')}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

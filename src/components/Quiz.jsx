import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import './Quiz.css';

export default function Quiz({ questions = [], accentColor = '#3b82f6' }) {
  const { t } = useTranslation();
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});

  const handleSelect = (qIdx, optIdx) => {
    if (checked[qIdx]) return; // can't change after checking
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleCheck = (qIdx, correctAnswer) => {
    if (answers[qIdx] === undefined) return;
    setChecked((prev) => ({ ...prev, [qIdx]: true }));
  };

  if (!questions || questions.length === 0) return null;

  return (
    <div className="quiz-wrapper">
      <h3 className="quiz-title">
        <span>🎯</span> {t('lesson.quiz_title')}
      </h3>

      {questions.map((q, qIdx) => {
        const selected = answers[qIdx];
        const isChecked = checked[qIdx];
        const isCorrect = selected === q.answer;

        return (
          <motion.div
            key={qIdx}
            className="quiz-question"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: qIdx * 0.1 }}
          >
            <p className="quiz-q-text">
              <span className="quiz-q-num">{qIdx + 1}.</span> {q.question}
            </p>

            <div className="quiz-options">
              {q.options.map((opt, oIdx) => {
                let optClass = 'quiz-option';
                if (selected === oIdx) optClass += ' selected';
                if (isChecked) {
                  if (oIdx === q.answer) optClass += ' correct';
                  else if (selected === oIdx) optClass += ' wrong';
                }

                return (
                  <button
                    key={oIdx}
                    className={optClass}
                    style={selected === oIdx && !isChecked ? { borderColor: accentColor } : {}}
                    onClick={() => handleSelect(qIdx, oIdx)}
                    disabled={isChecked}
                  >
                    <span className="option-letter">{String.fromCharCode(65 + oIdx)}</span>
                    {opt}
                  </button>
                );
              })}
            </div>

            <div className="quiz-actions">
              {!isChecked && (
                <button
                  className="btn-check"
                  style={{ backgroundColor: accentColor }}
                  onClick={() => handleCheck(qIdx, q.answer)}
                  disabled={selected === undefined}
                >
                  {t('lesson.check_answer')}
                </button>
              )}

              <AnimatePresence>
                {isChecked && (
                  <motion.div
                    className={`quiz-feedback ${isCorrect ? 'correct-feedback' : 'wrong-feedback'}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {isCorrect ? t('lesson.correct') : t('lesson.wrong')}
                    {!isCorrect && (
                      <span className="correct-hint">
                        {' '}({t('lesson.correct')}: {q.options[q.answer]})
                      </span>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

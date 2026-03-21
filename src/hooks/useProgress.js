import { useEffect, useCallback } from 'react';
import { doc, getDoc, setDoc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '../firebase/config';
import useStore from '../store/useStore';

export function useProgress() {
  const { user, progress, setProgress, setAllProgress } = useStore();

  // Load all progress for user
  const loadProgress = useCallback(async () => {
    if (!user) return;
    try {
      const topics = ['html', 'css', 'javascript', 'react', 'nextjs', 'nodejs', 'express', 'api', 'mongodb'];
      const allProgress = {};
      await Promise.all(
        topics.map(async (topic) => {
          const ref = doc(db, 'users', user.uid, 'progress', topic);
          const snap = await getDoc(ref);
          if (snap.exists()) {
            allProgress[topic] = snap.data();
          } else {
            allProgress[topic] = { completedLessons: [], lastLesson: '' };
          }
        })
      );
      setAllProgress(allProgress);
    } catch (e) {
      console.error('Error loading progress:', e);
    }
  }, [user]);

  useEffect(() => {
    if (user) loadProgress();
  }, [user, loadProgress]);

  // Mark a lesson as complete
  const markLessonComplete = useCallback(
    async (topic, lessonId) => {
      if (!user) return;
      try {
        const ref = doc(db, 'users', user.uid, 'progress', topic);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await updateDoc(ref, {
            completedLessons: arrayUnion(lessonId),
            lastLesson: lessonId,
          });
        } else {
          await setDoc(ref, {
            completedLessons: [lessonId],
            lastLesson: lessonId,
          });
        }
        // Update local state
        const current = progress[topic] || { completedLessons: [], lastLesson: '' };
        const updatedLessons = current.completedLessons.includes(lessonId)
          ? current.completedLessons
          : [...current.completedLessons, lessonId];
        setProgress(topic, { completedLessons: updatedLessons, lastLesson: lessonId });
      } catch (e) {
        console.error('Error saving progress:', e);
      }
    },
    [user, progress]
  );

  return { progress, markLessonComplete, loadProgress };
}

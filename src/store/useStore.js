import { create } from 'zustand';

const useStore = create((set, get) => ({
  // Auth state — undefined = not initialized, null = logged out, object = logged in
  user: undefined,
  authReady: false,
  setUser: (user) => set({ user, authReady: true }),

  // Progress state: { [topic]: { completedLessons: [], lastLesson: '' } }
  progress: {},
  setProgress: (topic, data) =>
    set((state) => ({
      progress: { ...state.progress, [topic]: data },
    })),
  setAllProgress: (allProgress) => set({ progress: allProgress }),

  // UI state
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  // Current lesson
  currentTopic: null,
  currentLessonIndex: 0,
  setCurrentTopic: (topic) => set({ currentTopic: topic }),
  setCurrentLessonIndex: (idx) => set({ currentLessonIndex: idx }),

  // Check if lesson is completed
  isLessonCompleted: (topic, lessonId) => {
    const topicProgress = get().progress[topic];
    return topicProgress?.completedLessons?.includes(lessonId) || false;
  },

  // Get topic progress percentage
  getTopicProgress: (topic, totalLessons) => {
    const topicProgress = get().progress[topic];
    if (!topicProgress || !totalLessons) return 0;
    return Math.round((topicProgress.completedLessons?.length / totalLessons) * 100);
  },
}));

export default useStore;

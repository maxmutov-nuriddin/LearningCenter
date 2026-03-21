import { htmlLessons } from './html-lessons';
import { cssLessons } from './css-lessons';
import { jsLessons } from './js-lessons';
import { reactLessons } from './react-lessons';
import { nextjsLessons } from './nextjs-lessons';
import { nodejsLessons } from './nodejs-lessons';
import { expressLessons } from './express-lessons';
import { apiLessons } from './api-lessons';
import { mongodbLessons } from './mongodb-lessons';

export const TOPICS = {
  html: {
    id: 'html',
    title: 'HTML',
    icon: '🌐',
    color: '#e34c26',
    bgColor: 'rgba(227, 76, 38, 0.1)',
    lessons: htmlLessons,
    description: 'Язык разметки гипертекста — основа любой веб-страницы',
  },
  css: {
    id: 'css',
    title: 'CSS',
    icon: '🎨',
    color: '#2965f1',
    bgColor: 'rgba(41, 101, 241, 0.1)',
    lessons: cssLessons,
    description: 'Каскадные таблицы стилей — оформление и анимации',
  },
  javascript: {
    id: 'javascript',
    title: 'JavaScript',
    icon: '⚡',
    color: '#f7df1e',
    bgColor: 'rgba(247, 223, 30, 0.1)',
    lessons: jsLessons,
    description: 'Язык программирования для интерактивности в браузере',
  },
  react: {
    id: 'react',
    title: 'React',
    icon: '⚛️',
    color: '#61dafb',
    bgColor: 'rgba(97, 218, 251, 0.1)',
    lessons: reactLessons,
    description: 'Библиотека для создания пользовательских интерфейсов',
  },
  nextjs: {
    id: 'nextjs',
    title: 'Next.js',
    icon: '▲',
    color: '#ffffff',
    bgColor: 'rgba(255, 255, 255, 0.05)',
    lessons: nextjsLessons,
    description: 'Фреймворк React для full-stack веб-приложений',
  },
  nodejs: {
    id: 'nodejs',
    title: 'Node.js',
    icon: '🟢',
    color: '#68a063',
    bgColor: 'rgba(104, 160, 99, 0.1)',
    lessons: nodejsLessons,
    description: 'JavaScript на сервере — файлы, HTTP, EventEmitter',
  },
  express: {
    id: 'express',
    title: 'Express.js',
    icon: '🚂',
    color: '#888888',
    bgColor: 'rgba(136, 136, 136, 0.1)',
    lessons: expressLessons,
    description: 'Минималистичный фреймворк для Node.js серверов',
  },
  api: {
    id: 'api',
    title: 'API & Async',
    icon: '🔌',
    color: '#a855f7',
    bgColor: 'rgba(168, 85, 247, 0.1)',
    lessons: apiLessons,
    description: 'REST API, fetch, async/await — асинхронный JavaScript',
  },
  mongodb: {
    id: 'mongodb',
    title: 'MongoDB',
    icon: '🍃',
    color: '#47a248',
    bgColor: 'rgba(71, 162, 72, 0.1)',
    lessons: mongodbLessons,
    description: 'NoSQL база данных для современных приложений',
  },
};

export const getAllTopics = () => Object.values(TOPICS);
export const getTopic = (id) => TOPICS[id];
export const getTopicLessons = (id) => TOPICS[id]?.lessons || [];

# DevLearn — Changelog

Все изменения проекта фиксируются здесь.

---

## [1.0.0] — 2026-03-21 — Начальная сборка

### Создано с нуля

#### Инфраструктура
- Инициализирован проект `React + Vite`
- Установлены зависимости: `firebase`, `zustand`, `react-router-dom`, `framer-motion`, `@monaco-editor/react`, `react-syntax-highlighter`, `react-i18next`, `i18next`, `i18next-browser-languagedetector`
- Настроен `vite.config.js` с `chunkSizeWarningLimit: 2000`
- Создан `.env` и `.env.example` с Firebase ключами

#### Firebase
- `src/firebase/config.js` — инициализация Firebase App, Auth, Firestore, Analytics
- Подключены реальные Firebase credentials проекта `learningcneter`

#### Интернационализация (i18n)
- `src/i18n/index.js` — настройка i18next с определением языка из localStorage
- `src/i18n/locales/ru.json` — русский язык (язык по умолчанию)
- `src/i18n/locales/en.json` — английский язык
- `src/i18n/locales/uz.json` — узбекский язык

#### Глобальный стейт
- `src/store/useStore.js` — Zustand store: user, authReady, progress, sidebar, currentLesson

#### Хуки
- `src/hooks/useAuth.js` — Firebase Auth: login email/password, Google OAuth, register, logout
- `src/hooks/useProgress.js` — Firestore: загрузка и сохранение прогресса по урокам

#### Данные уроков (src/data/)
- `html-lessons.js` — 16 уроков: DOCTYPE, заголовки, параграфы, ссылки, изображения, списки, таблицы, формы, input типы, textarea/select, семантические теги, div/span, id/class, комментарии/мета, audio/video, сущности
- `css-lessons.js` — 15 уроков: подключение CSS, селекторы, псевдоклассы/псевдоэлементы, box model, display, flexbox (контейнер), flexbox (элементы), grid (базовый), grid (размещение), position, transition/анимации, переменные, media queries, типографика, box-shadow/фильтры
- `js-lessons.js` — 16 уроков: переменные, типы данных, операторы, условия, циклы, функции, массивы, объекты, DOM, события, промисы, async/await, замыкания, классы, localStorage, модули
- `react-lessons.js` — 14 уроков (сгенерировано)
- `nextjs-lessons.js` — 10 уроков (сгенерировано)
- `nodejs-lessons.js` — 12 уроков (сгенерировано)
- `express-lessons.js` — 12 уроков (сгенерировано)
- `api-lessons.js` — 10 уроков (сгенерировано)
- `mongodb-lessons.js` — 12 уроков (сгенерировано)
- `index.js` — конфиг всех 9 топиков: цвет, иконка, описание

#### Компоненты (src/components/)
- `Navbar.jsx` + `Navbar.css` — навигация, переключатель RU/EN/UZ, аватар пользователя
- `Sidebar.jsx` + `Sidebar.css` — список уроков, прогресс-бар, отметки выполненных
- `CodeBlock.jsx` + `CodeBlock.css` — подсветка синтаксиса (Prism), кнопка копировать, аннотации строк
- `LivePreview.jsx` + `LivePreview.css` — iframe рендер HTML/CSS/JS кода урока
- `CodeEditor.jsx` + `CodeEditor.css` — Monaco Editor + кнопка Run + вывод результата
- `Quiz.jsx` + `Quiz.css` — интерактивные тесты с проверкой ответов
- `LessonContent.jsx` + `LessonContent.css` — полный контент урока (заголовок, код, превью, редактор, квиз, кнопки навигации)

#### Страницы (src/pages/)
- `Landing.jsx` + `Landing.css` — hero секция, статистика, сетка курсов, CTA
- `Login.jsx` + `Login.css` — вход email/password + Google OAuth
- `Dashboard.jsx` + `Dashboard.css` — прогресс по всем курсам, круговой индикатор
- `LearnPage.jsx` + `LearnPage.css` — страница урока с sidebar и keyboard navigation (Alt+←/→)

#### Роутинг и защита
- `App.jsx` — React Router v6, `ProtectedRoute` (ждёт `authReady` перед редиректом)
- Маршруты: `/`, `/login`, `/dashboard`, `/learn/:topic`

---

## [1.1.0] — 2026-03-21 — Firebase подключение

### Изменено
- `src/firebase/config.js` — заменены placeholder-ключи на реальные credentials проекта `learningcneter`
- `getAnalytics` — обёрнут в `isSupported()` чтобы не крашил на localhost (Analytics требует HTTPS)

---

## [1.2.0] — 2026-03-21 — Авторизация: сброс пароля и привязка email

### Добавлено
- `src/hooks/useAuth.js` — новые функции:
  - `resetPassword(email)` — отправляет письмо для сброса/установки пароля через `sendPasswordResetEmail`
  - `linkEmailPassword(password)` — привязывает email+пароль к Google аккаунту через `linkWithCredential`
  - `getSignInMethods(email)` — проверяет способы входа для email через `fetchSignInMethodsForEmail`
  - `hasPasswordProvider()` — проверяет есть ли у пользователя email/password провайдер
- `src/components/SetPasswordModal.jsx` + `SetPasswordModal.css` — модальное окно для Google-пользователей:
  - Способ 1: ввести пароль прямо здесь (через `linkWithCredential`)
  - Способ 2: получить письмо на email (через `sendPasswordResetEmail`)
- `src/pages/Dashboard.jsx` — баннер для Google-пользователей без пароля с кнопкой «Установить пароль»
- `src/pages/Dashboard.css` — стили `.google-only-banner`, `.banner-btn`

### Изменено
- `src/pages/Login.jsx` — полная переработка:
  - Режим `forgot` — форма восстановления пароля
  - Кнопка «Забыли пароль?» рядом с полем пароля
  - Подсказка для Google-пользователей
  - Понятные сообщения ошибок Firebase на русском (словарь `FIREBASE_ERRORS`)
  - Компонент `AlertBox` для error/success сообщений
- `src/pages/Login.css` — добавлены стили: `.back-btn`, `.label-row`, `.forgot-link`, `.login-alert`, `.google-hint`

---

## [1.3.0] — 2026-03-21 — Исправления навигации

### Исправлено
- `src/components/Navbar.jsx` — кнопка «Курсы» теперь работает корректно:
  - На `/` — плавный скролл до секции `#courses`
  - На других страницах (`/dashboard`, `/learn/...`) — переход на `/` затем скролл
  - Использует `useLocation` + `scrollIntoView({ behavior: 'smooth' })`

---

## [1.4.0] — 2026-03-21 — Исправление SecurityError в CodeEditor

### Исправлено
- `src/components/CodeEditor.jsx` — критическая ошибка `SecurityError: Blocked a frame with origin from accessing a cross-origin frame`:
  - **Причина:** `sandbox="allow-scripts"` без `allow-same-origin` делает iframe кросс-оригинным → `contentDocument` недоступен
  - **Решение:** убраны `iframe.contentDocument`, `iframeDoc.open()`, `iframeDoc.write()`, `iframeDoc.close()`
  - **Заменено на:** `iframe.srcdoc = srcDoc` — устанавливает HTML через атрибут без доступа к DOM
  - Добавлен уникальный `token` к каждому запуску — исключает путаницу между сообщениями разных iframe
  - Улучшен вывод: `null`, `undefined`, объекты через `JSON.stringify`
  - HTML/CSS режим — выводит сообщение вместо попытки выполнить как JS

---

## [1.5.0] — 2026-03-21 — Исправление аннотаций nodejs-02

### Исправлено
- `src/data/nodejs-lessons.js` — урок `nodejs-02` (Модули):
  - Аннотация `line: 23` исправлена на `line: 25` (было: комментарий, стало: `export default function`)
  - Аннотация `line: 28` исправлена на `line: 31` (было: пустая строка, стало: `import path from 'node:path'`)
  - Добавлена аннотация `line: 14` — объяснение `require('fs')` без `./`

### Улучшено
- `src/data/nodejs-lessons.js` — урок `nodejs-02`:
  - `tryIt.starterCode` — заменён на код который реально запускается в браузере (симуляция `module.exports`)
  - Добавлен второй вопрос в квиз про `"type": "module"` в `package.json`

---

## [1.6.0] — 2026-03-21 — Исправление запуска JSX/TypeScript в CodeEditor

### Исправлено
- `src/components/CodeEditor.jsx` — кнопка «Запустить» для уроков React/Next.js (язык `jsx`):
  - **Причина:** JSX-код запускался в iframe без Babel → `SyntaxError` на любой JSX-разметке
  - **Решение:** добавлена проверка `language === 'jsx' || 'tsx' || 'typescript'` — показывает информационное сообщение вместо попытки выполнить код
  - Аналогично тому, как HTML/CSS показывают сообщение вместо выполнения

---

## Firestore Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      match /progress/{topic} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

---

## Структура проекта

```
src/
├── components/
│   ├── Navbar.jsx / .css
│   ├── Sidebar.jsx / .css
│   ├── CodeBlock.jsx / .css
│   ├── LivePreview.jsx / .css
│   ├── CodeEditor.jsx / .css
│   ├── Quiz.jsx / .css
│   ├── LessonContent.jsx / .css
│   └── SetPasswordModal.jsx / .css
├── pages/
│   ├── Landing.jsx / .css
│   ├── Login.jsx / .css
│   ├── Dashboard.jsx / .css
│   └── LearnPage.jsx / .css
├── data/
│   ├── html-lessons.js   (16 уроков)
│   ├── css-lessons.js    (15 уроков)
│   ├── js-lessons.js     (16 уроков)
│   ├── react-lessons.js  (14 уроков)
│   ├── nextjs-lessons.js (10 уроков)
│   ├── nodejs-lessons.js (12 уроков)
│   ├── express-lessons.js(12 уроков)
│   ├── api-lessons.js    (10 уроков)
│   ├── mongodb-lessons.js(12 уроков)
│   └── index.js
├── hooks/
│   ├── useAuth.js
│   └── useProgress.js
├── store/
│   └── useStore.js
├── firebase/
│   └── config.js
└── i18n/
    ├── index.js
    └── locales/
        ├── ru.json
        ├── en.json
        └── uz.json
```

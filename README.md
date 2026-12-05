# DevLearn — Interactive Web Development Learning Center

A learning platform for web development with structured lessons, a live code editor and quizzes. Students read a lesson, write code in the browser, see the result instantly and check their understanding.

## Features

- Lessons for **HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, Next.js** and **APIs**
- In-browser **code editor** (Monaco) with **live preview**
- Syntax-highlighted code blocks and per-lesson **quizzes**
- Sidebar navigation, dashboard and progress-oriented layout
- Firebase authentication with password setup
- Multi-language UI (i18next)
- Smooth animations (Framer Motion)

## Tech Stack

React · Vite · React Router · Zustand · Firebase · Monaco Editor · i18next · Framer Motion

## Getting Started

```bash
npm install
cp .env.example .env     # add your Firebase project values
npm run dev
```

Scripts: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`.

## Project Structure

```
src/
├── components/  # CodeEditor, LivePreview, Quiz, LessonContent, Sidebar, Navbar
├── data/        # lesson content by topic
├── firebase/    # Firebase config
├── i18n/        # translations
├── pages/       # Landing, Login, Dashboard, LearnPage
└── store/       # Zustand state
```

See [CHANGELOG.md](./CHANGELOG.md) for the release history.

## Author

**Nuriddin Maxmutov** — Lead Full-Stack Developer, Tashkent, Uzbekistan
[Portfolio](https://mvnuriddin.uz) · [LinkedIn](https://www.linkedin.com/in/nuriddin-maxmutov-757237379/) · [GitHub](https://github.com/maxmutov-nuriddin)

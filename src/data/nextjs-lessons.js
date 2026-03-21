export const nextjsLessons = [
  {
    id: 'nextjs-01',
    title: 'Что такое Next.js',
    description: 'Next.js — React-фреймворк для создания full-stack веб-приложений с серверным рендерингом, маршрутизацией и оптимизацией из коробки.',
    code: `// Next.js расширяет возможности React
// Основные возможности:
// - App Router: файловая система как маршруты
// - Server Components: рендеринг на сервере
// - Серверные действия (Server Actions)
// - Оптимизация изображений, шрифтов, скриптов

// app/page.jsx — главная страница (/)
export default function HomePage() {
  return (
    <main>
      <h1>Добро пожаловать в Next.js 14!</h1>
      <p>Этот компонент рендерится на сервере по умолчанию</p>
    </main>
  );
}

// Метаданные страницы
export const metadata = {
  title: 'Мой Next.js сайт',
  description: 'Описание для поисковиков',
};`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 9, text: 'Файл app/page.jsx автоматически становится маршрутом "/" — файловая маршрутизация' },
      { line: 11, text: 'По умолчанию все компоненты в App Router — серверные. Они рендерятся на сервере' },
      { line: 18, text: 'Экспорт metadata автоматически устанавливает мета-теги страницы для SEO' },
    ],
    tryIt: {
      starterCode: `// app/page.jsx
export default function HomePage() {
  return (
    <div>
      {/* Добавьте заголовок и описание вашего сайта */}
    </div>
  );
}

// Добавьте экспорт metadata с title и description
`,
      task: 'Создайте главную страницу с заголовком и добавьте экспорт metadata с title и description',
    },
    quiz: [
      {
        question: 'Что такое Next.js по отношению к React?',
        options: ['Альтернатива React', 'Фреймворк над React с дополнительными возможностями', 'Библиотека для стилизации', 'Инструмент для тестирования'],
        answer: 1,
      },
      {
        question: 'Какой тип рендеринга используется в Next.js по умолчанию для компонентов App Router?',
        options: ['Клиентский рендеринг (CSR)', 'Серверный рендеринг (SSR)', 'Статическая генерация (SSG)', 'Ни один из перечисленных'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nextjs-02',
    title: 'Файловая маршрутизация App Router',
    description: 'В Next.js App Router каждая папка в директории app/ соответствует сегменту URL. Специальные файлы page.jsx, layout.jsx, loading.jsx определяют поведение маршрута.',
    code: `// Структура файлов:
// app/
// ├── page.jsx          → /
// ├── about/
// │   └── page.jsx      → /about
// ├── blog/
// │   ├── page.jsx      → /blog
// │   └── [slug]/
// │       └── page.jsx  → /blog/any-post
// └── dashboard/
//     ├── layout.jsx    → обёртка для всего /dashboard
//     ├── page.jsx      → /dashboard
//     └── settings/
//         └── page.jsx  → /dashboard/settings

// app/blog/[slug]/page.jsx
export default function BlogPost({ params }) {
  return (
    <article>
      <h1>Статья: {params.slug}</h1>
    </article>
  );
}

// app/blog/page.jsx
export default function BlogList() {
  return <h1>Все статьи блога</h1>;
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 7, text: 'Папка в квадратных скобках [slug] создаёт динамический сегмент маршрута' },
      { line: 18, text: 'params — объект с динамическими сегментами URL. params.slug содержит значение из URL' },
      { line: 10, text: 'layout.jsx в папке dashboard оборачивает все страницы внутри /dashboard' },
    ],
    tryIt: {
      starterCode: `// Какой файл нужно создать для маршрута /products/[id]?
// Напишите путь к файлу и базовый компонент страницы

// Путь: app/___/___/page.jsx

export default function ProductPage({ params }) {
  return (
    <div>
      {/* Отобразите params.id */}
    </div>
  );
}`,
      task: 'Укажите правильный путь к файлу и отобразите params.id на странице товара',
    },
    quiz: [
      {
        question: 'Как создать маршрут /users/profile в Next.js App Router?',
        options: ['Создать файл app/users-profile.jsx', 'Создать файл app/users/profile/page.jsx', 'Добавить маршрут в конфиг next.config.js', 'Использовать Route компонент'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nextjs-03',
    title: 'Серверные и клиентские компоненты',
    description: 'Server Components рендерятся на сервере и не имеют доступа к состоянию и браузерным API. Client Components используют "use client" и поддерживают интерактивность.',
    code: `// Серверный компонент (по умолчанию)
// app/products/page.jsx
async function getProducts() {
  const res = await fetch('https://api.example.com/products');
  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts(); // Запрос на сервере!

  return (
    <div>
      <h1>Товары</h1>
      {products.map(p => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <AddToCartButton productId={p.id} />
        </div>
      ))}
    </div>
  );
}

// Клиентский компонент
// components/AddToCartButton.jsx
'use client';

import { useState } from 'react';

export default function AddToCartButton({ productId }) {
  const [added, setAdded] = useState(false);

  return (
    <button onClick={() => setAdded(true)}>
      {added ? 'Добавлено ✓' : 'В корзину'}
    </button>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 3, text: 'Серверные компоненты могут быть async — await прямо в теле компонента' },
      { line: 8, text: 'fetch() вызывается на сервере — данные не видны клиенту, быстрее загрузка страницы' },
      { line: 25, text: '"use client" директива в начале файла делает компонент клиентским' },
      { line: 29, text: 'useState доступен только в клиентских компонентах. В серверных — ошибка' },
    ],
    tryIt: {
      starterCode: `// Определите, какой тип компонента нужен в каждом случае:
// 1. Компонент с кнопкой лайка — ?
// 2. Компонент, который загружает данные из БД — ?
// 3. Компонент с useEffect — ?

// Создайте клиентский компонент LikeButton:
// - Добавьте 'use client'
// - Используйте useState для счётчика лайков
// - Кнопка увеличивает счётчик при клике`,
      task: 'Создайте клиентский компонент LikeButton с директивой "use client" и useState для счётчика',
    },
    quiz: [
      {
        question: 'Что происходит при добавлении "use client" в начало файла?',
        options: ['Компонент отключается от сервера полностью', 'Компонент становится клиентским и может использовать хуки и события', 'Компонент рендерится только на клиенте без SSR', 'Включается режим разработчика'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nextjs-04',
    title: 'Динамические маршруты',
    description: 'Динамические маршруты позволяют создавать страницы для переменных URL. generateStaticParams используется для статической генерации динамических страниц.',
    code: `// app/blog/[slug]/page.jsx

// Генерация статических путей при билде
export async function generateStaticParams() {
  const posts = await fetch('https://api.example.com/posts').then(r => r.json());

  return posts.map(post => ({
    slug: post.slug,
  }));
}

// Генерация метаданных для каждого поста
export async function generateMetadata({ params }) {
  const post = await fetch(\`https://api.example.com/posts/\${params.slug}\`).then(r => r.json());
  return {
    title: post.title,
    description: post.excerpt,
  };
}

// Сам компонент страницы
export default async function BlogPost({ params }) {
  const post = await fetch(
    \`https://api.example.com/posts/\${params.slug}\`
  ).then(r => r.json());

  return (
    <article>
      <h1>{post.title}</h1>
      <time>{post.date}</time>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 4, text: 'generateStaticParams возвращает массив параметров для статической генерации страниц при билде' },
      { line: 12, text: 'generateMetadata позволяет динамически генерировать метаданные для каждой страницы' },
      { line: 20, text: 'params содержит значение из URL: для пути /blog/hello-world params.slug = "hello-world"' },
    ],
    tryIt: {
      starterCode: `// app/products/[id]/page.jsx
// Создайте страницу товара с динамическим id

export default async function ProductPage({ params }) {
  // Здесь получите данные товара по params.id
  // Используйте fetch к https://fakestoreapi.com/products/{id}

  return (
    <div>
      {/* Отобразите название и цену товара */}
    </div>
  );
}`,
      task: 'Реализуйте загрузку данных товара по params.id и отобразите название и цену',
    },
    quiz: [
      {
        question: 'Для чего используется generateStaticParams?',
        options: ['Для проверки параметров URL', 'Для создания статических HTML-страниц для динамических маршрутов при билде', 'Для генерации случайных данных', 'Для кэширования API-ответов'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nextjs-05',
    title: 'Layouts и вложенные layouts',
    description: 'Layout — компонент-обёртка, который сохраняется между навигациями. Вложенные layouts позволяют строить иерархические структуры интерфейса.',
    code: `// app/layout.jsx — корневой layout (обязательный)
export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <header>
          <nav>Навигация</nav>
        </header>
        <main>{children}</main>
        <footer>Подвал сайта</footer>
      </body>
    </html>
  );
}

// app/dashboard/layout.jsx — layout для /dashboard/*
export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard">
      <aside>
        <nav>
          <a href="/dashboard">Обзор</a>
          <a href="/dashboard/analytics">Аналитика</a>
          <a href="/dashboard/settings">Настройки</a>
        </nav>
      </aside>
      <section>{children}</section>
    </div>
  );
}

// app/dashboard/page.jsx — рендерится внутри DashboardLayout
export default function DashboardPage() {
  return <h1>Панель управления</h1>;
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 2, text: 'RootLayout обязателен и должен содержать теги html и body' },
      { line: 9, text: '{children} — место, куда подставляется содержимое дочерней страницы или вложенного layout' },
      { line: 16, text: 'DashboardLayout применяется ко всем страницам внутри папки dashboard/' },
      { line: 26, text: 'При навигации внутри /dashboard layout не перемонтируется — сохраняет состояние сайдбара' },
    ],
    tryIt: {
      starterCode: `// Создайте layout для раздела /blog
// app/blog/layout.jsx

export default function BlogLayout({ children }) {
  return (
    <div>
      {/* Добавьте сайдбар с категориями */}
      <aside>
        <h3>Категории</h3>
        {/* Список категорий */}
      </aside>
      {/* Основное содержимое */}
    </div>
  );
}`,
      task: 'Создайте BlogLayout с сайдбаром для категорий и основной областью {children}',
    },
    quiz: [
      {
        question: 'Что происходит с layout при навигации между страницами внутри того же раздела?',
        options: ['Layout перемонтируется каждый раз', 'Layout сохраняется — не перемонтируется', 'Layout исчезает на время перехода', 'Layout обновляется только при полной перезагрузке'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nextjs-06',
    title: 'Загрузка данных (fetch в серверных компонентах)',
    description: 'Next.js расширяет нативный fetch с кэшированием. Серверные компоненты могут быть async и напрямую await данные из API или базы данных.',
    code: `// app/posts/page.jsx — серверный компонент с загрузкой данных

// Кэшируется навсегда (статически)
async function getStaticData() {
  const res = await fetch('https://api.example.com/config', {
    cache: 'force-cache', // По умолчанию в Next.js
  });
  return res.json();
}

// Не кэшируется (динамически)
async function getDynamicData() {
  const res = await fetch('https://api.example.com/live-prices', {
    cache: 'no-store',
  });
  return res.json();
}

// Ревалидация каждые 60 секунд (ISR)
async function getRevalidatedData() {
  const res = await fetch('https://api.example.com/posts', {
    next: { revalidate: 60 },
  });
  return res.json();
}

export default async function PostsPage() {
  const posts = await getRevalidatedData();

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>
          <a href={\`/posts/\${post.id}\`}>{post.title}</a>
        </li>
      ))}
    </ul>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 5, text: 'cache: "force-cache" — данные кэшируются и переиспользуются (статическая генерация)' },
      { line: 13, text: 'cache: "no-store" — данные запрашиваются при каждом запросе (полностью динамично)' },
      { line: 20, text: 'next.revalidate: 60 — ISR: страница обновляется раз в 60 секунд в фоне' },
      { line: 25, text: 'async/await прямо в компоненте — серверные компоненты поддерживают асинхронность' },
    ],
    tryIt: {
      starterCode: `// app/users/page.jsx
// Загрузите список пользователей с https://jsonplaceholder.typicode.com/users

export default async function UsersPage() {
  // Используйте fetch для загрузки данных
  // Добавьте revalidate: 3600 (1 час)
  const users = [];

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name} — {user.email}</li>
      ))}
    </ul>
  );
}`,
      task: 'Загрузите пользователей с JSONPlaceholder API с ревалидацией раз в час и отобразите список',
    },
    quiz: [
      {
        question: 'Что означает next: { revalidate: 60 } в fetch запросе Next.js?',
        options: ['Таймаут запроса 60 секунд', 'Страница будет обновляться в фоне каждые 60 секунд (ISR)', 'Повторная попытка 60 раз при ошибке', 'Кэш очищается каждые 60 запросов'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nextjs-07',
    title: 'API Routes',
    description: 'Next.js позволяет создавать API-эндпоинты в файлах route.js. Это позволяет строить full-stack приложения без отдельного backend-сервера.',
    code: `// app/api/users/route.js

import { NextResponse } from 'next/server';

// Имитация базы данных
let users = [
  { id: 1, name: 'Алекс', email: 'alex@example.com' },
  { id: 2, name: 'Мария', email: 'maria@example.com' },
];

// GET /api/users
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search');

  const filtered = search
    ? users.filter(u => u.name.includes(search))
    : users;

  return NextResponse.json(filtered);
}

// POST /api/users
export async function POST(request) {
  const body = await request.json();

  if (!body.name || !body.email) {
    return NextResponse.json(
      { error: 'Имя и email обязательны' },
      { status: 400 }
    );
  }

  const newUser = { id: Date.now(), ...body };
  users.push(newUser);
  return NextResponse.json(newUser, { status: 201 });
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 12, text: 'Экспортируйте функции GET, POST, PUT, DELETE — они автоматически маппируются на HTTP методы' },
      { line: 13, text: 'Из request.url получаем URL объект для работы с query параметрами' },
      { line: 22, text: 'POST обработчик читает тело запроса через request.json()' },
      { line: 26, text: 'NextResponse.json(data, { status }) создаёт JSON-ответ с нужным HTTP статусом' },
    ],
    tryIt: {
      starterCode: `// app/api/hello/route.js
import { NextResponse } from 'next/server';

export async function GET(request) {
  // Верните JSON с полем message: "Привет от Next.js API!"
  // Добавьте поле timestamp с текущим временем
}`,
      task: 'Создайте GET обработчик, который возвращает JSON с message и timestamp',
    },
    quiz: [
      {
        question: 'Как создать API эндпоинт /api/products в Next.js App Router?',
        options: ['Создать файл pages/api/products.js', 'Создать файл app/api/products/route.js', 'Добавить маршрут в next.config.js', 'Создать файл app/api/products.jsx'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nextjs-08',
    title: 'Компонент Image и Link',
    description: 'Next.js предоставляет оптимизированные компоненты Image и Link. Image автоматически оптимизирует изображения, Link обеспечивает клиентскую навигацию.',
    code: `import Image from 'next/image';
import Link from 'next/link';

// Карточка продукта с оптимизированным изображением
function ProductCard({ product }) {
  return (
    <article>
      {/* Локальное изображение — размеры выводятся автоматически */}
      <Image
        src={product.imageUrl}
        alt={product.name}
        width={400}
        height={300}
        priority={false}      // true для изображений выше fold
        placeholder="blur"    // Размытый placeholder при загрузке
        className="product-image"
      />
      <h2>{product.name}</h2>
      <p>{product.price} руб.</p>

      {/* Link обеспечивает клиентскую навигацию без перезагрузки */}
      <Link href={\`/products/\${product.id}\`}>
        Подробнее →
      </Link>
    </article>
  );
}

// Link с динамическим href
function Pagination({ currentPage, totalPages }) {
  return (
    <nav>
      <Link href={{ pathname: '/products', query: { page: currentPage - 1 } }}>
        ← Назад
      </Link>
      <Link href={{ pathname: '/products', query: { page: currentPage + 1 } }}>
        Вперёд →
      </Link>
    </nav>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 9, text: 'next/image автоматически конвертирует в WebP, применяет lazy loading и предотвращает CLS' },
      { line: 13, text: 'priority={true} отключает lazy loading для LCP-изображений (например, главный баннер)' },
      { line: 21, text: 'next/link предзагружает страницу при наведении, обеспечивает мгновенную навигацию' },
      { line: 30, text: 'href можно передать объектом с pathname и query для построения URL с параметрами' },
    ],
    tryIt: {
      starterCode: `import Image from 'next/image';
import Link from 'next/link';

function Avatar({ user }) {
  return (
    <div>
      {/* Добавьте оптимизированное изображение аватара 80x80 */}
      {/* Добавьте ссылку на профиль пользователя /users/[id] */}
      <span>{user.name}</span>
    </div>
  );
}`,
      task: 'Добавьте компонент Image с размерами 80x80 и Link на страницу профиля пользователя',
    },
    quiz: [
      {
        question: 'Какое главное преимущество компонента next/image перед обычным <img>?',
        options: ['Поддержка GIF анимаций', 'Автоматическая оптимизация формата, размера и lazy loading', 'Встроенная галерея', 'Поддержка SVG'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nextjs-09',
    title: 'Metadata и SEO',
    description: 'Next.js предоставляет удобный API для управления метаданными страниц: заголовками, описаниями, Open Graph тегами для социальных сетей.',
    code: `// Статические метаданные
// app/about/page.jsx
export const metadata = {
  title: 'О нас — Моя Компания',
  description: 'Узнайте больше о нашей команде и миссии',
  keywords: ['компания', 'команда', 'о нас'],
  openGraph: {
    title: 'О нас — Моя Компания',
    description: 'Узнайте больше о нашей команде',
    images: ['/og-about.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'О нас',
    images: ['/twitter-about.png'],
  },
};

// Динамические метаданные (для динамических маршрутов)
// app/blog/[slug]/page.jsx
export async function generateMetadata({ params }) {
  const post = await fetch(
    \`https://api.example.com/posts/\${params.slug}\`
  ).then(r => r.json());

  return {
    title: \`\${post.title} | Блог\`,
    description: post.excerpt,
    openGraph: {
      images: [post.coverImage],
    },
  };
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 3, text: 'Экспорт metadata из page.jsx или layout.jsx автоматически добавляет мета-теги в <head>' },
      { line: 7, text: 'openGraph поля используются при публикации ссылки в социальных сетях (превью карточки)' },
      { line: 21, text: 'generateMetadata — асинхронная функция для динамической генерации метаданных' },
    ],
    tryIt: {
      starterCode: `// app/page.jsx
// Добавьте статические метаданные для главной страницы

export const metadata = {
  // Добавьте title, description и openGraph
};

export default function HomePage() {
  return <h1>Главная страница</h1>;
}`,
      task: 'Добавьте объект metadata с title, description и openGraph (title, description, images)',
    },
    quiz: [
      {
        question: 'Как задать уникальный title для каждой страницы в Next.js?',
        options: ['Через document.title в useEffect', 'Экспортируя const metadata или generateMetadata из page.jsx', 'Через компонент <Head> из next/head', 'Оба варианта A и C'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nextjs-10',
    title: 'Переменные окружения (.env)',
    description: 'Next.js поддерживает переменные окружения через .env файлы. Переменные с префиксом NEXT_PUBLIC_ доступны в браузере, остальные — только на сервере.',
    code: `// .env.local — локальные секреты (не коммитить в git!)
// DATABASE_URL=mongodb+srv://user:password@cluster.mongodb.net/mydb
// JWT_SECRET=мой-супер-секретный-ключ
// NEXT_PUBLIC_API_URL=https://api.example.com
// NEXT_PUBLIC_SITE_NAME=Мой Сайт

// Использование на СЕРВЕРЕ (в серверном компоненте, API Route)
// app/api/data/route.js
import { NextResponse } from 'next/server';

export async function GET() {
  // Секретная переменная — доступна только на сервере
  const dbUrl = process.env.DATABASE_URL;
  const secret = process.env.JWT_SECRET;

  // Подключаемся к БД используя секретный URL
  console.log('Подключение к:', dbUrl);
  return NextResponse.json({ success: true });
}

// Использование на КЛИЕНТЕ (в клиентском компоненте)
// components/Header.jsx
'use client';

export default function Header() {
  // Только NEXT_PUBLIC_ переменные доступны в браузере
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;

  return (
    <header>
      <h1>{siteName}</h1>
    </header>
  );
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 1, text: '.env.local — для локальной разработки. Никогда не добавляйте его в git репозиторий!' },
      { line: 4, text: 'NEXT_PUBLIC_ префикс делает переменную доступной в браузере. Не используйте для секретов!' },
      { line: 13, text: 'process.env.DATABASE_URL доступен только в серверном коде — клиент его не видит' },
      { line: 25, text: 'process.env.NEXT_PUBLIC_API_URL встраивается в бандл при сборке — виден всем пользователям' },
    ],
    tryIt: {
      starterCode: `// Создайте .env.local файл со следующими переменными:
// NEXT_PUBLIC_APP_NAME=МоёПриложение
// API_KEY=секретный-ключ-123

// Затем используйте их:
// В клиентском компоненте отобразите название приложения
// В API Route используйте API_KEY для авторизации

// components/AppTitle.jsx
'use client';

export default function AppTitle() {
  // Получите название из переменной окружения
  return <h1></h1>;
}`,
      task: 'Создайте компонент AppTitle, который отображает название из NEXT_PUBLIC_APP_NAME',
    },
    quiz: [
      {
        question: 'Какие переменные окружения Next.js доступны в браузере?',
        options: ['Все переменные из .env.local', 'Только переменные с префиксом NEXT_PUBLIC_', 'Только переменные с префиксом PUBLIC_', 'Переменные доступны только через API'],
        answer: 1,
      },
      {
        question: 'Почему не стоит коммитить файл .env.local в git?',
        options: ['Это замедляет git', 'Он содержит секреты (пароли, ключи), которые не должны быть в открытом доступе', 'Next.js не работает если .env в репозитории', 'Это ограничение gitignore'],
        answer: 1,
      },
    ],
  },
];

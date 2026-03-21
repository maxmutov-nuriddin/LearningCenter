export const expressLessons = [
  {
    id: 'express-01',
    title: 'Введение в Express.js',
    description: 'Express.js — минималистичный и гибкий веб-фреймворк для Node.js. Упрощает создание HTTP-серверов и REST API.',
    code: `const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Встроенный middleware для парсинга JSON
app.use(express.json());

// Простой маршрут
app.get('/', (req, res) => {
  res.json({ message: 'Добро пожаловать в Express!' });
});

// Маршрут с параметром
app.get('/hello/:name', (req, res) => {
  const { name } = req.params;
  res.json({ greeting: \`Привет, \${name}!\` });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(\`Сервер запущен: http://localhost:\${PORT}\`);
});

// Тестирование:
// GET http://localhost:3000/         -> { message: '...' }
// GET http://localhost:3000/hello/Алекс -> { greeting: 'Привет, Алекс!' }`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 3, text: 'express() создаёт экземпляр приложения с методами маршрутизации и настройки' },
      { line: 7, text: 'express.json() — встроенный middleware, парсит тело запроса как JSON' },
      { line: 10, text: 'app.get(path, handler) — регистрирует обработчик GET-запроса для указанного пути' },
      { line: 21, text: 'app.listen(port, callback) запускает HTTP-сервер на указанном порту' },
    ],
    tryIt: {
      starterCode: `const express = require('express');
const app = express();

// Добавьте маршрут GET /status
// Он должен возвращать { status: 'ok', uptime: process.uptime() }

app.listen(3000, () => console.log('Порт 3000'));`,
      task: 'Добавьте маршрут GET /status, который возвращает JSON с полями status: "ok" и uptime',
    },
    quiz: [
      {
        question: 'Что такое Express.js?',
        options: ['База данных для Node.js', 'Минималистичный веб-фреймворк для Node.js', 'Шаблонизатор', 'Тестовый фреймворк'],
        answer: 1,
      },
    ],
  },
  {
    id: 'express-02',
    title: 'Маршруты: GET, POST, PUT, DELETE',
    description: 'Express поддерживает все HTTP методы. Каждый метод соответствует операции CRUD: GET (чтение), POST (создание), PUT (обновление), DELETE (удаление).',
    code: `const express = require('express');
const app = express();
app.use(express.json());

let products = [
  { id: 1, name: 'Ноутбук', price: 50000 },
  { id: 2, name: 'Мышь', price: 1500 },
];

// GET — получение всех товаров
app.get('/products', (req, res) => {
  res.json(products);
});

// GET — получение одного товара
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Товар не найден' });
  res.json(product);
});

// POST — создание нового товара
app.post('/products', (req, res) => {
  const { name, price } = req.body;
  const newProduct = { id: Date.now(), name, price };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT — полное обновление товара
app.put('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Не найден' });
  products[index] = { id: Number(req.params.id), ...req.body };
  res.json(products[index]);
});

// DELETE — удаление товара
app.delete('/products/:id', (req, res) => {
  products = products.filter(p => p.id !== Number(req.params.id));
  res.status(204).send();
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 16, text: 'app.get с :id параметром — обработчик для GET /products/1, GET /products/42 и т.д.' },
      { line: 17, text: 'Если товар не найден — ранний возврат с 404 статусом и сообщением об ошибке' },
      { line: 22, text: 'req.body содержит тело POST-запроса. Доступно после app.use(express.json())' },
      { line: 38, text: '204 No Content — стандартный код для успешного DELETE без тела ответа' },
    ],
    tryIt: {
      starterCode: `const express = require('express');
const app = express();
app.use(express.json());

let notes = [{ id: 1, text: 'Первая заметка' }];

// Реализуйте:
// GET /notes — все заметки
// POST /notes — создать заметку (принимает { text })
// DELETE /notes/:id — удалить заметку

app.listen(3000);`,
      task: 'Реализуйте CRUD маршруты для заметок: GET /notes, POST /notes и DELETE /notes/:id',
    },
    quiz: [
      {
        question: 'Какой HTTP метод используется для создания нового ресурса?',
        options: ['GET', 'PUT', 'POST', 'PATCH'],
        answer: 2,
      },
      {
        question: 'Какой статус код возвращается при успешном создании ресурса?',
        options: ['200', '201', '204', '200 или 201 — без разницы'],
        answer: 1,
      },
    ],
  },
  {
    id: 'express-03',
    title: 'Параметры маршрута и query строки',
    description: 'Express позволяет получать данные из URL через параметры маршрута (:id) и query строки (?page=1&limit=10).',
    code: `const express = require('express');
const app = express();

const books = [
  { id: 1, title: 'Мастер и Маргарита', genre: 'роман', year: 1967 },
  { id: 2, title: 'Преступление и наказание', genre: 'роман', year: 1866 },
  { id: 3, title: 'Война и мир', genre: 'роман', year: 1869 },
];

// Параметры маршрута — обязательные части URL
// GET /books/1  →  req.params.id = "1"
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Книга не найдена' });
  res.json(book);
});

// Query параметры — опциональные фильтры после ?
// GET /books?genre=роман&year=1869&page=1&limit=10
app.get('/books', (req, res) => {
  const { genre, year, page = 1, limit = 10, sort = 'title' } = req.query;

  let result = [...books];

  // Фильтрация
  if (genre) result = result.filter(b => b.genre === genre);
  if (year) result = result.filter(b => b.year === Number(year));

  // Сортировка
  result.sort((a, b) => a[sort] > b[sort] ? 1 : -1);

  // Пагинация
  const start = (page - 1) * limit;
  const paginated = result.slice(start, start + Number(limit));

  res.json({
    data: paginated,
    total: result.length,
    page: Number(page),
    pages: Math.ceil(result.length / limit),
  });
});

// Несколько параметров
app.get('/authors/:authorId/books/:bookId', (req, res) => {
  res.json(req.params); // { authorId: "...", bookId: "..." }
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 12, text: 'req.params содержит объект с именованными параметрами из пути. Значения всегда строки!' },
      { line: 21, text: 'req.query — объект со всеми query-параметрами. Можно задавать значения по умолчанию деструктуризацией' },
      { line: 32, text: 'Пагинация: вычисляем смещение (start) и берём срез массива нужного размера' },
    ],
    tryIt: {
      starterCode: `const express = require('express');
const app = express();

const users = [
  { id: 1, name: 'Алекс', city: 'Москва' },
  { id: 2, name: 'Мария', city: 'СПб' },
  { id: 3, name: 'Иван', city: 'Москва' },
];

// GET /users?city=Москва — фильтрация по городу
app.get('/users', (req, res) => {
  const { city } = req.query;
  // Если city передан — отфильтруйте, иначе вернуть все
});

app.listen(3000);`,
      task: 'Реализуйте фильтрацию пользователей по query параметру city',
    },
    quiz: [
      {
        question: 'Как в Express получить query-параметр из URL /search?q=javascript?',
        options: ['req.params.q', 'req.body.q', 'req.query.q', 'req.url.q'],
        answer: 2,
      },
    ],
  },
  {
    id: 'express-04',
    title: 'Request объект',
    description: 'Объект req (request) содержит всю информацию о входящем запросе: метод, путь, заголовки, тело, параметры.',
    code: `const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/info', (req, res) => {
  // Метод и URL
  console.log('Метод:', req.method);      // POST
  console.log('URL:', req.url);           // /api/info
  console.log('Путь:', req.path);         // /api/info
  console.log('Hostname:', req.hostname); // localhost

  // Параметры
  console.log('Params:', req.params);  // { id: '...' }
  console.log('Query:', req.query);    // { page: '1' }
  console.log('Body:', req.body);      // { name: '...' }

  // Заголовки
  console.log('Content-Type:', req.get('Content-Type'));
  console.log('Authorization:', req.get('Authorization'));
  console.log('Все заголовки:', req.headers);

  // IP адрес клиента
  const ip = req.ip || req.connection.remoteAddress;
  console.log('IP:', ip);

  // Проверка типа запроса
  if (req.is('application/json')) {
    console.log('Это JSON запрос');
  }

  // Cookies (требует cookie-parser)
  // console.log('Cookies:', req.cookies);

  res.json({
    method: req.method,
    body: req.body,
    query: req.query,
    ip: req.ip,
  });
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'req.method — HTTP метод запроса в верхнем регистре: GET, POST, PUT, DELETE' },
      { line: 15, text: 'req.get(headerName) — безопасный способ получить заголовок запроса' },
      { line: 21, text: 'req.ip — IP адрес клиента. При использовании прокси нужен trust proxy' },
      { line: 25, text: 'req.is() проверяет Content-Type заголовок запроса' },
    ],
    tryIt: {
      starterCode: `const express = require('express');
const app = express();
app.use(express.json());

app.all('/echo', (req, res) => {
  // Верните JSON с информацией о запросе:
  // метод, путь, заголовок User-Agent, тело запроса
  res.json({
    method: /* ? */,
    path: /* ? */,
    userAgent: /* ? */,
    body: /* ? */,
  });
});

app.listen(3000);`,
      task: 'Верните JSON с информацией о запросе: method, path, User-Agent заголовок и body',
    },
    quiz: [
      {
        question: 'Как получить заголовок Authorization из запроса в Express?',
        options: ['req.headers.authorization', 'req.get("Authorization")', 'Оба варианта верны', 'req.header.auth'],
        answer: 2,
      },
    ],
  },
  {
    id: 'express-05',
    title: 'Response методы',
    description: 'Объект res предоставляет методы для отправки ответов: JSON, HTML, файлы, редиректы и управление статус-кодами.',
    code: `const express = require('express');
const path = require('path');
const app = express();

// res.json() — отправка JSON
app.get('/api/data', (req, res) => {
  res.status(200).json({
    success: true,
    data: { name: 'Алекс' },
  });
});

// res.send() — отправка строки/буфера
app.get('/text', (req, res) => {
  res.send('<h1>Привет!</h1>'); // Автоматически определяет Content-Type
});

// res.redirect() — перенаправление
app.get('/old-path', (req, res) => {
  res.redirect(301, '/new-path'); // 301 — постоянный редирект
});

// res.sendFile() — отправка файла
app.get('/download', (req, res) => {
  const filePath = path.join(__dirname, 'files', 'document.pdf');
  res.sendFile(filePath);
});

// res.download() — принудительное скачивание
app.get('/file', (req, res) => {
  res.download('./report.pdf', 'отчёт-2024.pdf');
});

// Установка заголовков ответа
app.get('/custom', (req, res) => {
  res
    .status(200)
    .set('X-Custom-Header', 'значение')
    .set('Cache-Control', 'no-cache')
    .json({ message: 'ok' });
});

// res.end() — завершение без тела
app.delete('/items/:id', (req, res) => {
  res.status(204).end();
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 7, text: 'res.status() задаёт код ответа. Можно цепочкой: res.status(404).json(...)' },
      { line: 19, text: 'res.redirect(code, url) перенаправляет клиента. 301 — постоянный, 302 — временный' },
      { line: 25, text: 'res.sendFile требует абсолютный путь. Используйте path.join с __dirname' },
      { line: 35, text: 'Методы res возвращают сам объект res, что позволяет строить цепочки вызовов' },
    ],
    tryIt: {
      starterCode: `const express = require('express');
const app = express();

// Маршрут GET /profile/:id
// Если id = 0 — вернуть 400 с сообщением об ошибке
// Если id = 999 — вернуть 404 "Пользователь не найден"
// Иначе — вернуть 200 с { id, name: "Пользователь " + id }

app.get('/profile/:id', (req, res) => {
  const id = Number(req.params.id);
  // Ваш код здесь
});

app.listen(3000);`,
      task: 'Реализуйте обработчик с разными статус-кодами: 400, 404 и 200 в зависимости от id',
    },
    quiz: [
      {
        question: 'Какой метод res используется для отправки JSON ответа?',
        options: ['res.send()', 'res.json()', 'res.data()', 'res.write()'],
        answer: 1,
      },
    ],
  },
  {
    id: 'express-06',
    title: 'Middleware',
    description: 'Middleware — функции, которые выполняются между получением запроса и отправкой ответа. Они имеют доступ к req, res и функции next().',
    code: `const express = require('express');
const app = express();

// Глобальный middleware — выполняется для всех маршрутов
app.use((req, res, next) => {
  console.log(\`[\${new Date().toISOString()}] \${req.method} \${req.url}\`);
  next(); // Передаём управление следующему middleware
});

// Middleware аутентификации
const authenticate = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Токен не предоставлен' });
  }

  try {
    // В реальном коде: req.user = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: 1, name: 'Алекс', role: 'admin' };
    next();
  } catch {
    res.status(403).json({ error: 'Недействительный токен' });
  }
};

// Middleware для конкретного маршрута
app.get('/profile', authenticate, (req, res) => {
  res.json({ user: req.user });
});

// Middleware для группы маршрутов
app.use('/admin', authenticate, (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Нет прав доступа' });
  }
  next();
});

app.get('/admin/dashboard', (req, res) => {
  res.json({ data: 'Секретная панель администратора' });
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 5, text: 'app.use без пути применяет middleware ко всем входящим запросам' },
      { line: 7, text: 'next() передаёт управление следующей функции в цепочке. Без вызова запрос "зависнет"' },
      { line: 11, text: 'Middleware можно добавлять к конкретным маршрутам в качестве дополнительных аргументов' },
      { line: 19, text: 'req.user — соглашение: аутентификационный middleware добавляет данные пользователя в req' },
    ],
    tryIt: {
      starterCode: `const express = require('express');
const app = express();

// Создайте middleware requestTimer, который:
// 1. Записывает время начала запроса
// 2. Добавляет заголовок X-Response-Time в ответ с временем выполнения в мс

const requestTimer = (req, res, next) => {
  const start = Date.now();
  // Как получить время ПОСЛЕ обработки запроса?
  // Подсказка: res.on('finish', callback)
  next();
};

app.use(requestTimer);
app.get('/', (req, res) => res.json({ ok: true }));
app.listen(3000);`,
      task: 'Создайте middleware requestTimer, который добавляет заголовок X-Response-Time с временем выполнения',
    },
    quiz: [
      {
        question: 'Что произойдёт если middleware не вызовет next() и не отправит ответ?',
        options: ['Автоматически вызовется следующий middleware', 'Запрос "зависнет" — клиент будет ждать бесконечно', 'Сервер перезапустится', 'Будет отправлен автоматический ответ 500'],
        answer: 1,
      },
    ],
  },
  {
    id: 'express-07',
    title: 'express.json() и express.urlencoded()',
    description: 'Встроенные middleware для парсинга тела запроса: express.json() для JSON, express.urlencoded() для данных HTML-форм.',
    code: `const express = require('express');
const app = express();

// Парсинг JSON тела запроса
// Content-Type: application/json
app.use(express.json({ limit: '10mb' })); // Ограничение размера

// Парсинг данных HTML форм
// Content-Type: application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// Теперь req.body доступен в обработчиках

// Принимаем JSON
app.post('/api/register', (req, res) => {
  const { username, email, password } = req.body;

  // Валидация
  if (!username || !email || !password) {
    return res.status(400).json({
      error: 'Все поля обязательны',
      missing: ['username', 'email', 'password'].filter(f => !req.body[f]),
    });
  }

  res.status(201).json({
    message: 'Регистрация успешна',
    user: { username, email },
  });
});

// Принимаем данные HTML формы (POST из браузерной формы)
app.post('/form/contact', (req, res) => {
  const { name, message } = req.body;
  console.log(\`Сообщение от \${name}: \${message}\`);
  res.redirect('/thank-you');
});

// Обработка multipart/form-data требует multer
// const multer = require('multer');
// const upload = multer({ dest: 'uploads/' });
// app.post('/upload', upload.single('file'), handler);

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'express.json() автоматически парсит тело запроса с Content-Type: application/json' },
      { line: 10, text: 'extended: true позволяет парсить вложенные объекты в URL-encoded данных' },
      { line: 16, text: 'req.body доступен только после подключения express.json() или express.urlencoded()' },
      { line: 33, text: 'Для загрузки файлов (multipart/form-data) нужна библиотека multer — express.json не справится' },
    ],
    tryIt: {
      starterCode: `const express = require('express');
const app = express();

// Подключите express.json()
// Создайте POST /api/feedback
// Принимает { name, rating, comment }
// rating должен быть числом от 1 до 5
// Если rating вне диапазона — вернуть 400

app.listen(3000);`,
      task: 'Подключите express.json() и создайте POST /api/feedback с валидацией rating от 1 до 5',
    },
    quiz: [
      {
        question: 'Какой Content-Type заголовок должен иметь запрос для express.json()?',
        options: ['text/plain', 'application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'],
        answer: 2,
      },
    ],
  },
  {
    id: 'express-08',
    title: 'CORS',
    description: 'CORS (Cross-Origin Resource Sharing) — механизм безопасности браузера. Для разрешения запросов с других доменов используется пакет cors.',
    code: `const express = require('express');
const cors = require('cors');

const app = express();

// === Вариант 1: Разрешить все источники (не для production!) ===
// app.use(cors());

// === Вариант 2: Конфигурация CORS ===
const corsOptions = {
  origin: ['http://localhost:3000', 'https://myapp.com'], // Разрешённые домены
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,  // Разрешить cookies
  maxAge: 86400,      // Кэш preflight на 24 часа
};

app.use(cors(corsOptions));
app.use(express.json());

// === Вариант 3: CORS для конкретного маршрута ===
app.get('/public', cors(), (req, res) => {
  res.json({ message: 'Доступно всем' });
});

app.get('/private', (req, res) => {
  res.json({ message: 'Только для разрешённых источников' });
});

// === Ручная настройка без пакета cors ===
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://myapp.com');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(204).end(); // Preflight запрос
  }
  next();
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 10, text: 'origin — массив или строка с разрешёнными источниками. Используйте конкретные домены в production' },
      { line: 13, text: 'credentials: true необходимо если фронтенд отправляет cookies или Authorization заголовок' },
      { line: 35, text: 'OPTIONS метод — preflight запрос браузера. Всегда должен возвращать 204 без тела' },
    ],
    tryIt: {
      starterCode: `const express = require('express');
const cors = require('cors');
const app = express();

// Настройте CORS для следующего сценария:
// - Разрешить только http://localhost:3000 и https://mysite.com
// - Разрешить методы GET и POST
// - Разрешить заголовок Authorization

app.use(express.json());
app.get('/api', (req, res) => res.json({ data: 'ok' }));
app.listen(4000);`,
      task: 'Настройте CORS с разрешёнными источниками, методами GET/POST и заголовком Authorization',
    },
    quiz: [
      {
        question: 'Что такое CORS preflight запрос?',
        options: ['Первый запрос при загрузке страницы', 'Автоматический OPTIONS запрос браузера для проверки разрешений перед основным запросом', 'Запрос для авторизации', 'Кэшированный запрос'],
        answer: 1,
      },
    ],
  },
  {
    id: 'express-09',
    title: 'Статические файлы',
    description: 'express.static() позволяет раздавать статические файлы: HTML, CSS, изображения, JavaScript — без написания маршрутов для каждого файла.',
    code: `const express = require('express');
const path = require('path');

const app = express();

// Раздача статических файлов из папки 'public'
app.use(express.static('public'));
// Файл public/index.html → GET /index.html
// Файл public/css/style.css → GET /css/style.css
// Файл public/images/logo.png → GET /images/logo.png

// С виртуальным префиксом пути
app.use('/static', express.static('public'));
// Файл public/logo.png → GET /static/logo.png

// С абсолютным путём (надёжнее)
app.use('/assets', express.static(path.join(__dirname, 'public'), {
  maxAge: '1d',           // Кэш на 1 день
  index: 'index.html',    // Файл по умолчанию
  dotfiles: 'ignore',     // Скрыть .htaccess и т.д.
}));

// Статические файлы + SPA (одностраничное приложение)
app.use(express.static(path.join(__dirname, 'dist')));

// Для React Router: все неизвестные пути → index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(3000);

// Структура папки public:
// public/
// ├── index.html
// ├── css/
// │   └── style.css
// └── images/
//     └── logo.png`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 7, text: 'express.static раздаёт файлы напрямую без обращения к JS коду' },
      { line: 13, text: 'Виртуальный префикс /static не соответствует реальной папке — только URL-адрес' },
      { line: 18, text: 'maxAge задаёт Cache-Control заголовок для браузерного кэширования статики' },
      { line: 24, text: 'Для SPA: все маршруты обслуживаются через index.html, а роутинг обрабатывает клиент' },
    ],
    tryIt: {
      starterCode: `const express = require('express');
const path = require('path');
const app = express();

// Настройте раздачу статики:
// 1. Папка 'public' доступна по URL /
// 2. Папка 'uploads' доступна по URL /media
// 3. Добавьте кэширование на 7 дней для /media

app.listen(3000);`,
      task: 'Настройте раздачу статических файлов из двух папок с разными URL-префиксами и кэшированием',
    },
    quiz: [
      {
        question: 'Зачем использовать path.join(__dirname, "public") вместо просто "public"?',
        options: ['Это быстрее', 'path.join даёт абсолютный путь, что работает независимо от того, откуда запущен сервер', 'Это обязательно для express.static', 'Нет разницы'],
        answer: 1,
      },
    ],
  },
  {
    id: 'express-10',
    title: 'Router — разделение маршрутов',
    description: 'express.Router() позволяет группировать маршруты в отдельные файлы, делая код организованным и поддерживаемым.',
    code: `// routes/users.js
const express = require('express');
const router = express.Router();

// Префикс /users добавляется при подключении в app.js
router.get('/', (req, res) => {
  res.json([{ id: 1, name: 'Алекс' }]);
});

router.get('/:id', (req, res) => {
  res.json({ id: req.params.id, name: 'Пользователь' });
});

router.post('/', (req, res) => {
  res.status(201).json({ id: Date.now(), ...req.body });
});

router.put('/:id', (req, res) => {
  res.json({ id: req.params.id, ...req.body });
});

router.delete('/:id', (req, res) => {
  res.status(204).end();
});

module.exports = router;

// ===================================

// app.js — главный файл
const express = require('express');
const usersRouter = require('./routes/users');
const postsRouter = require('./routes/posts');
const authRouter = require('./routes/auth');

const app = express();
app.use(express.json());

// Подключение роутеров с префиксами
app.use('/api/users', usersRouter);  // /api/users, /api/users/:id
app.use('/api/posts', postsRouter);
app.use('/api/auth', authRouter);

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'express.Router() создаёт мини-приложение с собственными маршрутами и middleware' },
      { line: 6, text: 'Внутри роутера маршруты задаются относительно префикса, указанного в app.use' },
      { line: 26, text: 'module.exports = router — экспортируем роутер для подключения в app.js' },
      { line: 39, text: 'app.use("/api/users", usersRouter) — все маршруты роутера получат префикс /api/users' },
    ],
    tryIt: {
      starterCode: `// Создайте файл routes/products.js
// С маршрутами: GET /, GET /:id, POST /
// Используйте express.Router()

const express = require('express');
const router = express.Router();

// Добавьте маршруты здесь

module.exports = router;

// В app.js подключите как:
// app.use('/api/products', require('./routes/products'));`,
      task: 'Создайте роутер products с маршрутами GET /, GET /:id и POST / и экспортируйте его',
    },
    quiz: [
      {
        question: 'Какое преимущество даёт использование express.Router()?',
        options: ['Увеличивает скорость сервера', 'Позволяет разделить маршруты по файлам для лучшей организации кода', 'Автоматически добавляет аутентификацию', 'Уменьшает количество зависимостей'],
        answer: 1,
      },
    ],
  },
  {
    id: 'express-11',
    title: 'Обработка ошибок',
    description: 'Express имеет специальный механизм для обработки ошибок: error-handling middleware принимает 4 параметра (err, req, res, next) и должен быть последним в цепочке.',
    code: `const express = require('express');
const app = express();
app.use(express.json());

// Кастомный класс ошибок
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // Ошибка, которую мы ожидаем
  }
}

// Маршруты
app.get('/users/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) throw new AppError('ID должен быть числом', 400);

    const user = await findUser(id); // Предположим, такая функция есть
    if (!user) throw new AppError('Пользователь не найден', 404);

    res.json(user);
  } catch (error) {
    next(error); // Передаём ошибку в error-handling middleware
  }
});

// Error-handling middleware (4 параметра — обязательно!)
app.use((err, req, res, next) => {
  console.error(\`[\${new Date().toISOString()}] Error:\`, err.message);

  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Внутренняя ошибка сервера';

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// 404 для неизвестных маршрутов (до error handler)
app.use((req, res) => {
  res.status(404).json({ error: \`Маршрут \${req.url} не найден\` });
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'Кастомный класс ошибок позволяет различать ожидаемые ошибки (404, 400) от неожиданных (500)' },
      { line: 24, text: 'next(error) — передаёт ошибку в error-handling middleware. Пропускает все обычные middleware' },
      { line: 29, text: 'Error middleware обязательно должен иметь 4 параметра (err, req, res, next) — иначе Express не распознает его' },
      { line: 34, text: 'В production скрываем детали внутренних ошибок от клиента, логируем их на сервере' },
    ],
    tryIt: {
      starterCode: `const express = require('express');
const app = express();
app.use(express.json());

app.get('/divide', (req, res, next) => {
  const { a, b } = req.query;
  if (!a || !b) return next(new Error('Параметры a и b обязательны'));
  if (Number(b) === 0) return next(new Error('Деление на ноль'));
  res.json({ result: Number(a) / Number(b) });
});

// Добавьте error-handling middleware
// Возвращайте { error: err.message } с кодом 400

app.listen(3000);`,
      task: 'Добавьте error-handling middleware с 4 параметрами, который возвращает { error: message } с кодом 400',
    },
    quiz: [
      {
        question: 'Сколько параметров должен принимать error-handling middleware в Express?',
        options: ['2 (req, res)', '3 (req, res, next)', '4 (err, req, res, next)', '1 (err)'],
        answer: 2,
      },
    ],
  },
  {
    id: 'express-12',
    title: 'MVC структура проекта',
    description: 'MVC (Model-View-Controller) — архитектурный паттерн для организации кода. Model — данные, Controller — логика, Router — маршруты.',
    code: `// Структура MVC проекта:
// project/
// ├── app.js              — точка входа
// ├── routes/
// │   └── userRoutes.js   — маршруты
// ├── controllers/
// │   └── userController.js — логика обработки
// ├── models/
// │   └── User.js         — модель данных (Mongoose)
// └── middleware/
//     └── auth.js         — аутентификация

// === models/User.js ===
const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
});
module.exports = mongoose.model('User', userSchema);

// === controllers/userController.js ===
const User = require('../models/User');

exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json({ success: true, data: users });
  } catch (err) { next(err); }
};

exports.createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (err) { next(err); }
};

// === routes/userRoutes.js ===
const express = require('express');
const router = express.Router();
const { getAllUsers, createUser } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getAllUsers);
router.post('/', protect, createUser);
module.exports = router;

// === app.js ===
const express = require('express');
const app = express();
app.use(express.json());
app.use('/api/users', require('./routes/userRoutes'));
app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 22, text: 'Controller — чистая логика обработки запроса. Работает с моделями и формирует ответ' },
      { line: 23, text: 'Все async операции оборачиваются в try/catch, ошибки передаются через next(err)' },
      { line: 38, text: 'Router только определяет маршруты и привязывает middleware — никакой бизнес-логики' },
      { line: 47, text: 'app.js — точка входа. Только конфигурация и подключение роутеров' },
    ],
    tryIt: {
      starterCode: `// Создайте MVC структуру для ресурса "продукты":
// 1. controllers/productController.js
//    - getProducts: возвращает массив products
//    - createProduct: добавляет новый продукт
// 2. routes/productRoutes.js
//    - GET / → getProducts
//    - POST / → createProduct

// Напишите productController.js:
let products = [];

exports.getProducts = (req, res) => {
  // ваш код
};`,
      task: 'Реализуйте контроллер getProducts и createProduct, затем создайте роутер для них',
    },
    quiz: [
      {
        question: 'Что входит в обязанности Controller в паттерне MVC?',
        options: ['Определение маршрутов URL', 'Обработка бизнес-логики: получение данных из модели и формирование ответа', 'Хранение и структура данных', 'Рендеринг HTML шаблонов'],
        answer: 1,
      },
    ],
  },
];

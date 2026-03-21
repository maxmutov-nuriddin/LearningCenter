export const apiLessons = [
  {
    id: 'api-01',
    title: 'Что такое API и REST',
    description: 'API (Application Programming Interface) — интерфейс для взаимодействия программ. REST — архитектурный стиль для создания веб-API на основе HTTP.',
    code: `// API — это "меню ресторана": описывает что можно заказать и как
// REST — набор правил для организации API через HTTP

// Принципы REST:
// 1. Ресурсы идентифицируются через URL
// 2. Действия определяются HTTP методами
// 3. Ответы в формате JSON
// 4. Stateless — каждый запрос независим

// Пример RESTful API для блога:
//
// ПОЛЬЗОВАТЕЛИ:
// GET    /api/users          — список пользователей
// GET    /api/users/42       — пользователь с id=42
// POST   /api/users          — создать пользователя
// PUT    /api/users/42       — обновить пользователя
// DELETE /api/users/42       — удалить пользователя
//
// ПОСТЫ ПОЛЬЗОВАТЕЛЯ (вложенный ресурс):
// GET    /api/users/42/posts — посты пользователя 42
// POST   /api/users/42/posts — создать пост для пользователя 42

// Пример запроса к REST API
const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
const post = await response.json();
console.log(post);
// { id: 1, title: '...', body: '...', userId: 1 }`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 10, text: 'URL идентифицирует ресурс (существительное), HTTP метод определяет действие (глагол)' },
      { line: 20, text: 'Вложенные ресурсы показывают отношения: /users/42/posts — посты конкретного пользователя' },
      { line: 24, text: 'fetch возвращает промис с объектом Response. .json() парсит тело как JSON' },
    ],
    tryIt: {
      starterCode: `// Сделайте запрос к https://jsonplaceholder.typicode.com/users/1
// и выведите имя (name) и email пользователя

async function getUser() {
  const response = await fetch(/* URL */);
  const user = await response.json();
  console.log('Имя:', /* ? */);
  console.log('Email:', /* ? */);
}

getUser();`,
      task: 'Сделайте GET запрос к JSONPlaceholder, получите пользователя id=1 и выведите его имя и email',
    },
    quiz: [
      {
        question: 'Что означает "Stateless" в REST?',
        options: ['API не хранит данные', 'Каждый запрос независим и содержит всю необходимую информацию', 'Ответы не кэшируются', 'Сервер не имеет состояния'],
        answer: 1,
      },
      {
        question: 'Какой HTTP метод используется для получения данных без их изменения?',
        options: ['POST', 'PUT', 'GET', 'FETCH'],
        answer: 2,
      },
    ],
  },
  {
    id: 'api-02',
    title: 'HTTP методы и статус коды',
    description: 'HTTP методы определяют тип операции над ресурсом. Статус коды сообщают о результате запроса: успех, ошибка клиента или сервера.',
    code: `// === HTTP МЕТОДЫ ===
// GET    — получение данных (безопасный, идемпотентный)
// POST   — создание нового ресурса
// PUT    — полная замена ресурса
// PATCH  — частичное обновление ресурса
// DELETE — удаление ресурса
// HEAD   — как GET, но только заголовки (без тела)
// OPTIONS — доступные методы (preflight для CORS)

// === СТАТУС КОДЫ ===
// 2xx — Успех
const codes = {
  200: 'OK — запрос успешен',
  201: 'Created — ресурс создан',
  204: 'No Content — успех, но без тела ответа',

  // 3xx — Перенаправление
  301: 'Moved Permanently — постоянный редирект',
  304: 'Not Modified — используй кэш',

  // 4xx — Ошибка клиента
  400: 'Bad Request — неверный запрос',
  401: 'Unauthorized — нужна аутентификация',
  403: 'Forbidden — нет прав доступа',
  404: 'Not Found — ресурс не найден',
  409: 'Conflict — конфликт (например, дублирование)',
  422: 'Unprocessable Entity — ошибка валидации',
  429: 'Too Many Requests — превышен лимит запросов',

  // 5xx — Ошибка сервера
  500: 'Internal Server Error — ошибка сервера',
  502: 'Bad Gateway — ошибка прокси',
  503: 'Service Unavailable — сервер недоступен',
};

// Проверка статуса ответа
const res = await fetch('/api/data');
if (res.ok) { // ok = true если статус 200-299
  const data = await res.json();
} else {
  console.error(\`Ошибка: \${res.status} \${res.statusText}\`);
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 1, text: 'GET и HEAD безопасны (не изменяют данные) и идемпотентны (повтор даёт тот же результат)' },
      { line: 18, text: '401 = не аутентифицирован (нет или неверный токен). 403 = аутентифицирован, но нет прав' },
      { line: 34, text: 'res.ok — удобное свойство для проверки успешности (статус 200-299)' },
    ],
    tryIt: {
      starterCode: `async function apiRequest(url) {
  const res = await fetch(url);

  // Добавьте обработку:
  // Если res.status === 404 — выводите "Не найдено"
  // Если res.status === 500 — выводите "Ошибка сервера"
  // Если успех — парсите и возвращайте JSON

  return null;
}`,
      task: 'Добавьте обработку статус-кодов 404, 500 и успешного ответа в функции apiRequest',
    },
    quiz: [
      {
        question: 'Чем 401 Unauthorized отличается от 403 Forbidden?',
        options: ['Нет разницы', '401 — пользователь не аутентифицирован, 403 — аутентифицирован, но нет прав', '401 — серверная ошибка, 403 — клиентская', '401 для GET, 403 для POST'],
        answer: 1,
      },
    ],
  },
  {
    id: 'api-03',
    title: 'Headers и JSON формат',
    description: 'HTTP заголовки передают метаданные запроса и ответа. JSON — стандартный формат данных для REST API.',
    code: `// === ЗАГОЛОВКИ ЗАПРОСА ===
const response = await fetch('https://api.example.com/data', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',   // Тип отправляемых данных
    'Accept': 'application/json',          // Ожидаемый тип ответа
    'Authorization': 'Bearer eyJhbGc...', // Токен аутентификации
    'X-Request-ID': crypto.randomUUID(),  // Кастомный заголовок
  },
  body: JSON.stringify({
    name: 'Алекс',
    email: 'alex@example.com',
  }),
});

// === ЗАГОЛОВКИ ОТВЕТА ===
console.log(response.headers.get('Content-Type'));
console.log(response.headers.get('X-RateLimit-Remaining'));

// === JSON формат ===
// Сериализация JavaScript → JSON строка
const user = { name: 'Алекс', age: 25, tags: ['dev', 'js'] };
const jsonString = JSON.stringify(user, null, 2); // null, 2 — красивое форматирование
console.log(jsonString);

// Десериализация JSON строка → JavaScript
const parsed = JSON.parse('{"name":"Мария","age":30}');
console.log(parsed.name); // Мария

// Типы данных в JSON:
// string, number, boolean, null, array, object
// НЕТ: undefined, Function, Date, Map, Set`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: 'Content-Type: application/json обязателен при отправке JSON в теле запроса' },
      { line: 7, text: 'Authorization: Bearer <token> — стандартный заголовок для передачи JWT токена' },
      { line: 10, text: 'JSON.stringify() преобразует JS объект в строку для отправки в теле запроса' },
      { line: 22, text: 'null, 2 в JSON.stringify добавляют форматирование с отступами — удобно для отладки' },
    ],
    tryIt: {
      starterCode: `// Отправьте POST запрос с JSON телом к https://jsonplaceholder.typicode.com/posts
// Тело: { title: "Мой пост", body: "Текст поста", userId: 1 }
// Не забудьте установить Content-Type заголовок

async function createPost() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      // Добавьте Content-Type
    },
    body: /* JSON.stringify(...) */,
  });
  const data = await response.json();
  console.log('Создан пост с id:', data.id);
}

createPost();`,
      task: 'Добавьте Content-Type заголовок и JSON.stringify для тела запроса',
    },
    quiz: [
      {
        question: 'Что нужно указать в заголовке при отправке JSON данных?',
        options: ['Accept: application/json', 'Content-Type: application/json', 'Data-Type: json', 'Format: json'],
        answer: 1,
      },
    ],
  },
  {
    id: 'api-04',
    title: 'fetch() API',
    description: 'fetch() — встроенный браузерный API для HTTP запросов. Возвращает промис с объектом Response.',
    code: `// Базовый GET запрос
async function getPost(id) {
  const response = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`);

  if (!response.ok) {
    throw new Error(\`HTTP ошибка: \${response.status}\`);
  }

  return response.json();
}

// POST запрос с телом
async function createUser(userData) {
  const response = await fetch('https://api.example.com/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Ошибка запроса');
  }

  return response.json();
}

// Запрос с timeout через AbortController
async function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Запрос превысил время ожидания');
    }
    throw error;
  }
}

// Использование
getPost(1).then(console.log).catch(console.error);
fetchWithTimeout('https://api.example.com/slow', 3000).catch(console.error);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: 'fetch НЕ бросает ошибку при 4xx/5xx — нужно проверять response.ok вручную' },
      { line: 27, text: 'AbortController позволяет отменить запрос — полезно для реализации timeout' },
      { line: 29, text: 'setTimeout отменяет запрос через controller.abort(). signal передаётся в options' },
    ],
    tryIt: {
      starterCode: `async function getUsers() {
  // Запрос к https://jsonplaceholder.typicode.com/users
  // Обработайте ошибку если response.ok === false
  // Выведите имена всех пользователей

  const response = await fetch(/* URL */);

  if (/* проверка ошибки */) {
    throw new Error('Ошибка: ' + response.status);
  }

  const users = await response.json();
  users.forEach(user => console.log(user.name));
}

getUsers().catch(console.error);`,
      task: 'Выполните fetch запрос, добавьте проверку response.ok и выведите имена всех пользователей',
    },
    quiz: [
      {
        question: 'Бросает ли fetch() ошибку при статусе 404?',
        options: ['Да, автоматически', 'Нет, нужно проверять response.ok или response.status вручную', 'Только если указан параметр throwOnError', 'Зависит от браузера'],
        answer: 1,
      },
    ],
  },
  {
    id: 'api-05',
    title: 'Axios',
    description: 'Axios — популярная библиотека для HTTP запросов. Автоматически парсит JSON, бросает ошибки при 4xx/5xx и поддерживает перехватчики (interceptors).',
    code: `import axios from 'axios';

// Создание экземпляра с базовой конфигурацией
const api = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Перехватчики запросов
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = \`Bearer \${token}\`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Перехватчики ответов
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// GET запрос
const getUsers = async () => {
  const { data } = await api.get('/users', {
    params: { page: 1, limit: 10 }, // ?page=1&limit=10
  });
  return data;
};

// POST запрос
const createPost = async (postData) => {
  const { data } = await api.post('/posts', postData);
  return data;
};

// Параллельные запросы
const [users, posts] = await Promise.all([
  api.get('/users'),
  api.get('/posts'),
]);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: 'axios.create() создаёт экземпляр с общей конфигурацией для всех запросов проекта' },
      { line: 10, text: 'Interceptors перехватывают запросы/ответы глобально. Удобно для добавления токенов и обработки ошибок' },
      { line: 32, text: 'params объект автоматически преобразуется в query-строку: { page: 1 } → ?page=1' },
      { line: 37, text: 'axios автоматически парсит JSON и бросает ошибку при 4xx/5xx — в отличие от fetch' },
    ],
    tryIt: {
      starterCode: `import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

async function getPostsWithComments(postId) {
  // Используйте Promise.all для параллельной загрузки:
  // GET /posts/{postId} и GET /posts/{postId}/comments

  const [postRes, commentsRes] = await Promise.all([
    /* запрос поста */,
    /* запрос комментариев */,
  ]);

  return { post: postRes.data, comments: commentsRes.data };
}

getPostsWithComments(1).then(console.log);`,
      task: 'Загрузите пост и его комментарии параллельно через Promise.all с axios',
    },
    quiz: [
      {
        question: 'Чем axios отличается от fetch в обработке ошибок?',
        options: ['axios быстрее', 'axios автоматически бросает ошибку при статусах 4xx/5xx, fetch — нет', 'fetch поддерживает interceptors, axios — нет', 'Нет разницы'],
        answer: 1,
      },
    ],
  },
  {
    id: 'api-06',
    title: 'Обработка ошибок в async коде',
    description: 'Правильная обработка ошибок в асинхронном коде: try/catch, типы ошибок, пользовательские классы ошибок и стратегии восстановления.',
    code: `// Кастомный класс ошибок API
class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

// Универсальная функция запроса с обработкой ошибок
async function apiFetch(url, options = {}) {
  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new ApiError(
        errorData?.message || \`HTTP \${response.status}\`,
        response.status,
        errorData
      );
    }

    return response.json();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    // Сетевая ошибка (нет соединения)
    if (error.name === 'TypeError') {
      throw new ApiError('Нет соединения с сервером', 0);
    }
    throw error;
  }
}

// Использование с детальной обработкой ошибок
async function loadUserProfile(userId) {
  try {
    const user = await apiFetch(\`/api/users/\${userId}\`);
    return user;
  } catch (error) {
    if (error instanceof ApiError) {
      switch (error.status) {
        case 401: return redirectToLogin();
        case 403: return showAccessDenied();
        case 404: return showNotFound(\`Пользователь \${userId} не найден\`);
        case 0: return showOfflineMessage();
        default: return showError(error.message);
      }
    }
    throw error; // Непредвиденная ошибка
  }
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'Кастомный класс ApiError хранит HTTP статус и данные ошибки для детальной обработки' },
      { line: 15, text: 'Каждый !response.ok бросает ApiError с кодом статуса — можно различать типы ошибок' },
      { line: 26, text: 'TypeError обычно означает сетевую ошибку (нет интернета, неверный URL)' },
      { line: 39, text: 'switch по error.status позволяет по-разному реагировать на разные типы ошибок' },
    ],
    tryIt: {
      starterCode: `async function fetchData(url) {
  try {
    const res = await fetch(url);

    if (!res.ok) {
      // Бросьте ошибку с сообщением "Ошибка: " + res.status
    }

    return await res.json();
  } catch (error) {
    // Если это уже Error с нашим сообщением — пробросьте
    // Иначе — выведите "Сетевая ошибка"
    console.error(/* ? */);
    return null;
  }
}`,
      task: 'Добавьте бросание ошибки при !res.ok и разделение обработки сетевых ошибок от HTTP ошибок',
    },
    quiz: [
      {
        question: 'Что такое TypeError при использовании fetch()?',
        options: ['Неверный формат JSON', 'Сетевая ошибка: нет соединения или неверный URL', 'Ошибка типа данных в коде', 'Превышен таймаут'],
        answer: 1,
      },
    ],
  },
  {
    id: 'api-07',
    title: 'Promise.all, race, allSettled',
    description: 'Методы класса Promise позволяют управлять группами асинхронных операций: параллельное выполнение, гонка и обработка частичных ошибок.',
    code: `// Promise.all — все или ничего
async function loadDashboard(userId) {
  try {
    const [user, posts, notifications] = await Promise.all([
      fetch(\`/api/users/\${userId}\`).then(r => r.json()),
      fetch(\`/api/users/\${userId}/posts\`).then(r => r.json()),
      fetch(\`/api/notifications?userId=\${userId}\`).then(r => r.json()),
    ]);
    return { user, posts, notifications };
  } catch (error) {
    // Если ХОТЬ ОДИН запрос упал — попадаем сюда
    console.error('Один из запросов упал:', error);
  }
}

// Promise.allSettled — ждёт все, фиксирует успехи и ошибки
async function loadWidgets(widgetIds) {
  const results = await Promise.allSettled(
    widgetIds.map(id => fetch(\`/api/widgets/\${id}\`).then(r => r.json()))
  );

  const loaded = results
    .filter(r => r.status === 'fulfilled')
    .map(r => r.value);

  const failed = results
    .filter(r => r.status === 'rejected')
    .map(r => r.reason.message);

  console.log(\`Загружено: \${loaded.length}, ошибок: \${failed.length}\`);
  return loaded;
}

// Promise.race — кто первый ответит
async function fetchWithFallback(primaryUrl, fallbackUrl) {
  return Promise.race([
    fetch(primaryUrl).then(r => r.json()),
    fetch(fallbackUrl).then(r => r.json()),
    new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 5000)),
  ]);
}

// Promise.any — первый успешный (ES2021)
const data = await Promise.any([
  fetch('/api/cdn1/data').then(r => r.json()),
  fetch('/api/cdn2/data').then(r => r.json()),
]);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 3, text: 'Promise.all выполняет все параллельно и ждёт завершения. Быстрее последовательного выполнения' },
      { line: 9, text: 'Если хотя бы один промис в Promise.all rejected — весь Promise.all будет rejected' },
      { line: 17, text: 'Promise.allSettled ждёт ВСЕ промисы. Статус fulfilled или rejected для каждого' },
      { line: 33, text: 'Promise.race — побеждает первый завершившийся промис, будь то успех или ошибка' },
    ],
    tryIt: {
      starterCode: `// Загрузите данные с трёх разных URL параллельно
// Используйте Promise.allSettled чтобы получить все результаты
// (некоторые могут завершиться ошибкой)

const urls = [
  'https://jsonplaceholder.typicode.com/posts/1',
  'https://jsonplaceholder.typicode.com/posts/2',
  'https://jsonplaceholder.typicode.com/invalid-url',
];

async function loadAll(urls) {
  const results = await Promise.allSettled(
    urls.map(url => fetch(url).then(r => r.json()))
  );

  // Выведите количество успешных и неудачных запросов
}

loadAll(urls);`,
      task: 'Используйте Promise.allSettled и подсчитайте количество успешных (fulfilled) и неудачных (rejected) запросов',
    },
    quiz: [
      {
        question: 'Когда использовать Promise.allSettled вместо Promise.all?',
        options: ['Когда нужно ускорить запросы', 'Когда нужно получить результаты всех промисов, даже если часть из них упала с ошибкой', 'Для последовательного выполнения', 'Когда промисов больше 10'],
        answer: 1,
      },
    ],
  },
  {
    id: 'api-08',
    title: 'Query параметры и тело запроса',
    description: 'Данные передаются в API разными способами: query-строка для фильтрации/пагинации, тело запроса для создания/обновления данных.',
    code: `// === QUERY ПАРАМЕТРЫ (в URL) ===
// Используются для: фильтрация, поиск, пагинация, сортировка

function buildUrl(baseUrl, params) {
  const url = new URL(baseUrl);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.append(key, value);
    }
  });
  return url.toString();
}

// GET /api/products?category=electronics&minPrice=1000&page=2&limit=20&sort=price
const url = buildUrl('https://api.example.com/products', {
  category: 'electronics',
  minPrice: 1000,
  maxPrice: 50000,
  page: 2,
  limit: 20,
  sort: 'price',
});

const products = await fetch(url).then(r => r.json());

// === ТЕЛО ЗАПРОСА (body) ===
// Используется для: создание, обновление, удаление

// Создание нового ресурса (POST)
const newProduct = await fetch('/api/products', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Ноутбук',
    price: 49999,
    category: 'electronics',
    stock: 10,
  }),
}).then(r => r.json());

// Частичное обновление (PATCH)
const updated = await fetch(\`/api/products/\${newProduct.id}\`, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ price: 45999 }), // Только изменённые поля
}).then(r => r.json());`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: 'URL API с объектом searchParams позволяет безопасно строить URL с параметрами' },
      { line: 6, text: 'Фильтрация undefined/null значений предотвращает добавление пустых параметров в URL' },
      { line: 26, text: 'POST с телом: всегда указывайте Content-Type: application/json при отправке JSON' },
      { line: 38, text: 'PATCH обновляет только переданные поля. PUT заменяет ресурс целиком' },
    ],
    tryIt: {
      starterCode: `// Используйте buildUrl для создания URL с параметрами
// Загрузите посты с https://jsonplaceholder.typicode.com/posts
// с параметром ?userId=1

function buildUrl(base, params) {
  const url = new URL(base);
  Object.entries(params).forEach(([k, v]) => url.searchParams.append(k, v));
  return url.toString();
}

async function getPostsByUser(userId) {
  const url = buildUrl('https://jsonplaceholder.typicode.com/posts', {
    userId: /* ? */,
  });
  const posts = await fetch(url).then(r => r.json());
  console.log(\`Найдено \${posts.length} постов\`);
}

getPostsByUser(1);`,
      task: 'Используйте buildUrl для добавления параметра userId=1 и загрузите посты пользователя',
    },
    quiz: [
      {
        question: 'Когда данные передаются в query-строке URL, а когда в теле запроса?',
        options: ['Query — всегда, body — никогда', 'Query — для GET (фильтры, пагинация), body — для POST/PUT/PATCH (создание/обновление)', 'Body — всегда быстрее', 'Нет разницы'],
        answer: 1,
      },
    ],
  },
  {
    id: 'api-09',
    title: 'Аутентификация — Bearer токены',
    description: 'JWT (JSON Web Token) — стандарт токенов аутентификации. Bearer токен передаётся в заголовке Authorization для доступа к защищённым ресурсам.',
    code: `// === Вход и получение токена ===
async function login(email, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) throw new Error('Неверные данные для входа');

  const { token, refreshToken, user } = await response.json();

  // Сохранение токенов
  localStorage.setItem('accessToken', token);
  localStorage.setItem('refreshToken', refreshToken);

  return user;
}

// === Класс для работы с API (с токеном) ===
class AuthenticatedApi {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  getToken() {
    return localStorage.getItem('accessToken');
  }

  async request(path, options = {}) {
    const response = await fetch(this.baseUrl + path, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': \`Bearer \${this.getToken()}\`,
        ...options.headers,
      },
    });

    if (response.status === 401) {
      await this.refreshAccessToken();
      return this.request(path, options); // Повтор запроса
    }

    return response.json();
  }

  async refreshAccessToken() {
    const refreshToken = localStorage.getItem('refreshToken');
    const { token } = await fetch('/api/auth/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    }).then(r => r.json());
    localStorage.setItem('accessToken', token);
  }
}

const api = new AuthenticatedApi('https://api.example.com');
const profile = await api.request('/profile');`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 13, text: 'Access token хранится в localStorage (менее безопасно) или httpOnly cookie (лучше)' },
      { line: 30, text: 'Authorization: Bearer <token> — стандартный заголовок. Bearer означает "предъявитель"' },
      { line: 37, text: 'При 401 пробуем обновить access token через refresh token и повторить запрос' },
    ],
    tryIt: {
      starterCode: `// Создайте функцию authFetch, которая:
// 1. Берёт токен из localStorage.getItem('token')
// 2. Добавляет заголовок Authorization: Bearer <token>
// 3. Выполняет fetch запрос
// 4. Если 401 — выводит 'Сессия истекла, войдите снова'

async function authFetch(url, options = {}) {
  const token = localStorage.getItem('token');

  const response = await fetch(url, {
    ...options,
    headers: {
      // Добавьте Authorization заголовок
      ...options.headers,
    },
  });

  if (response.status === 401) {
    // Обработайте истечение сессии
  }

  return response.json();
}`,
      task: 'Добавьте Bearer токен в заголовок Authorization и обработайте статус 401',
    },
    quiz: [
      {
        question: 'Как передаётся JWT токен в HTTP запросе?',
        options: ['В теле запроса', 'В query параметре ?token=...', 'В заголовке Authorization: Bearer <token>', 'В cookie с именем jwt'],
        answer: 2,
      },
    ],
  },
  {
    id: 'api-10',
    title: 'Работа с реальным API',
    description: 'Практика работы с публичными API: изучение документации, аутентификация через API ключ, обработка пагинации и реальных данных.',
    code: `// Работа с реальным API — JSONPlaceholder для практики
const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Полноценный API клиент
class BlogApiClient {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  async get(path, params = {}) {
    const url = new URL(this.baseUrl + path);
    Object.entries(params).forEach(([k, v]) => url.searchParams.append(k, v));
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`Ошибка \${res.status}: \${res.statusText}\`);
    return res.json();
  }

  async post(path, data) {
    const res = await fetch(this.baseUrl + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  }

  // Загрузка постов с пагинацией
  async getPosts({ page = 1, limit = 10, userId } = {}) {
    const params = { _page: page, _limit: limit };
    if (userId) params.userId = userId;
    return this.get('/posts', params);
  }

  async getPost(id) { return this.get(\`/posts/\${id}\`); }
  async getComments(postId) { return this.get(\`/posts/\${postId}/comments\`); }
  async getUser(id) { return this.get(\`/users/\${id}\`); }

  async getPostWithDetails(postId) {
    const [post, comments] = await Promise.all([
      this.getPost(postId),
      this.getComments(postId),
    ]);
    const author = await this.getUser(post.userId);
    return { ...post, author, comments };
  }
}

// Использование
const client = new BlogApiClient(BASE_URL);
const postWithDetails = await client.getPostWithDetails(1);
console.log(\`Пост: "\${postWithDetails.title}"\`);
console.log(\`Автор: \${postWithDetails.author.name}\`);
console.log(\`Комментариев: \${postWithDetails.comments.length}\`);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 5, text: 'Класс API клиента инкапсулирует логику запросов — код компонентов становится чище' },
      { line: 10, text: 'URL API с searchParams безопасно строит URL — автоматически кодирует специальные символы' },
      { line: 36, text: 'Promise.all загружает пост и комментарии параллельно, затем последовательно загружает автора' },
    ],
    tryIt: {
      starterCode: `const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Создайте функцию getUserWithPosts(userId):
// 1. Загружает пользователя GET /users/{id}
// 2. Загружает посты GET /posts?userId={id}
// 3. Возвращает { user, posts, postCount }

async function getUserWithPosts(userId) {
  // Загрузите пользователя и посты параллельно через Promise.all
  // Верните объект с user, posts и postCount

}

getUserWithPosts(1).then(data => {
  console.log(\`Пользователь: \${data.user.name}\`);
  console.log(\`Количество постов: \${data.postCount}\`);
});`,
      task: 'Реализуйте getUserWithPosts: параллельная загрузка пользователя и его постов через Promise.all',
    },
    quiz: [
      {
        question: 'Как правильно изучить незнакомый API?',
        options: ['Попробовать наугад разные URL', 'Прочитать документацию, изучить базовый URL, методы аутентификации и структуру эндпоинтов', 'Только через Postman', 'Скопировать чужой код'],
        answer: 1,
      },
    ],
  },
];

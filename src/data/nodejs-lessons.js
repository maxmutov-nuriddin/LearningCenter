export const nodejsLessons = [
  {
    id: 'nodejs-01',
    title: 'Что такое Node.js',
    description: 'Node.js — среда выполнения JavaScript вне браузера, построенная на движке V8. Позволяет запускать JS на сервере и создавать backend-приложения.',
    code: `// Node.js позволяет запускать JavaScript на сервере

// Получение информации о системе
console.log('Node.js версия:', process.version);
console.log('Платформа:', process.platform);
console.log('Архитектура:', process.arch);

// В Node.js доступны глобальные объекты:
// process — информация о текущем процессе
// __dirname — директория текущего файла
// __filename — полный путь к текущему файлу
// Buffer — работа с бинарными данными
// global — глобальный объект (как window в браузере)

console.log('Директория файла:', __dirname);
console.log('Путь к файлу:', __filename);

// Простой вывод
console.log('Привет от Node.js!');
console.error('Это сообщение об ошибке');
console.time('timer');
// ... какой-то код
console.timeEnd('timer');`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 3, text: 'process — глобальный объект Node.js с информацией о процессе, переменными окружения и аргументами' },
      { line: 10, text: '__dirname — абсолютный путь к директории текущего файла. В ESM используют import.meta.dirname' },
      { line: 22, text: 'console.time/timeEnd позволяет измерять время выполнения участков кода' },
    ],
    tryIt: {
      starterCode: `// Выведите в консоль:
// 1. Версию Node.js
// 2. Имя платформы
// 3. Текущую рабочую директорию (process.cwd())

console.log('Версия:', /* ? */);`,
      task: 'Используйте объект process, чтобы вывести версию Node.js, платформу и текущую директорию',
    },
    quiz: [
      {
        question: 'На каком движке работает Node.js?',
        options: ['SpiderMonkey', 'JavaScriptCore', 'V8', 'Chakra'],
        answer: 2,
      },
      {
        question: 'Что такое process.cwd() в Node.js?',
        options: ['Версия Node.js', 'Текущая рабочая директория', 'Путь к файлу', 'Аргументы командной строки'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nodejs-02',
    title: 'Модули: require/module.exports/ESM',
    description: 'Node.js поддерживает два способа работы с модулями: CommonJS (require/module.exports) и ESModules (import/export).',
    code: `// === CommonJS (традиционный способ) ===

// math.js — экспорт
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
const PI = 3.14159;

module.exports = { add, subtract, PI };
// Или отдельные экспорты:
// module.exports.multiply = (a, b) => a * b;

// main.js — импорт CommonJS
const { add, subtract, PI } = require('./math');
const fs = require('fs'); // встроенный модуль
const express = require('express'); // npm пакет

console.log(add(5, 3)); // 8
console.log(PI); // 3.14159

// === ESModules (современный способ, .mjs или "type":"module") ===

// utils.mjs — экспорт
export const greet = (name) => \`Привет, \${name}!\`;
export default function formatDate(date) {
  return date.toLocaleDateString('ru-RU');
}

// app.mjs — импорт ESM
import formatDate, { greet } from './utils.mjs';
import path from 'node:path'; // префикс node: — явный встроенный модуль

console.log(greet('Мир'));
console.log(formatDate(new Date()));`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 8,  text: 'module.exports — объект с тем, что вы хотите экспортировать из CommonJS файла' },
      { line: 13, text: 'require("./math") — синхронная загрузка локального модуля. Путь начинается с ./ или ../' },
      { line: 14, text: 'require("fs") без ./ — встроенный или npm модуль. Node.js ищет в node_modules' },
      { line: 25, text: 'export default — один дефолтный экспорт на файл. Импортируется без фигурных скобок' },
      { line: 31, text: 'import path from "node:path" — префикс node: явно указывает встроенный модуль. Рекомендуется в новом коде' },
    ],
    tryIt: {
      starterCode: `// === Симуляция CommonJS модуля ===

// "module.exports" объект
const myModule = {};

function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) throw new Error('Деление на ноль!');
  return a / b;
}
function power(base, exp) { return Math.pow(base, exp); }

// Экспортируем — как module.exports = { ... }
myModule.multiply = multiply;
myModule.divide   = divide;
myModule.power    = power;

// "require('./calculator')" симуляция
const { multiply: mul, divide: div, power: pow } = myModule;

console.log('multiply(3, 4):', mul(3, 4));   // 12
console.log('divide(10, 2):', div(10, 2));   // 5
console.log('power(2, 8):', pow(2, 8));      // 256`,
      task: 'Добавьте функцию modulo(a, b) (остаток от деления %) и экспортируйте её',
    },
    quiz: [
      {
        question: 'Чем require() отличается от import?',
        options: [
          'require() работает быстрее',
          'require() синхронный и может быть внутри if/for, import статический — только верхний уровень файла',
          'import доступен только в браузере',
          'Нет разницы',
        ],
        answer: 1,
      },
      {
        question: 'Как включить ESModules в Node.js проекте?',
        options: [
          'Добавить "type": "module" в package.json',
          'Переименовать файлы в .esm',
          'Установить пакет esmodules',
          'ESM недоступен в Node.js',
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'nodejs-03',
    title: 'fs модуль — работа с файлами',
    description: 'Модуль fs (filesystem) предоставляет API для чтения, записи, удаления и управления файлами и директориями.',
    code: `const fs = require('fs');
const fsPromises = require('fs/promises');
const path = require('path');

// === Синхронные операции (блокируют поток) ===
const data = fs.readFileSync('config.json', 'utf8');
const config = JSON.parse(data);

// === Асинхронные операции с промисами (рекомендуется) ===
async function workWithFiles() {
  // Чтение файла
  const content = await fsPromises.readFile('readme.txt', 'utf8');
  console.log('Содержимое:', content);

  // Запись файла (перезаписывает)
  await fsPromises.writeFile('output.txt', 'Новое содержимое\n');

  // Дозапись в конец файла
  await fsPromises.appendFile('log.txt', \`[\${new Date().toISOString()}] Событие\n\`);

  // Проверка существования файла
  try {
    await fsPromises.access('data.txt');
    console.log('Файл существует');
  } catch {
    console.log('Файл не найден');
  }

  // Чтение директории
  const files = await fsPromises.readdir('./src');
  console.log('Файлы:', files);

  // Создание директории
  await fsPromises.mkdir('./logs', { recursive: true });

  // Удаление файла
  await fsPromises.unlink('temp.txt');
}

workWithFiles().catch(console.error);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'readFileSync блокирует выполнение — используйте только для инициализации при старте' },
      { line: 11, text: 'fs/promises предоставляет промис-версии всех методов — предпочтительный подход' },
      { line: 18, text: 'appendFile добавляет данные в конец файла, не перезаписывая существующее содержимое' },
      { line: 30, text: 'mkdir с recursive: true создаёт все недостающие директории в пути' },
    ],
    tryIt: {
      starterCode: `const fsPromises = require('fs/promises');

async function createLogFile() {
  // Создайте файл app.log
  // Запишите строку с текущим временем и сообщением "Приложение запущено"
  // Затем прочитайте файл и выведите содержимое
}

createLogFile();`,
      task: 'Создайте файл app.log, запишите в него временную метку и сообщение, затем прочитайте и выведите содержимое',
    },
    quiz: [
      {
        question: 'Почему рекомендуется использовать асинхронный fs вместо синхронного?',
        options: ['Асинхронный работает быстрее', 'Синхронный блокирует поток выполнения, мешая обработке других запросов', 'Синхронный устарел', 'Нет разницы в производительности'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nodejs-04',
    title: 'path и os модули',
    description: 'Модуль path помогает работать с путями файловой системы кроссплатформенно. Модуль os предоставляет информацию об операционной системе.',
    code: `const path = require('path');
const os = require('os');

// === Модуль path ===

// Объединение сегментов пути
const filePath = path.join(__dirname, 'data', 'users.json');
console.log(filePath); // /home/user/project/data/users.json

// Разбор пути
const parsed = path.parse('/home/user/project/server.js');
console.log(parsed);
// { root: '/', dir: '/home/user/project', base: 'server.js',
//   ext: '.js', name: 'server' }

// Получение компонентов пути
console.log(path.dirname(filePath));   // директория
console.log(path.basename(filePath));  // имя файла
console.log(path.extname(filePath));   // расширение

// Абсолютный путь из относительного
const absolute = path.resolve('./config/app.json');
console.log(path.isAbsolute(absolute)); // true

// === Модуль os ===
console.log('ОС:', os.type());           // Linux, Darwin, Windows_NT
console.log('Платформа:', os.platform()); // linux, darwin, win32
console.log('Архитектура:', os.arch());   // x64, arm64
console.log('CPU ядра:', os.cpus().length);
console.log('RAM (GB):', (os.totalmem() / 1024 ** 3).toFixed(1));
console.log('Свободно RAM:', (os.freemem() / 1024 ** 3).toFixed(1));
console.log('Домашняя директория:', os.homedir());
console.log('Временная директория:', os.tmpdir());`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 7, text: 'path.join автоматически использует правильный разделитель (/ на Unix, \\ на Windows)' },
      { line: 10, text: 'path.parse разбивает путь на составные части: директория, имя файла, расширение' },
      { line: 21, text: 'path.resolve преобразует относительный путь в абсолютный, начиная от текущей директории' },
      { line: 27, text: 'os.cpus() возвращает массив с информацией о каждом ядре процессора' },
    ],
    tryIt: {
      starterCode: `const path = require('path');
const os = require('os');

// 1. Создайте путь к файлу config.json в домашней директории пользователя
const configPath = path.join(/* ? */, 'config.json');

// 2. Выведите расширение файла 'index.html'
const ext = path.extname(/* ? */);

console.log('Config path:', configPath);
console.log('Extension:', ext);`,
      task: 'Создайте путь к config.json в домашней директории (os.homedir()) и получите расширение файла index.html',
    },
    quiz: [
      {
        question: 'Зачем использовать path.join() вместо конкатенации строк?',
        options: ['Быстрее работает', 'Автоматически использует правильный разделитель для разных ОС', 'Единственный способ создать путь', 'Добавляет проверку существования файла'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nodejs-05',
    title: 'HTTP модуль — создание сервера',
    description: 'Встроенный модуль http позволяет создавать HTTP-серверы без сторонних библиотек. Это основа для понимания работы Express и других фреймворков.',
    code: `const http = require('http');
const url = require('url');

const PORT = 3000;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Установка заголовков ответа
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('X-Powered-By', 'Node.js');

  // Маршрутизация
  if (pathname === '/' && method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: 'Добро пожаловать!' }));

  } else if (pathname === '/users' && method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify([{ id: 1, name: 'Алекс' }]));

  } else if (pathname === '/users' && method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      const user = JSON.parse(body);
      res.writeHead(201);
      res.end(JSON.stringify({ id: Date.now(), ...user }));
    });

  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Маршрут не найден' }));
  }
});

server.listen(PORT, () => {
  console.log(\`Сервер запущен на http://localhost:\${PORT}\`);
});`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'createServer принимает callback с объектами req (запрос) и res (ответ)' },
      { line: 11, text: 'setHeader устанавливает HTTP-заголовки ответа до отправки тела' },
      { line: 24, text: 'Тело POST-запроса приходит чанками через события data и end' },
      { line: 37, text: 'server.listen запускает сервер на указанном порту' },
    ],
    tryIt: {
      starterCode: `const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  // Добавьте маршрут GET /hello
  // Должен возвращать текст "Привет, Мир!" с кодом 200
  // Все остальные запросы — код 404 "Не найдено"
});

server.listen(3000, () => console.log('Сервер на порту 3000'));`,
      task: 'Добавьте обработку маршрута GET /hello (200) и обработку всех остальных маршрутов (404)',
    },
    quiz: [
      {
        question: 'Какой метод объекта res завершает отправку ответа клиенту?',
        options: ['res.send()', 'res.end()', 'res.finish()', 'res.close()'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nodejs-06',
    title: 'npm и package.json',
    description: 'npm — менеджер пакетов Node.js. package.json описывает проект: зависимости, скрипты запуска, метаданные.',
    code: `// package.json — конфигурационный файл проекта
{
  "name": "my-app",
  "version": "1.0.0",
  "description": "Моё Node.js приложение",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest",
    "build": "npm run clean && npm run compile",
    "clean": "rm -rf dist/"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.0.0",
    "dotenv": "^16.0.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.0",
    "jest": "^29.0.0"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}

// Основные команды npm:
// npm init -y              — создать package.json
// npm install express      — установить пакет в dependencies
// npm install -D nodemon   — установить в devDependencies
// npm uninstall express    — удалить пакет
// npm run dev              — запустить скрипт "dev"
// npm list                 — показать установленные пакеты`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 7, text: '"type": "module" включает поддержку ESModules (import/export) в .js файлах' },
      { line: 8, text: 'scripts — команды, запускаемые через npm run. Встроенные: start, test (без run)' },
      { line: 15, text: 'dependencies — пакеты нужные в production. devDependencies — только для разработки' },
      { line: 16, text: '^4.18.2 — каретка разрешает обновление минорных версий и патчей (4.x.x)' },
    ],
    tryIt: {
      starterCode: `// Создайте package.json для проекта "todo-api":
// - name: todo-api
// - version: 1.0.0
// - Добавьте скрипты: start (node server.js), dev (nodemon server.js)
// - dependencies: express, dotenv
// - devDependencies: nodemon

// Напишите структуру package.json`,
      task: 'Создайте корректный package.json для todo-api с зависимостями express, dotenv и скриптами start/dev',
    },
    quiz: [
      {
        question: 'В чём разница между dependencies и devDependencies?',
        options: ['Нет разницы', 'dependencies нужны в production, devDependencies только при разработке', 'devDependencies загружаются быстрее', 'dependencies обновляются автоматически'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nodejs-07',
    title: 'EventEmitter',
    description: 'EventEmitter — основа событийной архитектуры Node.js. Позволяет создавать и обрабатывать пользовательские события.',
    code: `const EventEmitter = require('events');

// Создание собственного эмиттера
class OrderService extends EventEmitter {
  constructor() {
    super();
    this.orders = [];
  }

  createOrder(item, quantity) {
    const order = { id: Date.now(), item, quantity, status: 'pending' };
    this.orders.push(order);

    // Генерация события
    this.emit('order:created', order);
    return order;
  }

  processOrder(orderId) {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) return;

    order.status = 'processing';
    this.emit('order:updated', order);

    setTimeout(() => {
      order.status = 'completed';
      this.emit('order:completed', order);
    }, 2000);
  }
}

const orderService = new OrderService();

// Подписка на события
orderService.on('order:created', (order) => {
  console.log(\`Заказ создан: \${order.item} x\${order.quantity}\`);
});

orderService.once('order:completed', (order) => {
  console.log(\`Заказ \${order.id} выполнен!\`);
  // once — сработает только один раз
});

// Использование
const order = orderService.createOrder('Ноутбук', 1);
orderService.processOrder(order.id);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 3, text: 'Наследование от EventEmitter добавляет методы on(), emit(), once() в ваш класс' },
      { line: 14, text: 'emit(eventName, ...args) генерирует событие и вызывает все подписанные обработчики' },
      { line: 33, text: 'on(event, listener) подписывается на событие. Обработчик вызывается каждый раз' },
      { line: 38, text: 'once(event, listener) подписывается на первое срабатывание события, затем отписывается' },
    ],
    tryIt: {
      starterCode: `const EventEmitter = require('events');

class Logger extends EventEmitter {
  log(level, message) {
    // Генерируйте событие 'log' с объектом { level, message, timestamp }
  }
}

const logger = new Logger();

// Подпишитесь на событие 'log'
// и выводите отформатированное сообщение в консоль

logger.log('info', 'Сервер запущен');
logger.log('error', 'Что-то пошло не так');`,
      task: 'Реализуйте метод log, который генерирует событие "log", и подпишитесь на него для вывода в консоль',
    },
    quiz: [
      {
        question: 'В чём разница между on() и once() в EventEmitter?',
        options: ['on() только для системных событий', 'on() вызывается каждый раз, once() только при первом срабатывании', 'once() работает асинхронно', 'Нет разницы'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nodejs-08',
    title: 'Потоки (Streams)',
    description: 'Потоки позволяют обрабатывать данные по частям (чанками), не загружая весь файл в память. Идеальны для больших файлов и сетевых соединений.',
    code: `const fs = require('fs');
const { Transform, pipeline } = require('stream');
const zlib = require('zlib');

// Чтение большого файла потоком (не в память целиком)
const readStream = fs.createReadStream('large-file.txt', {
  encoding: 'utf8',
  highWaterMark: 64 * 1024, // размер чанка 64KB
});

readStream.on('data', (chunk) => {
  console.log(\`Получен чанк: \${chunk.length} байт\`);
});

readStream.on('end', () => console.log('Файл прочитан'));
readStream.on('error', (err) => console.error('Ошибка:', err));

// Запись потоком
const writeStream = fs.createWriteStream('output.txt');

// Трансформирующий поток (преобразует данные)
const upperCaseTransform = new Transform({
  transform(chunk, encoding, callback) {
    this.push(chunk.toString().toUpperCase());
    callback();
  },
});

// pipeline соединяет потоки и обрабатывает ошибки
pipeline(
  fs.createReadStream('input.txt'),
  upperCaseTransform,
  zlib.createGzip(),        // Сжатие в gzip
  fs.createWriteStream('output.txt.gz'),
  (err) => {
    if (err) console.error('Ошибка pipeline:', err);
    else console.log('Файл сжат и записан!');
  }
);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'createReadStream читает файл чанками. highWaterMark задаёт размер буфера в байтах' },
      { line: 11, text: 'Событие "data" вызывается для каждого чанка. Это экономит память при работе с большими файлами' },
      { line: 22, text: 'Transform поток преобразует входные данные и передаёт выходные через this.push()' },
      { line: 29, text: 'pipeline соединяет потоки в цепочку и корректно обрабатывает ошибки' },
    ],
    tryIt: {
      starterCode: `const fs = require('fs');

// Создайте поток чтения из 'source.txt'
// и поток записи в 'destination.txt'
// Соедините их с помощью pipe()

const readStream = fs.createReadStream('source.txt');
const writeStream = fs.createWriteStream('destination.txt');

// Используйте pipe для копирования файла
// readStream.pipe(?)

writeStream.on('finish', () => console.log('Файл скопирован!'));`,
      task: 'Соедините readStream и writeStream с помощью .pipe() для копирования файла',
    },
    quiz: [
      {
        question: 'Почему потоки (Streams) эффективнее чтения всего файла в память?',
        options: ['Потоки быстрее читают данные', 'Они обрабатывают данные по чанкам, не загружая весь файл в оперативную память', 'Потоки автоматически сжимают данные', 'Потоки работают в отдельном потоке CPU'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nodejs-09',
    title: 'Process и аргументы командной строки',
    description: 'Объект process содержит информацию о текущем процессе Node.js. process.argv позволяет принимать аргументы из командной строки.',
    code: `// Запуск: node app.js --name=Алекс --port=3000 --debug

// process.argv — массив аргументов
// [0] — путь к node
// [1] — путь к скрипту
// [2+] — пользовательские аргументы
console.log(process.argv);

// Парсинг аргументов вручную
function parseArgs() {
  const args = {};
  process.argv.slice(2).forEach(arg => {
    const [key, value] = arg.replace('--', '').split('=');
    args[key] = value || true;
  });
  return args;
}

const args = parseArgs();
console.log('Имя:', args.name);   // Алекс
console.log('Порт:', args.port);  // 3000

// Завершение процесса
process.on('uncaughtException', (err) => {
  console.error('Необработанная ошибка:', err);
  process.exit(1); // Ненулевой код = ошибка
});

process.on('SIGTERM', () => {
  console.log('Получен SIGTERM, завершаем работу...');
  // Закрываем соединения с БД и т.д.
  process.exit(0);
});

// Переменные окружения
const NODE_ENV = process.env.NODE_ENV || 'development';
console.log('Режим:', NODE_ENV);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 7, text: 'process.argv — массив строк. Индексы 0 и 1 — служебные, аргументы начинаются с индекса 2' },
      { line: 11, text: 'slice(2) срезает служебные аргументы, оставляя только пользовательские' },
      { line: 22, text: 'uncaughtException — перехватывает необработанные исключения. Позволяет корректно завершить работу' },
      { line: 27, text: 'SIGTERM — сигнал завершения от ОС. Важно обрабатывать для корректного закрытия ресурсов' },
    ],
    tryIt: {
      starterCode: `// Запуск: node script.js Иван 25

// Получите имя и возраст из process.argv
const name = process.argv[2];
const age = /* ? */;

if (!name || !age) {
  console.log('Использование: node script.js <имя> <возраст>');
  process.exit(1);
}

console.log(\`Привет, \${name}! Вам \${age} лет.\`);`,
      task: 'Получите возраст из process.argv и добавьте проверку на отсутствие аргументов с выходом process.exit(1)',
    },
    quiz: [
      {
        question: 'С какого индекса начинаются пользовательские аргументы в process.argv?',
        options: ['0', '1', '2', '3'],
        answer: 2,
      },
    ],
  },
  {
    id: 'nodejs-10',
    title: 'Асинхронный Node.js',
    description: 'Node.js однопоточный, но обрабатывает тысячи соединений благодаря event loop и неблокирующим I/O операциям. Понимание async/await и промисов критически важно.',
    code: `const fsPromises = require('fs/promises');

// === Promise chaining ===
function readConfig() {
  return fsPromises.readFile('config.json', 'utf8')
    .then(data => JSON.parse(data))
    .then(config => {
      console.log('Конфиг загружен:', config.version);
      return config;
    })
    .catch(err => console.error('Ошибка чтения конфига:', err));
}

// === async/await ===
async function loadUserData(userId) {
  try {
    // Параллельное выполнение
    const [profile, settings, orders] = await Promise.all([
      fetch(\`/api/users/\${userId}/profile\`).then(r => r.json()),
      fetch(\`/api/users/\${userId}/settings\`).then(r => r.json()),
      fetch(\`/api/users/\${userId}/orders\`).then(r => r.json()),
    ]);

    return { profile, settings, orders };
  } catch (error) {
    console.error('Ошибка загрузки:', error.message);
    throw error; // Пробрасываем ошибку выше
  }
}

// Обработка нескольких промисов
async function processFiles(filePaths) {
  // Promise.allSettled — ждёт все, даже если часть упала с ошибкой
  const results = await Promise.allSettled(
    filePaths.map(p => fsPromises.readFile(p, 'utf8'))
  );

  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      console.log(\`Файл \${index}: OK\`);
    } else {
      console.log(\`Файл \${index}: Ошибка — \${result.reason.message}\`);
    }
  });
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: '.then().catch() — классический способ работы с промисами. Каждый .then() возвращает новый промис' },
      { line: 17, text: 'Promise.all выполняет все промисы параллельно. Если хотя бы один упадёт — всё упадёт' },
      { line: 32, text: 'Promise.allSettled ждёт все промисы и возвращает массив с результатами, включая ошибки' },
    ],
    tryIt: {
      starterCode: `// Используйте async/await для последовательного выполнения:
// 1. Прочитать файл 'data.json'
// 2. Распарсить JSON
// 3. Вывести количество элементов

async function processData() {
  try {
    // Ваш код здесь
  } catch (error) {
    console.error('Ошибка:', error.message);
  }
}

processData();`,
      task: 'Реализуйте функцию с async/await: читает data.json, парсит JSON и выводит количество элементов',
    },
    quiz: [
      {
        question: 'Чем Promise.allSettled отличается от Promise.all?',
        options: ['allSettled быстрее', 'allSettled ждёт все промисы и возвращает результат каждого, включая ошибки. all прерывается при первой ошибке', 'all возвращает только первый результат', 'Нет разницы'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nodejs-11',
    title: 'Отладка Node.js',
    description: 'Node.js предоставляет встроенный отладчик и поддержку Chrome DevTools. Также важно уметь логировать и обрабатывать ошибки.',
    code: `// === Встроенные инструменты логирования ===

// Уровни логирования
console.log('Информация');
console.warn('Предупреждение');
console.error('Ошибка');
console.debug('Отладка (только в development)');

// Вывод объектов
console.log('Пользователь:', { name: 'Алекс', role: 'admin' });
console.table([{ id: 1, name: 'A' }, { id: 2, name: 'B' }]); // Таблица

// Стек вызовов
console.trace('Откуда вызвана функция?');

// === Использование отладчика ===
// Запуск с отладчиком: node --inspect app.js
// Затем открыть chrome://inspect в браузере

function buggyFunction(data) {
  debugger; // Точка останова — работает с --inspect

  const result = data.map(item => {
    if (typeof item !== 'number') {
      throw new TypeError(\`Ожидалось число, получено: \${typeof item}\`);
    }
    return item * 2;
  });

  return result;
}

// === Обработка ошибок ===
process.on('unhandledRejection', (reason, promise) => {
  console.error('Необработанный промис:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Необработанное исключение:', err);
  process.exit(1);
});`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 11, text: 'console.table() выводит массив объектов в виде таблицы — удобно для отладки данных' },
      { line: 17, text: 'Флаг --inspect запускает V8 инспектор. Открывайте chrome://inspect для полноценного дебаггера' },
      { line: 20, text: 'Ключевое слово debugger создаёт точку останова, которая работает только с включённым инспектором' },
      { line: 31, text: 'unhandledRejection перехватывает промисы без .catch(). В Node.js 15+ это крашит процесс' },
    ],
    tryIt: {
      starterCode: `function divideAll(numbers, divisor) {
  // Добавьте проверку: если divisor равен 0, бросьте Error('Деление на ноль')
  // Добавьте console.table для вывода входных данных

  return numbers.map(n => n / divisor);
}

try {
  const result = divideAll([10, 20, 30], 0);
  console.log(result);
} catch (error) {
  console.error('Поймана ошибка:', error.message);
}`,
      task: 'Добавьте валидацию divisor !== 0 с бросанием Error и console.table для отображения входных данных',
    },
    quiz: [
      {
        question: 'Каким флагом запускается Node.js для подключения Chrome DevTools?',
        options: ['--debug', '--inspect', '--chrome', '--devtools'],
        answer: 1,
      },
    ],
  },
  {
    id: 'nodejs-12',
    title: 'Переменные окружения dotenv',
    description: 'dotenv загружает переменные окружения из файла .env в process.env. Это стандартный способ хранения конфигурации и секретов.',
    code: `// .env файл (НИКОГДА не коммитить в git!)
// PORT=3000
// DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/mydb
// JWT_SECRET=очень-длинный-секретный-ключ
// NODE_ENV=development
// API_KEY=abc123

// Подключение dotenv
require('dotenv').config();
// Или для ESM:
// import 'dotenv/config';

const express = require('express');
const mongoose = require('mongoose');

const PORT = process.env.PORT || 3000;
const DB_URL = process.env.DATABASE_URL;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Проверка обязательных переменных при старте
function validateEnv() {
  const required = ['DATABASE_URL', 'JWT_SECRET'];
  const missing = required.filter(key => !process.env[key]);

  if (missing.length > 0) {
    console.error('Отсутствуют обязательные переменные:', missing.join(', '));
    process.exit(1);
  }
}

validateEnv();

const app = express();

mongoose.connect(DB_URL)
  .then(() => console.log('БД подключена'))
  .catch(err => {
    console.error('Ошибка подключения к БД:', err.message);
    process.exit(1);
  });

app.listen(PORT, () => {
  console.log(\`Режим: \${NODE_ENV}, Порт: \${PORT}\`);
});`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 9, text: 'require("dotenv").config() загружает .env файл и добавляет переменные в process.env' },
      { line: 16, text: 'Паттерн process.env.PORT || 3000 задаёт значение по умолчанию если переменная не задана' },
      { line: 21, text: 'Валидация обязательных переменных при старте — хорошая практика для раннего обнаружения ошибок' },
    ],
    tryIt: {
      starterCode: `// Создайте .env файл с переменными:
// APP_NAME=МоёПриложение
// PORT=4000

// Затем напишите код:
// 1. Подключите dotenv
// 2. Получите APP_NAME и PORT из process.env
// 3. Выведите: "APP_NAME запущено на порту PORT"

require('dotenv').config();

const appName = process.env.APP_NAME || 'App';
// Получите PORT
// Выведите сообщение`,
      task: 'Подключите dotenv, получите APP_NAME и PORT из process.env и выведите сообщение о запуске',
    },
    quiz: [
      {
        question: 'Где должен быть вызов require("dotenv").config()?',
        options: ['В любом месте кода', 'Как можно раньше, в начале точки входа приложения', 'После подключения всех модулей', 'Внутри функций'],
        answer: 1,
      },
    ],
  },
];

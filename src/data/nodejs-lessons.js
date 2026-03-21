export const nodejsLessons = [
  {
    id: 'nodejs-01',
    title: 'Node.js нима?',
    description: 'Node.js — JavaScript-ni браузерсиз, серверда ишлатишга имкон берадиган муҳит. У Chrome V8 движокида ишлайди ва backend API, серверлар яратиш учун ишлатилади.',
    code: `// Node.js — JavaScript ni serverda ishlatish imkonini beradi
// Browserda JS → faqat frontend (UI)
// Node.js da JS → backend (server, API, database)

// === Node.js global obyektlari ===
console.log('Node versiyasi:', process.version);   // v20.x.x
console.log('Platforma:', process.platform);        // linux / darwin / win32
console.log('Joriy papka:', process.cwd());         // /home/user/project

// === process.argv — buyruq qatori argumentlari ===
// node app.js John 25
// process.argv = ['node', 'app.js', 'John', '25']
const ism = process.argv[2] || 'Foydalanuvchi';
console.log('Salom,', ism);

// === process.env — muhit o'zgaruvchilari ===
const PORT = process.env.PORT || 3000;
console.log('Port:', PORT);

// === setTimeout / setInterval — browserda ham bor ===
setTimeout(() => {
  console.log('1 soniyadan keyin chiqadi');
}, 1000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'process — Node.js ning global obyekti. Browser dagi window ga o\'xshaydi.' },
      { line: 9, text: 'process.cwd() — joriy ishchi papkani qaytaradi (Current Working Directory)' },
      { line: 13, text: 'process.argv — terminaldan berilgan argumentlar massivi. [0]=node, [1]=fayl, [2+]=sizning argumentlar' },
      { line: 18, text: 'process.env — .env faylidagi yoki tizim muhit o\'zgaruvchilari. PORT, DATABASE_URL va boshqalar shu yerda.' },
    ],
    tryIt: {
      task: 'process.argv orqali ismni qabul qiling va "Salom, [ism]!" deb chiqaring. Agar ism berilmasa "Salom, Dunyo!" deb chiqaring.',
      starterCode: `// Vazifa: process.argv[2] dan ism oling
// Agar berilmasa, 'Dunyo' ishlatilsin

const ism = process.argv[2] || '???';
console.log('Salom,', ism + '!');

// ====== JAVOB ======
/*
const ism = process.argv[2] || 'Dunyo';
console.log('Salom, ' + ism + '!');
*/`,
    },
    quiz: [
      {
        question: 'Node.js qaysi JavaScript dvijoklda ishlaydi?',
        options: ['SpiderMonkey', 'JavaScriptCore', 'V8', 'Chakra'],
        answer: 2,
      },
      {
        question: 'process.cwd() nima qaytaradi?',
        options: ['Node.js versiyasini', 'Joriy ishchi papkani', 'Fayl yo\'lini', 'Xotira hajmini'],
        answer: 1,
      },
    ],
  },

  {
    id: 'nodejs-02',
    title: 'Modullar: require va module.exports',
    description: 'Node.js da har bir fayl alohida modul. require() bilan boshqa fayldan kod import qilinadi, module.exports bilan tashqariga chiqariladi.',
    code: `// === math.js fayli ===
function qoshish(a, b) {
  return a + b;
}

function ayirish(a, b) {
  return a - b;
}

// Tashqariga chiqarish
module.exports = { qoshish, ayirish };

// ===================================
// === app.js fayli ===
const math = require('./math');        // o'z modulimiz
const path = require('path');          // Node.js ichki moduli
const express = require('express');    // npm paketi

console.log(math.qoshish(5, 3));  // 8
console.log(math.ayirish(10, 4)); // 6

// === ESM (zamonaviy usul) ===
// math.js da: export function qoshish(a, b) { return a + b; }
// app.js da:  import { qoshish } from './math.js';`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 11, text: 'module.exports = {...} — bu fayldan nima eksport qilinishini belgilaydi' },
      { line: 15, text: 'require("./math") — ./math.js faylini import qiladi. ./ = joriy papka' },
      { line: 16, text: 'path, fs, http — Node.js ning o\'rnatilgan modullari. npm install shart emas.' },
      { line: 17, text: 'express — npm orqali o\'rnatilgan paket. node_modules papkasida saqlanadi.' },
    ],
    tryIt: {
      task: 'salom(ism) funksiyasini yarating va module.exports orqali chiqaring. So\'ng uni import qilib chaqiring.',
      starterCode: `// Faraz qiling: greeting.js fayli bor
function salom(ism) {
  return 'Salom, ' + ism + '!';
}

// Tashqariga chiqaring
module.exports = { salom };

// Import qilib ishlatish:
// const { salom } = require('./greeting');
// console.log(salom('Ali'));   // Salom, Ali!

// ====== JAVOB ======
/*
// greeting.js
function salom(ism) {
  return 'Salom, ' + ism + '!';
}
module.exports = { salom };

// app.js
const { salom } = require('./greeting');
console.log(salom('Ali')); // Salom, Ali!
*/`,
    },
    quiz: [
      {
        question: 'require("./utils") qayerdan fayl qidiradi?',
        options: ['node_modules dan', 'Joriy papkadagi utils.js dan', 'npm registry dan', 'Internet dan'],
        answer: 1,
      },
    ],
  },

  {
    id: 'nodejs-03',
    title: 'Async/Await — Asinxron dasturlash',
    description: 'Async/Await — asinxron operatsiyalarni (ma\'lumotlar bazasi, API so\'rovlar) oddiy sinxron kod kabi yozish imkonini beradi. async funktsiya har doim Promise qaytaradi.',
    code: `// === MUAMMO: callback hell ===
// getUser(id, function(user) {
//   getPosts(user.id, function(posts) {
//     getComments(posts[0].id, function(comments) {
//       // O'qib bo'lmaydi!
//     });
//   });
// });

// === YECHIM: Async/Await ===
async function foydalanuvchiniOl(id) {
  try {
    // await — Promise tugaguncha kutadi
    const response = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`);
    const user = await response.json();
    console.log('Foydalanuvchi:', user.name);
    return user;
  } catch (xato) {
    // Tarmoq xatosi yoki boshqa muammolar
    console.error('Xato:', xato.message);
  }
}

// Async funksiyani chaqirish
foydalanuvchiniOl(1);

// === Parallel so'rovlar ===
async function barchangiOl() {
  const [users, posts] = await Promise.all([
    fetch('https://jsonplaceholder.typicode.com/users').then(r => r.json()),
    fetch('https://jsonplaceholder.typicode.com/posts').then(r => r.json()),
  ]);
  console.log('Foydalanuvchilar:', users.length);
  console.log('Postlar:', posts.length);
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 11, text: 'async kalit so\'zi funktsiyani asinxron qiladi. U har doim Promise qaytaradi.' },
      { line: 14, text: 'await — Promise tugaguncha to\'xtaydi. Faqat async funksiya ichida ishlatiladi.' },
      { line: 17, text: 'try/catch — async/await dagi xatolarni ushlaydi. await dan keyin xato chiqishi mumkin.' },
      { line: 29, text: 'Promise.all — bir vaqtda bir nechta async operatsiyani bajaradi. Tezroq ishlaydi.' },
    ],
    tryIt: {
      task: 'Async funksiya yozing: JSONPlaceholder dan post id=1 ni oling va title ni chiqaring. Xatolarni try/catch bilan ushlang.',
      starterCode: `async function postniOl() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const post = await response.json();
    console.log('Sarlavha:', post.title);
  } catch (xato) {
    console.error('Xato:', xato.message);
  }
}

postniOl();

// ====== JAVOB ======
/*
async function postniOl() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const post = await res.json();
    console.log('Sarlavha:', post.title);
  } catch (err) {
    console.error('Xato:', err.message);
  }
}
postniOl();
*/`,
    },
    quiz: [
      {
        question: 'async funksiya nima qaytaradi?',
        options: ['Oddiy qiymat', 'Promise', 'Callback', 'Observable'],
        answer: 1,
      },
      {
        question: 'await kalit so\'zi qayerda ishlatilishi mumkin?',
        options: ['Istalgan joyda', 'Faqat try/catch ichida', 'Faqat async funksiya ichida', 'Faqat for loop ichida'],
        answer: 2,
      },
    ],
  },

  {
    id: 'nodejs-04',
    title: 'File System (fs moduli)',
    description: 'fs — Node.js ning fayl tizimi moduli. Fayllarni o\'qish, yozish, o\'chirish mumkin. Backend da log yozish, konfiguratsiya saqlash uchun ishlatiladi.',
    code: `const fs = require('fs');
const path = require('path');

// === Sinxron (to'sib turadi) ===
const matn = fs.readFileSync('salom.txt', 'utf8');
console.log(matn);

// === Asinxron (to'smaydi) — tavsiya etiladi ===
fs.readFile('salom.txt', 'utf8', (xato, mazmun) => {
  if (xato) {
    console.error('Fayl topilmadi:', xato.message);
    return;
  }
  console.log('Fayl mazmuni:', mazmun);
});

// === Promise/Async usuli (eng zamonaviy) ===
const fsPromises = require('fs').promises;

async function faylniOqish() {
  try {
    const mazmun = await fsPromises.readFile('salom.txt', 'utf8');
    console.log(mazmun);

    // Faylga yozish
    await fsPromises.writeFile('natija.txt', 'Yangi mazmun!');
    console.log('Fayl yozildi!');

    // Faylni o'chirish
    await fsPromises.unlink('natija.txt');
    console.log('Fayl o\'chirildi!');
  } catch (xato) {
    console.error(xato.message);
  }
}

faylniOqish();`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 5, text: 'readFileSync — fayl o\'qilguncha keyingi kod ishlamaydi. Kichik skriptlar uchun OK.' },
      { line: 9, text: 'readFile — asinxron. Callback (xato, mazmun) parametrlar bilan chaqiriladi.' },
      { line: 18, text: 'fs.promises — modern Promise-based API. async/await bilan juda yaxshi ishlaydi.' },
      { line: 27, text: 'writeFile — faylga yozadi. Fayl yo\'q bo\'lsa yaratadi, bor bo\'lsa ustiga yozadi.' },
    ],
    tryIt: {
      task: 'users.json faylini o\'qib, parse qiling va foydalanuvchilar sonini chiqaring.',
      starterCode: `const fsPromises = require('fs').promises;

// Bu kod browser da to'g'ri ishlamaydi (Node.js kerak)
// Lekin mantiqini o'rganing:
async function faylniOqish() {
  const mazmun = await fsPromises.readFile('users.json', 'utf8');
  const users = JSON.parse(mazmun);
  console.log('Foydalanuvchilar soni:', users.length);
}

// ====== JAVOB ======
/*
async function faylniOqish() {
  try {
    const mazmun = await fsPromises.readFile('users.json', 'utf8');
    const users = JSON.parse(mazmun);
    console.log('Foydalanuvchilar soni:', users.length);
  } catch (err) {
    console.error('Xato:', err.message);
  }
}
faylniOqish();
*/`,
    },
    quiz: [
      {
        question: 'readFile va readFileSync qanday farq qiladi?',
        options: [
          'Hech qanday farq yo\'q',
          'readFileSync keyingi kodni to\'sib turadi, readFile to\'smaydi',
          'readFile faqat JSON o\'qiydi',
          'readFileSync faqat kichik fayllar uchun',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'nodejs-05',
    title: 'HTTP Server (built-in)',
    description: 'Node.js ning o\'rnatilgan http moduli bilan sodda server yaratish mumkin. Amalda Express ishlatiladi, lekin asosni tushunish muhim.',
    code: `const http = require('http');

// Server yaratish
const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  console.log(\`\${method} \${url}\`);

  // Headers o'rnatish
  res.setHeader('Content-Type', 'application/json');

  // URL bo'yicha yo'naltirish
  if (url === '/' && method === 'GET') {
    res.statusCode = 200;
    res.end(JSON.stringify({ xabar: 'Salom!' }));

  } else if (url === '/foydalanuvchilar' && method === 'GET') {
    res.statusCode = 200;
    res.end(JSON.stringify([
      { id: 1, ism: 'Ali' },
      { id: 2, ism: 'Vali' },
    ]));

  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ xato: 'Topilmadi' }));
  }
});

// Tinglashni boshlash
server.listen(3000, () => {
  console.log('Server http://localhost:3000 da ishlayapti');
});`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: 'createServer — har bir so\'rovda (req, res) callback chaqiriladi. req=so\'rov, res=javob.' },
      { line: 10, text: 'setHeader — javob headerini o\'rnatadi. Content-Type:application/json — JSON qaytarayapmiz.' },
      { line: 14, text: 'statusCode — HTTP status kodi. 200=OK, 404=Topilmadi, 500=Server xatosi.' },
      { line: 15, text: 'res.end() — javobni yuboradi va ulanishni yopadi. JSON.stringify obyektni stringga aylantiradi.' },
    ],
    tryIt: {
      task: '/salom ga GET so\'rov kelganda { xabar: "Salom, Dunyo!" } qaytaruvchi server yarating.',
      starterCode: `const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.url === '/salom' && req.method === 'GET') {
    res.statusCode = 200;
    res.end(JSON.stringify({ xabar: 'Salom, Dunyo!' }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ xato: 'Topilmadi' }));
  }
});

server.listen(3000, () => console.log('Server ishlamoqda'));

// ====== JAVOB ======
/*
// Yuqoridagi kod to'g'ri! Asosiy mantiq:
// 1. createServer callback (req, res) oladi
// 2. req.url va req.method ni tekshiramiz
// 3. res.statusCode + res.end(JSON.stringify) bilan javob qaytaramiz
*/`,
    },
    quiz: [
      {
        question: 'http.createServer() callback da nechta parametr bor?',
        options: ['1 ta (req)', '2 ta (req, res)', '3 ta (req, res, next)', '0 ta'],
        answer: 1,
      },
    ],
  },

  {
    id: 'nodejs-06',
    title: 'npm va package.json',
    description: 'npm — Node.js paketlar menejeri. package.json — loyiha haqida ma\'lumot va bog\'liqliklar ro\'yxati. Har qanday Node.js loyihasi shu fayldan boshlanadi.',
    code: `// package.json — loyiha haqida asosiy fayl
// npm init -y   buyrug'i bilan yaratiladi

// package.json misoli:
/*
{
  "name": "mening-loyiham",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^8.0.0",
    "dotenv": "^16.0.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.0"
  }
}
*/

// NPM buyruqlari:
// npm init -y              — yangi package.json yaratish
// npm install express      — paket o'rnatish (dependencies)
// npm install -D nodemon   — faqat dev uchun (devDependencies)
// npm start                — "start" scriptni ishga tushirish
// npm run dev              — "dev" scriptni ishga tushirish
// npm uninstall express    — paketni o'chirish
// npm install              — package.json dan barcha paketlarni o'rnatish`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 11, text: 'scripts — npm run [ism] bilan ishga tushiriladigan buyruqlar.' },
      { line: 15, text: 'dependencies — production da kerakli paketlar. npm install bilan o\'rnatiladi.' },
      { line: 19, text: 'devDependencies — faqat ishlab chiqishda kerakli paketlar (test, nodemon). npm install -D bilan.' },
    ],
    tryIt: {
      task: 'Express va dotenv o\'rnatish uchun npm buyrug\'ini yozing. Nodemon ni devDependency sifatida o\'rnating.',
      starterCode: `// Terminal buyruqlari (Node.js loyihasida):

// 1. Yangi loyiha boshlash
// npm init -y

// 2. Express va dotenv o'rnatish
// npm install express dotenv

// 3. Nodemon ni dev dependency sifatida o'rnatish
// npm install -D nodemon

// 4. Dev scriptni package.json ga qo'shish:
// "scripts": {
//   "dev": "nodemon index.js"
// }

// 5. Ishga tushirish
// npm run dev

// ====== JAVOB ======
/*
npm init -y
npm install express dotenv
npm install -D nodemon
// package.json da "dev": "nodemon index.js" qo'shing
npm run dev
*/`,
    },
    quiz: [
      {
        question: 'devDependencies va dependencies farqi nima?',
        options: [
          'Hech qanday farq yo\'q',
          'devDependencies — faqat ishlab chiqishda, dependencies — productionni ham',
          'dependencies — faqat frontend uchun',
          'devDependencies — avtomatik o\'rnatiladi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'nodejs-07',
    title: 'Environment Variables (.env)',
    description: '.env fayli maxfiy ma\'lumotlarni (parollar, API kalitlar) koddan ajratib saqlaydi. dotenv paketi bu faylni o\'qib process.env ga yuklaydi.',
    code: `// .env fayli (hech qachon git ga qo'shilmasin!)
/*
PORT=3000
DB_URL=mongodb://localhost:27017/mening_db
JWT_SECRET=mening_maxfiy_kalitim_12345
NODE_ENV=development
*/

// index.js — .env ni yuklash
require('dotenv').config();  // Iloji boricha birinchi qatorda!

const express = require('express');
const app = express();

// Endi process.env orqali foydalanish mumkin
const PORT = process.env.PORT || 3000;
const DB_URL = process.env.DB_URL;
const JWT_SECRET = process.env.JWT_SECRET;

console.log('Port:', PORT);           // 3000
console.log('DB URL:', DB_URL);       // mongodb://...
console.log('Muhit:', process.env.NODE_ENV); // development

// .env.example — git ga qo'shiladi (qiymatlar bo'sh)
// PORT=
// DB_URL=
// JWT_SECRET=

app.listen(PORT, () => {
  console.log(\`Server port \${PORT} da ishlayapti\`);
});`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 10, text: 'dotenv.config() — .env faylini o\'qib process.env ga yuklaydi. Birinchi chaqirilishi kerak.' },
      { line: 15, text: 'process.env.PORT — .env dan PORT qiymatini oladi. || 3000 — agar yo\'q bo\'lsa standart qiymat.' },
      { line: 23, text: '.env.example — qiymatlar bo\'sh, faqat kalit nomlar. Boshqa dasturchilar uchun namuna.' },
    ],
    tryIt: {
      task: '.env faylida PORT=4000 va APP_NAME="Mening Ilovam" ni aniqlang. index.js da ularni chiqaring.',
      starterCode: `// .env fayli:
// PORT=4000
// APP_NAME=Mening Ilovam

require('dotenv').config();

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'Nomsiz ilova';

console.log('Ilova nomi:', APP_NAME);
console.log('Port:', PORT);

// ====== JAVOB ======
/*
// .env:
// PORT=4000
// APP_NAME=Mening Ilovam

// index.js:
require('dotenv').config();
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'Nomsiz';
console.log(APP_NAME, 'port', PORT, 'da ishlayapti');
*/`,
    },
    quiz: [
      {
        question: '.env fayli nima uchun .gitignore ga qo\'shiladi?',
        options: [
          'Git uni tushunmaydi',
          'Maxfiy ma\'lumotlar (parollar, kalitlar) public bo\'lib qolmasin deb',
          'Fayl juda katta bo\'ladi',
          'dotenv uni topa olmay qoladi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'nodejs-08',
    title: 'EventEmitter',
    description: 'EventEmitter — Node.js da hodisaga asoslangan dasturlash. on() bilan tinglanadi, emit() bilan chaqiriladi. Ko\'p Node.js modullari (fs, http, stream) shu sinfdan meros oladi.',
    code: `const EventEmitter = require('events');

// EventEmitter yaratish
const hodisalar = new EventEmitter();

// === Hodisani tinglash (on) ===
hodisalar.on('xabar', (matn) => {
  console.log('Xabar keldi:', matn);
});

hodisalar.on('foydalanuvchi:kirdi', (user) => {
  console.log(\`\${user.ism} tizimga kirdi!\`);
});

// === Hodisani chiqarish (emit) ===
hodisalar.emit('xabar', 'Salom, dunyo!');     // Xabar keldi: Salom, dunyo!
hodisalar.emit('foydalanuvchi:kirdi', { ism: 'Ali', rol: 'admin' });

// === once — faqat bir marta tinglash ===
hodisalar.once('boshlash', () => {
  console.log('Faqat bir marta!');
});
hodisalar.emit('boshlash');  // Chiqadi
hodisalar.emit('boshlash');  // Chiqmaydi

// === Real hayot misoli: Custom class ===
class Omborxona extends EventEmitter {
  mahsulotQoshish(nom) {
    console.log(\`\${nom} omborda saqlandi\`);
    this.emit('qoshildi', { nom, vaqt: new Date() });
  }
}

const ombor = new Omborxona();
ombor.on('qoshildi', ({ nom }) => console.log(\`Bildirishnoma: \${nom} keldi!\`));
ombor.mahsulotQoshishing('Telefon');`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 7, text: 'on(hodisa, callback) — hodisa bo\'lganda callback chaqiriladi. Ko\'p marta ishlaydi.' },
      { line: 16, text: 'emit(hodisa, ...args) — hodisani chiqaradi. Barcha tinglovchilar chaqiriladi.' },
      { line: 21, text: 'once() — hodisani faqat bir marta tinglaydi, keyin avtomatik o\'chiriladi.' },
      { line: 29, text: 'EventEmitter dan meros olish — o\'z klasslaringizga hodisa qo\'shish imkonini beradi.' },
    ],
    tryIt: {
      task: 'Yangi EventEmitter yarating. "xarid" hodisasini tinglang, emit bilan mahsulot nomini yuboring va chiqaring.',
      starterCode: `const EventEmitter = require('events');
const emitter = new EventEmitter();

// "xarid" hodisasini tinglang
emitter.on('xarid', (mahsulot) => {
  console.log('Xarid qilindi:', mahsulot);
});

// Hodisani chiqaring
emitter.emit('xarid', 'Noutbuk');
emitter.emit('xarid', 'Telefon');

// ====== JAVOB ======
/*
const EventEmitter = require('events');
const emitter = new EventEmitter();
emitter.on('xarid', (mahsulot) => {
  console.log('Xarid qilindi:', mahsulot);
});
emitter.emit('xarid', 'Noutbuk');  // Xarid qilindi: Noutbuk
*/`,
    },
    quiz: [
      {
        question: 'on() va once() qanday farq qiladi?',
        options: [
          'Hech qanday farq yo\'q',
          'once() faqat bir marta ishlanadi, on() har safar',
          'on() faqat bir marta ishlanadi',
          'once() tezroq ishlaydi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'nodejs-09',
    title: 'Xatolarni ushlash (Error Handling)',
    description: 'Xatolarni to\'g\'ri ushlash — professional dastur belgisi. try/catch, Express error middleware va process hodisalari yordamida barcha xatolar boshqariladi.',
    code: `// === 1. try/catch — async xatolar ===
async function DBdan olish(id) {
  try {
    const user = await User.findById(id);
    if (!user) {
      // Maxsus xato sinfi
      const err = new Error('Foydalanuvchi topilmadi');
      err.status = 404;
      throw err;
    }
    return user;
  } catch (xato) {
    throw xato;  // Yuqoriga uzatish
  }
}

// === 2. Custom Error class ===
class AppXato extends Error {
  constructor(xabar, status) {
    super(xabar);
    this.status = status;
    this.name = 'AppXato';
  }
}

// Ishlatish:
throw new AppXato('Ruxsat yo\'q', 403);

// === 3. Express error middleware ===
// app.js oxirida bo'lishi kerak!
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    xato: err.message || 'Server xatosi',
  });
});

// === 4. Tutib olinmagan xatolar ===
process.on('uncaughtException', (err) => {
  console.error('Kutilmagan xato:', err);
  process.exit(1);  // Serverni to'xtatish
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Promise rejection:', reason);
});`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'err.status = 404 — xatoga HTTP status kodi qo\'shamiz. Keyin middleware ni ishlatadi.' },
      { line: 17, text: 'Custom Error class — o\'z xato sinfingiz. Qaysi turdagi xato ekanini aniqroq ko\'rsatadi.' },
      { line: 31, text: 'Express error middleware 4 parametr oladi: (err, req, res, next). 4 ta bo\'lishi shart!' },
      { line: 39, text: 'uncaughtException — try/catch da ustilanmagan xatolar. Produksionda loglash uchun muhim.' },
    ],
    tryIt: {
      task: 'Express error middleware yarating. Agar err.status bo\'lsa uni ishlating, bo\'lmasa 500 qaytaring.',
      starterCode: `const express = require('express');
const app = express();

// Oddiy route
app.get('/test', (req, res, next) => {
  const err = new Error('Test xatosi');
  err.status = 400;
  next(err);  // Xatoni middleware ga uzatish
});

// Error middleware (4 parametr!)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ xato: err.message });
});

app.listen(3000);

// ====== JAVOB ======
/*
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const xabar = err.message || 'Ichki server xatosi';
  res.status(status).json({ xato: xabar });
});
*/`,
    },
    quiz: [
      {
        question: 'Express error middleware nechta parametr olishi kerak?',
        options: ['2 ta (req, res)', '3 ta (req, res, next)', '4 ta (err, req, res, next)', '1 ta (err)'],
        answer: 2,
      },
    ],
  },

  {
    id: 'nodejs-10',
    title: 'Stream va Buffer',
    description: 'Stream — katta fayllarni bo\'laklap o\'qish/yozish imkonini beradi. Butun faylni xotiraga yuklash o\'rniga, bo\'laklab ishlaydi. Video, katta fayllar uchun ideal.',
    code: `const fs = require('fs');
const zlib = require('zlib');

// === Muammo: katta fayl xotiraga to'liq yuklanadi ===
// fs.readFile('katta.txt', ...) → 1GB fayl → 1GB RAM sarflanadi

// === Yechim: Stream ===
const oqimOqish = fs.createReadStream('kirish.txt', { encoding: 'utf8' });
const oqimYozish = fs.createWriteStream('chiqish.txt');

// Bo'laklab o'qish
oqimOqish.on('data', (chunk) => {
  console.log('Bo\'lak:', chunk.length, 'bayt');
});

oqimOqish.on('end', () => {
  console.log('O\'qish tugadi!');
});

oqimOqish.on('error', (err) => {
  console.error('Xato:', err.message);
});

// === pipe — stream larni ulash ===
// Faylni o'qib, gzip qilib, yangi faylga yozish
fs.createReadStream('katta.txt')
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream('katta.txt.gz'));

console.log('Fayl siqilmoqda...');

// === Buffer — ikkilik ma\'lumotlar ===
const buf = Buffer.from('Salom!', 'utf8');
console.log(buf);           // <Buffer 53 61 6c 6f 6d 21>
console.log(buf.toString()); // Salom!`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 7, text: 'createReadStream — faylni bo\'laklap o\'qiydi. Katta fayllar uchun xotira tejaladi.' },
      { line: 11, text: '"data" hodisasi — har bir bo\'lak o\'qilganda chiqadi. chunk = bo\'lak ma\'lumotlar.' },
      { line: 25, text: 'pipe() — bir stream chiqishini boshqa stream kirishiga ulaydi. Zanjirni davom ettirish mumkin.' },
      { line: 31, text: 'Buffer — ikkilik (binary) ma\'lumotlar uchun. Rasmlar, fayllar, tarmoq ma\'lumotlari shu orqali.' },
    ],
    tryIt: {
      task: 'ReadStream yarating va "data" hodisasida har bir bo\'lak uzunligini chiqaring.',
      starterCode: `const fs = require('fs');

// Stream yaratish (fayl mavjud bo'lmasa simulyatsiya)
const stream = fs.createReadStream('test.txt', { encoding: 'utf8' });

stream.on('data', (chunk) => {
  console.log('Bo\'lak uzunligi:', chunk.length);
});

stream.on('end', () => console.log('Tugadi!'));
stream.on('error', (e) => console.log('Xato:', e.message));

// ====== JAVOB ======
/*
const fs = require('fs');
const stream = fs.createReadStream('test.txt', { encoding: 'utf8' });
stream.on('data', (chunk) => {
  console.log('Bo\'lak:', chunk.length, 'bayt');
});
stream.on('end', () => console.log('Hammasi o\'qildi!'));
*/`,
    },
    quiz: [
      {
        question: 'Stream nima uchun ishlatiladi?',
        options: [
          'Ma\'lumotlar bazasiga ulanish uchun',
          'Katta fayllarni xotirani ko\'p sarflamasdan bo\'laklap o\'qish/yozish uchun',
          'HTTP so\'rovlar yuborish uchun',
          'JSON parse qilish uchun',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'nodejs-11',
    title: 'Path moduli',
    description: 'path — fayl yo\'llarini boshqarish uchun. Windows (\\) va Unix (/) orasidagi farqni avtomatik hal qiladi. Platformalar bo\'yicha muammosiz ishlaydi.',
    code: `const path = require('path');

// === path.join — yo'llarni birlashtirish ===
const yol1 = path.join('/foydalanuvchilar', 'ali', 'hujjatlar', 'fayl.txt');
console.log(yol1);  // /foydalanuvchilar/ali/hujjatlar/fayl.txt

const yol2 = path.join(__dirname, 'public', 'images', 'logo.png');
console.log(yol2);  // /loyiha/public/images/logo.png

// === path.resolve — absolyut yo'l ===
const yol3 = path.resolve('config', 'database.js');
console.log(yol3);  // /joriy/papka/config/database.js

// === path.basename — fayl nomi ===
console.log(path.basename('/home/ali/fayl.txt'));       // fayl.txt
console.log(path.basename('/home/ali/fayl.txt', '.txt')); // fayl

// === path.dirname — papka yo'li ===
console.log(path.dirname('/home/ali/fayl.txt'));  // /home/ali

// === path.extname — kengaytma ===
console.log(path.extname('logo.png'));  // .png
console.log(path.extname('app.js'));    // .js

// === path.parse — to'liq tahlil ===
const tahlil = path.parse('/home/ali/fayl.txt');
// { root: '/', dir: '/home/ali', base: 'fayl.txt', ext: '.txt', name: 'fayl' }
console.log(tahlil.name);  // fayl
console.log(tahlil.ext);   // .txt`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: 'path.join — yo\'llarni to\'g\'ri birlashtiradi. / yoki \\ ni platforma bo\'yicha o\'zi hal qiladi.' },
      { line: 7, text: '__dirname — joriy faylning papkasi. Absolyut yo\'l olish uchun path.join(__dirname, ...) ishlatiladi.' },
      { line: 11, text: 'path.resolve — nisbiy yo\'ldan absolyut yo\'l hosil qiladi.' },
    ],
    tryIt: {
      task: 'path.join(__dirname, "uploads", "rasmlar", "profil.jpg") ni chiqaring va kengaytmasini aniqlang.',
      starterCode: `const path = require('path');

// Yo'lni birlashtirish
const yol = path.join('/loyiha', 'uploads', 'rasmlar', 'profil.jpg');
console.log('Yo\'l:', yol);
console.log('Kengaytma:', path.extname(yol));
console.log('Fayl nomi:', path.basename(yol));

// ====== JAVOB ======
/*
const path = require('path');
const yol = path.join('/loyiha', 'uploads', 'rasmlar', 'profil.jpg');
// /loyiha/uploads/rasmlar/profil.jpg
console.log(path.extname(yol));    // .jpg
console.log(path.basename(yol));   // profil.jpg
console.log(path.dirname(yol));    // /loyiha/uploads/rasmlar
*/`,
    },
    quiz: [
      {
        question: 'path.join() nima uchun ishlatiladi?',
        options: [
          'Fayllarni o\'qish uchun',
          'Yo\'llarni platformadan mustaqil ravishda birlashtirish uchun',
          'URL lar yaratish uchun',
          'Papkalarni o\'chirish uchun',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'nodejs-12',
    title: 'Promise va Promise.all',
    description: 'Promise — kelajakda tugaydigan asinxron operatsiyani ifodalaydi. Promise.all bir vaqtda ko\'p asinxron vazifalarni parallel bajarish uchun ishlatiladi.',
    code: `// === Promise asoslari ===
function kechikish(ms) {
  return new Promise((resolve, reject) => {
    if (ms < 0) {
      reject(new Error('Vaqt manfiy bo\'lishi mumkin emas'));
      return;
    }
    setTimeout(() => {
      resolve(\`\${ms} ms kutildi\`);
    }, ms);
  });
}

kechikish(1000)
  .then((natija) => console.log(natija))   // 1000 ms kutildi
  .catch((xato) => console.error(xato));

// === Async/Await bilan bir xil ===
async function test() {
  const natija = await kechikish(500);
  console.log(natija);  // 500 ms kutildi
}

// === Promise.all — parallel bajarish ===
async function barchaAPIlar() {
  const [users, posts, comments] = await Promise.all([
    fetch('https://jsonplaceholder.typicode.com/users').then(r => r.json()),
    fetch('https://jsonplaceholder.typicode.com/posts').then(r => r.json()),
    fetch('https://jsonplaceholder.typicode.com/comments').then(r => r.json()),
  ]);
  console.log('Foydalanuvchilar:', users.length);
  console.log('Postlar:', posts.length);
  console.log('Izohlar:', comments.length);
}

// === Promise.allSettled — xato bo'lsa ham davom etadi ===
const natijalar = await Promise.allSettled([
  Promise.resolve('OK'),
  Promise.reject('Xato!'),
  Promise.resolve('Yana OK'),
]);
natijalar.forEach(n => console.log(n.status, n.value || n.reason));`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 3, text: 'new Promise((resolve, reject)) — resolve=muvaffaqiyat, reject=xato. Biri chaqirilishi shart.' },
      { line: 26, text: 'Promise.all — barcha Promise lar tugaguncha kutadi. Biri xato qilsa hammasi xato bo\'ladi.' },
      { line: 37, text: 'Promise.allSettled — barchasi tugaguncha kutadi, xato bo\'lsa ham. Status: fulfilled yoki rejected.' },
    ],
    tryIt: {
      task: 'Promise.all bilan JSONPlaceholder dan user id=1 va uning post larini (userId=1) bir vaqtda oling.',
      starterCode: `async function userVaPostlar() {
  const [user, posts] = await Promise.all([
    fetch('https://jsonplaceholder.typicode.com/users/1').then(r => r.json()),
    fetch('https://jsonplaceholder.typicode.com/posts?userId=1').then(r => r.json()),
  ]);
  console.log('Foydalanuvchi:', user.name);
  console.log('Postlar soni:', posts.length);
}

userVaPostlar();

// ====== JAVOB ======
/*
async function userVaPostlar() {
  const [user, posts] = await Promise.all([
    fetch('https://jsonplaceholder.typicode.com/users/1').then(r => r.json()),
    fetch('https://jsonplaceholder.typicode.com/posts?userId=1').then(r => r.json()),
  ]);
  console.log(user.name);    // Leanne Graham
  console.log(posts.length); // 10
}
userVaPostlar();
*/`,
    },
    quiz: [
      {
        question: 'Promise.all va Promise.allSettled qanday farq qiladi?',
        options: [
          'Hech qanday farq yo\'q',
          'Promise.all biri xato qilsa hammasi to\'xtaydi, allSettled davom etadi',
          'allSettled tezroq ishlaydi',
          'Promise.all faqat 2 ta Promise qabul qiladi',
        ],
        answer: 1,
      },
    ],
  },
];

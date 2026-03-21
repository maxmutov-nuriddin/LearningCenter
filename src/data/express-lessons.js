export const expressLessons = [
  {
    id: 'express-01',
    title: 'Express.js нима?',
    description: 'Express.js — Node.js uchun eng mashhur web framework. Oddiy http moduliga qaraganda server va API yaratish ancha sodda va tez.',
    code: `const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: JSON so'rovlarni tushunish uchun
app.use(express.json());

// === GET — ma'lumot olish ===
app.get('/', (req, res) => {
  res.json({ xabar: 'Express server ishlayapti!' });
});

// === GET — barcha foydalanuvchilar ===
app.get('/users', (req, res) => {
  const users = [
    { id: 1, ism: 'Ali' },
    { id: 2, ism: 'Vali' },
  ];
  res.json(users);
});

// === POST — yangi foydalanuvchi ===
app.post('/users', (req, res) => {
  const { ism, email } = req.body;
  const yangiUser = { id: 3, ism, email };
  res.status(201).json(yangiUser);
});

// Server ishga tushirish
app.listen(PORT, () => {
  console.log(\`Server http://localhost:\${PORT} da ishlayapti\`);
});

// Test:
// GET  http://localhost:3000/       → { xabar: '...' }
// GET  http://localhost:3000/users  → [{...}, {...}]
// POST http://localhost:3000/users  Body: { "ism": "Hasan" }`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 3, text: 'express() — Express ilovasini yaratadi. app obyekti orqali barcha sozlamalar boshqariladi.' },
      { line: 7, text: 'express.json() — POST/PUT da yuborilgan JSON ni req.body ga aylantiradi. Bu bo\'lmasam req.body = undefined.' },
      { line: 10, text: 'app.get(yo\'l, callback) — GET so\'rovlarni ushlab oladi. req=so\'rov, res=javob.' },
      { line: 31, text: 'app.listen(PORT) — serverni ishga tushiradi. Callback ishga tushgandan keyin chaqiriladi.' },
    ],
    tryIt: {
      task: 'GET /salom ga "Salom, Dunyo!" xabar qaytaruvchi, GET /vaqt ga joriy vaqtni qaytaruvchi route lar yarating.',
      starterCode: `const express = require('express');
const app = express();

// GET /salom → { xabar: 'Salom, Dunyo!' }
app.get('/salom', (req, res) => {
  res.json({ xabar: 'Salom, Dunyo!' });
});

// GET /vaqt → { vaqt: '2024-01-15T...' }
app.get('/vaqt', (req, res) => {
  res.json({ vaqt: new Date().toISOString() });
});

app.listen(3000, () => console.log('Port 3000'));

// ====== JAVOB ======
/*
app.get('/salom', (req, res) => {
  res.json({ xabar: 'Salom, Dunyo!' });
});
app.get('/vaqt', (req, res) => {
  res.json({ vaqt: new Date().toISOString() });
});
*/`,
    },
    quiz: [
      {
        question: 'express.json() middleware nima qiladi?',
        options: [
          'JSON fayllarni o\'qiydi',
          'So\'rov body sini JSON ga aylantiradi (req.body ga qo\'yadi)',
          'Javobni JSON formatida yuboradi',
          'JSON ni validatsiya qiladi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'express-02',
    title: 'req.params — URL parametrlari',
    description: 'req.params — URL dagi dinamik qismlar. :id yozsak, /users/42 so\'rovida req.params.id = "42" bo\'ladi. Muayyan bir resursni olish uchun ishlatiladi.',
    code: `const express = require('express');
const app = express();

// Ma'lumotlar bazasi o'rniga (amalda MongoDB)
const mahsulotlar = [
  { id: 1, nom: 'Noutbuk', narx: 5000000 },
  { id: 2, nom: 'Telefon', narx: 2000000 },
  { id: 3, nom: 'Naushnik', narx: 300000 },
];

// === :id — dinamik parametr ===
// GET /mahsulotlar/1 → mahsulot id=1
// GET /mahsulotlar/2 → mahsulot id=2
app.get('/mahsulotlar/:id', (req, res) => {
  const id = parseInt(req.params.id);   // String → Number
  const mahsulot = mahsulotlar.find(m => m.id === id);

  if (!mahsulot) {
    return res.status(404).json({ xato: 'Mahsulot topilmadi' });
  }

  res.json(mahsulot);
});

// === Bir nechta parametr ===
// GET /kategoriya/elektronika/mahsulot/1
app.get('/kategoriya/:kat/mahsulot/:id', (req, res) => {
  const { kat, id } = req.params;
  res.json({
    kategoriya: kat,
    mahsulotId: id,
  });
});

app.listen(3000, () => console.log('Port 3000'));

// Test:
// GET /mahsulotlar/1  → { id: 1, nom: 'Noutbuk', narx: 5000000 }
// GET /mahsulotlar/99 → { xato: 'Mahsulot topilmadi' }`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 14, text: ':id — URL dagi dinamik qism. /mahsulotlar/42 → req.params.id = "42" (string!)' },
      { line: 15, text: 'parseInt() — req.params.id string bo\'ladi. Raqam kerak bo\'lsa Number ga aylantirish kerak.' },
      { line: 18, text: 'res.status(404) — "Topilmadi" status kodi. .json() bilan birlashtiriladi.' },
      { line: 26, text: 'req.params da bir nechta parametr bo\'lishi mumkin. Destructuring bilan qulay olish mumkin.' },
    ],
    tryIt: {
      task: 'GET /users/:id route yarating. id=1 bo\'lsa Ali ni, id=2 bo\'lsa Vali ni qaytaring. Boshqasi uchun 404.',
      starterCode: `const express = require('express');
const app = express();

const users = [
  { id: 1, ism: 'Ali', email: 'ali@example.com' },
  { id: 2, ism: 'Vali', email: 'vali@example.com' },
];

app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ xato: 'Topilmadi' });
  }

  res.json(user);
});

app.listen(3000, () => console.log('Port 3000'));

// ====== JAVOB ======
/*
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ xato: 'Topilmadi' });
  res.json(user);
});
*/`,
    },
    quiz: [
      {
        question: 'GET /kitoblar/7 so\'rovida req.params.id qanday qiymat bo\'ladi?',
        options: ['"7" (string)', '7 (number)', 'undefined', '{ id: 7 }'],
        answer: 0,
      },
      {
        question: 'req.params.id ni raqamga aylantirish uchun nima ishlatiladi?',
        options: ['Number()', 'parseInt()', 'parseFloat()', 'Yuqoridagilarning barchasi'],
        answer: 3,
      },
    ],
  },

  {
    id: 'express-03',
    title: 'req.query — Query parametrlar',
    description: 'req.query — URL dagi ? dan keyingi parametrlar. /search?q=noutbuk&sort=narx kabi. Qidirish, filtrlash, sahifalash uchun ishlatiladi.',
    code: `const express = require('express');
const app = express();

const mahsulotlar = [
  { id: 1, nom: 'Noutbuk', narx: 5000000, kategoriya: 'tech' },
  { id: 2, nom: 'Telefon', narx: 2000000, kategoriya: 'tech' },
  { id: 3, nom: 'Ko\'ylak', narx: 150000, kategoriya: 'kiyim' },
  { id: 4, nom: 'Shim', narx: 200000, kategoriya: 'kiyim' },
];

// === req.query bilan filtrlash ===
// GET /mahsulotlar?kategoriya=tech
// GET /mahsulotlar?sort=narx&limit=2
// GET /mahsulotlar?q=telefon
app.get('/mahsulotlar', (req, res) => {
  const { kategoriya, sort, limit, q } = req.query;
  let natija = [...mahsulotlar];

  // Kategoriya bo'yicha filtrlash
  if (kategoriya) {
    natija = natija.filter(m => m.kategoriya === kategoriya);
  }

  // Qidiruv (nom bo'yicha)
  if (q) {
    natija = natija.filter(m =>
      m.nom.toLowerCase().includes(q.toLowerCase())
    );
  }

  // Narx bo'yicha saralash
  if (sort === 'narx') {
    natija.sort((a, b) => a.narx - b.narx);
  }

  // Limit (soni cheklash)
  if (limit) {
    natija = natija.slice(0, parseInt(limit));
  }

  res.json({ jami: natija.length, mahsulotlar: natija });
});

app.listen(3000);

// Test:
// GET /mahsulotlar?kategoriya=tech
// GET /mahsulotlar?q=tel&sort=narx
// GET /mahsulotlar?limit=2`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 16, text: 'req.query — URL ?dan keyingi barcha parametrlar. Hamma qiymatlari string bo\'ladi.' },
      { line: 20, text: 'Avval to\'liq ro\'yxatdan boshlang, keyin har bir filter qo\'llang. Ketma-ketlik muhim.' },
      { line: 24, text: '.toLowerCase().includes() — katta-kichik harfdan qat\'iy nazar qidirish imkonini beradi.' },
    ],
    tryIt: {
      task: 'GET /users?role=admin so\'rovida faqat admin role li foydalanuvchilarni qaytaring.',
      starterCode: `const express = require('express');
const app = express();

const users = [
  { id: 1, ism: 'Ali', role: 'admin' },
  { id: 2, ism: 'Vali', role: 'user' },
  { id: 3, ism: 'Hasan', role: 'admin' },
  { id: 4, ism: 'Husan', role: 'user' },
];

app.get('/users', (req, res) => {
  const { role } = req.query;
  let natija = [...users];

  if (role) {
    natija = natija.filter(u => u.role === role);
  }

  res.json(natija);
});

app.listen(3000);

// ====== JAVOB ======
/*
// GET /users?role=admin → Ali va Hasan
// GET /users            → barcha users
app.get('/users', (req, res) => {
  const { role } = req.query;
  let natija = role
    ? users.filter(u => u.role === role)
    : users;
  res.json(natija);
});
*/`,
    },
    quiz: [
      {
        question: 'URL: /search?q=noutbuk&limit=5 da req.query.limit qanday qiymat?',
        options: ['"5" (string)', '5 (number)', 'undefined', '{ limit: 5 }'],
        answer: 0,
      },
    ],
  },

  {
    id: 'express-04',
    title: 'req.body — So\'rov tanasi',
    description: 'req.body — POST/PUT so\'rovlarda yuborilgan JSON ma\'lumotlari. Foydalanuvchi formasi, yangi ma\'lumot yaratish yoki yangilash uchun ishlatiladi. express.json() bo\'lishi shart.',
    code: `const express = require('express');
const app = express();

// Bu middleware bo'lmasa req.body = undefined!
app.use(express.json());

let users = [
  { id: 1, ism: 'Ali', email: 'ali@mail.com' },
];
let keyingiId = 2;

// === POST — yangi user yaratish ===
// Body: { "ism": "Vali", "email": "vali@mail.com" }
app.post('/users', (req, res) => {
  const { ism, email } = req.body;

  // Validatsiya
  if (!ism || !email) {
    return res.status(400).json({
      xato: 'ism va email majburiy',
    });
  }

  const yangiUser = {
    id: keyingiId++,
    ism,
    email,
  };

  users.push(yangiUser);
  res.status(201).json(yangiUser);
});

// === PUT — to'liq yangilash ===
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { ism, email } = req.body;
  const indeks = users.findIndex(u => u.id === id);

  if (indeks === -1) {
    return res.status(404).json({ xato: 'Topilmadi' });
  }

  users[indeks] = { id, ism, email };
  res.json(users[indeks]);
});

// === PATCH — qisman yangilash ===
app.patch('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const indeks = users.findIndex(u => u.id === id);

  if (indeks === -1) {
    return res.status(404).json({ xato: 'Topilmadi' });
  }

  // Faqat yuborilgan maydonlarni yangilash
  users[indeks] = { ...users[indeks], ...req.body };
  res.json(users[indeks]);
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 5, text: 'express.json() bo\'lmasa req.body = undefined bo\'ladi. Har doim qo\'yish kerak!' },
      { line: 15, text: 'req.body dan destructuring — JSON da kelgan maydonlarni chiqaramiz.' },
      { line: 17, text: 'Validatsiya — req.body da kerakli maydonlar bor-yo\'qligini tekshirish. Muhim xavfsizlik qadami.' },
      { line: 30, text: 'res.status(201) — 201 Created. Yangi resurs muvaffaqiyatli yaratildi.' },
      { line: 51, text: '{ ...users[indeks], ...req.body } — eski ma\'lumotni saqlab, faqat kelgan maydonlarni yangilash (PATCH).' },
    ],
    tryIt: {
      task: 'POST /products ga { nom, narx } yuborilsa yangi mahsulot yarating. nom yoki narx bo\'lmasa 400 qaytaring.',
      starterCode: `const express = require('express');
const app = express();
app.use(express.json());

let mahsulotlar = [];
let keyingiId = 1;

app.post('/products', (req, res) => {
  const { nom, narx } = req.body;

  if (!nom || !narx) {
    return res.status(400).json({ xato: 'nom va narx majburiy' });
  }

  const yangi = { id: keyingiId++, nom, narx };
  mahsulotlar.push(yangi);
  res.status(201).json(yangi);
});

app.listen(3000);

// ====== JAVOB ======
/*
// Test: POST /products Body: { "nom": "Noutbuk", "narx": 5000000 }
// Javob: { "id": 1, "nom": "Noutbuk", "narx": 5000000 }

app.post('/products', (req, res) => {
  const { nom, narx } = req.body;
  if (!nom || !narx) return res.status(400).json({ xato: 'Majburiy maydonlar' });
  const yangi = { id: keyingiId++, nom, narx };
  mahsulotlar.push(yangi);
  res.status(201).json(yangi);
});
*/`,
    },
    quiz: [
      {
        question: 'POST so\'rovda req.body undefined bo\'lib qolsa sababi nima?',
        options: [
          'Port noto\'g\'ri',
          'express.json() middleware qo\'shilmagan',
          'Route noto\'g\'ri yozilgan',
          'POST method ishlamaydi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'express-05',
    title: 'Middleware',
    description: 'Middleware — so\'rov va javob orasida ishlaydigan funksiya. Logging, autentifikatsiya, validatsiya uchun ishlatiladi. app.use() bilan qo\'shiladi.',
    code: `const express = require('express');
const app = express();
app.use(express.json());

// === Global middleware — barcha routelarga ===
app.use((req, res, next) => {
  console.log(\`[\${new Date().toISOString()}] \${req.method} \${req.url}\`);
  next();  // Keyingi middleware yoki route ga o'tish
});

// === Autentifikatsiya middleware ===
function tekshirAuth(req, res, next) {
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(401).json({ xato: 'Token kerak' });
  }

  if (token !== 'Bearer my-secret-token') {
    return res.status(403).json({ xato: 'Token noto\'g\'ri' });
  }

  req.user = { id: 1, ism: 'Admin' };  // user ni req ga qo'shamiz
  next();
}

// === Middleware ni route ga berish ===
app.get('/ochiq', (req, res) => {
  res.json({ xabar: 'Bu route ochiq, token shart emas' });
});

app.get('/yopiq', tekshirAuth, (req, res) => {
  res.json({ xabar: \`Salom, \${req.user.ism}!\` });
});

// === Bir nechta middleware ===
function log(req, res, next) { console.log('LOG'); next(); }
function tekshir(req, res, next) { console.log('CHECK'); next(); }

app.get('/test', log, tekshir, (req, res) => {
  res.json({ ok: true });
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'Global middleware — app.use() ichida. Barcha so\'rovlarda ishlaydi.' },
      { line: 8, text: 'next() — keyingi middleware yoki route ga o\'tish. Chaqirilmasa so\'rov "qotib qoladi".' },
      { line: 12, text: 'Named middleware funksiya — ismlangan middleware. Kerakli route larga beriladi.' },
      { line: 21, text: 'req.user = {...} — middleware dan keyingi route ga ma\'lumot uzatish. Standart pattern.' },
    ],
    tryIt: {
      task: 'req-res vaqtini o\'lchaydigan middleware yarating. So\'rov kelganda vaqtni belgilang, javob ketganda farqni chiqaring.',
      starterCode: `const express = require('express');
const app = express();

// Vaqt o'lchash middleware
app.use((req, res, next) => {
  const boshlanish = Date.now();

  res.on('finish', () => {
    const vaqt = Date.now() - boshlanish;
    console.log(\`\${req.method} \${req.url} — \${vaqt}ms\`);
  });

  next();
});

app.get('/', (req, res) => res.json({ ok: true }));
app.listen(3000);

// ====== JAVOB ======
/*
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(\`\${req.method} \${req.url} - \${Date.now() - start}ms\`);
  });
  next();
});
*/`,
    },
    quiz: [
      {
        question: 'Middleware da next() chaqirilmasa nima bo\'ladi?',
        options: [
          'Xato chiqadi',
          'So\'rov "qotib qoladi", javob hech qachon kelmaydi',
          'Keyingi middleware o\'tkazib yuboriladi',
          'Server o\'chadi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'express-06',
    title: 'Express Router — routerlarni ajratish',
    description: 'Express Router — route larni alohida fayllarga ajratish imkonini beradi. Katta loyihalarda kod tartibli bo\'ladi: users.router.js, products.router.js va hokazo.',
    code: `// === routes/users.js ===
const express = require('express');
const router = express.Router();

let users = [
  { id: 1, ism: 'Ali' },
  { id: 2, ism: 'Vali' },
];

router.get('/', (req, res) => {
  res.json(users);
});

router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ xato: 'Topilmadi' });
  res.json(user);
});

router.post('/', (req, res) => {
  const yangi = { id: users.length + 1, ...req.body };
  users.push(yangi);
  res.status(201).json(yangi);
});

module.exports = router;

// ===================================
// === app.js ===
const express = require('express');
const app = express();
app.use(express.json());

const usersRouter = require('./routes/users');
const productsRouter = require('./routes/products');

// /users/* ga usersRouter ni ulash
app.use('/users', usersRouter);
app.use('/products', productsRouter);

// Endi:
// GET /users     → usersRouter.get('/')
// GET /users/1   → usersRouter.get('/:id')
// POST /users    → usersRouter.post('/')
// GET /products  → productsRouter.get('/')

app.listen(3000, () => console.log('Port 3000'));`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'express.Router() — mini Express ilovasi. O\'z route lari, middleware lari bo\'lishi mumkin.' },
      { line: 10, text: 'router.get("/") — /users ga ulanganida bu route ishlaydi. Prefix app.js da beriladi.' },
      { line: 35, text: 'app.use("/users", usersRouter) — barcha /users/* so\'rovlarni usersRouter ga yo\'naltiradi.' },
    ],
    tryIt: {
      task: 'products.router.js fayli yarating. GET / va GET /:id routerlarini qo\'shing. app.js da /products ga ulang.',
      starterCode: `// routes/products.js
const express = require('express');
const router = express.Router();

const mahsulotlar = [
  { id: 1, nom: 'Noutbuk', narx: 5000000 },
  { id: 2, nom: 'Telefon', narx: 2000000 },
];

router.get('/', (req, res) => {
  res.json(mahsulotlar);
});

router.get('/:id', (req, res) => {
  const m = mahsulotlar.find(p => p.id === parseInt(req.params.id));
  if (!m) return res.status(404).json({ xato: 'Topilmadi' });
  res.json(m);
});

module.exports = router;

// ====== JAVOB ======
// app.js da:
/*
const productsRouter = require('./routes/products');
app.use('/products', productsRouter);
// GET /products    → barcha mahsulotlar
// GET /products/1  → Noutbuk
*/`,
    },
    quiz: [
      {
        question: 'Express Router nima uchun ishlatiladi?',
        options: [
          'Ma\'lumotlar bazasiga ulanish uchun',
          'Route larni alohida fayllarga ajratib, kodni tartibli saqlash uchun',
          'Fayllarni serve qilish uchun',
          'Xatolarni ushlash uchun',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'express-07',
    title: 'Static fayllar va multer (upload)',
    description: 'express.static() — CSS, rasm, JS kabi statik fayllarni serve qiladi. multer — fayllarni serverga yuklash (upload) uchun eng mashhur paket.',
    code: `const express = require('express');
const path = require('path');
const multer = require('multer');
const app = express();

// === Statik fayllarni serve qilish ===
// public/ papkasidagi fayllar to'g'ridan URL orqali ochiladi
app.use(express.static(path.join(__dirname, 'public')));
// http://localhost:3000/rasm.png → public/rasm.png faylini beradi
// http://localhost:3000/style.css → public/style.css faylini beradi

// === Multer: fayl yuklash ===
const saqlash = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');          // Qaysi papkaga saqlash
  },
  filename: (req, file, cb) => {
    const yangiNom = Date.now() + '-' + file.originalname;
    cb(null, yangiNom);            // Fayl nomi: 1234567890-rasm.jpg
  },
});

const upload = multer({
  storage: saqlash,
  limits: { fileSize: 5 * 1024 * 1024 },  // Max 5MB
  fileFilter: (req, file, cb) => {
    const ruxsat = ['image/jpeg', 'image/png', 'image/gif'];
    if (ruxsat.includes(file.mimetype)) {
      cb(null, true);   // Qabul qilish
    } else {
      cb(new Error('Faqat rasm (jpg/png/gif) yuklanadi'));
    }
  },
});

// === Bitta fayl yuklash ===
app.post('/yuklash', upload.single('rasm'), (req, res) => {
  res.json({
    xabar: 'Yuklandi!',
    fayl: req.file.filename,
    hajm: req.file.size + ' bayt',
  });
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 8, text: 'express.static(papka) — papka ichidagi fayllarni avtomatik URL bilan serve qiladi.' },
      { line: 13, text: 'multer.diskStorage — faylni diskda qayerga va qanday nom bilan saqlashni belgilaydi.' },
      { line: 23, text: 'limits.fileSize — maksimal fayl hajmi baytda. 5*1024*1024 = 5MB.' },
      { line: 36, text: 'upload.single("rasm") — middleware. "rasm" — form da input[name] qiymati.' },
    ],
    tryIt: {
      task: 'express.static bilan public papkasini serve qiling. GET /haqida da HTML sahifa qaytaring.',
      starterCode: `const express = require('express');
const path = require('path');
const app = express();

// Statik fayllar
app.use(express.static(path.join(__dirname, 'public')));

// HTML sahifa
app.get('/haqida', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'haqida.html'));
});

app.listen(3000, () => console.log('Port 3000'));

// ====== JAVOB ======
/*
// public/index.html → http://localhost:3000/
// public/style.css  → http://localhost:3000/style.css
// public/haqida.html → res.sendFile() bilan yuboriladi
*/`,
    },
    quiz: [
      {
        question: 'express.static() nima qiladi?',
        options: [
          'Statik ma\'lumotlarni DBda saqlaydi',
          'Papkadagi fayllarni (html, css, rasm) URL orqali ochish imkonini beradi',
          'Fayllarni zip qiladi',
          'Ma\'lumotlarni keshda saqlaydi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'express-08',
    title: 'CORS — Cross-Origin Resource Sharing',
    description: 'CORS — boshqa domendan kelgan so\'rovlarga ruxsat berish. Frontend (localhost:3000) va backend (localhost:5000) da alohida ishlasanda CORS sozlash kerak.',
    code: `const express = require('express');
const cors = require('cors');
const app = express();
app.use(express.json());

// === 1. Barcha manbalarga ruxsat (Development uchun) ===
app.use(cors());

// === 2. Faqat muayyan domenlarga ruxsat ===
app.use(cors({
  origin: [
    'http://localhost:3000',       // React dev server
    'https://mening-saytim.com',   // Production frontend
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,               // Cookie yuborish uchun
}));

// === 3. Muayyan routega CORS ===
app.get('/ochiq', cors(), (req, res) => {
  res.json({ xabar: 'Bu route barcha domenga ochiq' });
});

// === Test uchun ===
app.get('/api/data', (req, res) => {
  res.json({ ma_lumot: 'Frontend dan muvaffaqiyatli olindi!' });
});

app.listen(5000, () => console.log('API port 5000'));

// Xato bo'lsa:
// "Access to XMLHttpRequest at 'http://localhost:5000'
//  from origin 'http://localhost:3000' has been blocked by CORS policy"
// Yechim: cors() middleware ni qo'shing!`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 7, text: 'cors() — barcha manbalarga ruxsat. Development da OK, production da xavfli.' },
      { line: 10, text: 'origin: [...] — faqat ko\'rsatilgan domenlardan kelgan so\'rovlarga ruxsat.' },
      { line: 16, text: 'credentials: true — cookie va authorization headerlarini yuborish uchun. Frontend da withCredentials: true ham kerak.' },
    ],
    tryIt: {
      task: 'CORS ni faqat http://localhost:3000 uchun sozlang, GET va POST methodlarga ruxsat bering.',
      starterCode: `const express = require('express');
const cors = require('cors');
const app = express();
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST'],
}));

app.get('/api', (req, res) => {
  res.json({ ok: true });
});

app.listen(5000);

// ====== JAVOB ======
/*
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
*/`,
    },
    quiz: [
      {
        question: 'CORS xatosi qachon chiqadi?',
        options: [
          'Internet yo\'q bo\'lganda',
          'Frontend va backend turli port/domendan ishlaganda va CORS sozlanmagan bo\'lganda',
          'JSON noto\'g\'ri formatda bo\'lganda',
          'Server o\'chib qolganda',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'express-09',
    title: 'Error Handling Middleware',
    description: 'Express da xatolarni markaziy joyda ushlash. next(err) orqali xato middleware ga uzatiladi. Bu middleware app.js oxirida bo\'lishi shart.',
    code: `const express = require('express');
const app = express();
app.use(express.json());

// === Custom xato sinfi ===
class AppXato extends Error {
  constructor(xabar, statusCode) {
    super(xabar);
    this.statusCode = statusCode;
  }
}

// === Route ichida xato hosil qilish ===
app.get('/users/:id', async (req, res, next) => {
  try {
    const user = await foydalanuvchiniTopish(req.params.id);

    if (!user) {
      return next(new AppXato('Foydalanuvchi topilmadi', 404));
    }

    res.json(user);
  } catch (err) {
    next(err);  // Xatoni middleware ga uzatish
  }
});

// === 404 handler — topilmagan route lar uchun ===
app.use((req, res, next) => {
  next(new AppXato(\`\${req.url} topilmadi\`, 404));
});

// === Global Error Middleware (4 parametr!) ===
app.use((err, req, res, next) => {
  console.error(\`[XATO] \${err.message}\`);

  const statusCode = err.statusCode || 500;
  const xabar = err.message || 'Ichki server xatosi';

  res.status(statusCode).json({
    muvaffaqiyat: false,
    xato: xabar,
    // Development da stack trace ham ko'rsatish
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'Custom AppXato sinfi — statusCode ni xatoga qo\'shamiz. Keyin middleware uni ishlatadi.' },
      { line: 19, text: 'next(new AppXato(...)) — xatoni uzatish. Express uni error middleware ga yuboradi.' },
      { line: 34, text: 'Error middleware 4 parametr oladi: (err, req, res, next). Bu shart — kamroq bo\'lsa Express uni error middleware deb bilmaydi.' },
    ],
    tryIt: {
      task: 'POST /login da email va password bo\'lmasa 400, "admin"/"1234" emas bo\'lsa 401, to\'g\'ri bo\'lsa 200 qaytaring.',
      starterCode: `const express = require('express');
const app = express();
app.use(express.json());

app.post('/login', (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ xato: 'email va password majburiy' });
  }

  if (email !== 'admin@mail.com' || password !== '1234') {
    return res.status(401).json({ xato: 'Noto\'g\'ri login' });
  }

  res.json({ xabar: 'Kirish muvaffaqiyatli!', token: 'my-token' });
});

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({ xato: err.message });
});

app.listen(3000);

// ====== JAVOB ======
/*
// POST /login { email: "admin@mail.com", password: "1234" } → 200
// POST /login { email: "" }                                  → 400
// POST /login { email: "boshqa", password: "boshqa" }        → 401
*/`,
    },
    quiz: [
      {
        question: 'next(err) ni chaqirganda Express nima qiladi?',
        options: [
          'So\'rovni to\'xtatadi',
          'Xatoni error middleware ga uzatadi',
          'Serverdan chiqadi',
          'Xatoni logga yozadi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'express-10',
    title: 'To\'liq CRUD API — Express bilan',
    description: 'GET (o\'qish), POST (yaratish), PUT (yangilash), DELETE (o\'chirish) — CRUD amallari. Real loyihada bu amallar MongoDB bilan birga ishlatiladi.',
    code: `const express = require('express');
const app = express();
app.use(express.json());

// Ma'lumotlar (amalda MongoDB)
let mahsulotlar = [
  { id: 1, nom: 'Noutbuk', narx: 5000000, miqdor: 10 },
  { id: 2, nom: 'Telefon', narx: 2000000, miqdor: 25 },
];
let keyingiId = 3;

// GET /mahsulotlar — barcha mahsulotlar
app.get('/mahsulotlar', (req, res) => {
  res.json({ jami: mahsulotlar.length, natija: mahsulotlar });
});

// GET /mahsulotlar/:id — bitta mahsulot
app.get('/mahsulotlar/:id', (req, res) => {
  const m = mahsulotlar.find(p => p.id === parseInt(req.params.id));
  if (!m) return res.status(404).json({ xato: 'Topilmadi' });
  res.json(m);
});

// POST /mahsulotlar — yangi yaratish
app.post('/mahsulotlar', (req, res) => {
  const { nom, narx, miqdor } = req.body;
  if (!nom || !narx) {
    return res.status(400).json({ xato: 'nom va narx majburiy' });
  }
  const yangi = { id: keyingiId++, nom, narx, miqdor: miqdor || 0 };
  mahsulotlar.push(yangi);
  res.status(201).json(yangi);
});

// PUT /mahsulotlar/:id — to'liq yangilash
app.put('/mahsulotlar/:id', (req, res) => {
  const idx = mahsulotlar.findIndex(p => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ xato: 'Topilmadi' });
  mahsulotlar[idx] = { id: parseInt(req.params.id), ...req.body };
  res.json(mahsulotlar[idx]);
});

// DELETE /mahsulotlar/:id — o'chirish
app.delete('/mahsulotlar/:id', (req, res) => {
  const idx = mahsulotlar.findIndex(p => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ xato: 'Topilmadi' });
  mahsulotlar.splice(idx, 1);
  res.status(204).send();  // 204 No Content
});

app.listen(3000, () => console.log('CRUD API tayyor!'));`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 13, text: 'GET /mahsulotlar — barcha ma\'lumotlarni qaytaradi. jami = umumiy soni.' },
      { line: 19, text: 'GET /mahsulotlar/:id — bitta resursni olish. findIndex bo\'lmasa 404.' },
      { line: 25, text: 'POST /mahsulotlar — yangi resurs yaratish. Body: JSON. Status: 201 Created.' },
      { line: 35, text: 'PUT — to\'liq almashtirish. Barcha maydonlar body da bo\'lishi kerak.' },
      { line: 42, text: 'DELETE — o\'chirish. 204 No Content — muvaffaqiyatli, lekin body yo\'q.' },
    ],
    tryIt: {
      task: 'Xuddi shunday CRUD API ni /users uchun yozing. users massivi bilan ishlang. Barcha 5 ta endpointni qo\'shing.',
      starterCode: `const express = require('express');
const app = express();
app.use(express.json());

let users = [{ id: 1, ism: 'Ali', email: 'ali@mail.com' }];
let keyingiId = 2;

// GET /users
app.get('/users', (req, res) => res.json(users));

// GET /users/:id
app.get('/users/:id', (req, res) => {
  const u = users.find(u => u.id === parseInt(req.params.id));
  if (!u) return res.status(404).json({ xato: 'Topilmadi' });
  res.json(u);
});

// POST /users
app.post('/users', (req, res) => {
  const { ism, email } = req.body;
  if (!ism || !email) return res.status(400).json({ xato: 'Majburiy' });
  const yangi = { id: keyingiId++, ism, email };
  users.push(yangi);
  res.status(201).json(yangi);
});

// PUT /users/:id
app.put('/users/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ xato: 'Topilmadi' });
  users[idx] = { id: parseInt(req.params.id), ...req.body };
  res.json(users[idx]);
});

// DELETE /users/:id
app.delete('/users/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ xato: 'Topilmadi' });
  users.splice(idx, 1);
  res.status(204).send();
});

app.listen(3000);`,
    },
    quiz: [
      {
        question: 'DELETE so\'rovida muvaffaqiyatli o\'chirganda qanday status kodi qaytariladi?',
        options: ['200 OK', '201 Created', '204 No Content', '404 Not Found'],
        answer: 2,
      },
    ],
  },

  {
    id: 'express-11',
    title: 'Input Validation (Validatsiya)',
    description: 'Foydalanuvchi kiritgan ma\'lumotlarni tekshirish. express-validator paketi bilan JSON body ni validatsiya qilish. Noto\'g\'ri ma\'lumot bazaga kirmasin.',
    code: `const express = require('express');
const { body, param, validationResult } = require('express-validator');
const app = express();
app.use(express.json());

// === Validatsiya qoidalar ===
const userValidatsiya = [
  body('ism')
    .notEmpty().withMessage('Ism bo\'sh bo\'lmasin')
    .isLength({ min: 2, max: 50 }).withMessage('2-50 belgi'),

  body('email')
    .isEmail().withMessage('To\'g\'ri email kiriting')
    .normalizeEmail(),

  body('yosh')
    .isInt({ min: 1, max: 120 }).withMessage('1-120 orasida bo\'lsin'),

  body('parol')
    .isLength({ min: 6 }).withMessage('Parol kamida 6 belgi'),
];

// === Validatsiya natijasini tekshirish ===
function xatolarniTekshir(req, res, next) {
  const xatolar = validationResult(req);
  if (!xatolar.isEmpty()) {
    return res.status(400).json({
      xato: 'Validatsiya xatosi',
      maydonlar: xatolar.array(),
    });
  }
  next();
}

// === Route ===
app.post('/users', userValidatsiya, xatolarniTekshir, (req, res) => {
  const { ism, email, yosh } = req.body;
  // Bu yerga faqat to'g'ri ma'lumot yetib keladi
  res.status(201).json({ id: 1, ism, email, yosh });
});

app.listen(3000);

// Noto'g'ri so'rov javob:
// { "xato": "Validatsiya xatosi", "maydonlar": [
//   { "msg": "To'g'ri email kiriting", "path": "email" }
// ]}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 8, text: 'body("maydon") — so\'rov body sida "maydon" ni validatsiya qilish.' },
      { line: 9, text: '.notEmpty() — bo\'sh bo\'lmasligi. .withMessage() — xato xabari.' },
      { line: 24, text: 'validationResult(req) — validatsiya natijalarini olish. isEmpty() = xato yo\'q.' },
      { line: 35, text: 'Middleware zanjiri: validatsiya → xato tekshirish → route handler. Ketma-ketlik muhim.' },
    ],
    tryIt: {
      task: 'POST /products da nom (2-100 belgi) va narx (1 dan katta musbat son) ni validatsiya qiling.',
      starterCode: `const express = require('express');
const { body, validationResult } = require('express-validator');
const app = express();
app.use(express.json());

const mahsulotValidatsiya = [
  body('nom')
    .notEmpty().withMessage('Nom kiritilishi shart')
    .isLength({ min: 2, max: 100 }).withMessage('2-100 belgi bo\'lsin'),

  body('narx')
    .isFloat({ min: 1 }).withMessage('Narx 1 dan katta bo\'lsin'),
];

app.post('/products', mahsulotValidatsiya, (req, res) => {
  const xatolar = validationResult(req);
  if (!xatolar.isEmpty()) {
    return res.status(400).json({ xatolar: xatolar.array() });
  }
  res.status(201).json({ id: 1, ...req.body });
});

app.listen(3000);

// ====== JAVOB ======
/*
// POST /products { "nom": "A", "narx": -5 }
// → 400: nom kamida 2 belgi, narx 1 dan katta bo'lsin
// POST /products { "nom": "Noutbuk", "narx": 5000000 }
// → 201: { id: 1, nom: 'Noutbuk', narx: 5000000 }
*/`,
    },
    quiz: [
      {
        question: 'express-validator da validationResult(req).isEmpty() nima qaytaradi?',
        options: [
          'true — agar xatolar bor bo\'lsa',
          'true — agar xato yo\'q bo\'lsa (validatsiya muvaffaqiyatli)',
          'Xatolar massivini',
          'So\'rov body sini',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'express-12',
    title: 'JWT — Token asosida autentifikatsiya',
    description: 'JWT (JSON Web Token) — foydalanuvchini tekshirish uchun. Login da token beriladi, keyingi so\'rovlarda Authorization: Bearer token headerida yuboriladi.',
    code: `const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());

const JWT_MAXFIY = process.env.JWT_SECRET || 'maxfiy_kalit';

// Soxta users (amalda MongoDB)
const users = [
  { id: 1, email: 'admin@mail.com', parol: '1234', rol: 'admin' },
  { id: 2, email: 'user@mail.com', parol: 'abcd', rol: 'user' },
];

// === Login — token berish ===
app.post('/login', (req, res) => {
  const { email, parol } = req.body;
  const user = users.find(u => u.email === email && u.parol === parol);

  if (!user) {
    return res.status(401).json({ xato: 'Noto\'g\'ri email yoki parol' });
  }

  // Token yaratish (payload + maxfiy kalit + muddati)
  const token = jwt.sign(
    { id: user.id, email: user.email, rol: user.rol },
    JWT_MAXFIY,
    { expiresIn: '1d' }  // 1 kun
  );

  res.json({ token, foydalanuvchi: { id: user.id, email: user.email } });
});

// === Auth middleware — tokenni tekshirish ===
function tekshirToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ xato: 'Token kerak' });
  }

  try {
    const decoded = jwt.verify(token, JWT_MAXFIY);
    req.user = decoded;  // { id, email, rol }
    next();
  } catch {
    res.status(403).json({ xato: 'Token noto\'g\'ri yoki muddati o\'tgan' });
  }
}

// === Himoyalangan route ===
app.get('/profil', tekshirToken, (req, res) => {
  res.json({ xabar: 'Sizning profilingiz', user: req.user });
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 23, text: 'jwt.sign(payload, maxfiy, options) — token yaratadi. Payload: kimligini ko\'rsatuvchi ma\'lumot.' },
      { line: 35, text: 'Authorization: Bearer TOKEN — standart header. .split(" ")[1] — "Bearer" ni olib, tokenni olish.' },
      { line: 42, text: 'jwt.verify(token, maxfiy) — tokenni tekshiradi. Noto\'g\'ri yoki muddati o\'tgan bo\'lsa xato chiqadi.' },
      { line: 44, text: 'req.user = decoded — decoded payload ni req ga qo\'yish. Route handlerda ishlatiladi.' },
    ],
    tryIt: {
      task: 'Login route yarating. Muvaffaqiyatli bo\'lsa token, foydalanuvchi ma\'lumoti qaytaring. Role admin bo\'lsa maxsus xabar qo\'shing.',
      starterCode: `const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());

const JWT_SECRET = 'maxfiy_kalit_123';

app.post('/login', (req, res) => {
  const { email, parol } = req.body;

  // Faqat bir admin
  if (email === 'admin@mail.com' && parol === 'admin123') {
    const token = jwt.sign(
      { id: 1, email, rol: 'admin' },
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    return res.json({ token, rol: 'admin', xabar: 'Xush kelibsiz, Admin!' });
  }

  res.status(401).json({ xato: 'Noto\'g\'ri ma\'lumotlar' });
});

app.listen(3000);

// ====== JAVOB ======
/*
// POST /login { email: "admin@mail.com", parol: "admin123" }
// → { token: "eyJ...", rol: "admin", xabar: "Xush kelibsiz, Admin!" }
// POST /login { email: "boshqa", parol: "xato" }
// → 401: Noto'g'ri ma'lumotlar
*/`,
    },
    quiz: [
      {
        question: 'JWT token qayerda yuboriladi?',
        options: [
          'req.body da',
          'req.params da',
          'Authorization: Bearer [token] headerida',
          'Cookie da',
        ],
        answer: 2,
      },
    ],
  },
];

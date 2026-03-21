export const apiLessons = [
  {
    id: 'api-01',
    title: 'REST API нима?',
    description: 'REST API — veb ilovalar uchun muloqot qilish qoidalari. Masalan: mobil ilova serverdan ma\'lumot olish uchun REST API ishlatadi. URL = resurs, HTTP metod = amal.',
    code: `// REST API — "ofitsiant qoidalari" kabi
// Siz (client) — buyurtma beruvchi
// Ofitsiant (API) — so'rovni bajaradi
// Oshxona (server/database) — ma'lumotlarni saqlaydi

// === REST prinsiplari ===
// 1. URL — resursni bildiradi (ot, fe'l emas)
//    ✅ GET /mahsulotlar
//    ✅ GET /mahsulotlar/5
//    ❌ GET /mahsulotlarniOl  ← bu REST emas

// 2. HTTP metodlar — amalni bildiradi
//    GET    → o'qish (READ)
//    POST   → yaratish (CREATE)
//    PUT    → to'liq yangilash (UPDATE)
//    PATCH  → qisman yangilash (UPDATE)
//    DELETE → o'chirish (DELETE)

// 3. HTTP Status kodlar — natijani bildiradi
//    200 OK, 201 Created, 400 Bad Request,
//    401 Unauthorized, 404 Not Found, 500 Server Error

// === Misol: Onlayn do'kon API ===
// GET    /mahsulotlar            → barcha mahsulotlar
// GET    /mahsulotlar/42         → mahsulot id=42
// POST   /mahsulotlar            → yangi mahsulot qo'shish
// PUT    /mahsulotlar/42         → mahsulot id=42 ni yangilash
// DELETE /mahsulotlar/42         → mahsulot id=42 ni o'chirish
// GET    /kategoriyalar/3/mahsulotlar → kat.3 dagi mahsulotlar

// === Fetch bilan API chaqirish ===
async function mahsulotlarniOl() {
  const res = await fetch('https://fakestoreapi.com/products');
  const mahsulotlar = await res.json();
  console.log('Mahsulotlar soni:', mahsulotlar.length);
  console.log('Birinchisi:', mahsulotlar[0].title);
}

mahsulotlarniOl();`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 8, text: 'URL da fe\'l emas, ot ishlatiladi. /mahsulotlarniOl emas, /mahsulotlar + GET metod.' },
      { line: 12, text: 'HTTP metodlar CRUD amallarini bildiradi. GET=Read, POST=Create, PUT=Update, DELETE=Delete.' },
      { line: 18, text: 'Status kodlar natijani bildiradi. 2xx=muvaffaqiyat, 4xx=client xatosi, 5xx=server xatosi.' },
    ],
    tryIt: {
      task: 'https://fakestoreapi.com/products/1 dan mahsulot oling. title, price va category ni chiqaring.',
      starterCode: `async function mahsulotniOl() {
  const res = await fetch('https://fakestoreapi.com/products/1');
  const mahsulot = await res.json();
  console.log('Nomi:', mahsulot.title);
  console.log('Narxi:', mahsulot.price);
  console.log('Kategoriya:', mahsulot.category);
}

mahsulotniOl();

// ====== JAVOB ======
/*
async function mahsulotniOl() {
  const res = await fetch('https://fakestoreapi.com/products/1');
  const m = await res.json();
  console.log('Nomi:', m.title);
  console.log('Narxi: $' + m.price);
  console.log('Kategoriya:', m.category);
}
mahsulotniOl();
*/`,
    },
    quiz: [
      {
        question: 'REST API da yangi resurs yaratish uchun qaysi HTTP metod ishlatiladi?',
        options: ['GET', 'POST', 'PUT', 'DELETE'],
        answer: 1,
      },
      {
        question: 'REST API da URL qanday bo\'lishi kerak?',
        options: [
          '/getMahsulotlar',
          '/mahsulotlarniYuklash',
          '/mahsulotlar (ot, amal emas)',
          '/fetch/mahsulotlar',
        ],
        answer: 2,
      },
    ],
  },

  {
    id: 'api-02',
    title: 'HTTP Status Kodlar',
    description: 'Status kodlar — server javobining natijasini bildiradi. 200=OK, 201=Yaratildi, 400=Noto\'g\'ri so\'rov, 401=Kirish kerak, 404=Topilmadi, 500=Server xatosi.',
    code: `const express = require('express');
const app = express();
app.use(express.json());

// === 2xx — Muvaffaqiyat ===
app.get('/status-200', (req, res) => {
  res.status(200).json({ xabar: 'OK — muvaffaqiyatli' });
});

app.post('/yaratish', (req, res) => {
  // 201 — yangi resurs yaratildi
  res.status(201).json({ id: 1, ...req.body });
});

app.delete('/mahsulot/1', (req, res) => {
  // 204 — muvaffaqiyatli, lekin body yo'q
  res.status(204).send();
});

// === 4xx — Mijoz xatosi ===
app.post('/login', (req, res) => {
  const { email, parol } = req.body;

  // 400 — noto'g'ri so'rov (validation xatosi)
  if (!email || !parol) {
    return res.status(400).json({ xato: 'email va parol kiritilsin' });
  }

  // 401 — autentifikatsiya kerak
  if (email !== 'admin' || parol !== '1234') {
    return res.status(401).json({ xato: 'Kirish rad etildi' });
  }

  res.json({ token: 'abc123' });
});

app.get('/admin', (req, res) => {
  const token = req.headers.authorization;

  // 401 — token yo'q
  if (!token) return res.status(401).json({ xato: 'Token kerak' });

  // 403 — token bor, lekin ruxsat yo'q
  if (token !== 'admin-token') {
    return res.status(403).json({ xato: 'Ruxsat yo\'q' });
  }

  // 404 — resurs topilmadi
  const user = null;
  if (!user) return res.status(404).json({ xato: 'Topilmadi' });

  res.json({ ok: true });
});

// === 5xx — Server xatosi ===
app.use((err, req, res, next) => {
  console.error(err);
  // 500 — ichki server xatosi
  res.status(500).json({ xato: 'Server ichki xatosi' });
});

app.listen(3000);

// === Status kodlar jadvali ===
// 200 OK             — GET/PUT muvaffaqiyatli
// 201 Created        — POST muvaffaqiyatli
// 204 No Content     — DELETE muvaffaqiyatli
// 400 Bad Request    — Noto'g'ri so'rov/validatsiya
// 401 Unauthorized   — Token/kirish yo'q
// 403 Forbidden      — Ruxsat yo'q (token bor, lekin yetarli emas)
// 404 Not Found      — Resurs topilmadi
// 409 Conflict       — Resurs allaqachon mavjud (duplicate)
// 422 Unprocessable  — Semantik xato
// 500 Server Error   — Server xatosi`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 12, text: '201 Created — POST da yangi resurs yaratildi. 200 emas, 201 to\'g\'riroq.' },
      { line: 16, text: '204 No Content — DELETE muvaffaqiyatli bo\'lganda. Body yuborilmaydi.' },
      { line: 25, text: '400 Bad Request — foydalanuvchi noto\'g\'ri ma\'lumot yubordi (validatsiya xatosi).' },
      { line: 29, text: '401 Unauthorized — autentifikatsiya talab qilinadi. Token yo\'q yoki noto\'g\'ri.' },
      { line: 39, text: '403 Forbidden — token bor, lekin bu resursga ruxsat yo\'q (masalan, admin sahifaga user kirmoqchi).' },
    ],
    tryIt: {
      task: 'POST /register da email va parol tekshiring. Email allaqachon bor bo\'lsa 409, validatsiya xatosi 400, muvaffaqiyatli 201 qaytaring.',
      starterCode: `const express = require('express');
const app = express();
app.use(express.json());

const emails = ['mavjud@mail.com'];

app.post('/register', (req, res) => {
  const { email, parol } = req.body;

  // 400 — validatsiya
  if (!email || !parol) {
    return res.status(400).json({ xato: 'email va parol majburiy' });
  }

  // 409 — email allaqachon bor
  if (emails.includes(email)) {
    return res.status(409).json({ xato: 'Bu email ro\'yxatdan o\'tgan' });
  }

  // 201 — muvaffaqiyatli
  emails.push(email);
  res.status(201).json({ xabar: 'Ro\'yxatdan o\'tdingiz!', email });
});

app.listen(3000);

// ====== JAVOB ======
/*
// POST /register {} → 400
// POST /register { email: "mavjud@mail.com", parol: "123" } → 409
// POST /register { email: "yangi@mail.com", parol: "123" } → 201
*/`,
    },
    quiz: [
      {
        question: '401 va 403 statuslarning farqi nima?',
        options: [
          'Hech qanday farq yo\'q',
          '401 — token/login yo\'q, 403 — token bor lekin ruxsat yetarli emas',
          '401 — server xatosi, 403 — client xatosi',
          '401 — topilmadi, 403 — to\'liq yangilash kerak',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'api-03',
    title: 'GET Endpoints',
    description: 'GET — ma\'lumot olish uchun. Eng ko\'p ishlatiladigan HTTP metod. URL parametrlar (req.params) va query parametrlar (req.query) bilan ishlaydi.',
    code: `const express = require('express');
const app = express();

const kitoblar = [
  { id: 1, nom: 'Clean Code', muallif: 'Robert Martin', yil: 2008, janr: 'programming' },
  { id: 2, nom: 'The Pragmatic Programmer', muallif: 'Andy Hunt', yil: 1999, janr: 'programming' },
  { id: 3, nom: 'Design Patterns', muallif: 'Gang of Four', yil: 1994, janr: 'programming' },
  { id: 4, nom: 'Harry Potter', muallif: 'Rowling', yil: 1997, janr: 'fiction' },
];

// === 1. Barcha kitoblar ===
// GET /kitoblar
// GET /kitoblar?janr=programming
// GET /kitoblar?q=code
app.get('/kitoblar', (req, res) => {
  const { janr, q, sort } = req.query;
  let natija = [...kitoblar];

  if (janr) natija = natija.filter(k => k.janr === janr);
  if (q) natija = natija.filter(k =>
    k.nom.toLowerCase().includes(q.toLowerCase())
  );
  if (sort === 'yil') natija.sort((a, b) => a.yil - b.yil);

  res.json({
    muvaffaqiyat: true,
    jami: natija.length,
    natija,
  });
});

// === 2. Bitta kitob ===
// GET /kitoblar/1
app.get('/kitoblar/:id', (req, res) => {
  const kitob = kitoblar.find(k => k.id === parseInt(req.params.id));
  if (!kitob) {
    return res.status(404).json({
      muvaffaqiyat: false,
      xato: 'Kitob topilmadi',
    });
  }
  res.json({ muvaffaqiyat: true, natija: kitob });
});

// === Standart API javob formati ===
// Muvaffaqiyatli:
// { "muvaffaqiyat": true, "jami": 4, "natija": [...] }
// Xato:
// { "muvaffaqiyat": false, "xato": "Xato xabari" }

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 15, text: 'Bir nechta query parametr: janr, q (qidiruv), sort. Barchasi optional (majburiy emas).' },
      { line: 26, text: 'Standart javob formati: muvaffaqiyat + jami + natija. Barcha API da bir xil bo\'lsa yaxshi.' },
      { line: 32, text: 'parseInt(req.params.id) — URL parametr string bo\'ladi, raqamga aylantirish kerak.' },
    ],
    tryIt: {
      task: 'GET /users va GET /users/:id yarating. users massivi bilan ishlang. ?role=admin filtri qo\'shing.',
      starterCode: `const express = require('express');
const app = express();

const users = [
  { id: 1, ism: 'Ali', role: 'admin' },
  { id: 2, ism: 'Vali', role: 'user' },
  { id: 3, ism: 'Hasan', role: 'admin' },
];

app.get('/users', (req, res) => {
  const { role } = req.query;
  const natija = role ? users.filter(u => u.role === role) : users;
  res.json({ jami: natija.length, natija });
});

app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ xato: 'Topilmadi' });
  res.json(user);
});

app.listen(3000);

// ====== JAVOB ======
/*
// GET /users          → jami: 3
// GET /users?role=admin → jami: 2 (Ali, Hasan)
// GET /users/1        → { id: 1, ism: 'Ali', role: 'admin' }
// GET /users/99       → 404 Topilmadi
*/`,
    },
    quiz: [
      {
        question: 'GET /users?role=admin da role qayerdan olinadi?',
        options: ['req.params.role', 'req.body.role', 'req.query.role', 'req.headers.role'],
        answer: 2,
      },
    ],
  },

  {
    id: 'api-04',
    title: 'POST Endpoint — Yaratish',
    description: 'POST — yangi ma\'lumot yaratish uchun. Body da JSON ma\'lumot yuboriladi. Validatsiya qilinadi. Muvaffaqiyatli bo\'lsa 201 status qaytariladi.',
    code: `const express = require('express');
const app = express();
app.use(express.json());  // req.body uchun shart!

let kurslar = [
  { id: 1, nom: 'JavaScript', narx: 500000, dars: 40 },
];
let keyingiId = 2;

// === POST /kurslar — yangi kurs yaratish ===
app.post('/kurslar', (req, res) => {
  const { nom, narx, dars } = req.body;

  // === Validatsiya ===
  const xatolar = [];
  if (!nom) xatolar.push('nom majburiy');
  if (!narx || narx <= 0) xatolar.push('narx musbat son bo\'lsin');
  if (!dars || dars <= 0) xatolar.push('dars soni musbat bo\'lsin');

  if (xatolar.length > 0) {
    return res.status(400).json({
      muvaffaqiyat: false,
      xatolar,
    });
  }

  // === Yaratish ===
  const yangiKurs = {
    id: keyingiId++,
    nom: nom.trim(),
    narx: Number(narx),
    dars: Number(dars),
    yaratilgan: new Date().toISOString(),
  };

  kurslar.push(yangiKurs);

  // 201 Created — yangi resurs yaratildi
  res.status(201).json({
    muvaffaqiyat: true,
    natija: yangiKurs,
  });
});

app.listen(3000);

// === Test so'rovlar ===
// POST /kurslar
// Body: { "nom": "React", "narx": 700000, "dars": 35 }
// Javob 201: { "muvaffaqiyat": true, "natija": { "id": 2, "nom": "React", ... } }

// POST /kurslar
// Body: { "nom": "" }
// Javob 400: { "muvaffaqiyat": false, "xatolar": ["nom majburiy", "narx musbat..."] }`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 13, text: 'req.body — JSON body dagi ma\'lumotlar. express.json() middleware bo\'lmasa undefined.' },
      { line: 15, text: 'Validatsiya — barcha xatolarni massivga yig\'ib, bitta javobda yuborish. UX uchun yaxshi.' },
      { line: 30, text: '.trim() — bo\'sh joylarni olib tashlash. "  React  " → "React".' },
      { line: 38, text: 'res.status(201) — yangi resurs yaratildi. 200 emas 201 ishlatish REST standart.' },
    ],
    tryIt: {
      task: 'POST /students da { ism, email, yosh } yarating. Email @ belgisi bo\'lmasa 400, muvaffaqiyatli bo\'lsa 201.',
      starterCode: `const express = require('express');
const app = express();
app.use(express.json());

let talabalar = [];
let id = 1;

app.post('/students', (req, res) => {
  const { ism, email, yosh } = req.body;

  if (!ism || !email || !yosh) {
    return res.status(400).json({ xato: 'Barcha maydonlar majburiy' });
  }

  if (!email.includes('@')) {
    return res.status(400).json({ xato: 'Email noto\'g\'ri' });
  }

  const yangi = { id: id++, ism, email, yosh };
  talabalar.push(yangi);
  res.status(201).json({ muvaffaqiyat: true, natija: yangi });
});

app.listen(3000);

// ====== JAVOB ======
/*
// POST /students { "ism": "Ali", "email": "ali@mail.com", "yosh": 20 }
// → 201: { muvaffaqiyat: true, natija: { id: 1, ... } }
// POST /students { "ism": "Vali", "email": "noto'g'ri-email" }
// → 400: Email noto'g'ri
*/`,
    },
    quiz: [
      {
        question: 'POST so\'rovda yangi resurs yaratilganda qaysi status kodi qaytarilishi kerak?',
        options: ['200 OK', '201 Created', '204 No Content', '202 Accepted'],
        answer: 1,
      },
    ],
  },

  {
    id: 'api-05',
    title: 'PUT va PATCH — Yangilash',
    description: 'PUT — resursni to\'liq almashtirish. PATCH — faqat yuborilgan maydonlarni yangilash. Amalda PATCH ko\'proq ishlatiladi, chunki foydalanuvchi hamma narsani qayta yuborishi shart emas.',
    code: `const express = require('express');
const app = express();
app.use(express.json());

let mahsulotlar = [
  { id: 1, nom: 'Noutbuk', narx: 5000000, rang: 'qora', miqdor: 10 },
  { id: 2, nom: 'Telefon', narx: 2000000, rang: 'oq', miqdor: 25 },
];

// === PUT — to'liq almashtirish ===
// Body: { "nom": "Yangi Noutbuk", "narx": 6000000, "rang": "kumush", "miqdor": 8 }
app.put('/mahsulotlar/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const idx = mahsulotlar.findIndex(m => m.id === id);

  if (idx === -1) {
    return res.status(404).json({ xato: 'Topilmadi' });
  }

  // PUT — barcha maydonlarni almashtiradi
  mahsulotlar[idx] = { id, ...req.body };
  res.json({ muvaffaqiyat: true, natija: mahsulotlar[idx] });
});

// === PATCH — faqat yuborilgan maydonlarni yangilash ===
// Body: { "narx": 5500000 }  ← faqat narx yangilanadi
app.patch('/mahsulotlar/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const idx = mahsulotlar.findIndex(m => m.id === id);

  if (idx === -1) {
    return res.status(404).json({ xato: 'Topilmadi' });
  }

  // PATCH — eski ma'lumotga yangilarni qo'shadi (spread)
  mahsulotlar[idx] = {
    ...mahsulotlar[idx],   // eski ma'lumotlar
    ...req.body,           // yangi ma'lumotlar (eski ni ustiga yozadi)
    id,                    // id o'zgarmasin!
  };

  res.json({ muvaffaqiyat: true, natija: mahsulotlar[idx] });
});

app.listen(3000);

// === Farq ===
// PUT  → { id: 1, nom: "Noutbuk", narx: 6000000, rang: "kumush", miqdor: 8 }
//        (barcha maydonlarni qayta yuborish kerak!)
// PATCH → { narx: 5500000 }
//        (faqat narx o'zgaradi, qolganlar saqlanadi)`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 20, text: 'PUT: { id, ...req.body } — id saqlanadi, qolgan barcha maydonlar req.body bilan almashadi.' },
      { line: 35, text: 'PATCH: { ...eski, ...yangi } — spread operator. Yangi maydon eski ni ustiga yozadi.' },
      { line: 38, text: 'id: saqlab qolish — spread da id ham o\'zgarishi mumkin, shuning uchun qayta qo\'yamiz.' },
    ],
    tryIt: {
      task: 'PATCH /users/:id da faqat yuborilgan maydonlarni yangilang. id va email o\'zgartirilmasin.',
      starterCode: `const express = require('express');
const app = express();
app.use(express.json());

let users = [
  { id: 1, ism: 'Ali', email: 'ali@mail.com', yosh: 25 },
  { id: 2, ism: 'Vali', email: 'vali@mail.com', yosh: 30 },
];

app.patch('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const idx = users.findIndex(u => u.id === id);

  if (idx === -1) return res.status(404).json({ xato: 'Topilmadi' });

  // id va email o'zgartirilmasin
  const { id: _, email: __, ...yangiMaydonlar } = req.body;

  users[idx] = { ...users[idx], ...yangiMaydonlar };
  res.json(users[idx]);
});

app.listen(3000);

// ====== JAVOB ======
/*
// PATCH /users/1 { "yosh": 26 }
// → { id: 1, ism: 'Ali', email: 'ali@mail.com', yosh: 26 }
// PATCH /users/1 { "ism": "Alisher" }
// → { id: 1, ism: 'Alisher', email: 'ali@mail.com', yosh: 26 }
*/`,
    },
    quiz: [
      {
        question: 'PUT va PATCH qanday farq qiladi?',
        options: [
          'Hech qanday farq yo\'q',
          'PUT — to\'liq almashtiradi (barcha maydon kerak), PATCH — faqat yuborilganlarni yangilaydi',
          'PATCH — o\'chirish uchun ishlatiladi',
          'PUT faqat string maydonlarni yangilaydi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'api-06',
    title: 'DELETE Endpoint',
    description: 'DELETE — resursni o\'chirish. Muvaffaqiyatli o\'chirilganda 204 No Content qaytariladi. Soft delete (o\'chirildi deb belgilash) va hard delete (to\'liq o\'chirish) mavjud.',
    code: `const express = require('express');
const app = express();
app.use(express.json());

let users = [
  { id: 1, ism: 'Ali', ochirilgan: false },
  { id: 2, ism: 'Vali', ochirilgan: false },
  { id: 3, ism: 'Hasan', ochirilgan: false },
];

// === Hard Delete — to'liq o'chirish ===
app.delete('/users/:id/hard', (req, res) => {
  const id = parseInt(req.params.id);
  const idx = users.findIndex(u => u.id === id);

  if (idx === -1) {
    return res.status(404).json({ xato: 'Topilmadi' });
  }

  users.splice(idx, 1);
  res.status(204).send();  // Body yuborilmaydi
});

// === Soft Delete — o'chirildi deb belgilash ===
// (Amalda eng ko'p ishlatiladigan usul)
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ xato: 'Topilmadi' });
  }

  if (user.ochirilgan) {
    return res.status(409).json({ xato: 'Allaqachon o\'chirilgan' });
  }

  // O'chirish emas, belgilash
  user.ochirilgan = true;
  user.ochirilganVaqt = new Date().toISOString();

  res.status(200).json({
    xabar: 'Muvaffaqiyatli o\'chirildi',
    id: user.id,
  });
});

// GET da o'chirilganlarni ko'rsatmaslik
app.get('/users', (req, res) => {
  const faol = users.filter(u => !u.ochirilgan);
  res.json(faol);
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 20, text: '204 No Content — o\'chirishdan keyin standart status. Body yo\'q, faqat 204.' },
      { line: 26, text: 'Soft delete — ma\'lumotni bazadan o\'chirmasdan, ochirilgan=true deb belgilash. Tarix uchun muhim.' },
      { line: 47, text: 'GET da filter — o\'chirilgan ma\'lumotlarni ko\'rsatmaslik. !u.ochirilgan = faol yozuvlar.' },
    ],
    tryIt: {
      task: 'DELETE /posts/:id da postni massivdan o\'chiring. 204 qaytaring. Post topilmasa 404.',
      starterCode: `const express = require('express');
const app = express();
app.use(express.json());

let postlar = [
  { id: 1, sarlavha: 'Birinchi post' },
  { id: 2, sarlavha: 'Ikkinchi post' },
];

app.delete('/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const idx = postlar.findIndex(p => p.id === id);

  if (idx === -1) {
    return res.status(404).json({ xato: 'Post topilmadi' });
  }

  postlar.splice(idx, 1);
  res.status(204).send();
});

app.listen(3000);

// ====== JAVOB ======
/*
// DELETE /posts/1 → 204 (body yo'q)
// DELETE /posts/99 → 404 { xato: 'Post topilmadi' }
*/`,
    },
    quiz: [
      {
        question: 'Soft delete nima?',
        options: [
          'Ma\'lumotni bazadan to\'liq o\'chirish',
          'Ma\'lumotni o\'chirmasdan, o\'chirildi deb belgilash (ochirilgan: true)',
          'Ma\'lumotni arxivga ko\'chirish',
          'DELETE HTTP metodini ishlatish',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'api-07',
    title: 'Pagination — Sahifalash',
    description: 'Pagination — katta ma\'lumotlar to\'plamini bo\'laklarga (sahifalarga) bo\'lib yuborish. 10000 ta yozuvni bir yo\'la yuborish o\'rniga, har safar 10-20 tadan yuboriladi.',
    code: `const express = require('express');
const app = express();

// 50 ta soxta mahsulot yaratamiz
const mahsulotlar = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  nom: \`Mahsulot \${i + 1}\`,
  narx: Math.floor(Math.random() * 1000000) + 50000,
}));

// === Sahifalash ===
// GET /mahsulotlar?page=1&limit=10
// GET /mahsulotlar?page=2&limit=5
app.get('/mahsulotlar', (req, res) => {
  // 1. Parametrlarni olish (standart qiymatlar bilan)
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  // 2. Qiymatlarni tekshirish
  if (page < 1) return res.status(400).json({ xato: 'page 1 dan katta bo\'lsin' });
  if (limit < 1 || limit > 100) return res.status(400).json({ xato: 'limit 1-100 orasida' });

  // 3. Hisoblash
  const jami = mahsulotlar.length;      // 50
  const skip = (page - 1) * limit;     // page=2, limit=10 → skip=10
  const sahifalar = Math.ceil(jami / limit);  // 50/10 = 5 sahifa

  // 4. Kerakli qismni olish
  const natija = mahsulotlar.slice(skip, skip + limit);

  // 5. Javob (pagination meta bilan)
  res.json({
    muvaffaqiyat: true,
    sahifa: page,
    limit,
    jami,
    jami_sahifalar: sahifalar,
    keyingi: page < sahifalar ? page + 1 : null,
    oldingi: page > 1 ? page - 1 : null,
    natija,
  });
});

app.listen(3000);

// === Misol ===
// GET /mahsulotlar?page=1&limit=10
// {
//   "sahifa": 1, "limit": 10, "jami": 50,
//   "jami_sahifalar": 5, "keyingi": 2, "oldingi": null,
//   "natija": [{ id: 1, ...}, { id: 2, ...}, ...]
// }`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 16, text: 'page va limit — standart qiymatlar: page=1, limit=10. Foydalanuvchi bermasa shular ishlatiladi.' },
      { line: 23, text: 'skip = (page - 1) * limit — nechanchi elementdan boshlash. page=3, limit=10 → skip=20.' },
      { line: 24, text: 'Math.ceil(jami/limit) — jami sahifalar soni. 50/10=5, 51/10=Math.ceil(5.1)=6.' },
      { line: 27, text: '.slice(skip, skip+limit) — massivdan kerakli qismni kesib olish.' },
      { line: 32, text: 'keyingi/oldingi — frontend navigatsiya uchun. null bo\'lsa keyingi/oldingi sahifa yo\'q.' },
    ],
    tryIt: {
      task: '100 ta foydalanuvchi massivi yarating. GET /users?page=X&limit=Y bilan sahifalashni amalga oshiring.',
      starterCode: `const express = require('express');
const app = express();

// 100 ta soxta user
const users = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  ism: \`Foydalanuvchi \${i + 1}\`,
  email: \`user\${i + 1}@mail.com\`,
}));

app.get('/users', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const jami = users.length;
  const skip = (page - 1) * limit;
  const sahifalar = Math.ceil(jami / limit);
  const natija = users.slice(skip, skip + limit);

  res.json({
    sahifa: page,
    limit,
    jami,
    jami_sahifalar: sahifalar,
    keyingi: page < sahifalar ? page + 1 : null,
    natija,
  });
});

app.listen(3000);

// ====== JAVOB ======
/*
// GET /users?page=1&limit=5 → 5 ta user, sahifa: 1, jami_sahifalar: 20
// GET /users?page=2&limit=5 → keyingi 5 ta user
// GET /users?page=20&limit=5 → keyingi: null (oxirgi sahifa)
*/`,
    },
    quiz: [
      {
        question: 'page=3, limit=10 bo\'lganda skip qancha bo\'ladi?',
        options: ['10', '20', '30', '3'],
        answer: 1,
      },
      {
        question: 'Jami 47 ta ma\'lumot va limit=10 bo\'lsa nechta sahifa kerak?',
        options: ['4', '5', '6', '47'],
        answer: 1,
      },
    ],
  },

  {
    id: 'api-08',
    title: 'Filtering va Search — Filtrlash va Qidiruv',
    description: 'Filtering — muayyan mezon bo\'yicha ma\'lumotlarni saralash (narx, kategoriya). Search — matn bo\'yicha qidiruv. Ikkalasi birgalikda kuchli API imkonini beradi.',
    code: `const express = require('express');
const app = express();

const mahsulotlar = [
  { id: 1, nom: 'iPhone 15', narx: 12000000, kategoriya: 'telefon', brend: 'Apple', stok: true },
  { id: 2, nom: 'Samsung S24', narx: 10000000, kategoriya: 'telefon', brend: 'Samsung', stok: true },
  { id: 3, nom: 'MacBook Pro', narx: 25000000, kategoriya: 'noutbuk', brend: 'Apple', stok: false },
  { id: 4, nom: 'Dell XPS', narx: 18000000, kategoriya: 'noutbuk', brend: 'Dell', stok: true },
  { id: 5, nom: 'iPad Pro', narx: 9000000, kategoriya: 'planshet', brend: 'Apple', stok: true },
];

// GET /mahsulotlar?q=apple&kategoriya=telefon&minNarx=5000000&maxNarx=15000000&stok=true&sort=narx&tartib=asc
app.get('/mahsulotlar', (req, res) => {
  const { q, kategoriya, brend, minNarx, maxNarx, stok, sort, tartib } = req.query;
  let natija = [...mahsulotlar];

  // === Matn qidirish (nom bo'yicha) ===
  if (q) {
    natija = natija.filter(m =>
      m.nom.toLowerCase().includes(q.toLowerCase()) ||
      m.brend.toLowerCase().includes(q.toLowerCase())
    );
  }

  // === Kategoriya filtri ===
  if (kategoriya) {
    natija = natija.filter(m => m.kategoriya === kategoriya);
  }

  // === Brend filtri ===
  if (brend) {
    natija = natija.filter(m => m.brend.toLowerCase() === brend.toLowerCase());
  }

  // === Narx oraliq filtri ===
  if (minNarx) {
    natija = natija.filter(m => m.narx >= parseInt(minNarx));
  }
  if (maxNarx) {
    natija = natija.filter(m => m.narx <= parseInt(maxNarx));
  }

  // === Stok filtri ===
  if (stok !== undefined) {
    natija = natija.filter(m => m.stok === (stok === 'true'));
  }

  // === Saralash ===
  if (sort) {
    natija.sort((a, b) => {
      if (tartib === 'desc') return b[sort] > a[sort] ? 1 : -1;
      return a[sort] > b[sort] ? 1 : -1;
    });
  }

  res.json({
    jami: natija.length,
    filtrlar: { q, kategoriya, brend, minNarx, maxNarx },
    natija,
  });
});

app.listen(3000);

// Test:
// GET /mahsulotlar?brend=Apple
// GET /mahsulotlar?minNarx=10000000&maxNarx=20000000
// GET /mahsulotlar?q=pro&sort=narx&tartib=asc`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 19, text: 'Matn qidiruv — .includes() bilan. toLowerCase() katta-kichik harfdan qat\'iy nazar qidiradi.' },
      { line: 27, text: 'Har bir filtr mustaqil. Faqat query parametr berilsa shu filtr ishlaydi, boshqalari o\'tkazib yuboriladi.' },
      { line: 37, text: 'minNarx/maxNarx — parseInt() bilan stringdan raqamga. >= va <= bilan oraliqda filtrlash.' },
      { line: 44, text: 'stok === "true" — query parametrlar string keladi. Boolean ga aylantirish kerak.' },
    ],
    tryIt: {
      task: 'Kitoblar API. GET /kitoblar?muallif=&minYil=&maxYil=&q= barcha filtrlarni qo\'llab qing.',
      starterCode: `const express = require('express');
const app = express();

const kitoblar = [
  { id: 1, nom: 'Clean Code', muallif: 'Martin', yil: 2008, narx: 150000 },
  { id: 2, nom: 'The Pragmatic', muallif: 'Hunt', yil: 1999, narx: 120000 },
  { id: 3, nom: 'Design Patterns', muallif: 'GoF', yil: 1994, narx: 200000 },
  { id: 4, nom: 'Clean Architecture', muallif: 'Martin', yil: 2017, narx: 160000 },
];

app.get('/kitoblar', (req, res) => {
  const { q, muallif, minYil, maxYil } = req.query;
  let natija = [...kitoblar];

  if (q) natija = natija.filter(k => k.nom.toLowerCase().includes(q.toLowerCase()));
  if (muallif) natija = natija.filter(k => k.muallif === muallif);
  if (minYil) natija = natija.filter(k => k.yil >= parseInt(minYil));
  if (maxYil) natija = natija.filter(k => k.yil <= parseInt(maxYil));

  res.json({ jami: natija.length, natija });
});

app.listen(3000);

// ====== JAVOB ======
/*
// GET /kitoblar?muallif=Martin → Clean Code, Clean Architecture
// GET /kitoblar?minYil=2000   → Clean Code, Clean Architecture
// GET /kitoblar?q=clean       → Clean Code, Clean Architecture
// GET /kitoblar?muallif=Martin&minYil=2010 → Clean Architecture
*/`,
    },
    quiz: [
      {
        question: 'req.query.stok = "true" ni boolean ga aylantirish uchun nima yoziladi?',
        options: [
          'Boolean(req.query.stok)',
          'req.query.stok === "true"',
          'parseInt(req.query.stok)',
          'req.query.stok == true',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'api-09',
    title: 'Pagination + Filtering birlashtirilgan',
    description: 'Haqiqiy API larda filtrlash va sahifalash birgalikda ishlatiladi. Avval filter qo\'llanadi, keyin natijalar sahifalanadi. Bu eng ko\'p ishlatiladigan pattern.',
    code: `const express = require('express');
const app = express();

// 100 ta soxta mahsulot
const mahsulotlar = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  nom: \`Mahsulot \${i + 1}\`,
  kategoriya: i % 2 === 0 ? 'elektronika' : 'kiyim',
  narx: (i + 1) * 50000,
  reyting: (Math.random() * 4 + 1).toFixed(1),
}));

// GET /mahsulotlar?kategoriya=elektronika&page=1&limit=5&sort=narx
app.get('/mahsulotlar', (req, res) => {
  const {
    kategoriya,
    q,
    minNarx,
    maxNarx,
    sort = 'id',
    tartib = 'asc',
    page = 1,
    limit = 10,
  } = req.query;

  // === 1. FILTRLASH ===
  let natija = [...mahsulotlar];

  if (kategoriya) natija = natija.filter(m => m.kategoriya === kategoriya);
  if (q) natija = natija.filter(m => m.nom.toLowerCase().includes(q.toLowerCase()));
  if (minNarx) natija = natija.filter(m => m.narx >= parseInt(minNarx));
  if (maxNarx) natija = natija.filter(m => m.narx <= parseInt(maxNarx));

  // === 2. SARALASH ===
  natija.sort((a, b) => {
    const ko = tartib === 'desc' ? -1 : 1;
    return a[sort] > b[sort] ? ko : -ko;
  });

  // === 3. SAHIFALASH ===
  const jamiFiltr = natija.length;           // Filtrdan keyin qolganlar
  const p = parseInt(page);
  const l = parseInt(limit);
  const skip = (p - 1) * l;
  const jami_sahifalar = Math.ceil(jamiFiltr / l);

  natija = natija.slice(skip, skip + l);

  // === Javob ===
  res.json({
    muvaffaqiyat: true,
    sahifa: p,
    limit: l,
    jami_mos: jamiFiltr,       // Filtr bo'yicha mos kelganlar
    jami_sahifalar,
    keyingi: p < jami_sahifalar ? p + 1 : null,
    natija,
  });
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 15, text: 'Default qiymatlar destructuringda — page=1, limit=10, sort="id" — berilmasa shular ishlatiladi.' },
      { line: 24, text: 'Muhim tartib: 1) filtrlash → 2) saralash → 3) sahifalash. Bu ketma-ketlik o\'zgarmaydi.' },
      { line: 39, text: 'jamiFiltr — filtrdan keyin qolgan yozuvlar soni. Jami sahifalar shu asosda hisoblanadi.' },
    ],
    tryIt: {
      task: 'Sahifalash + filtrlash birlashtirilgan API ni 200 ta talaba bilan sinab ko\'ring. ?yosh=&sahifa=&limit=5',
      starterCode: `const express = require('express');
const app = express();

const talabalar = Array.from({ length: 200 }, (_, i) => ({
  id: i + 1,
  ism: \`Talaba \${i + 1}\`,
  yosh: Math.floor(Math.random() * 10) + 18,  // 18-27
  guvoh: Math.random() > 0.5 ? 'A' : 'B',
}));

app.get('/talabalar', (req, res) => {
  const { guvoh, minYosh, maxYosh, page = 1, limit = 5 } = req.query;
  let natija = [...talabalar];

  if (guvoh) natija = natija.filter(t => t.guvoh === guvoh);
  if (minYosh) natija = natija.filter(t => t.yosh >= parseInt(minYosh));
  if (maxYosh) natija = natija.filter(t => t.yosh <= parseInt(maxYosh));

  const jami = natija.length;
  const p = parseInt(page);
  const l = parseInt(limit);
  const skip = (p - 1) * l;

  res.json({
    sahifa: p,
    jami_mos: jami,
    jami_sahifalar: Math.ceil(jami / l),
    natija: natija.slice(skip, skip + l),
  });
});

app.listen(3000);

// ====== JAVOB ======
/*
// GET /talabalar?guvoh=A&page=1&limit=5 → A guruhdan birinchi 5 talaba
// GET /talabalar?minYosh=20&maxYosh=22   → 20-22 yoshli talabalar
*/`,
    },
    quiz: [
      {
        question: 'Filtering + Pagination da qaysi amal birinchi bajariladi?',
        options: [
          'Sahifalash, keyin filtrlash',
          'Saralash, keyin sahifalash',
          'Filtrlash, keyin saralash, keyin sahifalash',
          'Hammasi bir vaqtda',
        ],
        answer: 2,
      },
    ],
  },

  {
    id: 'api-10',
    title: 'API Xavfsizligi va Rate Limiting',
    description: 'API ni himoya qilish: rate limiting (so\'rovlar chastotasini cheklash), helmet (xavfsizlik headerlari), CORS, input sanitization. DDoS va brute-force hujumlaridan himoya.',
    code: `const express = require('express');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const cors = require('cors');
const app = express();
app.use(express.json());

// === 1. Helmet — xavfsizlik headerlari ===
app.use(helmet());
// X-XSS-Protection, X-Frame-Options, HSTS va boshqa headerlarni qo'shadi

// === 2. CORS — ruxsatli domenlar ===
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || 'http://localhost:3000',
}));

// === 3. Rate Limiting — so'rovlar sonini cheklash ===
const umumiyLimit = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 daqiqa
  max: 100,                   // 15 daqiqada max 100 ta so'rov
  message: { xato: 'Juda ko\'p so\'rov yuborildi. Biroz kuting.' },
  standardHeaders: true,
});

// Login uchun qattiqroq limit
const loginLimit = rateLimit({
  windowMs: 60 * 60 * 1000,  // 1 soat
  max: 5,                     // 1 soatda max 5 ta urinish
  message: { xato: 'Juda ko\'p urinish. 1 soatdan keyin qayta urinib ko\'ring.' },
});

// Barcha routelarga umumiy limit
app.use(umumiyLimit);

// Faqat /login ga maxsus limit
app.post('/login', loginLimit, (req, res) => {
  const { email, parol } = req.body;
  if (email === 'admin' && parol === '1234') {
    return res.json({ token: 'abc123' });
  }
  res.status(401).json({ xato: 'Noto\'g\'ri ma\'lumotlar' });
});

app.get('/api/data', (req, res) => {
  res.json({ xabar: 'Ma\'lumotlar' });
});

app.listen(3000);

// npm install express-rate-limit helmet cors`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 9, text: 'helmet() — bir nechta xavfsizlik headerlarini avtomatik qo\'shadi. Har doim ishlatish tavsiya etiladi.' },
      { line: 18, text: 'windowMs — vaqt oynasi (ms). 15*60*1000 = 15 daqiqa. max — shu vaqt ichida max so\'rovlar.' },
      { line: 27, text: 'Login uchun alohida qattiq limit — brute-force hujumlardan himoya. 5 urinish/soat.' },
      { line: 34, text: 'app.use(umumiyLimit) — barcha routelarga. app.post("/login", loginLimit) — faqat loginGa.' },
    ],
    tryIt: {
      task: 'Rate limiter qo\'shing: 1 daqiqada max 10 ta so\'rov. Oshib ketsa 429 status va xabar qaytaring.',
      starterCode: `const express = require('express');
const rateLimit = require('express-rate-limit');
const app = express();

const limit = rateLimit({
  windowMs: 60 * 1000,   // 1 daqiqa
  max: 10,               // Max 10 so'rov
  message: {
    xato: 'Juda ko\'p so\'rov! 1 daqiqa kuting.',
    status: 429,
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limit);

app.get('/api', (req, res) => {
  res.json({ xabar: 'Ma\'lumotlar muvaffaqiyatli olindi' });
});

app.listen(3000, () => console.log('Port 3000'));

// ====== JAVOB ======
/*
// 1-10 ta so'rov → 200 OK
// 11+ ta so'rov → 429 Too Many Requests + xato xabari
*/`,
    },
    quiz: [
      {
        question: 'Rate limiting nima uchun ishlatiladi?',
        options: [
          'Ma\'lumotlarni tezroq yuklash uchun',
          'Juda ko\'p so\'rovlar bilan hujum (DDoS/brute-force) dan himoya uchun',
          'API ni sekinlashtirish uchun',
          'CORS xatosini hal qilish uchun',
        ],
        answer: 1,
      },
    ],
  },
];

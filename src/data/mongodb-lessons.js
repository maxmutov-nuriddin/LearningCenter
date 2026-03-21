export const mongodbLessons = [
  {
    id: 'mongodb-01',
    title: 'MongoDB нима?',
    description: 'MongoDB — NoSQL ma\'lumotlar bazasi. Ma\'lumotlar jadval emas, JSON kabi hujjatlar (documents) ko\'rinishida saqlanadi. Moslashuvchan, tez, keng miqyosli.',
    code: `// === SQL vs MongoDB ===

// SQL (PostgreSQL, MySQL):
// Jadvallar, qat'iy schema, JOIN kerak
// id | ism  | email
// 1  | Ali  | ali@mail.com
// 2  | Vali | vali@mail.com

// MongoDB:
// Collection (jadval o'rniga), Document (qator o'rniga), Moslashuvchan

// MongoDB Document misoli:
const foydalanuvchi = {
  _id: "507f1f77bcf86cd799439011",  // Avtomatik ID
  ism: "Ali",
  email: "ali@mail.com",
  yosh: 25,
  // Massiv va ob'ektlar ham bo'lishi mumkin!
  qiziqishlar: ["JavaScript", "Node.js", "MongoDB"],
  manzil: {
    shahar: "Toshkent",
    tuman: "Yunusobod"
  },
  kurslari: [
    { kurs: "Node.js", baho: "A", tugagan: true },
    { kurs: "React",   baho: "B", tugagan: false }
  ]
};

// === MongoDB asosiy tushunchalar ===
// Database    → Loyiha uchun alohida bazasi (mening_loyiham)
// Collection  → Bir turdagi hujjatlar to'plami (users, products)
// Document    → Bitta yozuv (JSON ob'ekt)
// _id         → Har bir hujjatning noyob identifikatori (ObjectId)
// Field       → Hujjat maydoni (ism, email, yosh)

// === Nima uchun MongoDB? ===
// ✅ Moslashuvchan schema (har xil maydonlar bo'lishi mumkin)
// ✅ JSON kabi ishlash (JavaScript bilan mos)
// ✅ Gorizontal o'sish (sharding)
// ✅ Katta ma'lumotlar bilan tez ishlash
// ❌ Murakkab JOIN lar qiyin
// ❌ Tranzaksiyalar SQL ga qaraganda cheklangan`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 12, text: '_id — MongoDB tomonidan avtomatik yaratilgan noyob identifikator (ObjectId). SQL dagi PRIMARY KEY.' },
      { line: 17, text: 'Massivlar va ichki ob\'ektlar — MongoDB ning asosiy afzalligi. SQL da bu uchun JOIN kerak bo\'lar edi.' },
      { line: 29, text: 'Collection — SQL dagi jadval o\'rniga. Lekin qat\'iy schema yo\'q, hujjatlar har xil bo\'lishi mumkin.' },
    ],
    tryIt: {
      task: 'Onlayn do\'kon uchun MongoDB document yarating: mahsulot (nom, narx, kategoriya, rasmlar massivi, o\'lchamlar ob\'ekti).',
      starterCode: `// MongoDB document strukturasi (JS ob'ekt kabi)
const mahsulot = {
  _id: "507f1f77bcf86cd799439011",
  nom: "Noutbuk Pro",
  narx: 5000000,
  kategoriya: "elektronika",
  rasmlar: [
    "rasm1.jpg",
    "rasm2.jpg"
  ],
  olchamlar: {
    og_irlik: "2.1 kg",
    kengligi: "30 cm",
    balandligi: "2 cm"
  },
  stokda: true,
  reyting: 4.7
};

console.log(JSON.stringify(mahsulot, null, 2));

// ====== JAVOB ======
/*
const mahsulot = {
  nom: "Samsung Galaxy",
  narx: 2500000,
  kategoriya: "telefon",
  rasmlar: ["old.jpg", "yon.jpg"],
  olchamlar: { uzunligi: "16.3 cm", diagonali: "6.5 dyuym" },
  stokda: true
};
*/`,
    },
    quiz: [
      {
        question: 'MongoDB da "Collection" nima?',
        options: [
          'Bitta yozuv (hujjat)',
          'SQL dagi jadval o\'rniga — bir turdagi hujjatlar to\'plami',
          'Ma\'lumotlar bazasi nomi',
          'Hujjat maydoni',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'mongodb-02',
    title: 'Mongoose — Node.js bilan ulashish',
    description: 'Mongoose — MongoDB uchun Node.js kutubxonasi. Schema va Model yordamida ma\'lumotlarni tartibli saqlash, validatsiya qilish imkonini beradi.',
    code: `// npm install mongoose

const mongoose = require('mongoose');

// === 1. MongoDB ga ulashish ===
async function ulashish() {
  try {
    await mongoose.connect('mongodb://localhost:27017/mening_db');
    // yoki MongoDB Atlas:
    // await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB ga ulashildi!');
  } catch (xato) {
    console.error('Ulanish xatosi:', xato.message);
    process.exit(1);
  }
}

ulashish();

// === 2. Ulashish hodisalari ===
mongoose.connection.on('connected', () => {
  console.log('✅ MongoDB ulashildi');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB xatosi:', err.message);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ MongoDB ulanishi uzildi');
});

// === Ilova yopilganda ulanishni yopish ===
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('MongoDB ulanishi yopildi');
  process.exit(0);
});

// === Express bilan birga ===
const express = require('express');
const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/test')
  .then(() => {
    app.listen(3000, () => console.log('Server va DB tayyor!'));
  })
  .catch(err => console.error(err));`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'mongoose.connect() — MongoDB ga asinxron ulanish. Promise qaytaradi, await bilan kutiladi.' },
      { line: 9, text: 'MongoDB Atlas — bulut MongoDB. process.env.MONGODB_URI — .env faylidagi connection string.' },
      { line: 20, text: 'connection.on("connected") — ulashilganda. Monitoring va debugging uchun foydali.' },
      { line: 42, text: 'Avval DB ga ulashib, keyin server ishga tushirish — bu to\'g\'ri tartib.' },
    ],
    tryIt: {
      task: 'Mongoose bilan ulashish kodini yozing. Ulashilsa "Baza tayyor!" chiqaring, xato bo\'lsa chiqaring.',
      starterCode: `const mongoose = require('mongoose');

async function ulashish() {
  try {
    await mongoose.connect('mongodb://localhost:27017/test_db');
    console.log('Baza tayyor!');
  } catch (xato) {
    console.error('Ulanish xatosi:', xato.message);
    process.exit(1);
  }
}

ulashish();

// ====== JAVOB ======
/*
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mening_db')
  .then(() => console.log('Baza tayyor!'))
  .catch(err => {
    console.error('Xato:', err.message);
    process.exit(1);
  });
*/`,
    },
    quiz: [
      {
        question: 'mongoose.connect() nima qaytaradi?',
        options: ['Connection obyektini', 'Promise ni', 'Callback ni', 'null'],
        answer: 1,
      },
    ],
  },

  {
    id: 'mongodb-03',
    title: 'Schema va Model',
    description: 'Schema — hujjat qanday ko\'rinishda bo\'lishini belgilaydi (maydonlar, turlari, validatsiya). Model — Schema asosida yaratilgan sinf, u bilan CRUD amallari bajariladi.',
    code: `const mongoose = require('mongoose');

// === Schema — hujjat strukturasini belgilash ===
const FoydalanuvchiSchema = new mongoose.Schema(
  {
    ism: {
      type: String,
      required: [true, 'Ism kiritilishi shart'],
      trim: true,
      minlength: [2, 'Ism kamida 2 belgi'],
      maxlength: [50, 'Ism ko\'pi bilan 50 belgi'],
    },
    email: {
      type: String,
      required: true,
      unique: true,         // Email takrorlanmasin
      lowercase: true,
      match: [/\\S+@\\S+\\.\\S+/, 'Email formati noto\'g\'ri'],
    },
    yosh: {
      type: Number,
      min: [1, 'Yosh 1 dan katta bo\'lsin'],
      max: [120, 'Yosh 120 dan kichik bo\'lsin'],
    },
    rol: {
      type: String,
      enum: ['foydalanuvchi', 'admin', 'moderator'],
      default: 'foydalanuvchi',
    },
    faol: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,  // createdAt va updatedAt avtomatik qo'shiladi
  }
);

// === Virtual maydon (DBda saqlanmaydi) ===
FoydalanuvchiSchema.virtual('tolaIsm').get(function () {
  return \`\${this.ism} (id: \${this._id})\`;
});

// === Model — Schema dan yaratiladi ===
const Foydalanuvchi = mongoose.model('Foydalanuvchi', FoydalanuvchiSchema);
// MongoDB da 'foydalanuvchis' collection yaratadi (kichik harf + s)

module.exports = Foydalanuvchi;`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'required: [true, "xabar"] — maydon majburiy. Xabar validatsiya xatosi bo\'lsa chiqadi.' },
      { line: 15, text: 'unique: true — bu maydon takrorlanmasligini ta\'minlaydi. Email uchun kerak.' },
      { line: 25, text: 'enum — faqat ko\'rsatilgan qiymatlar mumkin. Boshqa qiymat berilsa validatsiya xatosi.' },
      { line: 34, text: 'timestamps: true — createdAt va updatedAt ni avtomatik qo\'shadi. Amalda har doim kerak.' },
      { line: 43, text: 'mongoose.model("Ism", schema) — Model yaratadi. "Foydalanuvchi" → collection "foydalanuvchis".' },
    ],
    tryIt: {
      task: 'Mahsulot schemasi yarating: nom (required, 2-100 belgi), narx (required, musbat), kategoriya (enum), stokda (boolean).',
      starterCode: `const mongoose = require('mongoose');

const MahsulotSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: [true, 'Nom majburiy'],
      trim: true,
      minlength: [2, 'Kamida 2 belgi'],
      maxlength: [100, 'Ko\'pi bilan 100 belgi'],
    },
    narx: {
      type: Number,
      required: [true, 'Narx majburiy'],
      min: [0, 'Narx musbat bo\'lsin'],
    },
    kategoriya: {
      type: String,
      enum: ['elektronika', 'kiyim', 'oziq-ovqat', 'boshqa'],
      default: 'boshqa',
    },
    stokda: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Mahsulot = mongoose.model('Mahsulot', MahsulotSchema);
module.exports = Mahsulot;

// ====== JAVOB ======
/*
// Yuqoridagi kod to'g'ri!
// mongoose.model('Mahsulot', ...) → MongoDB da 'mahsulots' collection yaratadi
// timestamps: true → createdAt, updatedAt avtomatik
*/`,
    },
    quiz: [
      {
        question: 'mongoose.Schema da timestamps: true nima qiladi?',
        options: [
          'Hujjat yaratilgan vaqtni qo\'lda qo\'shish kerak',
          'createdAt va updatedAt maydonlarini avtomatik qo\'shadi',
          'Vaqt belgilarini o\'chiradi',
          'Faqat updatedAt qo\'shadi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'mongodb-04',
    title: 'CREATE — Ma\'lumot qo\'shish',
    description: 'Yangi hujjat yaratish: Model.create() yoki new Model() + .save(). CRUD ning "C" qismi. Express POST endpointi bilan birgalikda ishlatiladi.',
    code: `const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

// Schema va Model
const FoydalanuvchiSchema = new mongoose.Schema({
  ism: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  yosh: Number,
}, { timestamps: true });

const Foydalanuvchi = mongoose.model('Foydalanuvchi', FoydalanuvchiSchema);

// === Bitta hujjat yaratish ===
app.post('/users', async (req, res) => {
  try {
    const { ism, email, yosh } = req.body;

    // === Usul 1: Model.create() ===
    const yangiUser = await Foydalanuvchi.create({ ism, email, yosh });

    // === Usul 2: new Model() + .save() ===
    // const yangiUser = new Foydalanuvchi({ ism, email, yosh });
    // await yangiUser.save();

    res.status(201).json({
      muvaffaqiyat: true,
      natija: yangiUser,
    });

  } catch (xato) {
    // Dublikat email (unique constraint)
    if (xato.code === 11000) {
      return res.status(409).json({ xato: 'Bu email allaqachon ro\'yxatdan o\'tgan' });
    }
    // Validatsiya xatosi
    if (xato.name === 'ValidationError') {
      return res.status(400).json({ xato: xato.message });
    }
    res.status(500).json({ xato: 'Server xatosi' });
  }
});

// === Ko'p hujjat yaratish ===
app.post('/users/bulk', async (req, res) => {
  try {
    const users = await Foydalanuvchi.insertMany(req.body.users);
    res.status(201).json({ yaratildi: users.length, natija: users });
  } catch (xato) {
    res.status(400).json({ xato: xato.message });
  }
});

mongoose.connect('mongodb://localhost:27017/test')
  .then(() => app.listen(3000));`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 20, text: 'Model.create({...}) — eng oddiy usul. Hujjat yaratadi va DBga saqlaydi. Promise qaytaradi.' },
      { line: 34, text: 'xato.code === 11000 — MongoDB dublikat kalit xatosi (unique constraint buzildi).' },
      { line: 37, text: 'xato.name === "ValidationError" — Mongoose validatsiya xatosi (required, min, max va boshqalar).' },
      { line: 44, text: 'insertMany() — bir vaqtda ko\'p hujjat qo\'shish. Bitta so\'rovda DB ga yuboriladi — tezroq.' },
    ],
    tryIt: {
      task: 'POST /mahsulotlar da yangi mahsulot yarating. Dublikat nom uchun 409, validatsiya xatosi uchun 400 qaytaring.',
      starterCode: `const mongoose = require('mongoose');
const express = require('express');
const app = express();
app.use(express.json());

const MahsulotSchema = new mongoose.Schema({
  nom: { type: String, required: true, unique: true },
  narx: { type: Number, required: true, min: 0 },
  kategoriya: { type: String, default: 'boshqa' },
}, { timestamps: true });

const Mahsulot = mongoose.model('Mahsulot', MahsulotSchema);

app.post('/mahsulotlar', async (req, res) => {
  try {
    const yangi = await Mahsulot.create(req.body);
    res.status(201).json({ muvaffaqiyat: true, natija: yangi });
  } catch (xato) {
    if (xato.code === 11000) {
      return res.status(409).json({ xato: 'Bu nom allaqachon mavjud' });
    }
    if (xato.name === 'ValidationError') {
      return res.status(400).json({ xato: xato.message });
    }
    res.status(500).json({ xato: 'Server xatosi' });
  }
});

mongoose.connect('mongodb://localhost:27017/test')
  .then(() => app.listen(3000, () => console.log('Tayyor!')));

// ====== JAVOB ======
/*
// POST /mahsulotlar { "nom": "Noutbuk", "narx": 5000000 }
// → 201: { natija: { _id: "...", nom: "Noutbuk", narx: 5000000, ... } }
// POST /mahsulotlar { "nom": "Noutbuk" } (ikkinchi marta)
// → 409: Bu nom allaqachon mavjud
*/`,
    },
    quiz: [
      {
        question: 'MongoDB da duplicate key xatosining kodi qanday?',
        options: ['404', '11000', '400', '500'],
        answer: 1,
      },
    ],
  },

  {
    id: 'mongodb-05',
    title: 'READ — Ma\'lumot o\'qish',
    description: 'Ma\'lumotlarni o\'qish: find(), findById(), findOne(). Shart (filter), projection (maydon tanlash), sort (saralash), limit (cheklash) bilan ishlash.',
    code: `const express = require('express');
const Mahsulot = require('./models/Mahsulot'); // Model import
const app = express();

// === 1. Barcha hujjatlar ===
app.get('/mahsulotlar', async (req, res) => {
  try {
    const { kategoriya, sort, limit = 10, page = 1 } = req.query;

    // Filter ob'ekti
    const filter = {};
    if (kategoriya) filter.kategoriya = kategoriya;

    // Query qurish
    const mahsulotlar = await Mahsulot
      .find(filter)                          // Filter
      .select('nom narx kategoriya -_id')    // Faqat bu maydonlar (-_id = _id kerak emas)
      .sort(sort ? { [sort]: 1 } : { createdAt: -1 }) // Saralash
      .limit(parseInt(limit))                // Sonini cheklash
      .skip((parseInt(page) - 1) * parseInt(limit));  // Skip (pagination)

    const jami = await Mahsulot.countDocuments(filter);

    res.json({ jami, sahifa: parseInt(page), natija: mahsulotlar });
  } catch (err) {
    res.status(500).json({ xato: err.message });
  }
});

// === 2. ID bo'yicha bitta hujjat ===
app.get('/mahsulotlar/:id', async (req, res) => {
  try {
    const mahsulot = await Mahsulot.findById(req.params.id);

    if (!mahsulot) {
      return res.status(404).json({ xato: 'Mahsulot topilmadi' });
    }

    res.json(mahsulot);
  } catch (err) {
    // Noto'g'ri ID format
    if (err.name === 'CastError') {
      return res.status(400).json({ xato: 'ID formati noto\'g\'ri' });
    }
    res.status(500).json({ xato: err.message });
  }
});

// === 3. Birinchi mos keladigan hujjat ===
app.get('/mahsulot/birinchi', async (req, res) => {
  const mahsulot = await Mahsulot.findOne({ stokda: true });
  res.json(mahsulot);
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 14, text: 'Model.find(filter) — filterlarga mos hujjatlarni qaytaradi. {} = barcha hujjatlar.' },
      { line: 16, text: '.select("nom narx -_id") — faqat nom va narx maydonlari. -_id = _id ni olib tashlash.' },
      { line: 17, text: '.sort({ createdAt: -1 }) — createdAt bo\'yicha teskari tartib (yangilari birinchi). 1=o\'sish, -1=kamayish.' },
      { line: 22, text: 'countDocuments(filter) — mos keladigan hujjatlar soni. Pagination uchun kerak.' },
      { line: 30, text: 'findById(id) — _id bo\'yicha bitta hujjat. Topilmasa null qaytaradi.' },
      { line: 37, text: 'CastError — ID formati noto\'g\'ri (masalan "abc" berildi, ObjectId kerak). 400 qaytariladi.' },
    ],
    tryIt: {
      task: 'GET /users va GET /users/:id yarating. Mongoose find() va findById() ishlatishing. ?rol=admin filtri qo\'shing.',
      starterCode: `const express = require('express');
const mongoose = require('mongoose');
const app = express();

const UserSchema = new mongoose.Schema({
  ism: String,
  email: String,
  rol: { type: String, default: 'foydalanuvchi' },
});
const User = mongoose.model('User', UserSchema);

// GET /users?rol=admin
app.get('/users', async (req, res) => {
  try {
    const { rol } = req.query;
    const filter = rol ? { rol } : {};
    const users = await User.find(filter).sort({ ism: 1 });
    res.json({ jami: users.length, natija: users });
  } catch (err) {
    res.status(500).json({ xato: err.message });
  }
});

// GET /users/:id
app.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ xato: 'Topilmadi' });
    res.json(user);
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ xato: 'ID noto\'g\'ri' });
    res.status(500).json({ xato: err.message });
  }
});

mongoose.connect('mongodb://localhost:27017/test')
  .then(() => app.listen(3000));

// ====== JAVOB ======
/*
// GET /users?rol=admin → rol='admin' foydalanuvchilar
// GET /users/507f1f77bcf86cd799439011 → bitta user
// GET /users/abc → 400 ID noto'g'ri
*/`,
    },
    quiz: [
      {
        question: 'Model.find({}) nima qaytaradi?',
        options: [
          'Bitta hujjat',
          'Barcha hujjatlar massivi',
          'Hujjatlar soni',
          'null',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'mongodb-06',
    title: 'UPDATE — Ma\'lumot yangilash',
    description: 'findByIdAndUpdate() — ID bo\'yicha topib yangilash. updateMany() — bir nechta hujjatni yangilash. $set, $inc, $push — MongoDB yangilash operatorlari.',
    code: `const express = require('express');
const Foydalanuvchi = require('./models/Foydalanuvchi');
const app = express();
app.use(express.json());

// === 1. findByIdAndUpdate — ID bo'yicha yangilash ===
app.put('/users/:id', async (req, res) => {
  try {
    const yangilangan = await Foydalanuvchi.findByIdAndUpdate(
      req.params.id,      // qaysi hujjatni
      { $set: req.body }, // nima o'zgarsin
      {
        new: true,         // yangilangandan keyin hujjatni qaytarsin
        runValidators: true, // Schema validatsiya ishlayversin
      }
    );

    if (!yangilangan) {
      return res.status(404).json({ xato: 'Topilmadi' });
    }

    res.json({ muvaffaqiyat: true, natija: yangilangan });
  } catch (err) {
    res.status(400).json({ xato: err.message });
  }
});

// === 2. $set — faqat ko'rsatilgan maydonlarni yangilash ===
app.patch('/users/:id/yosh', async (req, res) => {
  const user = await Foydalanuvchi.findByIdAndUpdate(
    req.params.id,
    { $set: { yosh: req.body.yosh } },
    { new: true }
  );
  res.json(user);
});

// === 3. $inc — raqamni oshirish/kamaytirish ===
app.patch('/mahsulotlar/:id/korishlar', async (req, res) => {
  const mahsulot = await Mahsulot.findByIdAndUpdate(
    req.params.id,
    { $inc: { korishlar: 1 } },  // korishlar ni 1 ga oshirish
    { new: true }
  );
  res.json(mahsulot);
});

// === 4. $push — massivga element qo'shish ===
app.patch('/users/:id/qiziqish', async (req, res) => {
  const user = await Foydalanuvchi.findByIdAndUpdate(
    req.params.id,
    { $push: { qiziqishlar: req.body.qiziqish } },
    { new: true }
  );
  res.json(user);
});

// === 5. updateMany — ko'p hujjatni yangilash ===
app.patch('/users/bulk/faollashtir', async (req, res) => {
  const natija = await Foydalanuvchi.updateMany(
    { faol: false },          // filter: faol emas larni
    { $set: { faol: true } }  // faol = true qilib o'rnatish
  );
  res.json({ yangilandi: natija.modifiedCount });
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 9, text: 'findByIdAndUpdate(id, update, options) — topib yangilaydi. 3 ta argument.' },
      { line: 12, text: 'new: true — yangilangandan keyin hujjatni qaytaradi. Olmasa eski hujjatni qaytaradi.' },
      { line: 13, text: 'runValidators: true — yangilashda ham Schema validatsiya ishlaydi. Muhim!' },
      { line: 43, text: '$inc: { maydon: 1 } — raqamni 1 ga oshiradi. -1 bilan kamaytirish. Like, ko\'rish soni uchun.' },
      { line: 50, text: '$push: { massiv: qiymat } — massivga yangi element qo\'shadi. $addToSet — takrorlanmasdan qo\'shadi.' },
    ],
    tryIt: {
      task: 'PUT /users/:id da foydalanuvchi ism va yoshini yangilang. new: true va runValidators: true ishlating.',
      starterCode: `const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

const UserSchema = new mongoose.Schema({
  ism: { type: String, required: true },
  yosh: { type: Number, min: 1, max: 120 },
  email: String,
});
const User = mongoose.model('User', UserSchema);

app.put('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!user) return res.status(404).json({ xato: 'Topilmadi' });
    res.json({ muvaffaqiyat: true, natija: user });
  } catch (err) {
    res.status(400).json({ xato: err.message });
  }
});

mongoose.connect('mongodb://localhost:27017/test')
  .then(() => app.listen(3000));

// ====== JAVOB ======
/*
// PUT /users/507f... { "ism": "Yangi Ali", "yosh": 26 }
// → { muvaffaqiyat: true, natija: { _id: "507f...", ism: "Yangi Ali", yosh: 26 } }
// PUT /users/507f... { "yosh": 200 }
// → 400: Validatsiya xatosi (max 120)
*/`,
    },
    quiz: [
      {
        question: 'findByIdAndUpdate da new: true nima qiladi?',
        options: [
          'Yangi hujjat yaratadi',
          'Yangilangandan keyin yangi (o\'zgargan) hujjatni qaytaradi',
          'Hujjatni o\'chiradi',
          'Validatsiyani o\'tkazib yuboradi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'mongodb-07',
    title: 'DELETE — Ma\'lumot o\'chirish',
    description: 'findByIdAndDelete() — ID bo\'yicha topib o\'chirish. deleteMany() — ko\'pini o\'chirish. Amalda soft delete (ochirilgan: true) ko\'proq ishlatiladi.',
    code: `const express = require('express');
const Foydalanuvchi = require('./models/Foydalanuvchi');
const app = express();
app.use(express.json());

// === 1. findByIdAndDelete — bitta o'chirish ===
app.delete('/users/:id', async (req, res) => {
  try {
    const ochirilgan = await Foydalanuvchi.findByIdAndDelete(req.params.id);

    if (!ochirilgan) {
      return res.status(404).json({ xato: 'Foydalanuvchi topilmadi' });
    }

    res.status(200).json({
      xabar: 'Muvaffaqiyatli o\'chirildi',
      ochirilgan: { id: ochirilgan._id, ism: ochirilgan.ism },
    });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ xato: 'ID noto\'g\'ri' });
    res.status(500).json({ xato: err.message });
  }
});

// === 2. Soft Delete — o'chirildi deb belgilash ===
// (Amalda ko'proq ishlatiladigan usul)
app.delete('/users/:id/soft', async (req, res) => {
  try {
    const user = await Foydalanuvchi.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          faol: false,
          ochirilganVaqt: new Date(),
        },
      },
      { new: true }
    );

    if (!user) return res.status(404).json({ xato: 'Topilmadi' });
    res.json({ xabar: 'Softly o\'chirildi', id: user._id });
  } catch (err) {
    res.status(500).json({ xato: err.message });
  }
});

// === 3. deleteMany — bir nechta o'chirish ===
app.delete('/users/bulk', async (req, res) => {
  try {
    const { ids } = req.body;  // ["id1", "id2", "id3"]
    const natija = await Foydalanuvchi.deleteMany({
      _id: { $in: ids },
    });
    res.json({ ochirildi: natija.deletedCount });
  } catch (err) {
    res.status(500).json({ xato: err.message });
  }
});

// === 4. Ko'pini shartga asosan o'chirish ===
app.delete('/users/eski', async (req, res) => {
  const bir_yil_oldin = new Date();
  bir_yil_oldin.setFullYear(bir_yil_oldin.getFullYear() - 1);

  const natija = await Foydalanuvchi.deleteMany({
    faol: false,
    createdAt: { $lt: bir_yil_oldin },
  });
  res.json({ ochirildi: natija.deletedCount });
});

app.listen(3000);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 8, text: 'findByIdAndDelete(id) — ID bo\'yicha topib o\'chiradi. O\'chirilgan hujjatni qaytaradi.' },
      { line: 26, text: 'Soft delete — o\'chirish emas, faol: false qilish. Tarix, audit trail uchun muhim.' },
      { line: 44, text: 'deleteMany({ _id: { $in: ids } }) — IDs massividagi barcha hujjatlarni o\'chirish.' },
      { line: 56, text: '$lt (less than) — ko\'rsatilgan qiymatdan kichik. $gt=katta, $gte=katta/teng, $lte=kichik/teng.' },
    ],
    tryIt: {
      task: 'DELETE /mahsulotlar/:id — mahsulotni o\'chiring. DELETE /mahsulotlar/eski — stokda: false bo\'lganlarni o\'chiring.',
      starterCode: `const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

const MahsulotSchema = new mongoose.Schema({
  nom: String,
  stokda: { type: Boolean, default: true },
}, { timestamps: true });
const Mahsulot = mongoose.model('Mahsulot', MahsulotSchema);

// DELETE /mahsulotlar/:id
app.delete('/mahsulotlar/:id', async (req, res) => {
  try {
    const ochirilgan = await Mahsulot.findByIdAndDelete(req.params.id);
    if (!ochirilgan) return res.status(404).json({ xato: 'Topilmadi' });
    res.json({ xabar: 'O\'chirildi', id: ochirilgan._id });
  } catch (err) {
    res.status(500).json({ xato: err.message });
  }
});

// DELETE /mahsulotlar/eski — stokda emas larni o'chirish
app.delete('/mahsulotlar/eski', async (req, res) => {
  const natija = await Mahsulot.deleteMany({ stokda: false });
  res.json({ ochirildi: natija.deletedCount });
});

mongoose.connect('mongodb://localhost:27017/test')
  .then(() => app.listen(3000));

// ====== JAVOB ======
/*
// DELETE /mahsulotlar/507f... → 200 { xabar: "O'chirildi" }
// DELETE /mahsulotlar/507f... (ikkinchi marta) → 404
// DELETE /mahsulotlar/eski → { ochirildi: 3 } (stokda: false lar)
*/`,
    },
    quiz: [
      {
        question: 'findByIdAndDelete() nima qaytaradi?',
        options: [
          'true/false',
          'O\'chirilgan hujjatni (agar topilmasa null)',
          'O\'chirilganlar soni',
          'undefined',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'mongodb-08',
    title: 'MongoDB Query Operatorlari',
    description: 'MongoDB filtrlash operatorlari: $gt, $lt, $in, $or, $and, $regex. Murakkab shartlar bilan ma\'lumotlarni topish uchun ishlatiladi.',
    code: `const Mahsulot = require('./models/Mahsulot');

// === Taqqoslash operatorlari ===
// $eq  — teng          narx: { $eq: 500000 }  ← narx: 500000 bilan bir xil
// $ne  — teng emas     narx: { $ne: 0 }
// $gt  — katta         narx: { $gt: 1000000 }
// $gte — katta yoki teng
// $lt  — kichik        narx: { $lt: 5000000 }
// $lte — kichik yoki teng

// 1-5 million orasidagi mahsulotlar
const mahsulotlar = await Mahsulot.find({
  narx: { $gte: 1000000, $lte: 5000000 },
});

// === $in — ro'yxatdagi qiymatlardan biri ===
const telefonVaNoutbuklar = await Mahsulot.find({
  kategoriya: { $in: ['telefon', 'noutbuk'] },
});

// === $or — yoki ===
const qidirish = await Mahsulot.find({
  $or: [
    { nom: { $regex: 'Apple', $options: 'i' } },  // i = case-insensitive
    { brend: 'Apple' },
  ],
});

// === $and — va ===
const arzon_faol = await Mahsulot.find({
  $and: [
    { narx: { $lt: 3000000 } },
    { stokda: true },
    { reyting: { $gte: 4 } },
  ],
});

// === $regex — matn qidirish ===
const phoneMahsulotlar = await Mahsulot.find({
  nom: { $regex: 'phone', $options: 'i' },  // 'i' = katta-kichik farq qilmaydi
});

// === $exists — maydon mavjudligini tekshirish ===
const rasmsizlar = await Mahsulot.find({
  rasm: { $exists: false },  // rasm maydoni yo'q hujjatlar
});

// === Express bilan ===
const express = require('express');
const app = express();

app.get('/mahsulotlar/qidiruv', async (req, res) => {
  const { q, minNarx, maxNarx, kategoriyalar } = req.query;
  const filter = {};

  if (q) filter.nom = { $regex: q, $options: 'i' };
  if (minNarx || maxNarx) {
    filter.narx = {};
    if (minNarx) filter.narx.$gte = parseInt(minNarx);
    if (maxNarx) filter.narx.$lte = parseInt(maxNarx);
  }
  if (kategoriyalar) filter.kategoriya = { $in: kategoriyalar.split(',') };

  const natija = await Mahsulot.find(filter);
  res.json({ jami: natija.length, natija });
});`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 12, text: '{ narx: { $gte: 1000000, $lte: 5000000 } } — narx 1M dan 5M gacha bo\'lgan hujjatlar.' },
      { line: 18, text: '$in: [...] — kategoriya ro\'yxatdagi qiymatlardan biriga teng bo\'lsin.' },
      { line: 24, text: '$regex bilan $options: "i" — katta-kichik harfdan qat\'iy nazar qidirish.' },
      { line: 30, text: '$and — barcha shartlar to\'g\'ri bo\'lishi kerak. Odatda {} ichida bir necha shart yozish ham $and.' },
    ],
    tryIt: {
      task: '$or va $regex bilan ismida "Ali" yoki emaili "@gmail.com" da tugaydigan foydalanuvchilarni toping.',
      starterCode: `const mongoose = require('mongoose');
const User = require('./models/User');

async function qidiruv() {
  // $or bilan
  const users = await User.find({
    $or: [
      { ism: { $regex: 'Ali', $options: 'i' } },
      { email: { $regex: '@gmail\\.com$', $options: 'i' } },
    ],
  });

  console.log('Topilganlar:', users.length);
  users.forEach(u => console.log(u.ism, u.email));
}

// ====== JAVOB ======
/*
// $or — kamida bittasi to'g'ri bo'lsa yetarli
// $regex: 'Ali' → ismda "Ali" bor bo'lsa (Ali, Alisher, va boshqalar)
// $regex: '@gmail\\.com$' → email @gmail.com da tugasa
*/`,
    },
    quiz: [
      {
        question: '$in operatori nima qiladi?',
        options: [
          'Massivga element qo\'shadi',
          'Maydon qiymatini ko\'rsatilgan ro\'yxatdagi qiymatlar bilan solishtiradi',
          'Bir hujjatni boshqasiga kiritadi',
          'Indeks yaratadi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'mongodb-09',
    title: 'Population — Bog\'liq hujjatlar',
    description: 'Population — bir collection dagi hujjatdan boshqa collection ga reference (havola) qilish va ularni birlashtirish. SQL dagi JOIN ga o\'xshash.',
    code: `const mongoose = require('mongoose');

// === Schemas ===
const UserSchema = new mongoose.Schema({
  ism: String,
  email: String,
});

const PostSchema = new mongoose.Schema({
  sarlavha: String,
  mazmun: String,
  muallif: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',      // 'User' collection ga havola
    required: true,
  },
  yorliqlar: [{ type: String }],
  yoqtirishlar: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);
const Post = mongoose.model('Post', PostSchema);

// === Post yaratish (faqat user ID) ===
const post = await Post.create({
  sarlavha: 'MongoDB darsi',
  mazmun: 'Kontent bu yerda...',
  muallif: '507f1f77bcf86cd799439011',  // User ID
});

// === Population — muallifni to'liq olish ===
const postWithUser = await Post
  .findById(post._id)
  .populate('muallif', 'ism email');  // faqat ism va email ni olish

// Natija:
// {
//   _id: "...",
//   sarlavha: "MongoDB darsi",
//   muallif: { _id: "507f...", ism: "Ali", email: "ali@mail.com" }  ← to'liq!
// }

// === Ko'p populate ===
const postToliq = await Post
  .findById(post._id)
  .populate('muallif', 'ism email')       // muallifni populate
  .populate('yoqtirishlar', 'ism');       // yoqtirishlarni populate

// === Express bilan ===
const express = require('express');
const app = express();

app.get('/posts', async (req, res) => {
  const postlar = await Post
    .find()
    .populate('muallif', 'ism email')
    .sort({ createdAt: -1 });
  res.json(postlar);
});`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 12, text: 'muallif: { type: ObjectId, ref: "User" } — User collection ga havola. MongoDB referencial yaxlitlik.' },
      { line: 36, text: '.populate("muallif", "ism email") — muallif ID ni to\'liq User hujjatiga almashtiradi.' },
      { line: 37, text: '"ism email" — faqat bu maydonlarni olish. Barcha maydon kerak bo\'lsa faqat "muallif" yozing.' },
    ],
    tryIt: {
      task: 'Kurs va Talaba schemalarini yarating. Kursda talabalar massivi bo\'lsin (ref). GET /kurslar da populate qiling.',
      starterCode: `const mongoose = require('mongoose');
const express = require('express');
const app = express();

const TalabaSchema = new mongoose.Schema({
  ism: String,
  email: String,
});

const KursSchema = new mongoose.Schema({
  nom: String,
  talabalar: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Talaba' }],
});

const Talaba = mongoose.model('Talaba', TalabaSchema);
const Kurs = mongoose.model('Kurs', KursSchema);

app.get('/kurslar', async (req, res) => {
  const kurslar = await Kurs.find().populate('talabalar', 'ism email');
  res.json(kurslar);
});

mongoose.connect('mongodb://localhost:27017/test')
  .then(() => app.listen(3000));

// ====== JAVOB ======
/*
// GET /kurslar →
// [{ nom: "JavaScript", talabalar: [{ ism: "Ali", email: "..." }, ...] }]
*/`,
    },
    quiz: [
      {
        question: '.populate("muallif") nima qiladi?',
        options: [
          'Yangi maydon qo\'shadi',
          'muallif ID ni to\'liq hujjatga almashtiradi (SQL da JOIN kabi)',
          'Muallifni o\'chiradi',
          'Muallifni massivga qo\'shadi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'mongodb-10',
    title: 'Aggregation — Guruhlab hisoblash',
    description: 'Aggregation — hujjatlarni qayta ishlash: guruhlash, hisoblash, filtrash. $match, $group, $sort, $project bosqichlari bilan murakkab so\'rovlar. SQL dagi GROUP BY ga o\'xshash.',
    code: `const Buyurtma = require('./models/Buyurtma');

// === Aggregation Pipeline ===
// So'rovlar bosqichma-bosqich o'tadi (pipeline = quvur)

// === 1. Kategoriya bo'yicha sotuvlar ===
const kategoriyaStatistika = await Buyurtma.aggregate([
  // Bosqich 1: Filter
  { $match: { holat: 'to\'langan' } },

  // Bosqich 2: Guruhlash
  {
    $group: {
      _id: '$kategoriya',           // Bo'yicha guruhlash
      jami_savdo: { $sum: '$narx' }, // Narxlar yig'indisi
      buyurtmalar_soni: { $sum: 1 }, // Soni
      orta_narx: { $avg: '$narx' },  // O'rtacha
      max_narx: { $max: '$narx' },
      min_narx: { $min: '$narx' },
    },
  },

  // Bosqich 3: Saralash
  { $sort: { jami_savdo: -1 } },

  // Bosqich 4: Faqat kerakli maydonlar
  {
    $project: {
      kategoriya: '$_id',
      jami_savdo: 1,
      buyurtmalar_soni: 1,
      _id: 0,
    },
  },
]);

// Natija: [
//   { kategoriya: 'elektronika', jami_savdo: 15000000, buyurtmalar_soni: 3 },
//   { kategoriya: 'kiyim', jami_savdo: 5000000, buyurtmalar_soni: 8 },
// ]

// === 2. Oylik statistika ===
const oylikStatistika = await Buyurtma.aggregate([
  {
    $group: {
      _id: {
        yil: { $year: '$createdAt' },
        oy: { $month: '$createdAt' },
      },
      jami: { $sum: '$narx' },
      soni: { $sum: 1 },
    },
  },
  { $sort: { '_id.yil': -1, '_id.oy': -1 } },
]);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 8, text: '$match — filterlash. SQL da WHERE kabi. Aggregation boshida ishlatish ma\'lumotlarni kamaytiradi (tezroq).' },
      { line: 11, text: '$group: { _id: "$maydon" } — bo\'yicha guruhlash. _id = guruh kaliti.' },
      { line: 13, text: '$sum, $avg, $max, $min — hisoblash funktsiyalari. $sum: 1 = sonini hisoblash.' },
      { line: 22, text: '$sort: { maydon: -1 } — saralash. 1=o\'sish, -1=kamayish.' },
      { line: 26, text: '$project — qaysi maydonlar chiqsin. 1=chiqarish, 0=o\'tkazib yuborish.' },
    ],
    tryIt: {
      task: 'Mahsulotlar kolleksiyasidan kategoriya bo\'yicha o\'rtacha narxni toping. $match, $group, $sort ishlatning.',
      starterCode: `const mongoose = require('mongoose');
const Mahsulot = require('./models/Mahsulot');

async function kategoriyaOrtalari() {
  const natija = await Mahsulot.aggregate([
    // 1. Faqat stokda bor mahsulotlar
    { $match: { stokda: true } },

    // 2. Kategoriya bo'yicha guruhlash
    {
      $group: {
        _id: '$kategoriya',
        orta_narx: { $avg: '$narx' },
        soni: { $sum: 1 },
        max_narx: { $max: '$narx' },
      },
    },

    // 3. O'rtacha narx bo'yicha saralash (kamayish)
    { $sort: { orta_narx: -1 } },
  ]);

  console.log(natija);
}

kategoriyaOrtalari();

// ====== JAVOB ======
/*
// Natija:
// [
//   { _id: 'elektronika', orta_narx: 8500000, soni: 5, max_narx: 25000000 },
//   { _id: 'kiyim', orta_narx: 350000, soni: 12, max_narx: 2000000 },
// ]
*/`,
    },
    quiz: [
      {
        question: 'Aggregation da $group da { $sum: 1 } nima qiladi?',
        options: [
          '1 ta hujjat yaratadi',
          'Har bir hujjat uchun 1 qo\'shadi — soni hisoblaydi',
          'Narxlarni yig\'adi',
          'Hujjatlarni 1 ta qilib birlashtiradi',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'mongodb-11',
    title: 'Indexes — Indekslar',
    description: 'Indeks — katta kolleksiyadagi qidiruvni tezlashtiradi. Kitob indeksiga o\'xshash. Tez-tez filtrlash va saralash uchun ishlatiladigan maydonlarga indeks qo\'yiladi.',
    code: `const mongoose = require('mongoose');

// === Schema da indeks qo'shish ===
const MahsulotSchema = new mongoose.Schema({
  nom: {
    type: String,
    index: true,              // Oddiy indeks
  },
  email: {
    type: String,
    unique: true,             // Noyob indeks (unique: true avtomatik indeks qo'shadi)
  },
  narx: Number,
  kategoriya: String,
  createdAt: Date,
});

// === Compound Index — bir nechta maydon ===
MahsulotSchema.index({ kategoriya: 1, narx: -1 });
// kategoriya + narx bo'yicha birgalikda filtrlash tez bo'ladi

// === Text Index — matn qidirish uchun ===
MahsulotSchema.index({ nom: 'text', tavsif: 'text' });

// === TTL Index — vaqt o'tgach avtomatik o'chirish ===
const SessionSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  token: String,
  createdAt: { type: Date, default: Date.now },
});
SessionSchema.index({ createdAt: 1 }, { expireAfterSeconds: 86400 }); // 24 soat

// === Indekslarni ko'rish (MongoDB Shell) ===
// db.mahsulots.getIndexes()

// === Explain — so'rov tezligini tekshirish ===
// Tez: { totalDocsExamined: 1, executionTimeMillis: 0 }
// Sekin: { totalDocsExamined: 100000, executionTimeMillis: 500 }

// === Express: $text qidirish ===
const express = require('express');
const Mahsulot = mongoose.model('Mahsulot', MahsulotSchema);
const app = express();

app.get('/qidiruv', async (req, res) => {
  const natija = await Mahsulot.find({
    $text: { $search: req.query.q }  // Text index ishlatadi
  }).select({ score: { $meta: 'textScore' } })
    .sort({ score: { $meta: 'textScore' } });  // Relevance bo'yicha

  res.json(natija);
});`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 7, text: 'index: true — bu maydon bo\'yicha qidiruv tezlashadi. unique: true ham avtomatik indeks yaratadi.' },
      { line: 18, text: 'Compound Index — { kat: 1, narx: -1 }. find({kategoriya: ..., narx: ...}) tez ishlaydi.' },
      { line: 22, text: 'Text Index — $text: { $search: "..." } bilan matn qidirish imkonini beradi. Ko\'p maydon bo\'lishi mumkin.' },
      { line: 26, text: 'TTL Index — expireAfterSeconds. Session, OTP, vaqtinchalik tokenlar uchun. Avtomatik o\'chiradi.' },
    ],
    tryIt: {
      task: 'Schema ga email uchun unique indeks, nom+kategoriya uchun compound indeks qo\'shing.',
      starterCode: `const mongoose = require('mongoose');

const MahsulotSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, unique: true },  // unique = indeks avtomatik
  kategoriya: String,
  narx: Number,
});

// Compound indeks: kategoriya + narx
MahsulotSchema.index({ kategoriya: 1, narx: -1 });

// Text indeks: nom va tavsif bo'yicha qidiruv
MahsulotSchema.index({ nom: 'text' });

const Mahsulot = mongoose.model('Mahsulot', MahsulotSchema);

// ====== JAVOB ======
/*
// unique: true → email takrorlanmaydi + indeks yaratiladi
// .index({ kategoriya: 1, narx: -1 }) → kategoriya filtri + narx saralash tez
// .index({ nom: 'text' }) → $text: { $search: "..." } bilan qidirish
*/`,
    },
    quiz: [
      {
        question: 'Indeks nima uchun ishlatiladi?',
        options: [
          'Ma\'lumotlarni shifrlash uchun',
          'Katta kolleksiyadagi qidiruvni tezlashtirish uchun',
          'Hujjatlarni o\'chirish uchun',
          'Schema ni validatsiya qilish uchun',
        ],
        answer: 1,
      },
    ],
  },

  {
    id: 'mongodb-12',
    title: 'To\'liq Express + MongoDB CRUD API',
    description: 'Barcha o\'rganilganlarni birlashtirgan to\'liq loyiha namunasi: Express + Mongoose + CRUD + Pagination + Filtering + Error handling.',
    code: `// === models/Mahsulot.js ===
const mongoose = require('mongoose');

const MahsulotSchema = new mongoose.Schema({
  nom: { type: String, required: true, trim: true },
  narx: { type: Number, required: true, min: 0 },
  kategoriya: { type: String, enum: ['elektronika', 'kiyim', 'boshqa'], default: 'boshqa' },
  stokda: { type: Boolean, default: true },
  reyting: { type: Number, min: 0, max: 5, default: 0 },
}, { timestamps: true });

MahsulotSchema.index({ nom: 'text' });
MahsulotSchema.index({ kategoriya: 1, narx: 1 });

module.exports = mongoose.model('Mahsulot', MahsulotSchema);

// ===================================
// === routes/mahsulotlar.js ===
const express = require('express');
const router = express.Router();
const Mahsulot = require('../models/Mahsulot');

// GET /mahsulotlar?q=&kategoriya=&minNarx=&maxNarx=&page=&limit=
router.get('/', async (req, res) => {
  try {
    const { q, kategoriya, minNarx, maxNarx, page = 1, limit = 10, sort = 'createdAt' } = req.query;
    const filter = {};

    if (q) filter.$text = { $search: q };
    if (kategoriya) filter.kategoriya = kategoriya;
    if (minNarx || maxNarx) {
      filter.narx = {};
      if (minNarx) filter.narx.$gte = parseInt(minNarx);
      if (maxNarx) filter.narx.$lte = parseInt(maxNarx);
    }

    const p = parseInt(page), l = parseInt(limit);
    const skip = (p - 1) * l;
    const jami = await Mahsulot.countDocuments(filter);

    const natija = await Mahsulot.find(filter).sort({ [sort]: -1 }).skip(skip).limit(l);

    res.json({
      muvaffaqiyat: true,
      sahifa: p, limit: l, jami,
      jami_sahifalar: Math.ceil(jami / l),
      natija,
    });
  } catch (err) { res.status(500).json({ xato: err.message }); }
});

// POST, PUT, DELETE route lar ham bor (yuqorida o'rganildi)
router.post('/', async (req, res) => {
  try {
    const yangi = await Mahsulot.create(req.body);
    res.status(201).json({ muvaffaqiyat: true, natija: yangi });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ xato: 'Takrorlangan' });
    if (err.name === 'ValidationError') return res.status(400).json({ xato: err.message });
    res.status(500).json({ xato: err.message });
  }
});

module.exports = router;`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: 'Schema — barcha maydonlar, validatsiya, indekslar. Modelni ishlatishdan oldin bir marta aniqlanadi.' },
      { line: 25, text: 'Barcha query parametrlar destructuringda. Default qiymatlar bilan (page=1, limit=10).' },
      { line: 29, text: '$text qidirish — matn indeksi orqali tez qidiruv. Avval MahsulotSchema.index({nom: "text"}) kerak.' },
      { line: 43, text: 'countDocuments(filter) — filtrdan keyin mos kelgan hujjatlar soni. Pagination uchun.' },
    ],
    tryIt: {
      task: 'To\'liq users API yozing: Schema (ism, email, rol), GET (filter + pagination), POST (validatsiya + 201), DELETE (:id).',
      starterCode: `const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

// Schema
const UserSchema = new mongoose.Schema({
  ism: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  rol: { type: String, enum: ['admin', 'user'], default: 'user' },
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);

// GET /users?rol=admin&page=1&limit=5
app.get('/users', async (req, res) => {
  const { rol, page = 1, limit = 5 } = req.query;
  const filter = rol ? { rol } : {};
  const jami = await User.countDocuments(filter);
  const natija = await User.find(filter)
    .skip((parseInt(page)-1) * parseInt(limit))
    .limit(parseInt(limit));
  res.json({ jami, sahifa: parseInt(page), natija });
});

// POST /users
app.post('/users', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ xato: 'Email band' });
    res.status(400).json({ xato: err.message });
  }
});

// DELETE /users/:id
app.delete('/users/:id', async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ xato: 'Topilmadi' });
  res.status(204).send();
});

mongoose.connect('mongodb://localhost:27017/test')
  .then(() => app.listen(3000, () => console.log('To\'liq CRUD API tayyor!')));`,
    },
    quiz: [
      {
        question: 'Express + MongoDB to\'liq loyihada qaysi tartib to\'g\'ri?',
        options: [
          'Server → DB → Router → Schema',
          'Schema/Model → Router → Express app → DB → app.listen',
          'app.listen → mongoose.connect → routes',
          'Tartibi muhim emas',
        ],
        answer: 1,
      },
    ],
  },
];

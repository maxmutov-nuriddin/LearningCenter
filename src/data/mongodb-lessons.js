export const mongodbLessons = [
  {
    id: 'mongodb-01',
    title: 'Что такое MongoDB и NoSQL',
    description: 'MongoDB — документо-ориентированная NoSQL база данных. Данные хранятся в гибких JSON-подобных документах вместо строгих таблиц.',
    code: `// SQL (реляционная БД) vs MongoDB (NoSQL)

// === SQL — строгая схема, таблицы, JOIN ===
// Таблица users:
// | id | name  | email          |
// |----|-------|----------------|
// | 1  | Алекс | alex@mail.com  |
//
// Таблица posts:
// | id | user_id | title        |
// |----|---------|--------------|
// | 1  | 1       | Первый пост  |
// SELECT * FROM posts JOIN users ON posts.user_id = users.id

// === MongoDB — гибкие документы, нет JOIN ===
// Коллекция users (как таблица, но без схемы):
const mongoUser = {
  _id: ObjectId("507f1f77bcf86cd799439011"),
  name: "Алекс",
  email: "alex@mail.com",
  age: 25,
  tags: ["developer", "nodejs"],  // Массивы в документе
  address: {                       // Вложенный объект
    city: "Москва",
    zip: "101000"
  },
  posts: [                         // Можно хранить посты прямо здесь
    { title: "Первый пост", date: new Date() }
  ]
};

// Когда выбрать MongoDB:
// ✓ Гибкая/меняющаяся структура данных
// ✓ Горизонтальное масштабирование
// ✓ Документы со вложенными данными`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 17, text: '_id — уникальный идентификатор документа. MongoDB создаёт его автоматически (ObjectId)' },
      { line: 20, text: 'В MongoDB документ может содержать массивы и вложенные объекты — нет нужды в JOIN' },
      { line: 25, text: 'Вложенные данные (embedded documents) — ключевая особенность MongoDB. Данные хранятся вместе' },
    ],
    tryIt: {
      starterCode: `// Опишите документ MongoDB для интернет-магазина
// Создайте объект product с полями:
// - name (строка)
// - price (число)
// - categories (массив строк)
// - specs (вложенный объект с характеристиками)
// - inStock (булево)

const product = {
  // Заполните документ
};

console.log(JSON.stringify(product, null, 2));`,
      task: 'Создайте объект product с вложенными данными: categories как массив и specs как вложенный объект',
    },
    quiz: [
      {
        question: 'Как в MongoDB называется аналог таблицы в SQL?',
        options: ['Table', 'Sheet', 'Collection', 'Database'],
        answer: 2,
      },
      {
        question: 'В каком формате хранятся данные в MongoDB?',
        options: ['XML', 'CSV', 'BSON (Binary JSON)', 'Plain text'],
        answer: 2,
      },
    ],
  },
  {
    id: 'mongodb-02',
    title: 'MongoDB Atlas — облачная БД',
    description: 'MongoDB Atlas — облачный сервис для хостинга MongoDB. Предоставляет бесплатный кластер для разработки и удобный веб-интерфейс.',
    code: `// Шаги для подключения к MongoDB Atlas:

// 1. Регистрация на mongodb.com/atlas
// 2. Создание бесплатного кластера (M0 Free Tier)
// 3. Создание пользователя БД (Database Access)
// 4. Добавление IP в белый список (Network Access → 0.0.0.0/0 для разработки)
// 5. Получение строки подключения (Connect → Connect your application)

// Строка подключения (Connection String):
// mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/<dbname>?retryWrites=true&w=majority

// .env файл:
// MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.abcde.mongodb.net/myapp

// Подключение через Mongoose
const mongoose = require('mongoose');

async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(\`MongoDB подключена: \${conn.connection.host}\`);
  } catch (error) {
    console.error('Ошибка подключения:', error.message);
    process.exit(1); // Завершаем приложение при ошибке БД
  }
}

// Обработка разрыва соединения
mongoose.connection.on('disconnected', () => {
  console.log('MongoDB отключена');
});

module.exports = connectDB;`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 10, text: 'Connection string содержит credentials — храните в .env файле, никогда в коде!' },
      { line: 19, text: 'mongoose.connect() возвращает промис. Используйте await в async функции' },
      { line: 24, text: 'process.exit(1) при ошибке подключения — без БД приложение не может работать корректно' },
    ],
    tryIt: {
      starterCode: `const mongoose = require('mongoose');
require('dotenv').config();

// Напишите функцию connectDB:
// - подключается к process.env.MONGODB_URI
// - при успехе выводит "MongoDB подключена"
// - при ошибке выводит сообщение и вызывает process.exit(1)

async function connectDB() {
  // Ваш код
}

connectDB();`,
      task: 'Реализуйте функцию connectDB с подключением через mongoose и обработкой ошибки через process.exit(1)',
    },
    quiz: [
      {
        question: 'Где нужно хранить строку подключения MongoDB Atlas?',
        options: ['Прямо в коде', 'В .env файле, не попадающем в git', 'В package.json', 'В README файле'],
        answer: 1,
      },
    ],
  },
  {
    id: 'mongodb-03',
    title: 'Mongoose — установка и подключение',
    description: 'Mongoose — ODM (Object Document Mapper) библиотека для MongoDB. Добавляет схемы, валидацию и удобный API для работы с данными.',
    code: `// Установка: npm install mongoose

const mongoose = require('mongoose');

// Подключение к локальной MongoDB
mongoose.connect('mongodb://localhost:27017/myapp')
  .then(() => console.log('Подключено к MongoDB'))
  .catch(err => console.error('Ошибка:', err));

// Прослушивание событий соединения
mongoose.connection.on('connected', () => console.log('Mongoose подключён'));
mongoose.connection.on('error', (err) => console.log('Ошибка Mongoose:', err));
mongoose.connection.on('disconnected', () => console.log('Mongoose отключён'));

// Корректное закрытие при завершении приложения
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('Соединение с MongoDB закрыто');
  process.exit(0);
});

// Настройки Mongoose
mongoose.set('debug', true); // Логирование всех запросов в консоль

// Проверка состояния соединения
const states = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};
console.log('Состояние:', states[mongoose.connection.readyState]);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'mongoose.connect() — асинхронная операция. Формат URI: mongodb://host:port/database' },
      { line: 10, text: 'События соединения позволяют отслеживать состояние и логировать проблемы' },
      { line: 16, text: 'SIGINT обрабатывает Ctrl+C. Важно корректно закрывать соединение для безопасного завершения' },
      { line: 22, text: 'debug: true выводит все запросы MongoDB в консоль — полезно при разработке' },
    ],
    tryIt: {
      starterCode: `const mongoose = require('mongoose');

// Подключитесь к mongodb://localhost:27017/learning
// Добавьте обработчик события 'connected'
// Добавьте обработчик ошибки .catch()

mongoose.connect(/* URI */)
  .then(/* success */)
  .catch(/* error */);`,
      task: 'Подключитесь к локальной MongoDB на базе learning и добавьте обработчики успеха и ошибки',
    },
    quiz: [
      {
        question: 'Что такое Mongoose по отношению к MongoDB?',
        options: ['Альтернатива MongoDB', 'ODM — библиотека для работы с MongoDB из Node.js с поддержкой схем и валидации', 'Графический интерфейс MongoDB', 'Инструмент для миграций'],
        answer: 1,
      },
    ],
  },
  {
    id: 'mongodb-04',
    title: 'Schema и Model',
    description: 'Schema определяет структуру и правила валидации документов. Model — класс для взаимодействия с коллекцией MongoDB.',
    code: `const mongoose = require('mongoose');
const { Schema } = mongoose;

// Определение схемы
const userSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Имя обязательно'],
    trim: true,
    minlength: [2, 'Имя должно содержать минимум 2 символа'],
    maxlength: [50, 'Имя не должно превышать 50 символов'],
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\\S+@\\S+\\.\\S+$/, 'Неверный формат email'],
  },
  age: { type: Number, min: 0, max: 120 },
  role: {
    type: String,
    enum: ['user', 'admin', 'moderator'],
    default: 'user',
  },
  createdAt: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true },
  tags: [String], // Массив строк
  address: {     // Вложенный объект
    city: String,
    country: { type: String, default: 'Россия' },
  },
}, {
  timestamps: true, // Автоматически добавляет createdAt и updatedAt
});

// Виртуальное поле (не хранится в БД)
userSchema.virtual('fullInfo').get(function() {
  return \`\${this.name} (\${this.email})\`;
});

// Метод экземпляра
userSchema.methods.isAdmin = function() {
  return this.role === 'admin';
};

// Создание модели
const User = mongoose.model('User', userSchema);

module.exports = User;`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 5, text: 'Schema определяет структуру документа: типы полей, валидацию, значения по умолчанию' },
      { line: 7, text: 'required можно задать как булево или массив [true, "Сообщение об ошибке"]' },
      { line: 20, text: 'enum ограничивает допустимые значения поля. Это встроенная валидация Mongoose' },
      { line: 33, text: 'timestamps: true автоматически добавляет createdAt и updatedAt в каждый документ' },
    ],
    tryIt: {
      starterCode: `const mongoose = require('mongoose');
const { Schema } = mongoose;

// Создайте схему для продукта с полями:
// - title (строка, обязательное)
// - price (число, минимум 0)
// - category (строка, enum: ['electronics', 'clothing', 'food'])
// - inStock (булево, по умолчанию true)

const productSchema = new Schema({
  // Ваш код здесь
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
module.exports = Product;`,
      task: 'Создайте схему Product с полями title, price, category (enum) и inStock с правилами валидации',
    },
    quiz: [
      {
        question: 'Что делает timestamps: true в опциях схемы Mongoose?',
        options: ['Добавляет поле с Unix timestamp', 'Автоматически добавляет createdAt и updatedAt в каждый документ', 'Форматирует даты в документах', 'Включает сортировку по времени'],
        answer: 1,
      },
    ],
  },
  {
    id: 'mongodb-05',
    title: 'Создание документов (create)',
    description: 'Mongoose предоставляет несколько способов создания документов: Model.create(), new Model() + save(), insertMany() для массовой вставки.',
    code: `const User = require('./models/User');

// === Способ 1: Model.create() — рекомендуется ===
async function createUser() {
  try {
    const user = await User.create({
      name: 'Алекс Смирнов',
      email: 'alex@example.com',
      age: 28,
      role: 'user',
      address: { city: 'Москва' },
    });

    console.log('Создан:', user._id);
    console.log('Дата создания:', user.createdAt);
    return user;
  } catch (error) {
    if (error.code === 11000) {
      throw new Error('Email уже существует');
    }
    throw error;
  }
}

// === Способ 2: new + save() — для сложной логики ===
async function createWithLogic() {
  const user = new User({
    name: 'Мария Иванова',
    email: 'maria@example.com',
  });

  // Можно добавить логику перед сохранением
  user.tags = ['новый пользователь'];

  const saved = await user.save();
  return saved;
}

// === Способ 3: insertMany() — массовая вставка ===
async function seedUsers() {
  const users = await User.insertMany([
    { name: 'Иван', email: 'ivan@example.com', age: 30 },
    { name: 'Ольга', email: 'olga@example.com', age: 25 },
    { name: 'Пётр', email: 'petr@example.com', age: 35 },
  ], { ordered: false }); // ordered: false — продолжить при ошибке

  console.log(\`Вставлено \${users.length} пользователей\`);
  return users;
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 5, text: 'User.create() — самый удобный способ. Создаёт документ и сразу сохраняет в БД' },
      { line: 17, text: 'Код ошибки 11000 означает нарушение уникального индекса (дублирование unique поля)' },
      { line: 25, text: 'new User() + save() позволяет изменять объект перед сохранением' },
      { line: 38, text: 'insertMany с ordered: false продолжает вставку даже если часть документов вызвала ошибки' },
    ],
    tryIt: {
      starterCode: `const mongoose = require('mongoose');
const { Schema } = mongoose;

const bookSchema = new Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: Number,
});
const Book = mongoose.model('Book', bookSchema);

async function addBooks() {
  // Добавьте 3 книги с помощью Book.insertMany()
  // Выведите количество добавленных книг
}

addBooks().catch(console.error);`,
      task: 'Используйте Book.insertMany() для добавления 3 книг и выведите количество вставленных документов',
    },
    quiz: [
      {
        question: 'Что означает код ошибки 11000 в MongoDB?',
        options: ['Документ не найден', 'Нарушение уникального индекса — попытка вставить дубликат', 'Ошибка подключения', 'Недостаточно прав'],
        answer: 1,
      },
    ],
  },
  {
    id: 'mongodb-06',
    title: 'Чтение документов (find, findOne)',
    description: 'Mongoose предоставляет методы для поиска документов: find() для получения множества, findById() и findOne() для одного документа.',
    code: `const User = require('./models/User');

// Получение всех документов
const allUsers = await User.find();

// Поиск с фильтром
const admins = await User.find({ role: 'admin' });
const moscowUsers = await User.find({ 'address.city': 'Москва' });

// Поиск с проекцией (выборка полей)
const names = await User.find({}, 'name email -_id');
// name email — включить, -_id — исключить

// Поиск с опциями
const users = await User.find({ isActive: true })
  .sort({ createdAt: -1 })     // Сортировка по убыванию
  .limit(10)                    // Максимум 10 результатов
  .skip(20)                     // Пропустить первые 20 (пагинация)
  .select('name email age')     // Выбрать только эти поля
  .lean();                      // Вернуть plain JS объекты (быстрее)

// Поиск одного документа по _id
const user = await User.findById('507f1f77bcf86cd799439011');
if (!user) throw new Error('Пользователь не найден');

// Поиск одного по условию
const byEmail = await User.findOne({ email: 'alex@example.com' });

// Подсчёт документов
const count = await User.countDocuments({ role: 'admin' });
console.log(\`Администраторов: \${count}\`);

// Проверка существования
const exists = await User.exists({ email: 'test@example.com' });
console.log('Email занят:', !!exists);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 7, text: 'Точечная нотация "address.city" позволяет фильтровать по полям вложенных объектов' },
      { line: 16, text: '.sort({ field: -1 }) сортирует по убыванию, { field: 1 } — по возрастанию' },
      { line: 20, text: '.lean() возвращает обычные JS объекты вместо Mongoose документов — значительно быстрее для чтения' },
      { line: 29, text: 'countDocuments() — эффективный подсчёт без загрузки самих документов' },
    ],
    tryIt: {
      starterCode: `const Product = require('./models/Product');

async function getProducts(category, limit = 10) {
  // Найдите продукты по категории (если передана)
  // Отсортируйте по цене по возрастанию
  // Ограничьте результат limit записями
  // Выберите только поля: title, price, category

  const products = await Product.find(/* фильтр */)
    .sort(/* ? */)
    .limit(/* ? */)
    .select(/* ? */);

  return products;
}`,
      task: 'Реализуйте функцию с фильтрацией по category, сортировкой по price и ограничением результатов',
    },
    quiz: [
      {
        question: 'Когда стоит использовать .lean() в Mongoose запросах?',
        options: ['Для обновления документов', 'Когда нужно только читать данные без методов Mongoose — это ускоряет запросы', 'Для работы с вложенными документами', 'lean() устарел, не используйте его'],
        answer: 1,
      },
    ],
  },
  {
    id: 'mongodb-07',
    title: 'Обновление (updateOne, updateMany)',
    description: 'Mongoose предоставляет методы для обновления документов с использованием операторов MongoDB: $set, $inc, $push, $pull и других.',
    code: `const User = require('./models/User');

// updateOne — обновляет первый подходящий документ
await User.updateOne(
  { email: 'alex@example.com' },  // Фильтр
  { $set: { name: 'Александр', age: 29 } }  // Обновление
);

// updateMany — обновляет все подходящие
await User.updateMany(
  { role: 'user', isActive: false },
  { $set: { isActive: true } }
);

// findByIdAndUpdate — найти, обновить и вернуть документ
const updatedUser = await User.findByIdAndUpdate(
  userId,
  { $set: { name: 'Новое имя' } },
  { new: true, runValidators: true }  // new: true — вернуть обновлённый
);

// Операторы обновления:
// $set    — установить значение поля
// $unset  — удалить поле из документа
// $inc    — увеличить/уменьшить число
// $push   — добавить элемент в массив
// $pull   — удалить элемент из массива
// $addToSet — добавить в массив если не существует

// Увеличение счётчика
await User.updateOne({ _id: userId }, { $inc: { loginCount: 1 } });

// Добавление в массив
await User.updateOne(
  { _id: userId },
  { $push: { tags: 'verified' } }
);

// Удаление из массива
await User.updateOne(
  { _id: userId },
  { $pull: { tags: 'unverified' } }
);

// upsert — создать если не существует
await User.updateOne(
  { email: 'new@example.com' },
  { $set: { name: 'Новый', email: 'new@example.com' } },
  { upsert: true }
);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 3, text: 'Первый аргумент — фильтр (условие), второй — оператор обновления ($set, $inc и т.д.)' },
      { line: 15, text: 'findByIdAndUpdate с new: true возвращает обновлённый документ, а не оригинальный' },
      { line: 17, text: 'runValidators: true применяет правила валидации схемы при обновлении' },
      { line: 42, text: 'upsert: true — если документ не найден, создаёт новый. "Update or Insert"' },
    ],
    tryIt: {
      starterCode: `const Product = require('./models/Product');

async function updateProductPrice(productId, newPrice) {
  // Обновите цену продукта по id
  // Верните обновлённый документ
  // Используйте runValidators: true

  const product = await Product.findByIdAndUpdate(
    productId,
    /* оператор обновления цены */,
    /* опции: new и runValidators */
  );

  return product;
}`,
      task: 'Используйте findByIdAndUpdate с $set для обновления цены и верните обновлённый документ',
    },
    quiz: [
      {
        question: 'Что делает $inc в операторе обновления MongoDB?',
        options: ['Включает поле в проекцию', 'Увеличивает числовое значение поля на указанную величину', 'Индексирует поле', 'Инициализирует поле значением по умолчанию'],
        answer: 1,
      },
    ],
  },
  {
    id: 'mongodb-08',
    title: 'Удаление (deleteOne, deleteMany)',
    description: 'Mongoose предоставляет методы для удаления документов: deleteOne, deleteMany и findByIdAndDelete для удаления с возвратом документа.',
    code: `const User = require('./models/User');

// deleteOne — удаляет первый подходящий документ
const result = await User.deleteOne({ email: 'test@example.com' });
console.log('Удалено:', result.deletedCount); // 0 или 1

// deleteMany — удаляет все подходящие
const bulkResult = await User.deleteMany({ isActive: false });
console.log('Удалено неактивных:', bulkResult.deletedCount);

// findByIdAndDelete — удаляет и возвращает документ
const deletedUser = await User.findByIdAndDelete(userId);
if (!deletedUser) {
  throw new Error('Пользователь не найден');
}
console.log('Удалён пользователь:', deletedUser.name);

// findOneAndDelete — удаляет по условию и возвращает
const deletedDoc = await User.findOneAndDelete(
  { role: 'guest', createdAt: { $lt: new Date('2023-01-01') } }
);

// Мягкое удаление (soft delete) — лучшая практика
// Вместо физического удаления ставим флаг isDeleted
const softDelete = async (userId) => {
  await User.findByIdAndUpdate(userId, {
    $set: {
      isDeleted: true,
      deletedAt: new Date(),
    },
  });
};

// Исключение удалённых из запросов
const activeUsers = await User.find({ isDeleted: { $ne: true } });

// Очистка коллекции (осторожно!)
// await User.deleteMany({}); // Удаляет ВСЕ документы`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: 'deleteOne возвращает объект с полем deletedCount: число удалённых документов (0 или 1)' },
      { line: 11, text: 'findByIdAndDelete возвращает удалённый документ — полезно для логирования или подтверждения' },
      { line: 23, text: 'Мягкое удаление (soft delete) — лучшая практика: данные сохраняются, только помечаются как удалённые' },
    ],
    tryIt: {
      starterCode: `const Product = require('./models/Product');

async function deleteProduct(productId) {
  // Найдите и удалите продукт по id
  // Если не найден — бросьте Error('Продукт не найден')
  // Верните удалённый продукт

  const product = await Product.findByIdAndDelete(/* ? */);

  if (!product) {
    /* бросьте ошибку */
  }

  return product;
}`,
      task: 'Реализуйте удаление продукта с проверкой существования и возвратом удалённого документа',
    },
    quiz: [
      {
        question: 'В чём преимущество мягкого удаления (soft delete) над физическим?',
        options: ['Это быстрее', 'Данные сохраняются и могут быть восстановлены, история не теряется', 'Занимает меньше места', 'Нет разницы'],
        answer: 1,
      },
    ],
  },
  {
    id: 'mongodb-09',
    title: 'Валидация в Mongoose',
    description: 'Mongoose поддерживает встроенную валидацию в схемах и пользовательские валидаторы. Ошибки валидации содержат детальную информацию о каждом поле.',
    code: `const mongoose = require('mongoose');
const { Schema } = mongoose;

const productSchema = new Schema({
  title: {
    type: String,
    required: [true, 'Название обязательно'],
    trim: true,
    minlength: [3, 'Минимум 3 символа'],
    maxlength: [100, 'Максимум 100 символов'],
  },
  price: {
    type: Number,
    required: [true, 'Цена обязательна'],
    min: [0, 'Цена не может быть отрицательной'],
  },
  email: {
    type: String,
    validate: {
      validator: function(v) {
        return /^\\S+@\\S+\\.\\S+$/.test(v);
      },
      message: props => \`\${props.value} не является корректным email\`,
    },
  },
  slug: {
    type: String,
    validate: {
      validator: async function(v) {
        // Асинхронный валидатор (проверка уникальности)
        const count = await mongoose.model('Product').countDocuments({ slug: v });
        return count === 0;
      },
      message: 'Slug уже используется',
    },
  },
});

const Product = mongoose.model('Product', productSchema);

// Обработка ошибок валидации
async function createProduct(data) {
  try {
    return await Product.create(data);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(e => ({
        field: e.path,
        message: e.message,
      }));
      throw { status: 400, errors };
    }
    throw error;
  }
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 7, text: 'trim: true автоматически удаляет пробелы с начала и конца строки перед сохранением' },
      { line: 18, text: 'Кастомный валидатор — функция возвращающая true/false. Можно использовать регулярные выражения' },
      { line: 27, text: 'Асинхронный валидатор позволяет проверять уникальность в БД, делать запросы к внешним сервисам' },
      { line: 43, text: 'ValidationError содержит объект errors с детальной информацией о каждом некорректном поле' },
    ],
    tryIt: {
      starterCode: `const mongoose = require('mongoose');
const { Schema } = mongoose;

// Добавьте валидацию в схему пользователя:
// - username: строка, обязательное, 3-20 символов, только буквы и цифры
// - age: число, минимум 18 (только совершеннолетние)
// - website: строка, должна начинаться с http:// или https://

const userSchema = new Schema({
  username: {
    type: String,
    // Добавьте required, minlength, maxlength и кастомный validate
  },
  age: { /* Добавьте min: 18 */ },
  website: { /* Добавьте валидацию URL */ },
});`,
      task: 'Добавьте валидацию: username (3-20 символов, только буквы/цифры), age (мин 18), website (URL формат)',
    },
    quiz: [
      {
        question: 'Как получить список ошибок валидации из объекта ValidationError?',
        options: ['error.errors — объект с ошибками по каждому полю', 'error.message — строка со всеми ошибками', 'error.fields — массив проблемных полей', 'error.invalid — массив ошибок'],
        answer: 0,
      },
    ],
  },
  {
    id: 'mongodb-10',
    title: 'Операторы запросов ($gt, $lt, $in, $or)',
    description: 'MongoDB предоставляет мощные операторы для фильтрации: сравнения ($gt, $lt), логические ($or, $and), множества ($in, $nin) и другие.',
    code: `const Product = require('./models/Product');
const User = require('./models/User');

// === Операторы сравнения ===
// $gt (>), $gte (>=), $lt (<), $lte (<=), $ne (!=), $eq (==)

const expensiveProducts = await Product.find({
  price: { $gt: 10000, $lt: 100000 }  // 10000 < price < 100000
});

const notAdmins = await User.find({
  role: { $ne: 'admin' }
});

// === Операторы множества ===
// $in, $nin

const specificRoles = await User.find({
  role: { $in: ['admin', 'moderator'] }
});

const notInList = await Product.find({
  category: { $nin: ['deprecated', 'hidden'] }
});

// === Логические операторы ===
// $or, $and, $not, $nor

const orQuery = await User.find({
  $or: [
    { role: 'admin' },
    { age: { $gte: 18 }, isActive: true },
  ]
});

const complexQuery = await Product.find({
  $and: [
    { price: { $lte: 50000 } },
    { $or: [{ category: 'electronics' }, { category: 'computers' }] },
    { inStock: true },
  ]
});

// === Операторы элементов ===
const hasPhone = await User.find({
  phone: { $exists: true, $ne: null }  // Поле существует и не null
});

// === Поиск по регулярному выражению ===
const searchResults = await Product.find({
  title: { $regex: 'ноутбук', $options: 'i' }  // i — без учёта регистра
});`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'Можно комбинировать несколько операторов в одном поле: { price: { $gt: 1000, $lt: 50000 } }' },
      { line: 16, text: '$in проверяет вхождение значения в массив. Удобная альтернатива нескольким условиям $or' },
      { line: 24, text: '$or принимает массив условий — документ подходит если хотя бы одно условие выполнено' },
      { line: 42, text: '$exists: true находит только документы где указанное поле присутствует' },
    ],
    tryIt: {
      starterCode: `const Product = require('./models/Product');

async function searchProducts({ minPrice, maxPrice, categories, search }) {
  const filter = {};

  // Добавьте фильтр по цене (если minPrice или maxPrice переданы)
  if (minPrice || maxPrice) {
    filter.price = {};
    /* добавьте $gte и/или $lte */
  }

  // Добавьте $in для categories (если передан)

  // Добавьте $regex для поиска по названию (если search передан)

  return Product.find(filter);
}`,
      task: 'Добавьте динамические фильтры: диапазон цен ($gte/$lte), массив категорий ($in) и поиск по тексту ($regex)',
    },
    quiz: [
      {
        question: 'Какой оператор используется для поиска документов, где значение поля входит в список?',
        options: ['$contains', '$in', '$includes', '$any'],
        answer: 1,
      },
    ],
  },
  {
    id: 'mongodb-11',
    title: 'Сортировка, лимит, пагинация',
    description: 'Управление результатами запросов: сортировка по нескольким полям, ограничение количества и реализация пагинации для больших наборов данных.',
    code: `const Product = require('./models/Product');

// Сортировка
const byPrice = await Product.find().sort({ price: 1 });   // По возрастанию
const byDate = await Product.find().sort({ createdAt: -1 }); // По убыванию
const multi = await Product.find().sort({ category: 1, price: -1 }); // Многополевая

// Лимит и skip
const firstTen = await Product.find().limit(10);
const secondPage = await Product.find().skip(10).limit(10);

// === Пагинация на основе страниц ===
async function paginate({ page = 1, limit = 10, filter = {}, sort = {} } = {}) {
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Product.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Product.countDocuments(filter),
  ]);

  return {
    data: items,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      pages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1,
    },
  };
}

// Использование
const result = await paginate({
  page: 2,
  limit: 20,
  filter: { category: 'electronics', inStock: true },
  sort: { price: 1 },
});

console.log(\`Страница \${result.pagination.page} из \${result.pagination.pages}\`);
console.log(\`Всего товаров: \${result.pagination.total}\`);

// === Cursor-based пагинация (эффективнее для больших данных) ===
async function getNextPage(lastId, limit = 10) {
  return Product.find({ _id: { $gt: lastId } }).limit(limit).sort({ _id: 1 });
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: '1 = сортировка по возрастанию (A→Z, 0→9), -1 = по убыванию (Z→A, 9→0)' },
      { line: 12, text: 'skip = (page - 1) * limit — стандартная формула для смещения в постраничной навигации' },
      { line: 14, text: 'Promise.all загружает данные и общее количество параллельно — эффективнее последовательного' },
      { line: 43, text: 'Cursor-based пагинация по _id эффективнее skip/limit для больших коллекций (нет деградации производительности)' },
    ],
    tryIt: {
      starterCode: `const User = require('./models/User');

// Реализуйте функцию getUsers с пагинацией:
// Принимает: page (по умолчанию 1), limit (по умолчанию 5)
// Возвращает: { users, total, page, pages }

async function getUsers(page = 1, limit = 5) {
  const skip = /* формула */;

  const [users, total] = await Promise.all([
    User.find().skip(skip).limit(limit),
    User.countDocuments(),
  ]);

  return {
    users,
    total,
    page,
    pages: /* формула */,
  };
}`,
      task: 'Реализуйте пагинацию: вычислите skip, загрузите данные параллельно и вычислите общее количество страниц',
    },
    quiz: [
      {
        question: 'Почему cursor-based пагинация эффективнее skip/limit для больших коллекций?',
        options: ['Использует меньше памяти', 'MongoDB не нужно пропускать N документов — поиск начинается сразу от нужного ID', 'Возвращает больше данных', 'Автоматически кэшируется'],
        answer: 1,
      },
    ],
  },
  {
    id: 'mongodb-12',
    title: 'Aggregation Pipeline',
    description: 'Aggregation Pipeline — мощный инструмент MongoDB для сложной обработки данных: группировка, фильтрация, вычисления и преобразования прямо на сервере БД.',
    code: `const Order = require('./models/Order');

// Пример: статистика продаж по категориям
const salesStats = await Order.aggregate([
  // Стадия 1: Фильтрация
  { $match: {
    status: 'completed',
    createdAt: { $gte: new Date('2024-01-01') }
  }},

  // Стадия 2: Разворачивание массива товаров
  { $unwind: '$items' },

  // Стадия 3: Группировка и агрегация
  { $group: {
    _id: '$items.category',
    totalRevenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] }},
    totalOrders: { $count: {} },
    avgOrderValue: { $avg: '$items.price' },
    products: { $addToSet: '$items.name' },
  }},

  // Стадия 4: Добавление вычисляемых полей
  { $addFields: {
    category: '$_id',
    revenueRounded: { $round: ['$totalRevenue', 2] },
  }},

  // Стадия 5: Сортировка
  { $sort: { totalRevenue: -1 } },

  // Стадия 6: Форматирование вывода
  { $project: {
    _id: 0,
    category: 1,
    totalRevenue: '$revenueRounded',
    totalOrders: 1,
    avgOrderValue: { $round: ['$avgOrderValue', 2] },
  }},

  // Стадия 7: Лимит
  { $limit: 5 },
]);

console.log('Топ-5 категорий по выручке:', salesStats);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: 'Aggregation Pipeline — массив стадий. Каждая стадия обрабатывает документы и передаёт их следующей' },
      { line: 5, text: '$match — фильтрация документов. Ставьте первым для использования индексов и ускорения' },
      { line: 13, text: '$group группирует документы по _id и применяет агрегаторы: $sum, $avg, $count, $push, $addToSet' },
      { line: 24, text: '$addFields добавляет новые поля к документам, не удаляя существующие' },
      { line: 29, text: '$project выбирает поля для вывода. 1 — включить, 0 — исключить, можно задавать новые выражения' },
    ],
    tryIt: {
      starterCode: `const User = require('./models/User');

// Напишите aggregation pipeline для подсчёта пользователей по ролям:
// Результат: [{ role: 'admin', count: 5 }, { role: 'user', count: 100 }]
// Отсортируйте по count по убыванию

const result = await User.aggregate([
  { $group: {
    _id: /* поле для группировки */,
    count: { $count: {} },
  }},
  { $addFields: { role: '$_id' }},
  { $project: { _id: 0, role: 1, count: 1 }},
  { $sort: { /* ? */ }},
]);

console.log(result);`,
      task: 'Заполните $group для группировки по role, и $sort для сортировки по count по убыванию',
    },
    quiz: [
      {
        question: 'Почему стадию $match лучше ставить первой в aggregation pipeline?',
        options: ['Это синтаксическое требование', '$match первым позволяет использовать индексы и уменьшает количество обрабатываемых документов', 'Иначе $group не работает', 'Порядок стадий не важен'],
        answer: 1,
      },
      {
        question: 'Какой оператор $group используется для подсчёта суммы?',
        options: ['$total', '$add', '$sum', '$count'],
        answer: 2,
      },
    ],
  },
];

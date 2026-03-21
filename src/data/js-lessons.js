export const jsLessons = [
  {
    id: 'js-01',
    title: 'Переменные: var, let, const',
    description: 'JavaScript имеет три способа объявления переменных. var — старый способ (function scope), let — блочная область видимости, const — константа. Используйте let и const.',
    code: `// var — старый способ, функциональная область видимости
var name = "Алишер";
var name = "Камила"; // можно переобъявить!

// let — блочная область видимости
let age = 25;
age = 26; // можно изменить
// let age = 27; // ошибка! нельзя переобъявить

// const — константа
const PI = 3.14159;
const API_URL = "https://api.example.com";
// PI = 3; // ошибка! нельзя изменить

// Объект через const можно изменять внутри
const user = { name: "Ali" };
user.name = "Kamil"; // ОК — мы меняем содержимое, не саму переменную

console.log(name);    // Камила
console.log(age);     // 26
console.log(PI);      // 3.14159
console.log(user);    // { name: "Kamil" }`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'var — глобальная или функциональная область, можно переобъявлять. Избегайте использования' },
      { line: 6, text: 'let — можно изменить значение, но нельзя переобъявить в той же области' },
      { line: 10, text: 'const — не позволяет переприсвоить саму переменную, но объекты/массивы мутируемы' },
      { line: 16, text: 'user.name = "Kamil" — ОК, мы изменяем свойство объекта, а не саму переменную user' },
    ],
    tryIt: {
      starterCode: `// Объявите переменные для карточки пользователя
// Используйте const для неизменяемых данных, let для изменяемых

const username = "DevUser";
// Добавьте: возраст, email, город

console.log(username);`,
      task: 'Объявите const для имени и email, let для возраста. Измените возраст и выведите всё в console.log',
    },
    quiz: [
      {
        question: 'Какой из способов объявления переменной нельзя переприсвоить?',
        options: ['var', 'let', 'const', 'Все можно переприсвоить'],
        answer: 2,
      },
    ],
  },
  {
    id: 'js-02',
    title: 'Типы данных',
    description: 'JavaScript имеет 7 примитивных типов: string, number, boolean, null, undefined, symbol, bigint. И тип object (включая array, function). typeof возвращает тип значения.',
    code: `// Примитивные типы
const str = "Привет";           // string
const num = 42;                  // number
const float = 3.14;             // тоже number
const bool = true;              // boolean
const nothing = null;           // null (намеренное отсутствие)
const undef = undefined;        // undefined (не присвоено)
const bigNum = 9007199254740991n; // bigint
const sym = Symbol("id");       // symbol

// Объектные типы
const arr = [1, 2, 3];         // array (тип object)
const obj = { a: 1 };          // object
const fn = () => {};            // function

// Проверка типов
console.log(typeof str);    // "string"
console.log(typeof num);    // "number"
console.log(typeof bool);   // "boolean"
console.log(typeof null);   // "object" — исторический баг JS!
console.log(typeof arr);    // "object" — массив тоже object
console.log(Array.isArray(arr)); // true — проверяем массив так
console.log(typeof fn);     // "function"`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'string — текст в кавычках (одинарных, двойных или обратных)' },
      { line: 3, text: 'number — целые и дробные числа. NaN и Infinity тоже числа' },
      { line: 5, text: 'null — намеренное отсутствие значения, присваивается явно' },
      { line: 6, text: 'undefined — переменная объявлена, но значение не присвоено' },
      { line: 19, text: 'typeof null === "object" — знаменитый баг JavaScript, сохранён для совместимости' },
      { line: 21, text: 'Array.isArray() — правильный способ проверить, является ли значение массивом' },
    ],
    tryIt: {
      starterCode: `// Угадайте что выведет typeof для каждого значения
console.log(typeof "hello");      // ?
console.log(typeof 42);           // ?
console.log(typeof true);         // ?
console.log(typeof undefined);    // ?
console.log(typeof null);         // ?
console.log(typeof {});           // ?
console.log(typeof []);           // ?`,
      task: 'Запустите код и изучите типы. Добавьте ещё 3 проверки typeof',
    },
    quiz: [
      {
        question: 'Что вернёт typeof null?',
        options: ['"null"', '"undefined"', '"object"', '"boolean"'],
        answer: 2,
      },
    ],
  },
  {
    id: 'js-03',
    title: 'Операторы',
    description: 'Арифметические (+, -, *, /, %, **), сравнения (==, ===, !=, !==, <, >), логические (&&, ||, !), присваивания (+=, -=), тернарный (?:), nullish coalescing (??).',
    code: `// Арифметические
console.log(10 + 3);   // 13
console.log(10 - 3);   // 7
console.log(10 * 3);   // 30
console.log(10 / 3);   // 3.333...
console.log(10 % 3);   // 1 (остаток от деления)
console.log(2 ** 10);  // 1024 (степень)

// Сравнение
console.log(5 == "5");  // true  — нестрогое (приводит тип)
console.log(5 === "5"); // false — строгое (тип важен!)
console.log(5 !== "5"); // true
console.log(5 > 3);     // true

// Логические
console.log(true && false);  // false
console.log(true || false);  // true
console.log(!true);          // false

// Short circuit
const user = null;
const name = user && user.name; // null (не ошибка!)
const display = name || "Гость"; // "Гость"

// Nullish coalescing ??
const port = 0 || 3000;  // 3000 (0 — falsy!)
const port2 = 0 ?? 3000; // 0 (только null/undefined)

// Тернарный оператор
const age = 18;
const status = age >= 18 ? "взрослый" : "ребёнок";
console.log(status); // "взрослый"`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 10, text: '== (нестрогое) — приводит типы. "5" == 5 → true. Избегайте!', },
      { line: 11, text: '=== (строгое) — сравнивает тип И значение. Всегда используйте ===!' },
      { line: 21, text: 'user && user.name — если user null, возвращает null, не пытается взять .name' },
      { line: 22, text: 'name || "Гость" — если name falsy (null, "", 0), вернёт "Гость"' },
      { line: 25, text: '?? — nullish coalescing: вернёт правое только при null/undefined, не при 0 или ""' },
      { line: 29, text: 'condition ? valueIfTrue : valueIfFalse — тернарный, однострочный if-else' },
    ],
    tryIt: {
      starterCode: `const score = 85;

// Используйте тернарный оператор для оценки
const grade = score >= 90 ? "A" : score >= 80 ? "B" : "C";
console.log(grade); // B

// Используйте ?? для значения по умолчанию
const userName = null;
const displayName = userName ?? "Аноним";
console.log(displayName);`,
      task: 'Создайте функцию getGrade(score) используя тернарные операторы для A/B/C/D/F',
    },
    quiz: [
      {
        question: 'В чём разница между == и ===?',
        options: [
          'Нет разницы',
          '== строгое, === нестрогое',
          '=== строгое (проверяет тип И значение), == нестрогое (приводит тип)',
          '== для чисел, === для строк',
        ],
        answer: 2,
      },
    ],
  },
  {
    id: 'js-04',
    title: 'Условия: if, else, switch',
    description: 'Условные операторы управляют выполнением кода. if/else if/else проверяет условия. switch сравнивает одно значение с вариантами. Всегда используйте фигурные скобки.',
    code: `// if / else if / else
const hour = new Date().getHours();

if (hour < 12) {
  console.log("Доброе утро!");
} else if (hour < 17) {
  console.log("Добрый день!");
} else if (hour < 21) {
  console.log("Добрый вечер!");
} else {
  console.log("Доброй ночи!");
}

// switch
const day = "Monday";
switch (day) {
  case "Monday":
  case "Tuesday":
  case "Wednesday":
  case "Thursday":
  case "Friday":
    console.log("Рабочий день");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Выходной!");
    break;
  default:
    console.log("Неизвестный день");
}

// Truthy / Falsy значения
const values = [0, "", null, undefined, false, NaN]; // все falsy
if (!values[0]) console.log("0 — falsy");

// Короткая запись с &&
const isLoggedIn = true;
isLoggedIn && console.log("Пользователь вошёл");`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 4, text: 'if (условие) — выполняет блок если условие true' },
      { line: 6, text: 'else if — дополнительные условия, проверяются если предыдущие false' },
      { line: 16, text: 'switch (значение) — сравнивает с case строгим === сравнением' },
      { line: 17, text: 'Два case подряд без break — оба случая выполняют один код' },
      { line: 23, text: 'break — прерывает switch. Без break выполнится следующий case (fall-through)' },
      { line: 28, text: 'default — выполняется если ни один case не совпал (как else)' },
    ],
    tryIt: {
      starterCode: `// Напишите функцию проверки оценки
function checkGrade(score) {
  if (score >= 90) {
    return "A — Отлично";
  }
  // Добавьте B (80-89), C (70-79), D (60-69), F (<60)
}

console.log(checkGrade(95)); // A — Отлично
console.log(checkGrade(75)); // C
console.log(checkGrade(50)); // F`,
      task: 'Завершите функцию checkGrade используя if-else if-else',
    },
    quiz: [
      {
        question: 'Какие значения являются "falsy" в JavaScript?',
        options: [
          'только false и null',
          '0, "", null, undefined, false, NaN',
          'только false',
          '0 и ""',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-05',
    title: 'Циклы: for, while, for...of, for...in',
    description: 'Циклы повторяют код. for — классический с счётчиком, while — пока условие true, for...of — по значениям итерируемого, for...in — по ключам объекта.',
    code: `// Классический for
for (let i = 0; i < 5; i++) {
  console.log(\`Итерация \${i}\`);
}

// for (обратный)
for (let i = 10; i >= 0; i -= 2) {
  console.log(i); // 10, 8, 6, 4, 2, 0
}

// while
let count = 0;
while (count < 3) {
  console.log(\`count: \${count}\`);
  count++;
}

// do...while (хотя бы раз)
let num = 10;
do {
  console.log(num); // выведет 10 хотя условие false
  num++;
} while (num < 5);

// for...of — по элементам массива
const fruits = ["яблоко", "банан", "апельсин"];
for (const fruit of fruits) {
  console.log(fruit);
}

// for...in — по ключам объекта
const user = { name: "Ali", age: 25, city: "Tashkent" };
for (const key in user) {
  console.log(\`\${key}: \${user[key]}\`);
}

// break и continue
for (let i = 0; i < 10; i++) {
  if (i === 3) continue; // пропустить 3
  if (i === 7) break;    // остановить на 7
  console.log(i); // 0,1,2,4,5,6
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'for(let i=0; i<5; i++) — инициализация; условие; шаг. Счётчик i' },
      { line: 12, text: 'while — продолжает пока условие true. Осторожно с бесконечными циклами!' },
      { line: 19, text: 'do...while — тело выполняется хотя бы ОДИН раз, потом проверяется условие' },
      { line: 25, text: 'for...of — проходит по значениям массива/строки/Map/Set' },
      { line: 31, text: 'for...in — проходит по ключам объекта. НЕ используйте для массивов!' },
      { line: 37, text: 'continue — пропускает текущую итерацию, break — прерывает весь цикл' },
    ],
    tryIt: {
      starterCode: `// Найдите сумму чисел от 1 до 100
let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log(sum); // 5050

// Выведите таблицу умножения на 3
for (let i = 1; i <= 10; i++) {
  // Добавьте вывод
}`,
      task: 'Выведите таблицу умножения на 7 (7×1=7 ... 7×10=70)',
    },
    quiz: [
      {
        question: 'Какой цикл используется для перебора значений массива (рекомендуемый способ)?',
        options: ['for...in', 'for...of', 'while', 'Все одинаково'],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-06',
    title: 'Функции: declaration, expression, arrow',
    description: 'Три способа создания функций: function declaration (поднимается), function expression (переменная), стрелочная функция =>. Параметры по умолчанию, rest параметры.',
    code: `// Function Declaration — поднимается (hoisting)
sayHello("Ali"); // можно вызвать ДО объявления!
function sayHello(name) {
  return \`Привет, \${name}!\`;
}

// Function Expression — НЕ поднимается
const greet = function(name) {
  return \`Здравствуй, \${name}!\`;
};

// Arrow Function — краткий синтаксис
const add = (a, b) => a + b; // неявный return
const double = n => n * 2;   // один параметр — без скобок
const getUser = () => ({ name: "Ali", age: 25 }); // объект в ()

// Параметры по умолчанию
const createUser = (name, role = "user", active = true) => ({
  name, role, active
});

// Rest параметры
const sum = (...numbers) => numbers.reduce((a, b) => a + b, 0);
console.log(sum(1, 2, 3, 4, 5)); // 15

// Функция высшего порядка
const multiply = (factor) => (number) => number * factor;
const triple = multiply(3);
console.log(triple(7)); // 21

console.log(sayHello("Kamila"));
console.log(add(5, 3));
console.log(double(6));`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'Hoisting — function declaration поднимается в начало файла, можно вызвать до объявления' },
      { line: 8, text: 'function expression — хранится в переменной, не поднимается' },
      { line: 12, text: 'Arrow (a, b) => a + b — без {} и return → неявный return' },
      { line: 14, text: '=> ({ name: "Ali" }) — фигурные скобки объекта оборачиваются в () чтобы не путать с телом функции' },
      { line: 22, text: '...numbers — rest параметры собирают все аргументы в массив' },
      { line: 25, text: 'Currying — функция возвращает функцию. multiply(3) создаёт функцию "умножить на 3"' },
    ],
    tryIt: {
      starterCode: `// Перепишите все три версии одной функции
// 1. Declaration
function square(n) {
  return n * n;
}

// 2. Expression (присвойте к переменной square2)

// 3. Arrow (присвойте к переменной square3)

console.log(square(5));   // 25
console.log(square2(5));  // 25
console.log(square3(5));  // 25`,
      task: 'Создайте функцию с параметром по умолчанию и rest параметрами',
    },
    quiz: [
      {
        question: 'Что такое hoisting функций?',
        options: [
          'Функция выполняется асинхронно',
          'Function declaration поднимается вверх области видимости и доступна до своего объявления',
          'Функция возвращает undefined',
          'Параметры функции подтягиваются из глобальной области',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-07',
    title: 'Массивы и их методы',
    description: 'Массивы — упорядоченные коллекции. Методы: push/pop/shift/unshift — изменяют массив. map/filter/reduce/find/some/every — функциональные методы.',
    code: `const nums = [1, 2, 3, 4, 5];

// Базовые методы
nums.push(6);      // добавить в конец → [1,2,3,4,5,6]
nums.pop();        // убрать с конца → [1,2,3,4,5]
nums.unshift(0);   // добавить в начало → [0,1,2,3,4,5]
nums.shift();      // убрать с начала → [1,2,3,4,5]

// Поиск
console.log(nums.indexOf(3));    // 2 — индекс элемента
console.log(nums.includes(3));   // true
console.log(nums.find(n => n > 3)); // 4 — первый подходящий
console.log(nums.findIndex(n => n > 3)); // 3

// Преобразование (возвращают новый массив)
const doubled = nums.map(n => n * 2); // [2,4,6,8,10]
const evens = nums.filter(n => n % 2 === 0); // [2,4]
const sum = nums.reduce((acc, n) => acc + n, 0); // 15

// Сортировка (изменяет оригинал)
const words = ["банан", "яблоко", "апельсин"];
words.sort(); // алфавитный
nums.sort((a, b) => b - a); // по убыванию

// Splice и slice
const arr = [1, 2, 3, 4, 5];
arr.splice(1, 2, 10, 20); // заменить 2 эл с индекса 1 → [1,10,20,4,5]
const sliced = arr.slice(1, 3); // скопировать [10,20]

// Spread и flat
const merged = [...[1,2], ...[3,4]]; // [1,2,3,4]
const nested = [[1,2],[3,4],[5]].flat(); // [1,2,3,4,5]

console.log(doubled, evens, sum);`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 14, text: '.map() — трансформирует каждый элемент, возвращает новый массив той же длины' },
      { line: 15, text: '.filter() — возвращает новый массив только с элементами прошедшими проверку' },
      { line: 16, text: '.reduce() — сворачивает массив в одно значение. acc — аккумулятор, 0 — начальное значение' },
      { line: 22, text: '.sort((a, b) => b - a) — числовая сортировка по убыванию. Без функции — строковая!' },
      { line: 26, text: '.splice(start, deleteCount, ...items) — изменяет оригинал' },
      { line: 27, text: '.slice(start, end) — НЕ изменяет, возвращает копию части массива' },
    ],
    tryIt: {
      starterCode: `const students = [
  { name: "Alisher", grade: 85 },
  { name: "Kamila", grade: 92 },
  { name: "Bobur", grade: 67 },
  { name: "Nilufar", grade: 78 }
];

// 1. Отфильтруйте студентов с оценкой >= 80
const topStudents = students.filter(/* ваш код */);

// 2. Получите только имена
const names = students.map(/* ваш код */);

// 3. Средний балл
const avgGrade = students.reduce(/* ваш код */, 0) / students.length;

console.log(topStudents, names, avgGrade);`,
      task: 'Используйте filter, map и reduce на массиве студентов',
    },
    quiz: [
      {
        question: 'Какой метод НЕ изменяет исходный массив?',
        options: ['push()', 'sort()', 'splice()', 'map()'],
        answer: 3,
      },
    ],
  },
  {
    id: 'js-08',
    title: 'Объекты',
    description: 'Объекты хранят данные в парах ключ-значение. Деструктуризация, spread оператор, Object.keys/values/entries, методы объекта, вычисляемые свойства.',
    code: `// Создание объекта
const user = {
  name: "Alisher",
  age: 25,
  city: "Tashkent",
  greet() { return \`Привет, я \${this.name}\`; }
};

// Доступ к свойствам
console.log(user.name);          // Alisher (точечная нотация)
console.log(user["age"]);        // 25 (скобочная нотация)
console.log(user.greet());       // Привет, я Alisher

// Деструктуризация
const { name, age, city = "Unknown" } = user;
console.log(name, age, city);    // Alisher 25 Tashkent

// Деструктуризация с переименованием
const { name: userName, age: userAge } = user;

// Spread оператор
const updatedUser = { ...user, age: 26, email: "ali@mail.ru" };

// Object.keys/values/entries
console.log(Object.keys(user));    // ["name","age","city","greet"]
console.log(Object.values(user));  // ["Alisher", 25, "Tashkent", fn]
console.log(Object.entries(user)); // [["name","Alisher"], ...]

// Вычисляемые свойства
const key = "score";
const data = { [key]: 95, [\`\${key}_max\`]: 100 };

// Проверка свойства
console.log("name" in user);     // true
console.log(user.hasOwnProperty("city")); // true

// Shallow copy
const copy = Object.assign({}, user);
const copy2 = { ...user };`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 6, text: 'greet() { } — метод объекта. this ссылается на сам объект' },
      { line: 14, text: 'const { name, age } = user — деструктуризация, короче чем user.name, user.age' },
      { line: 14, text: 'city = "Unknown" — значение по умолчанию при деструктуризации' },
      { line: 21, text: '{ ...user, age: 26 } — копирует все свойства user и перезаписывает age' },
      { line: 24, text: 'Object.entries() — массив [key, value] пар, удобно для итерации' },
      { line: 27, text: '[key] — вычисляемое свойство, имя ключа берётся из переменной' },
    ],
    tryIt: {
      starterCode: `const product = {
  id: 1,
  name: "Ноутбук",
  price: 999,
  category: "Электроника"
};

// Деструктурируйте name и price
const { } = product;

// Создайте обновлённый продукт с новой ценой
const updatedProduct = { ...product, price: 849 };

console.log(name, price);
console.log(updatedProduct);`,
      task: 'Деструктурируйте объект, обновите цену через spread, выведите все ключи через Object.keys()',
    },
    quiz: [
      {
        question: 'Как создать копию объекта добавив новое свойство?',
        options: [
          'object.clone()',
          '{ ...obj, newProp: value }',
          'Object.copy(obj)',
          'Object.assign(obj)',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-09',
    title: 'DOM манипуляции',
    description: 'DOM (Document Object Model) — представление HTML документа в памяти. JavaScript может изменять HTML, стили, атрибуты. querySelector, createElement, addEventListener.',
    code: `// Поиск элементов
const title = document.querySelector("h1");
const items = document.querySelectorAll(".item");
const btn = document.getElementById("myBtn");

// Изменение содержимого
title.textContent = "Новый заголовок";  // только текст, безопасно
title.innerHTML = "<span>HTML</span>";  // может быть небезопасно (XSS!)

// Изменение стилей
title.style.color = "blue";
title.style.fontSize = "2rem";

// Работа с классами
title.classList.add("active");
title.classList.remove("hidden");
title.classList.toggle("dark");       // добавить если нет, убрать если есть
title.classList.contains("active");   // true/false

// Атрибуты
const img = document.querySelector("img");
img.setAttribute("alt", "Фото пользователя");
img.getAttribute("src");
img.removeAttribute("disabled");

// Создание и добавление элементов
const newDiv = document.createElement("div");
newDiv.textContent = "Новый блок!";
newDiv.classList.add("card");
document.body.appendChild(newDiv);          // в конец
document.body.prepend(newDiv);              // в начало
title.insertAdjacentHTML("afterend", "<p>После заголовка</p>");

// Удаление
const elem = document.querySelector(".old");
elem?.remove();`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'querySelector — возвращает ПЕРВЫЙ элемент по CSS-селектору' },
      { line: 3, text: 'querySelectorAll — возвращает NodeList всех совпадающих элементов' },
      { line: 7, text: 'textContent — безопасно (всё как текст). innerHTML — парсит HTML (осторожно с XSS)' },
      { line: 14, text: 'classList.toggle() — если класс есть — убирает, нет — добавляет' },
      { line: 23, text: 'createElement → textContent → classList.add → appendChild — цепочка создания элемента' },
    ],
    tryIt: {
      starterCode: `// Создайте список задач динамически
const tasks = ["Изучить HTML", "Изучить CSS", "Изучить JavaScript"];

const ul = document.createElement("ul");
tasks.forEach(task => {
  const li = document.createElement("li");
  li.textContent = task;
  // Добавьте класс и стиль
  ul.appendChild(li);
});

document.body.appendChild(ul);`,
      task: 'Создайте динамический список задач с кнопкой удаления каждого пункта',
    },
    quiz: [
      {
        question: 'Какой метод безопаснее для вставки текста — textContent или innerHTML?',
        options: ['innerHTML, потому что поддерживает HTML', 'textContent, он не парсит HTML и защищает от XSS', 'Они одинаково безопасны', 'innerText'],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-10',
    title: 'События (Events)',
    description: 'addEventListener подписывает на события. Событие — объект с информацией (target, type). Event bubbling — событие поднимается вверх по DOM дереву. Делегирование событий.',
    code: `// Базовое событие
const btn = document.querySelector("#btn");
btn.addEventListener("click", function(event) {
  console.log("Кликнули!", event.target);
  console.log("Тип:", event.type);
});

// Клавиатура
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") console.log("Enter нажат");
  if (e.ctrlKey && e.key === "s") {
    e.preventDefault(); // отменить сохранение страницы
    console.log("Ctrl+S");
  }
});

// Форма
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault(); // отменить отправку формы
  const data = new FormData(form);
  console.log(Object.fromEntries(data));
});

// Event Bubbling — делегирование
const list = document.querySelector("#list");
list.addEventListener("click", (e) => {
  if (e.target.matches("li")) {
    console.log("Кликнули на:", e.target.textContent);
    e.target.classList.toggle("done");
  }
});

// Один раз
btn.addEventListener("click", handler, { once: true });

// Удаление слушателя
const handler = () => console.log("раз");
btn.removeEventListener("click", handler);

// Популярные события
// click, dblclick, mouseenter, mouseleave
// keydown, keyup, keypress
// submit, input, change, focus, blur
// scroll, resize, load, DOMContentLoaded`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 3, text: 'addEventListener(тип, обработчик) — подписка на событие. Лучше removeEventListener' },
      { line: 4, text: 'event.target — элемент на котором произошло событие (не обязательно тот что слушаем)' },
      { line: 11, text: 'e.preventDefault() — отменяет стандартное действие (отправку формы, переход по ссылке)' },
      { line: 24, text: 'Делегирование: один слушатель на родителе вместо многих на каждом дочернем элементе' },
      { line: 25, text: 'e.target.matches("li") — проверяем что кликнули именно на нужный элемент' },
    ],
    tryIt: {
      starterCode: `// Создайте счётчик кликов
let count = 0;
const counter = document.createElement("div");
counter.innerHTML = \`<button id="btn">Кликнуть</button><p>Кликов: <span>0</span></p>\`;
document.body.appendChild(counter);

document.getElementById("btn").addEventListener("click", () => {
  count++;
  // Обновите отображение
  counter.querySelector("span").textContent = count;
});`,
      task: 'Создайте кнопки + и - для счётчика. Значение не должно уходить в минус',
    },
    quiz: [
      {
        question: 'Что такое event bubbling?',
        options: [
          'Событие создаёт дубликаты',
          'Событие поднимается от дочернего элемента к родительским по DOM дереву',
          'Событие ускоряет рендеринг',
          'Несколько событий объединяются в одно',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-11',
    title: 'Промисы (Promises)',
    description: 'Promise — объект-обещание для асинхронного кода. Состояния: pending, fulfilled, rejected. .then() для успеха, .catch() для ошибок, .finally() всегда.',
    code: `// Создание Promise
const fetchData = new Promise((resolve, reject) => {
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve({ data: "Данные загружены!", status: 200 });
    } else {
      reject(new Error("Ошибка сервера"));
    }
  }, 1000);
});

// Использование
fetchData
  .then(result => {
    console.log("Успех:", result.data);
    return result.data.toUpperCase(); // передаём дальше
  })
  .then(upper => console.log("Uppercase:", upper))
  .catch(error => console.error("Ошибка:", error.message))
  .finally(() => console.log("Завершено (всегда)"));

// Promise.all — ждёт ВСЕ
Promise.all([
  fetch("https://jsonplaceholder.typicode.com/posts/1").then(r => r.json()),
  fetch("https://jsonplaceholder.typicode.com/users/1").then(r => r.json()),
]).then(([post, user]) => console.log(post.title, user.name));

// Promise.race — первый выполнившийся
const timeout = new Promise((_, reject) =>
  setTimeout(() => reject(new Error("Timeout")), 5000)
);
Promise.race([fetchData, timeout]).then(console.log).catch(console.error);

// Promise.allSettled — все, даже с ошибками
Promise.allSettled([
  Promise.resolve("ok"),
  Promise.reject("fail"),
]).then(results => results.forEach(r => console.log(r.status, r.value || r.reason)));`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'new Promise((resolve, reject) => {}) — создание промиса. resolve = успех, reject = ошибка' },
      { line: 14, text: '.then(fn) — выполняется если промис resolved. Можно цеплять несколько .then()' },
      { line: 19, text: '.catch(fn) — перехватывает любую ошибку из всей цепочки' },
      { line: 20, text: '.finally(fn) — выполняется всегда, независимо от успеха/ошибки' },
      { line: 23, text: 'Promise.all — ждёт все промисы. Если один rejected — всё rejected' },
      { line: 33, text: 'Promise.allSettled — ждёт все, возвращает статус каждого (не падает при ошибках)' },
    ],
    tryIt: {
      starterCode: `// Симуляция загрузки данных
function loadUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, name: "User " + id });
      else reject(new Error("Неверный ID"));
    }, 500);
  });
}

// Вызовите loadUser и обработайте результат
loadUser(1)
  .then(user => console.log("Загружен:", user))
  .catch(err => console.error(err.message));`,
      task: 'Загрузите параллельно 3 пользователей (id: 1, 2, 3) используя Promise.all',
    },
    quiz: [
      {
        question: 'Что произойдёт если один из промисов в Promise.all() будет отклонён?',
        options: [
          'Остальные промисы продолжат выполняться',
          'Весь Promise.all() будет отклонён немедленно',
          'Отклонённый промис будет пропущен',
          'Промис зависнет в pending',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-12',
    title: 'Async/Await и Fetch API',
    description: 'async/await — синтаксический сахар для промисов. async функция всегда возвращает промис. await ждёт выполнения промиса. fetch() делает HTTP запросы.',
    code: `// Async/Await
async function getPost(id) {
  try {
    const response = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`);

    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }

    const post = await response.json();
    return post;
  } catch (error) {
    console.error("Ошибка:", error.message);
    throw error; // пробрасываем дальше
  }
}

// Параллельные запросы
async function loadDashboard(userId) {
  const [user, posts, todos] = await Promise.all([
    fetch(\`https://jsonplaceholder.typicode.com/users/\${userId}\`).then(r => r.json()),
    fetch(\`https://jsonplaceholder.typicode.com/posts?userId=\${userId}\`).then(r => r.json()),
    fetch(\`https://jsonplaceholder.typicode.com/todos?userId=\${userId}\`).then(r => r.json()),
  ]);

  return { user, posts: posts.slice(0, 3), todos: todos.slice(0, 3) };
}

// Использование
(async () => {
  const post = await getPost(1);
  console.log(post.title);

  const dashboard = await loadDashboard(1);
  console.log(dashboard.user.name);
})();

// POST запрос
async function createPost(data) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
}`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'async function — всегда возвращает Promise даже если return не Promise' },
      { line: 4, text: 'await — приостанавливает выполнение функции до resolved промиса' },
      { line: 6, text: 'response.ok — true если статус 200-299. Fetch не бросает ошибку при 4xx/5xx!' },
      { line: 10, text: 'await response.json() — парсит тело ответа как JSON (тоже промис)' },
      { line: 19, text: 'await Promise.all([...]) — параллельные запросы значительно быстрее последовательных' },
    ],
    tryIt: {
      starterCode: `// Загрузите и отобразите посты
async function fetchPosts() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();

    // Отобразите первые 5 постов
    posts.slice(0, 5).forEach(post => {
      console.log(\`#\${post.id}: \${post.title}\`);
    });
  } catch(e) {
    console.error("Ошибка загрузки:", e.message);
  }
}

fetchPosts();`,
      task: 'Загрузите пост по ID, пользователя и все комментарии к посту параллельно',
    },
    quiz: [
      {
        question: 'Почему нужно проверять response.ok при работе с fetch?',
        options: [
          'Это улучшает производительность',
          'fetch() не бросает ошибку при статусах 4xx/5xx, только при сетевых ошибках',
          'Браузер требует этой проверки',
          'Чтобы избежать бесконечного цикла',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-13',
    title: 'Замыкания (Closures)',
    description: 'Замыкание — функция, которая помнит переменные из внешней области видимости даже после её завершения. Используется для инкапсуляции, фабрик, каррирования.',
    code: `// Базовое замыкание
function makeCounter(start = 0) {
  let count = start; // скрытая переменная

  return {
    increment: () => ++count,
    decrement: () => --count,
    reset: () => (count = start),
    getValue: () => count,
  };
}

const counter = makeCounter(10);
console.log(counter.increment()); // 11
console.log(counter.increment()); // 12
console.log(counter.decrement()); // 11
console.log(counter.getValue());  // 11

// Каждый вызов — независимый счётчик
const counter2 = makeCounter(0);
counter2.increment();
counter2.increment();
console.log(counter2.getValue()); // 2 (не связан с counter)

// Замыкание с setTimeout
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100); // 0, 1, 2 (let!)
}

// Фабрика функций
function multiplier(factor) {
  return (num) => num * factor;
}
const double = multiplier(2);
const triple = multiplier(3);
console.log(double(5));  // 10
console.log(triple(5));  // 15

// Мемоизация (кэширование)
function memoize(fn) {
  const cache = {};
  return function(n) {
    if (cache[n] !== undefined) return cache[n];
    return (cache[n] = fn(n));
  };
}
const fib = memoize(n => n <= 1 ? n : fib(n-1) + fib(n-2));
console.log(fib(40)); // быстро!`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 3, text: 'count — приватная переменная, доступна только через методы объекта' },
      { line: 5, text: 'Возвращаемые функции "замыкают" переменную count — она живёт пока живут функции' },
      { line: 12, text: 'Каждый вызов makeCounter() создаёт независимую переменную count' },
      { line: 25, text: 'let в for создаёт новую переменную для каждой итерации — замыкание работает корректно' },
      { line: 38, text: 'Мемоизация — кэшируем результаты, не пересчитываем одно и то же' },
    ],
    tryIt: {
      starterCode: `// Создайте генератор ID
function createIdGenerator(prefix) {
  let lastId = 0;
  return {
    next: () => \`\${prefix}-\${++lastId}\`,
    reset: () => { lastId = 0; },
    current: () => lastId,
  };
}

const userIds = createIdGenerator("USER");
console.log(userIds.next()); // USER-1
console.log(userIds.next()); // USER-2
console.log(userIds.next()); // USER-3`,
      task: 'Создайте счётчик с ограничением min/max используя замыкание',
    },
    quiz: [
      {
        question: 'Что такое замыкание в JavaScript?',
        options: [
          'Способ закрыть браузерное окно',
          'Функция, которая запоминает переменные внешней области видимости',
          'Метод для блокировки переменных',
          'Тип объекта в JavaScript',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-14',
    title: 'Классы и ООП',
    description: 'class — синтаксический сахар над прототипами. constructor, методы, геттеры/сеттеры, наследование через extends, статические методы, приватные поля (#).',
    code: `class Animal {
  #name; // приватное поле

  constructor(name, sound) {
    this.#name = name;
    this.sound = sound;
  }

  speak() {
    return \`\${this.#name} говорит: \${this.sound}!\`;
  }

  get name() { return this.#name; }
  set name(value) {
    if (!value) throw new Error("Имя обязательно");
    this.#name = value;
  }

  static create(name, sound) {
    return new Animal(name, sound);
  }
}

// Наследование
class Dog extends Animal {
  constructor(name) {
    super(name, "Гав"); // вызов родительского constructor
    this.tricks = [];
  }

  learn(trick) {
    this.tricks.push(trick);
    return this;
  }

  showTricks() {
    return \`\${this.name} умеет: \${this.tricks.join(", ")}\`;
  }
}

const cat = Animal.create("Мурка", "Мяу");
console.log(cat.speak());      // Мурка говорит: Мяу!

const dog = new Dog("Рекс");
dog.learn("сидеть").learn("лежать").learn("апорт");
console.log(dog.speak());      // Рекс говорит: Гав!
console.log(dog.showTricks()); // Рекс умеет: сидеть, лежать, апорт`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: '#name — приватное поле, доступно только внутри класса (ES2022)' },
      { line: 13, text: 'get name() — геттер, обращаемся как свойство: cat.name' },
      { line: 19, text: 'static — метод класса, вызывается на самом классе, не на экземпляре' },
      { line: 25, text: 'extends — наследование. Dog получает все методы Animal' },
      { line: 27, text: 'super() — ОБЯЗАТЕЛЬНО вызвать в constructor до обращения к this' },
      { line: 34, text: 'return this — позволяет цепочечные вызовы (method chaining)' },
    ],
    tryIt: {
      starterCode: `class BankAccount {
  #balance = 0;

  constructor(owner, initialBalance = 0) {
    this.owner = owner;
    this.#balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    // Добавьте логику
  }

  withdraw(amount) {
    // Добавьте логику с проверкой баланса
  }

  get balance() { return this.#balance; }
}

const acc = new BankAccount("Ali", 1000);
acc.deposit(500);
acc.withdraw(200);
console.log(acc.balance); // 1300`,
      task: 'Реализуйте методы deposit и withdraw с проверками',
    },
    quiz: [
      {
        question: 'Что делает ключевое слово super() в constructor дочернего класса?',
        options: [
          'Создаёт суперпользователя',
          'Вызывает constructor родительского класса',
          'Наследует все методы',
          'Удаляет родительский класс',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-15',
    title: 'localStorage и sessionStorage',
    description: 'Web Storage API позволяет хранить данные в браузере. localStorage сохраняется между сессиями, sessionStorage — только на время вкладки. Хранит только строки.',
    code: `// localStorage — постоянное хранилище
localStorage.setItem("user", JSON.stringify({ name: "Ali", age: 25 }));
const user = JSON.parse(localStorage.getItem("user"));
console.log(user.name); // Ali

localStorage.removeItem("user");
localStorage.clear(); // очистить всё

// sessionStorage — до закрытия вкладки
sessionStorage.setItem("cartId", "cart-123");
console.log(sessionStorage.getItem("cartId")); // cart-123

// Паттерн: хранение настроек
const settings = {
  theme: "dark",
  language: "ru",
  fontSize: 16,
};

function saveSettings(data) {
  localStorage.setItem("settings", JSON.stringify(data));
}

function loadSettings() {
  const saved = localStorage.getItem("settings");
  return saved ? JSON.parse(saved) : { theme: "light", language: "ru", fontSize: 14 };
}

function updateSetting(key, value) {
  const current = loadSettings();
  current[key] = value;
  saveSettings(current);
}

saveSettings(settings);
updateSetting("theme", "dark");
console.log(loadSettings());`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'JSON.stringify() — конвертирует объект/массив в строку для хранения' },
      { line: 3, text: 'JSON.parse() — обратно преобразует строку в объект/массив' },
      { line: 6, text: 'removeItem() — удаляет один ключ, clear() — очищает всё localStorage' },
      { line: 9, text: 'sessionStorage — те же методы что localStorage, но данные исчезают при закрытии вкладки' },
    ],
    tryIt: {
      starterCode: `// Система настроек темы
function saveTheme(theme) {
  localStorage.setItem("theme", theme);
}

function getTheme() {
  return localStorage.getItem("theme") || "dark";
}

// Переключение темы
const currentTheme = getTheme();
console.log("Текущая тема:", currentTheme);

saveTheme("light");
console.log("Новая тема:", getTheme());`,
      task: 'Создайте систему корзины (массив товаров) сохраняемую в localStorage',
    },
    quiz: [
      {
        question: 'Чем отличается localStorage от sessionStorage?',
        options: [
          'localStorage быстрее',
          'localStorage хранится постоянно, sessionStorage исчезает при закрытии вкладки',
          'sessionStorage хранит больше данных',
          'Нет разницы',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-16',
    title: 'Модули: import и export',
    description: 'ES Modules позволяют разбить код на файлы. export — экспорт функций/переменных, import — импорт. Named exports и default export.',
    code: `// math.js — именованные экспорты
export const PI = 3.14159;
export function add(a, b) { return a + b; }
export const multiply = (a, b) => a * b;

// utils.js — дефолтный экспорт
export default function formatDate(date) {
  return new Intl.DateTimeFormat("ru").format(date);
}

// user.js — смешанный
export const roles = ["user", "admin", "moderator"];
export class User {
  constructor(name) { this.name = name; }
}
export default { create: (name) => new User(name) };

// main.js — импорты
import formatDate from "./utils.js";          // default
import { PI, add, multiply } from "./math.js"; // named
import { roles, User } from "./user.js";       // named
import * as Math from "./math.js";             // все сразу

// Динамический импорт (ленивая загрузка)
async function loadModule() {
  const { default: formatDate } = await import("./utils.js");
  return formatDate(new Date());
}

console.log(add(2, 3));   // 5
console.log(PI);           // 3.14159
console.log(Math.multiply(3, 4)); // 12`,
    language: 'javascript',
    livePreview: false,
    annotations: [
      { line: 2, text: 'export const/function/class — именованный экспорт, импортируется по имени' },
      { line: 7, text: 'export default — один дефолтный экспорт на файл, импортируется без фигурных скобок' },
      { line: 18, text: 'import { PI, add } — деструктуризация именованных экспортов' },
      { line: 20, text: 'import * as Math — все экспорты в объект под именем Math' },
      { line: 23, text: 'await import() — динамический импорт, загружает модуль только когда нужен' },
    ],
    tryIt: {
      starterCode: `// api.js
export const BASE_URL = "https://api.example.com";

export async function getUsers() {
  const res = await fetch(BASE_URL + "/users");
  return res.json();
}

export default { BASE_URL, getUsers };

// main.js
import { BASE_URL, getUsers } from "./api.js";
console.log(BASE_URL);`,
      task: 'Создайте модуль с функциями форматирования (цена, дата, имя) и экспортируйте их',
    },
    quiz: [
      {
        question: 'Сколько default export может быть в одном модуле?',
        options: ['Без ограничений', 'Не более 3', 'Только один', 'Нет такого ограничения'],
        answer: 2,
      },
    ],
  },
];

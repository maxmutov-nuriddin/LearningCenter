export const cssLessons = [
  {
    id: 'css-01',
    title: 'Что такое CSS и способы подключения',
    description: 'CSS (Cascading Style Sheets) задаёт внешний вид HTML элементов. Три способа: внешний файл (link), внутри тега style, инлайн-стиль (атрибут style).',
    code: `<!-- 1. Внешний CSS файл (рекомендуется) -->
<link rel="stylesheet" href="styles.css">

<!-- 2. Внутренний style блок -->
<style>
  body { background: #1a1a2e; color: white; }
  h1 { color: #0f3460; font-size: 2rem; }
</style>

<!-- 3. Инлайн стили (избегать) -->
<h1 style="color: red; font-size: 24px;">Заголовок</h1>

/* styles.css — внешний файл */
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 20px;
  background: #f5f5f5;
}`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 2, text: '<link> подключает внешний CSS. rel="stylesheet" — тип связи' },
      { line: 5, text: '<style> — CSS прямо в HTML документе, обычно в <head>' },
      { line: 11, text: 'style="" — инлайн стиль, самый высокий приоритет, но трудно поддерживать' },
    ],
    tryIt: {
      starterCode: `<style>
  /* Напишите стили здесь */
  h1 {
    color: blue;
  }
</style>
<h1>Привет, CSS!</h1>
<p>Измените цвет и размер текста</p>`,
      task: 'Измените цвет заголовка на красный и размер шрифта параграфа на 18px',
    },
    quiz: [
      {
        question: 'Какой способ подключения CSS считается лучшей практикой?',
        options: ['Инлайн style=""', 'Тег <style>', 'Внешний файл через <link>', 'Все одинаково хороши'],
        answer: 2,
      },
    ],
  },
  {
    id: 'css-02',
    title: 'Селекторы CSS',
    description: 'Селекторы определяют к каким элементам применяется стиль. Типы: тег, класс (.class), id (#id), универсальный (*), группа (,), потомок ( ), дочерний (>), соседний (+).',
    code: `/* Теговый селектор */
p { color: #333; }

/* Классовый */
.highlight { background: yellow; }

/* По ID */
#header { font-size: 24px; }

/* Универсальный */
* { box-sizing: border-box; margin: 0; }

/* Группа */
h1, h2, h3 { font-weight: bold; }

/* Потомок (любой уровень) */
nav a { text-decoration: none; }

/* Прямой дочерний */
ul > li { list-style: disc; }

/* Соседний */
h2 + p { margin-top: 0; }

/* Атрибут */
input[type="text"] { border: 2px solid blue; }
a[href^="https"] { color: green; }`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 2, text: 'Тег p { } — применяется ко всем <p> элементам на странице' },
      { line: 5, text: '.highlight { } — применяется ко всем элементам с class="highlight"' },
      { line: 8, text: '#header { } — только к элементу с id="header" (должен быть один)' },
      { line: 11, text: '* { } — универсальный, применяется ко всем элементам' },
      { line: 17, text: 'nav a { } — любой <a> внутри <nav>, на любом уровне вложенности' },
      { line: 20, text: 'ul > li { } — только прямые дети <ul>, не вложенные' },
      { line: 23, text: 'h2 + p { } — первый <p> сразу после <h2>' },
    ],
    tryIt: {
      starterCode: `<style>
  /* Выберите все параграфы */

  /* Выберите элементы с классом "important" */

  /* Выберите элемент с id="title" */

</style>

<h1 id="title">DevLearn</h1>
<p class="important">Важный текст</p>
<p>Обычный текст</p>`,
      task: 'Напишите 3 разных селектора для стилизации заголовка, важного и обычного параграфа',
    },
    quiz: [
      {
        question: 'Как выбрать все <a> теги внутри элемента с классом nav?',
        options: ['.nav > a', '.nav a', '#nav a', 'nav.a'],
        answer: 1,
      },
    ],
  },
  {
    id: 'css-03',
    title: 'Псевдоклассы и псевдоэлементы',
    description: 'Псевдоклассы (:hover, :focus, :nth-child) меняют стиль в определённом состоянии. Псевдоэлементы (::before, ::after, ::first-line) стилизуют часть элемента.',
    code: `/* Псевдоклассы */
a:hover { color: orange; text-decoration: none; }
a:visited { color: purple; }
a:active { color: red; }
input:focus { outline: 2px solid blue; }
button:disabled { opacity: 0.5; cursor: not-allowed; }

/* nth-child */
li:first-child { font-weight: bold; }
li:last-child { border-bottom: none; }
li:nth-child(2n) { background: #f0f0f0; }
li:nth-child(odd) { background: #e8e8e8; }

/* Псевдоэлементы */
p::first-line { font-size: 1.2em; }
p::first-letter { font-size: 2em; float: left; }

/* ::before и ::after — добавляют контент */
.tag::before { content: "🏷 "; }
.price::after { content: " ₽"; color: green; }
blockquote::before { content: '"'; font-size: 3em; color: #999; }`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 2, text: ':hover — стиль при наведении мыши. Популярен для кнопок и ссылок' },
      { line: 5, text: ':focus — стиль при фокусе на элементе (Tab или клик). Важно для доступности' },
      { line: 9, text: ':nth-child(2n) — каждый чётный элемент (зебра-эффект в таблицах)' },
      { line: 15, text: '::first-line — первая строка параграфа' },
      { line: 18, text: '::before с content добавляет контент ПЕРЕД элементом без изменения HTML' },
      { line: 19, text: '::after — добавляет контент ПОСЛЕ элемента' },
    ],
    tryIt: {
      starterCode: `<style>
  .btn {
    padding: 10px 20px;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }
  /* Добавьте :hover стиль */
  .btn:hover {

  }
</style>
<button class="btn">Наведи на меня</button>`,
      task: 'Добавьте hover эффект к кнопке: изменение фона и трансформация scale(1.05)',
    },
    quiz: [
      {
        question: 'Как добавить контент перед элементом через CSS без изменения HTML?',
        options: [':before { }', '::before { content: "..." }', ':first { }', '::add { }'],
        answer: 1,
      },
    ],
  },
  {
    id: 'css-04',
    title: 'Блочная модель (Box Model)',
    description: 'Каждый HTML элемент — прямоугольный блок: content (контент) → padding (внутренний отступ) → border (граница) → margin (внешний отступ). box-sizing: border-box упрощает расчёт.',
    code: `<style>
.box {
  width: 200px;         /* ширина контента */
  height: 100px;
  padding: 20px;        /* отступ от контента до границы */
  border: 3px solid #3b82f6;
  margin: 30px;         /* отступ от соседних элементов */
  background: #dbeafe;
}

/* border-box: width включает padding + border */
.box-smart {
  box-sizing: border-box;
  width: 200px;         /* ПОЛНАЯ ширина = 200px */
  padding: 20px;
  border: 3px solid orange;
}

/* Общий сброс */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
</style>

<div class="box">Стандартный box</div>
<div class="box-smart">Smart box</div>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 3, text: 'width задаёт ширину ТОЛЬКО контента (без padding и border в content-box)' },
      { line: 5, text: 'padding: 20px — одинаковый отступ со всех 4 сторон. Можно: padding: 10px 20px (верх/низ лево/право)' },
      { line: 6, text: 'border: 3px solid — толщина, стиль (solid/dashed/dotted), цвет' },
      { line: 7, text: 'margin: 30px — внешний отступ. margin: auto центрирует блок' },
      { line: 12, text: 'box-sizing: border-box — ширина включает padding и border, проще считать' },
    ],
    tryIt: {
      starterCode: `<style>
  .card {
    width: 300px;
    /* Добавьте padding, border, margin */
    background: #1e3a5f;
    color: white;
  }
</style>
<div class="card">Карточка с box model</div>`,
      task: 'Создайте карточку с padding 20px, border 2px solid cyan, margin 10px',
    },
    quiz: [
      {
        question: 'Что делает box-sizing: border-box?',
        options: [
          'Убирает все границы',
          'Включает padding и border в общую ширину width',
          'Добавляет тень к блоку',
          'Фиксирует размер блока',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'css-05',
    title: 'Display: block, inline, inline-block',
    description: 'display определяет поведение элемента. block — занимает всю строку, inline — только свой контент, inline-block — как inline но можно задать размер.',
    code: `<style>
/* Block элементы */
.block { display: block; background: #3b82f6; color: white;
  width: 200px; padding: 10px; margin: 5px 0; }

/* Inline элементы */
.inline { display: inline; background: #f59e0b; padding: 5px; }

/* inline-block */
.inline-block {
  display: inline-block;
  width: 100px;
  height: 60px;
  background: #10b981;
  color: white;
  text-align: center;
  line-height: 60px;
  margin: 3px;
}

/* none — скрыть элемент */
.hidden { display: none; }
</style>

<div class="block">Блок 1</div>
<div class="block">Блок 2</div>
<span class="inline">Инлайн 1</span>
<span class="inline">Инлайн 2</span>
<div class="inline-block">Box 1</div>
<div class="inline-block">Box 2</div>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 3, text: 'display: block — всегда начинается с новой строки, занимает 100% ширины' },
      { line: 7, text: 'display: inline — не нарушает поток, нельзя задать width/height' },
      { line: 10, text: 'display: inline-block — сочетание: можно задать размер И элемент inline' },
      { line: 21, text: 'display: none — полностью скрывает элемент и освобождает место' },
    ],
    tryIt: {
      starterCode: `<style>
  .nav-item {
    /* Сделайте кнопки в ряд */
    background: #3b82f6;
    color: white;
    padding: 8px 16px;
  }
</style>
<div class="nav-item">Главная</div>
<div class="nav-item">Курсы</div>
<div class="nav-item">О нас</div>`,
      task: 'Используйте inline-block чтобы элементы меню стояли в одну строку',
    },
    quiz: [
      {
        question: 'Какой display позволяет задать width/height И стоять в строку?',
        options: ['block', 'inline', 'inline-block', 'flex'],
        answer: 2,
      },
    ],
  },
  {
    id: 'css-06',
    title: 'Flexbox — контейнер',
    description: 'Flexbox — современная модель компоновки. display: flex на родителе делает детей flex-элементами. Основные свойства контейнера: flex-direction, justify-content, align-items, flex-wrap.',
    code: `<style>
.container {
  display: flex;
  flex-direction: row;        /* row | column | row-reverse */
  justify-content: space-between; /* главная ось */
  align-items: center;        /* поперечная ось */
  flex-wrap: wrap;
  gap: 10px;
  background: #0f172a;
  padding: 20px;
  min-height: 150px;
}

.item {
  background: #3b82f6;
  color: white;
  padding: 15px 20px;
  border-radius: 8px;
}
</style>

<div class="container">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
</div>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 3, text: 'display: flex — включает flexbox на родителе, дети становятся flex-items' },
      { line: 4, text: 'flex-direction: row — горизонтальная ось (по умолчанию). column — вертикальная' },
      { line: 5, text: 'justify-content — распределение по главной оси: flex-start, center, space-between, space-around' },
      { line: 6, text: 'align-items — выравнивание по поперечной оси: flex-start, center, flex-end, stretch' },
      { line: 7, text: 'flex-wrap: wrap — разрешает перенос на новую строку, nowrap — запрещает' },
      { line: 8, text: 'gap: 10px — отступ между flex-элементами (удобнее чем margin)' },
    ],
    tryIt: {
      starterCode: `<style>
  .flex-nav {
    display: flex;
    background: #1e293b;
    padding: 10px;
    /* Поместите элементы по центру с промежутками */
  }
  .nav-item { color: white; padding: 8px 16px; }
</style>
<nav class="flex-nav">
  <div class="nav-item">Главная</div>
  <div class="nav-item">Курсы</div>
  <div class="nav-item">Войти</div>
</nav>`,
      task: 'Расположите элементы навигации: логотип слева, кнопки по центру, кнопка "Войти" справа',
    },
    quiz: [
      {
        question: 'Какое свойство центрирует flex-items по главной оси?',
        options: ['align-items: center', 'justify-content: center', 'flex-align: center', 'text-align: center'],
        answer: 1,
      },
    ],
  },
  {
    id: 'css-07',
    title: 'Flexbox — свойства дочерних элементов',
    description: 'flex-grow, flex-shrink, flex-basis — управляют размерами flex-элементов. align-self переопределяет align-items для конкретного элемента. order меняет порядок.',
    code: `<style>
.container {
  display: flex;
  gap: 10px;
  background: #0f172a;
  padding: 20px;
  height: 200px;
}

.item { color: white; padding: 10px; border-radius: 6px; }

/* flex-grow: сколько свободного места занять */
.item-1 { flex-grow: 1; background: #3b82f6; }  /* равные части */
.item-2 { flex-grow: 2; background: #10b981; }  /* в 2 раза больше */
.item-3 { flex-grow: 1; background: #f59e0b; }

/* align-self — выравнивание конкретного элемента */
.top    { align-self: flex-start; }
.middle { align-self: center; }
.bottom { align-self: flex-end; }

/* order — изменить порядок */
.last-visual { order: -1; } /* отображается первым */
</style>

<div class="container">
  <div class="item item-1">flex-grow: 1</div>
  <div class="item item-2">flex-grow: 2</div>
  <div class="item item-3">flex-grow: 1</div>
</div>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 13, text: 'flex-grow: 1 — элемент занимает 1 долю свободного места' },
      { line: 14, text: 'flex-grow: 2 — занимает 2 доли, в 2 раза шире элементов с flex-grow: 1' },
      { line: 18, text: 'align-self — переопределяет align-items только для этого элемента' },
      { line: 22, text: 'order: -1 — отображается перед элементами с order: 0 (по умолчанию)' },
    ],
    tryIt: {
      starterCode: `<style>
  .layout {
    display: flex;
    height: 300px;
    gap: 10px;
  }
  .sidebar { background: #1e3a5f; width: 200px; color: white; padding: 10px; }
  .main { background: #0f2942; color: white; padding: 10px; }
</style>
<div class="layout">
  <div class="sidebar">Sidebar</div>
  <div class="main">Основной контент</div>
</div>`,
      task: 'Сделайте main автоматически заполняющим оставшееся пространство используя flex-grow',
    },
    quiz: [
      {
        question: 'Что делает flex-grow: 0?',
        options: [
          'Скрывает элемент',
          'Элемент не растягивается, остаётся своего размера',
          'Элемент сжимается до 0',
          'Удаляет элемент из потока',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'css-08',
    title: 'CSS Grid — базовые понятия',
    description: 'CSS Grid — двумерная система компоновки. grid-template-columns и grid-template-rows определяют структуру. fr — гибкая единица измерения для равномерного распределения.',
    code: `<style>
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;  /* 3 равных столбца */
  grid-template-rows: auto;
  gap: 15px;
  background: #0f172a;
  padding: 20px;
}

/* Разные ширины */
.grid-2 {
  display: grid;
  grid-template-columns: 200px 1fr 2fr; /* фикс + гибкие */
  gap: 10px;
}

/* repeat() */
.grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.item {
  background: #1d4ed8;
  color: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}
</style>

<div class="grid">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
  <div class="item">5</div>
</div>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 3, text: 'display: grid — включает Grid Layout на контейнере' },
      { line: 4, text: '1fr 1fr 1fr — три колонки по одной части (fraction unit) каждая = равные части' },
      { line: 6, text: 'gap: 15px — отступы между строками И столбцами сетки' },
      { line: 13, text: '200px 1fr 2fr — первый фиксированный, второй гибкий, третий в 2 раза шире второго' },
      { line: 20, text: 'repeat(4, 1fr) — 4 одинаковых столбца, короче чем 1fr 1fr 1fr 1fr' },
    ],
    tryIt: {
      starterCode: `<style>
  .cards {
    display: grid;
    /* Создайте 3 колонки по 1fr */

    gap: 16px;
  }
  .card { background: #1e3a5f; color: white; padding: 20px; border-radius: 8px; }
</style>
<div class="cards">
  <div class="card">Курс 1</div>
  <div class="card">Курс 2</div>
  <div class="card">Курс 3</div>
  <div class="card">Курс 4</div>
  <div class="card">Курс 5</div>
  <div class="card">Курс 6</div>
</div>`,
      task: 'Создайте сетку 3x2 из 6 карточек курсов',
    },
    quiz: [
      {
        question: 'Что означает fr в grid-template-columns: 1fr 2fr?',
        options: [
          'fixed ratio — фиксированное соотношение',
          'flexible ratio — первый занимает 1/3, второй 2/3 свободного места',
          'font ratio — размер шрифта',
          'frame — фрейм сетки',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'css-09',
    title: 'CSS Grid — размещение элементов',
    description: 'grid-column и grid-row задают где и сколько ячеек занимает элемент. grid-column: 1 / 3 — от линии 1 до 3. span 2 — растянуть на 2 ячейки.',
    code: `<style>
.layout {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto auto auto;
  gap: 10px;
  background: #0f172a;
  padding: 20px;
}

.item { color: white; padding: 15px; border-radius: 8px; text-align: center; }
.header { grid-column: 1 / 4;    background: #2563eb; } /* вся строка */
.sidebar { grid-row: 2 / 4;      background: #7c3aed; } /* 2 строки */
.main   { grid-column: 2 / 4; grid-row: 2 / 3; background: #0891b2; }
.extra  { grid-column: 2 / 4; grid-row: 3 / 4; background: #059669; }
.footer { grid-column: span 3;   background: #dc2626; } /* span = растянуть */
</style>

<div class="layout">
  <div class="item header">HEADER</div>
  <div class="item sidebar">SIDEBAR</div>
  <div class="item main">MAIN</div>
  <div class="item extra">EXTRA</div>
  <div class="item footer">FOOTER</div>
</div>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 12, text: 'grid-column: 1 / 4 — начинается с линии 1 и заканчивается на 4 (= 3 колонки)' },
      { line: 13, text: 'grid-row: 2 / 4 — занимает 2 строки сетки' },
      { line: 15, text: 'grid-column: span 3 — растянуть на 3 колонки от текущей позиции' },
    ],
    tryIt: {
      starterCode: `<style>
  .page {
    display: grid;
    grid-template-columns: 250px 1fr;
    grid-template-rows: 60px 1fr 40px;
    gap: 10px;
    height: 400px;
  }
  .item { background: #1e3a5f; color: white; padding: 10px; border-radius: 8px; }
</style>
<div class="page">
  <!-- header, sidebar, main, footer -->
  <div class="item">Header</div>
  <div class="item">Sidebar</div>
  <div class="item">Main</div>
  <div class="item">Footer</div>
</div>`,
      task: 'Разместите Header на всю ширину, Sidebar слева, Main справа, Footer внизу',
    },
    quiz: [
      {
        question: 'Что значит grid-column: 1 / span 2?',
        options: [
          'Начать с 1-й, занять 2 столбца',
          'Занять с 1 по 2 строку',
          'Разделить на 2 части',
          'Скрыть 2 столбца',
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'css-10',
    title: 'Позиционирование (position)',
    description: 'position определяет как элемент размещается. static (по умолчанию), relative (смещение от своего места), absolute (от ближайшего relative родителя), fixed (от viewport), sticky.',
    code: `<style>
/* relative — смещение от обычного места */
.relative-demo {
  position: relative;
  top: 20px;
  left: 30px;
  background: #3b82f6;
  color: white;
  padding: 10px;
}

/* absolute — от ближайшего position: relative родителя */
.parent {
  position: relative;
  width: 200px; height: 150px;
  background: #1e3a5f;
  margin: 40px;
}
.badge {
  position: absolute;
  top: -10px; right: -10px;
  background: red; color: white;
  border-radius: 50%;
  width: 24px; height: 24px;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px;
}

/* fixed — остаётся при прокрутке */
.fixed-btn {
  position: fixed;
  bottom: 20px; right: 20px;
  background: #10b981; color: white;
  padding: 12px 20px; border-radius: 50px;
}
</style>

<div class="relative-demo">relative +20px +30px</div>
<div class="parent">
  Карточка
  <span class="badge">3</span>
</div>
<div class="fixed-btn">↑ Наверх</div>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 3, text: 'position: relative — элемент остаётся в потоке, но смещается от своей позиции' },
      { line: 13, text: 'position: relative на родителе — создаёт "контекст позиционирования" для absolute потомков' },
      { line: 18, text: 'position: absolute — выходит из потока, позиционируется от родителя с position' },
      { line: 29, text: 'position: fixed — фиксируется на экране, не прокручивается' },
    ],
    tryIt: {
      starterCode: `<style>
  .card {
    position: relative;
    width: 250px;
    background: #1e3a5f;
    padding: 20px;
    color: white;
  }
  /* Добавьте значок NEW в правом верхнем углу */
  .new-badge {

  }
</style>
<div class="card">
  <div class="new-badge">NEW</div>
  <h3>JavaScript курс</h3>
  <p>Изучите JS с нуля</p>
</div>`,
      task: 'Создайте бейдж "NEW" в правом верхнем углу карточки используя position: absolute',
    },
    quiz: [
      {
        question: 'Position absolute позиционируется относительно чего?',
        options: [
          'Всегда от края браузера',
          'От ближайшего родителя с position отличным от static',
          'От самого элемента',
          'От body всегда',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'css-11',
    title: 'Transition и анимации',
    description: 'transition плавно анимирует изменение CSS свойств. @keyframes создаёт сложные анимации. animation подключает keyframes к элементу.',
    code: `<style>
/* Transition */
.btn {
  background: #3b82f6;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn:hover {
  background: #1d4ed8;
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(59,130,246,0.5);
}

/* @keyframes анимация */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.1); }
}

.animated-card {
  background: #1e3a5f;
  color: white;
  padding: 20px;
  border-radius: 12px;
  animation: fadeIn 0.5s ease forwards;
}

.pulse-dot {
  width: 15px; height: 15px;
  background: #10b981;
  border-radius: 50%;
  animation: pulse 1.5s ease infinite;
}
</style>

<button class="btn">Наведи на меня</button>
<div class="animated-card" style="margin:20px 0">Карточка с анимацией появления</div>
<div class="pulse-dot"></div>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 10, text: 'transition: all 0.3s ease — анимировать все свойства за 0.3с с ease-кривой' },
      { line: 14, text: 'transform: translateY(-3px) — поднять на 3px вверх. Не влияет на поток!' },
      { line: 19, text: '@keyframes fadeIn — определяет ключевые кадры анимации' },
      { line: 29, text: 'animation: pulse 1.5s ease infinite — бесконечное повторение анимации' },
    ],
    tryIt: {
      starterCode: `<style>
  .loading-dot {
    width: 20px;
    height: 20px;
    background: #3b82f6;
    border-radius: 50%;
    /* Добавьте анимацию прыжка */
  }

  @keyframes bounce {
    /* Опишите ключевые кадры */
  }
</style>
<div class="loading-dot"></div>`,
      task: 'Создайте анимацию прыжка мяча (вверх-вниз) с помощью @keyframes',
    },
    quiz: [
      {
        question: 'Какое свойство используется для плавного перехода при hover?',
        options: ['animation', 'transition', 'transform', 'keyframes'],
        answer: 1,
      },
    ],
  },
  {
    id: 'css-12',
    title: 'CSS переменные (Custom Properties)',
    description: 'CSS переменные (--var-name) хранят значения для переиспользования. Объявляются в :root. Меняя одну переменную, обновляется весь дизайн.',
    code: `<style>
:root {
  --primary: #3b82f6;
  --secondary: #10b981;
  --bg-dark: #0f172a;
  --text-light: #f1f5f9;
  --spacing-md: 16px;
  --border-radius: 8px;
  --shadow: 0 4px 6px rgba(0,0,0,0.3);
}

.card {
  background: var(--bg-dark);
  color: var(--text-light);
  padding: var(--spacing-md);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  border: 2px solid var(--primary);
}

.btn-primary {
  background: var(--primary);
  color: white;
  padding: 10px var(--spacing-md);
  border-radius: var(--border-radius);
  border: none; cursor: pointer;
}

/* Тёмная/светлая тема */
[data-theme="light"] {
  --bg-dark: #ffffff;
  --text-light: #1a1a1a;
}
</style>

<div class="card">
  <h3>CSS Переменные</h3>
  <p>Мощный инструмент для создания тем</p>
  <button class="btn-primary">Действие</button>
</div>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 2, text: ':root — псевдокласс корневого элемента, здесь объявляются глобальные переменные' },
      { line: 3, text: '--primary: #3b82f6 — объявление переменной. Имя начинается с двух дефисов' },
      { line: 14, text: 'var(--bg-dark) — использование переменной. Можно передать запасное значение: var(--color, #fff)' },
      { line: 30, text: '[data-theme="light"] — переопределение переменных для светлой темы' },
    ],
    tryIt: {
      starterCode: `<style>
  :root {
    --accent: #f59e0b;
    /* Добавьте ещё 3 переменные */
  }
  .hero {
    background: var(--accent);
    /* Используйте переменные */
  }
</style>
<div class="hero">
  <h1>Привет!</h1>
</div>`,
      task: 'Создайте систему переменных для цветовой темы и используйте их в карточке',
    },
    quiz: [
      {
        question: 'Как использовать CSS переменную --color в свойстве?',
        options: ['color: --color', 'color: $color', 'color: var(--color)', 'color: #{--color}'],
        answer: 2,
      },
    ],
  },
  {
    id: 'css-13',
    title: 'Media Queries — адаптивный дизайн',
    description: 'Media queries адаптируют дизайн под размер экрана. Mobile-first подход: сначала стили для мобильных, потом @media (min-width: ...) для больших экранов.',
    code: `<style>
/* Mobile First (основные стили для мобильных) */
.container {
  padding: 10px;
  font-size: 14px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr; /* 1 колонка на мобильных */
  gap: 10px;
}

/* Планшет */
@media (min-width: 768px) {
  .container { padding: 20px; font-size: 16px; }
  .grid { grid-template-columns: 1fr 1fr; }
}

/* Десктоп */
@media (min-width: 1024px) {
  .container { max-width: 1200px; margin: 0 auto; }
  .grid { grid-template-columns: repeat(3, 1fr); }
}

/* Специальные */
@media (prefers-color-scheme: dark) {
  body { background: #0f172a; color: white; }
}

@media print {
  .no-print { display: none; }
}

.card {
  background: #1e3a5f;
  color: white;
  padding: 20px;
  border-radius: 8px;
}
</style>

<div class="container">
  <div class="grid">
    <div class="card">Карточка 1</div>
    <div class="card">Карточка 2</div>
    <div class="card">Карточка 3</div>
  </div>
</div>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 3, text: 'Базовые стили — для мобильных. Mobile-first лучшая практика' },
      { line: 15, text: '@media (min-width: 768px) — стили применяются при ширине 768px и более (планшет)' },
      { line: 21, text: 'max-width: 1200px; margin: 0 auto — ограничивает и центрирует контент на больших экранах' },
      { line: 26, text: 'prefers-color-scheme — определяет тёмную/светлую тему системы' },
    ],
    tryIt: {
      starterCode: `<style>
  .nav {
    display: flex;
    flex-direction: column; /* мобиль */
    gap: 10px;
    background: #1e3a5f;
    padding: 10px;
  }
  /* Добавьте media query для горизонтального nav на 600px+ */
</style>
<nav class="nav">
  <a href="#" style="color:white">Главная</a>
  <a href="#" style="color:white">Курсы</a>
  <a href="#" style="color:white">Войти</a>
</nav>`,
      task: 'На мобильном — вертикальное меню, на 600px+ — горизонтальное',
    },
    quiz: [
      {
        question: 'Что такое Mobile First подход?',
        options: [
          'Сначала делать мобильное приложение',
          'Базовые стили для мобильных, потом расширять для больших экранов через min-width',
          'Использовать только мобильный дизайн',
          'Проверять сначала на мобильных',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'css-14',
    title: 'Типографика и шрифты',
    description: 'font-family, font-size, font-weight, line-height, letter-spacing — основные свойства текста. Google Fonts подключается через link. rem и em — относительные единицы.',
    code: `<style>
/* Подключение Google Fonts (в HTML: <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">) */

body {
  font-family: 'Inter', -apple-system, sans-serif;
  font-size: 16px;       /* базовый размер = 1rem */
  line-height: 1.6;      /* межстрочный интервал */
  color: #e2e8f0;
}

h1 { font-size: 2.5rem; font-weight: 700; letter-spacing: -0.025em; }
h2 { font-size: 1.875rem; font-weight: 600; }
h3 { font-size: 1.25rem; font-weight: 600; }
p  { font-size: 1rem; line-height: 1.8; }

.code { font-family: 'JetBrains Mono', monospace; font-size: 0.875rem; }
.uppercase { text-transform: uppercase; letter-spacing: 0.1em; }
.truncate { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>

<h1>Заголовок H1 — 2.5rem</h1>
<h2>Подзаголовок H2 — 1.875rem</h2>
<p>Параграф текста с line-height 1.8. Читается легко и комфортно.</p>
<p class="code">const code = "monospacefont";</p>
<p class="uppercase">uppercase letter-spacing</p>
<p class="truncate" style="width:200px">Очень длинный текст который обрежется...</p>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 5, text: 'font-family: список шрифтов через запятую — браузер берёт первый доступный' },
      { line: 6, text: 'font-size: 16px = 1rem. Базовый размер для rem расчётов' },
      { line: 7, text: 'line-height: 1.6 — безразмерный множитель от font-size, рекомендуется 1.5-1.8' },
      { line: 11, text: 'rem — от корневого font-size. Em — от родительского. rem предпочтительнее' },
      { line: 17, text: 'text-overflow: ellipsis — добавляет "..." при обрезке текста (нужно overflow:hidden)' },
    ],
    tryIt: {
      starterCode: `<style>
  .hero-title {
    /* font-size: 3rem */
    /* font-weight: 800 */
    /* letter-spacing: отрицательный */
    /* gradient текст */
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
</style>
<h1 class="hero-title">DevLearn</h1>`,
      task: 'Создайте градиентный заголовок с font-size 3rem и letter-spacing',
    },
    quiz: [
      {
        question: 'Чем отличается rem от em?',
        options: [
          'Нет разницы',
          'rem — от корневого (html) font-size, em — от родительского font-size',
          'rem — пиксели, em — проценты',
          'em больше rem',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'css-15',
    title: 'Box Shadow и фильтры',
    description: 'box-shadow добавляет тени к элементам. text-shadow — к тексту. filter применяет графические эффекты: blur, brightness, contrast, grayscale.',
    code: `<style>
/* Box shadows */
.shadow-sm  { box-shadow: 0 1px 3px rgba(0,0,0,0.3); }
.shadow-md  { box-shadow: 0 4px 6px rgba(0,0,0,0.4); }
.shadow-lg  { box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
.shadow-glow { box-shadow: 0 0 20px rgba(59,130,246,0.8); }
.shadow-inner { box-shadow: inset 0 2px 4px rgba(0,0,0,0.5); }

/* Text shadow */
.text-shadow { text-shadow: 0 2px 4px rgba(0,0,0,0.5); }
.text-glow { text-shadow: 0 0 10px #3b82f6, 0 0 20px #3b82f6; }

/* Filters */
.blur { filter: blur(3px); }
.bright { filter: brightness(1.3); }
.grayscale { filter: grayscale(100%); }
.sepia { filter: sepia(80%); }
.contrast { filter: contrast(150%); }

/* Backdrop filter (размытие фона) */
.glass {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 12px;
  padding: 20px;
  color: white;
}

.demo { padding:10px; margin:8px 0; background:#1e3a5f; color:white; border-radius:8px; }
</style>

<div class="demo shadow-lg">shadow-lg</div>
<div class="demo shadow-glow">shadow-glow (синяя подсветка)</div>
<h2 class="text-glow" style="color:#3b82f6;padding:10px">Неоновый заголовок</h2>
<div style="background:linear-gradient(135deg,#667eea,#764ba2);padding:40px;border-radius:12px">
  <div class="glass">Glassmorphism эффект</div>
</div>`,
    language: 'css',
    livePreview: true,
    annotations: [
      { line: 3, text: 'box-shadow: x y blur spread color — горизонтальное смещение, вертикальное, размытие, распространение, цвет' },
      { line: 6, text: '0 0 20px rgba(59,130,246,0.8) — тень без смещения = свечение (glow effect)' },
      { line: 7, text: 'inset — тень внутри элемента, а не снаружи' },
      { line: 20, text: 'backdrop-filter: blur — размывает ФОН за элементом, создаёт стекло (glassmorphism)' },
    ],
    tryIt: {
      starterCode: `<style>
  .card {
    background: #1e3a5f;
    padding: 24px;
    border-radius: 12px;
    color: white;
    /* Добавьте красивую тень */

  }
  .card:hover {
    /* Усильте тень при наведении */
  }
</style>
<div class="card">
  <h3>Карточка курса</h3>
  <p>HTML и CSS основы</p>
</div>`,
      task: 'Добавьте красивую тень к карточке и более сильную при hover',
    },
    quiz: [
      {
        question: 'Как создать эффект свечения (glow) вместо обычной тени?',
        options: [
          'filter: glow()',
          'box-shadow с нулевыми смещениями и большим blur',
          'border: glow',
          'outline: glow',
        ],
        answer: 1,
      },
    ],
  },
];

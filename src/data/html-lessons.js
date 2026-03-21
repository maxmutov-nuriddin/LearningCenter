export const htmlLessons = [
  {
    id: 'html-01',
    title: 'DOCTYPE и структура HTML',
    description: 'Каждый HTML документ начинается с объявления DOCTYPE. Это сообщает браузеру, что перед ним HTML5 документ. Базовая структура состоит из тегов html, head и body.',
    code: `<!DOCTYPE html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Моя страница</title>
  </head>
  <body>
    <h1>Привет, мир!</h1>
  </body>
</html>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 1, text: '<!DOCTYPE html> — объявляет тип документа HTML5, обязателен в начале каждого HTML файла' },
      { line: 2, text: '<html lang="ru"> — корневой тег, обёртывает весь документ. lang указывает язык страницы' },
      { line: 3, text: '<head> — содержит мета-информацию: заголовок, кодировку, стили, скрипты (не отображается)' },
      { line: 4, text: '<meta charset="UTF-8"> — задаёт кодировку UTF-8, поддерживает все языки мира' },
      { line: 5, text: '<title> — заголовок вкладки браузера, виден в табе и в поисковиках' },
      { line: 6, text: '</head> — закрывающий тег секции head' },
      { line: 7, text: '<body> — всё видимое содержимое страницы находится здесь' },
      { line: 8, text: '<h1> — главный заголовок страницы, самый крупный' },
      { line: 9, text: '</body> и </html> — закрывающие теги, обязательны' },
    ],
    tryIt: {
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Моя первая страница</title>
  </head>
  <body>
    <!-- Напишите свой заголовок h1 здесь -->

  </body>
</html>`,
      task: 'Добавьте тег <h1> с текстом "Я учу HTML!" внутри <body>',
    },
    quiz: [
      {
        question: 'Для чего нужен <!DOCTYPE html>?',
        options: [
          'Для оформления страницы',
          'Чтобы браузер знал, что это HTML5 документ',
          'Для подключения CSS',
          'Это комментарий',
        ],
        answer: 1,
      },
      {
        question: 'Где находится видимый контент страницы?',
        options: ['В <head>', 'В <html>', 'В <body>', 'В <title>'],
        answer: 2,
      },
    ],
  },
  {
    id: 'html-02',
    title: 'Теги заголовков h1–h6',
    description: 'HTML имеет 6 уровней заголовков — от h1 (самый большой) до h6 (самый маленький). h1 используется один раз на странице как главный заголовок.',
    code: `<h1>Заголовок первого уровня</h1>
<h2>Заголовок второго уровня</h2>
<h3>Заголовок третьего уровня</h3>
<h4>Заголовок четвёртого уровня</h4>
<h5>Заголовок пятого уровня</h5>
<h6>Заголовок шестого уровня</h6>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 1, text: '<h1> — самый важный заголовок страницы, SEO-значимый, используется один раз' },
      { line: 2, text: '<h2> — подзаголовок секций, может использоваться несколько раз' },
      { line: 3, text: '<h3> — заголовок подразделов внутри h2' },
      { line: 4, text: '<h4>–<h6> — редко используемые вложенные заголовки для глубокой иерархии' },
    ],
    tryIt: {
      starterCode: `<!-- Создайте иерархию заголовков для статьи о программировании -->
<h1>Программирование</h1>
<!-- Добавьте h2 для "Языки программирования" -->

<!-- Добавьте h3 для "JavaScript" -->
`,
      task: 'Создайте структуру заголовков: h1 → h2 → h3 → h4',
    },
    quiz: [
      {
        question: 'Сколько раз рекомендуется использовать <h1> на странице?',
        options: ['Без ограничений', 'Только один раз', 'Максимум два раза', 'Не используется'],
        answer: 1,
      },
    ],
  },
  {
    id: 'html-03',
    title: 'Параграфы и текст',
    description: 'Тег <p> создаёт параграф. Теги <strong>, <em>, <mark>, <del>, <ins> форматируют текст. <br> делает перенос строки, <hr> — горизонтальную линию.',
    code: `<p>Это обычный параграф текста.</p>
<p>Второй параграф с <strong>жирным</strong> и <em>курсивным</em> текстом.</p>
<p>Текст с <mark>выделением</mark> и <del>зачёркиванием</del>.</p>
<p>Строка первая<br>Строка вторая</p>
<hr>
<p><small>Мелкий текст</small> и <sup>верхний</sup> индекс, <sub>нижний</sub> индекс.</p>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 1, text: '<p> — параграф, добавляет отступы сверху и снизу автоматически' },
      { line: 2, text: '<strong> — жирный текст (семантически важный), <em> — курсив (акцент)' },
      { line: 3, text: '<mark> — выделение маркером, <del> — зачёркнутый (удалённый) текст' },
      { line: 4, text: '<br> — принудительный перенос строки внутри параграфа' },
      { line: 5, text: '<hr> — горизонтальная разделительная линия' },
      { line: 6, text: '<small> — мелкий текст, <sup> — верхний индекс (x²), <sub> — нижний (H₂O)' },
    ],
    tryIt: {
      starterCode: `<p>Напишите параграф о себе.</p>
<!-- Добавьте жирное и курсивное выделение -->
`,
      task: 'Создайте параграф с жирным именем и курсивной профессией',
    },
    quiz: [
      {
        question: 'Какой тег делает текст жирным И семантически важным?',
        options: ['<b>', '<strong>', '<bold>', '<em>'],
        answer: 1,
      },
    ],
  },
  {
    id: 'html-04',
    title: 'Ссылки — тег <a>',
    description: 'Тег <a> создаёт гиперссылку. Атрибут href задаёт адрес, target="_blank" открывает в новой вкладке. Ссылки могут вести на страницы, email, телефон, якоря.',
    code: `<!-- Внешняя ссылка -->
<a href="https://google.com" target="_blank">Открыть Google</a>

<!-- Внутренняя ссылка -->
<a href="/about">О нас</a>

<!-- Email ссылка -->
<a href="mailto:info@example.com">Написать нам</a>

<!-- Телефон -->
<a href="tel:+998901234567">+998 90 123-45-67</a>

<!-- Якорная ссылка -->
<a href="#section1">Перейти к секции</a>
<div id="section1">Секция 1</div>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 2, text: 'href — атрибут с URL-адресом. target="_blank" открывает ссылку в новой вкладке' },
      { line: 5, text: 'Относительный путь /about ведёт на страницу того же сайта' },
      { line: 8, text: 'mailto: открывает почтовый клиент с заполненным адресом получателя' },
      { line: 11, text: 'tel: на мобильных устройствах инициирует звонок' },
      { line: 14, text: '#section1 прокручивает страницу до элемента с id="section1"' },
    ],
    tryIt: {
      starterCode: `<!-- Создайте три ссылки: внешнюю, email и якорную -->
<a href="">Внешняя ссылка</a>
`,
      task: 'Создайте ссылку на Google, которая открывается в новой вкладке',
    },
    quiz: [
      {
        question: 'Как открыть ссылку в новой вкладке?',
        options: ['href="new"', 'target="_blank"', 'open="new"', 'link="new"'],
        answer: 1,
      },
    ],
  },
  {
    id: 'html-05',
    title: 'Изображения — тег <img>',
    description: 'Тег <img> вставляет изображение. src задаёт путь, alt — альтернативный текст (важен для SEO и доступности). width и height задают размеры.',
    code: `<!-- Изображение из интернета -->
<img src="https://picsum.photos/300/200" alt="Случайное фото" width="300">

<!-- Изображение с описанием -->
<figure>
  <img src="https://picsum.photos/400/250" alt="Природа" style="max-width:100%">
  <figcaption>Красивый пейзаж</figcaption>
</figure>

<!-- Lazy loading -->
<img src="https://picsum.photos/200/150" alt="Фото" loading="lazy">`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 2, text: 'src — путь к изображению (URL или локальный путь). alt — обязательный текст замены' },
      { line: 5, text: '<figure> — семантический контейнер для изображения с подписью' },
      { line: 6, text: 'style="max-width:100%" делает изображение адаптивным' },
      { line: 7, text: '<figcaption> — подпись к изображению внутри figure' },
      { line: 10, text: 'loading="lazy" — браузер загружает изображение только когда оно появляется в видимой зоне' },
    ],
    tryIt: {
      starterCode: `<!-- Вставьте изображение с alt текстом -->
<img src="https://picsum.photos/300/200" alt="">
`,
      task: 'Добавьте alt текст к изображению и задайте ширину 250px',
    },
    quiz: [
      {
        question: 'Для чего нужен атрибут alt у изображения?',
        options: [
          'Для изменения размера',
          'Для доступности и SEO, текст когда изображение не загрузилось',
          'Для добавления ссылки',
          'Для стилизации',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'html-06',
    title: 'Списки: ul, ol, li',
    description: '<ul> — маркированный список, <ol> — нумерованный, <li> — элемент списка. Списки можно вкладывать друг в друга. <dl>, <dt>, <dd> — список определений.',
    code: `<!-- Маркированный список -->
<ul>
  <li>JavaScript</li>
  <li>Python</li>
  <li>TypeScript</li>
</ul>

<!-- Нумерованный список -->
<ol>
  <li>Установить Node.js</li>
  <li>Создать проект</li>
  <li>Написать код</li>
</ol>

<!-- Вложенный список -->
<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
    </ul>
  </li>
  <li>Backend</li>
</ul>

<!-- Список определений -->
<dl>
  <dt>HTML</dt>
  <dd>Язык разметки гипертекста</dd>
  <dt>CSS</dt>
  <dd>Каскадные таблицы стилей</dd>
</dl>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 2, text: '<ul> (unordered list) — маркированный список, по умолчанию с точками' },
      { line: 3, text: '<li> (list item) — каждый элемент списка оборачивается в li' },
      { line: 9, text: '<ol> (ordered list) — нумерованный список, автоматически нумерует элементы' },
      { line: 17, text: 'Вложенный <ul> внутри <li> создаёт подсписок с отступом' },
      { line: 26, text: '<dl> — список определений, <dt> — термин, <dd> — описание термина' },
    ],
    tryIt: {
      starterCode: `<!-- Создайте список ваших любимых технологий -->
<ul>
  <li>Ваш пункт</li>
</ul>`,
      task: 'Создайте нумерованный список шагов для изучения программирования',
    },
    quiz: [
      {
        question: 'Какой тег создаёт нумерованный список?',
        options: ['<ul>', '<ol>', '<li>', '<dl>'],
        answer: 1,
      },
    ],
  },
  {
    id: 'html-07',
    title: 'Таблицы — table, tr, td, th',
    description: 'HTML таблицы структурируют данные в строки и столбцы. <table> — контейнер, <tr> — строка, <td> — ячейка, <th> — заголовок, <thead>/<tbody>/<tfoot> — секции.',
    code: `<table border="1" style="border-collapse:collapse;width:100%">
  <thead>
    <tr>
      <th>Имя</th>
      <th>Язык</th>
      <th>Опыт</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Алишер</td>
      <td>JavaScript</td>
      <td>2 года</td>
    </tr>
    <tr>
      <td>Камила</td>
      <td>Python</td>
      <td>3 года</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="3">Всего: 2 разработчика</td>
    </tr>
  </tfoot>
</table>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 1, text: '<table> — контейнер таблицы. border-collapse:collapse убирает двойные границы' },
      { line: 2, text: '<thead> — секция заголовков таблицы' },
      { line: 3, text: '<tr> (table row) — строка таблицы' },
      { line: 4, text: '<th> (table header) — заголовок столбца, по умолчанию жирный и по центру' },
      { line: 9, text: '<tbody> — тело таблицы с данными' },
      { line: 11, text: '<td> (table data) — обычная ячейка с данными' },
      { line: 23, text: 'colspan="3" — объединяет ячейку на 3 столбца' },
    ],
    tryIt: {
      starterCode: `<table border="1" style="border-collapse:collapse">
  <tr>
    <th>Предмет</th>
    <th>Оценка</th>
  </tr>
  <!-- Добавьте строки с данными -->
</table>`,
      task: 'Добавьте 3 строки с предметами и оценками',
    },
    quiz: [
      {
        question: 'Какой тег создаёт строку в таблице?',
        options: ['<td>', '<th>', '<tr>', '<row>'],
        answer: 2,
      },
    ],
  },
  {
    id: 'html-08',
    title: 'Формы — form, input, button',
    description: 'Форма собирает данные от пользователя. <form> — контейнер, <input> — поле ввода, <label> — подпись, <button> — кнопка. Атрибут type определяет тип поля.',
    code: `<form action="/submit" method="POST">
  <!-- Текстовое поле -->
  <label for="name">Имя:</label>
  <input type="text" id="name" name="name" placeholder="Введите имя" required>

  <!-- Email поле -->
  <label for="email">Email:</label>
  <input type="email" id="email" name="email" placeholder="example@mail.com">

  <!-- Пароль -->
  <label for="pwd">Пароль:</label>
  <input type="password" id="pwd" name="password" minlength="8">

  <!-- Число -->
  <label for="age">Возраст:</label>
  <input type="number" id="age" min="1" max="100" value="25">

  <!-- Чекбокс -->
  <input type="checkbox" id="agree" name="agree">
  <label for="agree">Принимаю условия</label>

  <!-- Кнопка отправки -->
  <button type="submit">Отправить</button>
  <button type="reset">Сбросить</button>
</form>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 1, text: 'action="/submit" — куда отправить данные. method="POST" — метод HTTP запроса' },
      { line: 3, text: '<label for="name"> — связывает подпись с полем через атрибут for=id поля' },
      { line: 4, text: 'type="text" — текстовое поле. required — обязательное заполнение' },
      { line: 7, text: 'type="email" — браузер валидирует формат email автоматически' },
      { line: 11, text: 'type="password" — скрывает введённый текст звёздочками' },
      { line: 18, text: 'type="checkbox" — флажок, можно включить/отключить' },
      { line: 22, text: 'type="submit" — кнопка отправки формы' },
    ],
    tryIt: {
      starterCode: `<form>
  <label for="username">Логин:</label>
  <input type="text" id="username" placeholder="Введите логин">
  <!-- Добавьте поле email и кнопку -->
</form>`,
      task: 'Создайте форму регистрации с полями: имя, email, пароль и кнопкой',
    },
    quiz: [
      {
        question: 'Какой type у input для email с автоматической валидацией?',
        options: ['type="text"', 'type="mail"', 'type="email"', 'type="address"'],
        answer: 2,
      },
    ],
  },
  {
    id: 'html-09',
    title: 'Типы полей input',
    description: 'HTML5 добавил множество типов input: date, color, range, file, radio, tel и другие. Каждый тип даёт специализированный виджет в браузере.',
    code: `<!-- Дата -->
<input type="date" value="2024-01-15">

<!-- Цвет -->
<input type="color" value="#3b82f6">

<!-- Ползунок -->
<input type="range" min="0" max="100" value="50">

<!-- Файл -->
<input type="file" accept="image/*">

<!-- Радиокнопки -->
<input type="radio" name="lang" id="js" value="js">
<label for="js">JavaScript</label>
<input type="radio" name="lang" id="py" value="py">
<label for="py">Python</label>

<!-- Телефон -->
<input type="tel" placeholder="+998 90 123-45-67">

<!-- Скрытое поле -->
<input type="hidden" name="csrf" value="token123">`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 2, text: 'type="date" — встроенный выбор даты, формат YYYY-MM-DD' },
      { line: 5, text: 'type="color" — colour picker, возвращает HEX цвет' },
      { line: 8, text: 'type="range" — ползунок с min/max/step значениями' },
      { line: 11, text: 'type="file" — диалог выбора файла. accept фильтрует типы' },
      { line: 14, text: 'type="radio" — группируются по name. Можно выбрать только один' },
      { line: 20, text: 'type="hidden" — невидимое поле для передачи данных (CSRF токены и т.д.)' },
    ],
    tryIt: {
      starterCode: `<!-- Создайте форму опроса -->
<form>
  <p>Ваш любимый язык?</p>
  <input type="radio" name="lang" value="js" id="js">
  <label for="js">JavaScript</label><br>
  <!-- Добавьте ещё 2 радиокнопки -->
</form>`,
      task: 'Добавьте поля для выбора даты рождения и ползунок для оценки (1-10)',
    },
    quiz: [
      {
        question: 'Как сгруппировать radio кнопки чтобы выбрать только одну?',
        options: ['Одинаковый id', 'Одинаковый name', 'Атрибут group', 'Обернуть в fieldset'],
        answer: 1,
      },
    ],
  },
  {
    id: 'html-10',
    title: 'textarea и select',
    description: '<textarea> — многострочное текстовое поле. <select> создаёт выпадающий список с опциями <option>. <optgroup> группирует опции.',
    code: `<!-- Многострочный текст -->
<label for="bio">О себе:</label>
<textarea id="bio" name="bio" rows="4" cols="50"
  placeholder="Расскажите о себе..."></textarea>

<!-- Выпадающий список -->
<label for="city">Город:</label>
<select id="city" name="city">
  <option value="">-- Выберите город --</option>
  <optgroup label="Узбекистан">
    <option value="tashkent">Ташкент</option>
    <option value="samarkand">Самарканд</option>
    <option value="bukhara">Бухара</option>
  </optgroup>
  <optgroup label="Казахстан">
    <option value="almaty">Алматы</option>
  </optgroup>
</select>

<!-- Множественный выбор -->
<select name="skills" multiple size="3">
  <option value="html">HTML</option>
  <option value="css" selected>CSS</option>
  <option value="js">JavaScript</option>
</select>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 3, text: 'rows и cols — количество видимых строк и символов. Можно изменять размер' },
      { line: 8, text: '<select> создаёт выпадающий список' },
      { line: 9, text: '<option value=""> — пустое значение как заглушка-подсказка' },
      { line: 10, text: '<optgroup> группирует опции под общим заголовком label' },
      { line: 20, text: 'multiple — позволяет выбирать несколько опций (зажать Ctrl/Cmd)' },
      { line: 22, text: 'selected — предвыбранное значение по умолчанию' },
    ],
    tryIt: {
      starterCode: `<form>
  <select name="language">
    <option value="">Выберите язык</option>
    <!-- Добавьте опции -->
  </select>
</form>`,
      task: 'Создайте select с 5 языками программирования',
    },
    quiz: [
      {
        question: 'Какой атрибут у select позволяет выбрать несколько значений?',
        options: ['multi', 'multiple', 'multiselect', 'select-many'],
        answer: 1,
      },
    ],
  },
  {
    id: 'html-11',
    title: 'Семантические теги HTML5',
    description: 'Семантические теги описывают значение контента: <header>, <nav>, <main>, <section>, <article>, <aside>, <footer>. Они улучшают SEO и доступность.',
    code: `<!DOCTYPE html>
<html>
<body>
  <header>
    <h1>DevLearn</h1>
    <nav>
      <a href="/">Главная</a>
      <a href="/courses">Курсы</a>
      <a href="/about">О нас</a>
    </nav>
  </header>

  <main>
    <section>
      <h2>Популярные курсы</h2>
      <article>
        <h3>HTML для начинающих</h3>
        <p>Основы HTML разметки...</p>
      </article>
    </section>

    <aside>
      <h3>Реклама</h3>
      <p>Стань разработчиком!</p>
    </aside>
  </main>

  <footer>
    <p>&copy; 2024 DevLearn</p>
  </footer>
</body>
</html>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 4, text: '<header> — шапка страницы или секции: логотип, навигация' },
      { line: 6, text: '<nav> — блок навигации со ссылками' },
      { line: 13, text: '<main> — основной уникальный контент страницы, только один' },
      { line: 14, text: '<section> — тематическая секция контента с заголовком' },
      { line: 16, text: '<article> — самостоятельный контент: статья, пост, товар' },
      { line: 22, text: '<aside> — боковой контент: sidebar, реклама, связанные ссылки' },
      { line: 28, text: '<footer> — подвал страницы: копирайт, контакты, ссылки' },
    ],
    tryIt: {
      starterCode: `<!-- Создайте семантическую структуру блога -->
<body>
  <!-- header с nav -->

  <!-- main с section и article -->

  <!-- footer -->
</body>`,
      task: 'Создайте полную семантическую структуру страницы блога',
    },
    quiz: [
      {
        question: 'Какой тег используется для самостоятельного контента (статья, пост)?',
        options: ['<section>', '<div>', '<article>', '<content>'],
        answer: 2,
      },
    ],
  },
  {
    id: 'html-12',
    title: 'div и span — универсальные контейнеры',
    description: '<div> — блочный контейнер без семантики, для группировки элементов. <span> — строчный контейнер для стилизации части текста. Оба часто используются с class/id.',
    code: `<!-- div — блочный элемент -->
<div class="card">
  <div class="card-header">
    <h3>Заголовок карточки</h3>
  </div>
  <div class="card-body">
    <p>Контент карточки</p>
    <span class="tag">HTML</span>
    <span class="tag">CSS</span>
  </div>
</div>

<!-- span внутри текста -->
<p>
  Цена: <span style="color:green;font-weight:bold">$29.99</span>
  вместо <span style="text-decoration:line-through">$59.99</span>
</p>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 2, text: '<div class="card"> — блочный контейнер, занимает всю ширину строки' },
      { line: 8, text: '<span> — строчный элемент, не нарушает поток текста' },
      { line: 15, text: 'span со style — быстрая стилизация части текста без изменения структуры' },
    ],
    tryIt: {
      starterCode: `<div class="profile">
  <!-- Создайте карточку профиля с div и span -->
  <h2>Имя Фамилия</h2>
</div>`,
      task: 'Создайте карточку профиля с именем, должностью и тегами навыков',
    },
    quiz: [
      {
        question: 'Чем отличается <div> от <span>?',
        options: [
          'div — для текста, span — для блоков',
          'div — блочный, span — строчный',
          'div — с семантикой, span — без',
          'Ничем не отличаются',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'html-13',
    title: 'Атрибуты id и class',
    description: 'id — уникальный идентификатор элемента на странице (один на страницу). class — класс, можно присвоить нескольким элементам. Оба используются для CSS и JavaScript.',
    code: `<!-- id — уникальный -->
<h1 id="main-title">Главный заголовок</h1>

<!-- class — может повторяться -->
<div class="card">Карточка 1</div>
<div class="card">Карточка 2</div>
<div class="card featured">Карточка 3 (с доп. классом)</div>

<!-- Несколько классов через пробел -->
<button class="btn btn-primary btn-lg">Кнопка</button>

<!-- Доступ из CSS -->
<style>
  #main-title { color: gold; }
  .card { border: 1px solid #ccc; padding: 10px; margin: 5px; }
  .featured { border-color: orange; background: #fff3e0; }
  .btn { padding: 8px 16px; border-radius: 4px; }
  .btn-primary { background: blue; color: white; }
</style>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 2, text: 'id="main-title" — уникальный ID, используется #main-title в CSS' },
      { line: 5, text: 'class="card" — несколько элементов могут иметь один класс' },
      { line: 7, text: 'Несколько классов через пробел: class="card featured"' },
      { line: 10, text: 'btn btn-primary btn-lg — три класса одновременно для гибкой стилизации' },
      { line: 14, text: '#main-title в CSS выбирает элемент по id, .card — по классу' },
    ],
    tryIt: {
      starterCode: `<style>
  .highlight { background: yellow; }
  #special { color: red; }
</style>

<p class="">Этот текст выделен</p>
<p id="">Этот красный</p>`,
      task: 'Добавьте правильные class и id к параграфам для применения стилей',
    },
    quiz: [
      {
        question: 'Чем отличается id от class?',
        options: [
          'id может повторяться, class — нет',
          'id уникален на странице, class можно использовать многократно',
          'id только для JavaScript, class только для CSS',
          'Нет разницы',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'html-14',
    title: 'Комментарии и мета-теги',
    description: 'Комментарии <!-- --> скрыты от пользователя. Meta-теги в <head> содержат SEO информацию, кодировку, viewport для мобильных устройств.',
    code: `<!DOCTYPE html>
<html lang="ru">
<head>
  <!-- Кодировка обязательно UTF-8 -->
  <meta charset="UTF-8">

  <!-- Viewport для мобильных -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- SEO метаданные -->
  <meta name="description" content="Лучшая платформа для обучения">
  <meta name="keywords" content="HTML, CSS, JavaScript, обучение">
  <meta name="author" content="DevLearn Team">

  <!-- Open Graph для соцсетей -->
  <meta property="og:title" content="DevLearn">
  <meta property="og:description" content="Учись программировать!">
  <meta property="og:image" content="/logo.png">

  <title>DevLearn — Учись программировать</title>
</head>
<body>
  <!-- Это комментарий, не виден пользователю -->
  <h1>Привет!</h1>
  <!-- TODO: добавить кнопку -->
</body>
</html>`,
    language: 'html',
    livePreview: false,
    annotations: [
      { line: 4, text: '<!-- --> — HTML комментарий, браузер игнорирует это содержимое' },
      { line: 8, text: 'viewport мета-тег обязателен для адаптивности на мобильных' },
      { line: 11, text: 'description — описание для поисковых систем (до 160 символов)' },
      { line: 16, text: 'og: — Open Graph теги, как выглядит ссылка при шаринге в соцсетях' },
    ],
    tryIt: {
      starterCode: `<head>
  <meta charset="UTF-8">
  <!-- Добавьте viewport мета-тег -->
  <!-- Добавьте description -->
  <title>Моя страница</title>
</head>`,
      task: 'Добавьте все необходимые мета-теги для современной веб-страницы',
    },
    quiz: [
      {
        question: 'Какой мета-тег нужен для правильного отображения на мобильных?',
        options: [
          '<meta name="mobile">',
          '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
          '<meta name="responsive">',
          '<meta name="screen">',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'html-15',
    title: 'Теги audio и video',
    description: 'HTML5 добавил нативную поддержку медиа без плагинов. <audio> и <video> с атрибутами controls, autoplay, loop, muted. <source> задаёт несколько форматов.',
    code: `<!-- Аудио -->
<audio controls>
  <source src="music.mp3" type="audio/mpeg">
  <source src="music.ogg" type="audio/ogg">
  Ваш браузер не поддерживает аудио.
</audio>

<!-- Видео -->
<video width="400" controls poster="preview.jpg">
  <source src="video.mp4" type="video/mp4">
  <source src="video.webm" type="video/webm">
  Ваш браузер не поддерживает видео.
</video>

<!-- YouTube embed через iframe -->
<iframe
  width="560" height="315"
  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
  allowfullscreen>
</iframe>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 2, text: 'controls — показывает встроенные элементы управления (play, pause, volume)' },
      { line: 3, text: '<source> — несколько форматов для совместимости с разными браузерами' },
      { line: 9, text: 'poster — изображение-превью до начала воспроизведения видео' },
      { line: 15, text: '<iframe> — встраивает внешнюю страницу (YouTube, карты и т.д.)' },
    ],
    tryIt: {
      starterCode: `<!-- Встройте YouTube видео через iframe -->
<iframe width="400" height="225"
  src=""
  allowfullscreen>
</iframe>`,
      task: 'Встройте видео с YouTube (добавьте URL в src)',
    },
    quiz: [
      {
        question: 'Какой атрибут показывает элементы управления у video?',
        options: ['play', 'controls', 'player', 'buttons'],
        answer: 1,
      },
    ],
  },
  {
    id: 'html-16',
    title: 'HTML сущности и спецсимволы',
    description: 'Некоторые символы зарезервированы в HTML. Используйте HTML сущности: &lt; для <, &gt; для >, &amp; для &, &nbsp; для неразрывного пробела, &copy; для ©.',
    code: `<p>Теги пишутся так: &lt;div&gt; и &lt;/div&gt;</p>
<p>AT&amp;T — компания</p>
<p>Цена:&nbsp;$29.99</p>
<p>&copy; 2024 DevLearn. &reg; All rights reserved.</p>
<p>Стрелки: &larr; &rarr; &uarr; &darr;</p>
<p>Математика: 2 &times; 3 = 6, 10 &divide; 2 = 5</p>
<p>Кавычки: &laquo;Цитата&raquo;</p>
<p>Звёздочка: &#9733; &#9734;</p>`,
    language: 'html',
    livePreview: true,
    annotations: [
      { line: 1, text: '&lt; = < и &gt; = > — экранируют угловые скобки, чтобы не воспринимались как теги' },
      { line: 2, text: '&amp; = & — экранирование амперсанда' },
      { line: 3, text: '&nbsp; — неразрывный пробел, не переносится на другую строку' },
      { line: 4, text: '&copy; = ©, &reg; = ® — символы авторского права' },
      { line: 8, text: '&#9733; — Unicode декимальный код символа (звезда ★)' },
    ],
    tryIt: {
      starterCode: `<!-- Отобразите HTML код как текст -->
<p>Тег параграфа: </p>
<p>Копирайт 2024</p>`,
      task: 'Напишите текст "<p>Привет</p>" так, чтобы он отображался как текст, а не как тег',
    },
    quiz: [
      {
        question: 'Как правильно вывести символ < в HTML?',
        options: ['<', '&lt;', '&less;', '\\<'],
        answer: 1,
      },
    ],
  },
];

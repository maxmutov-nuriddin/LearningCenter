export const reactLessons = [
  {
    id: 'react-01',
    title: 'JSX синтаксис',
    description: 'Изучаем JSX — расширение синтаксиса JavaScript, которое позволяет писать HTML-подобный код в JS файлах.',
    code: `// JSX выглядит как HTML, но это JavaScript
function App() {
  const name = 'Мир';
  const isLoggedIn = true;

  return (
    <div className="container">
      <h1>Привет, {name}!</h1>
      <p>JSX позволяет вставлять выражения в фигурных скобках</p>
      {isLoggedIn && <span>Вы вошли в систему</span>}
      <img src="logo.png" alt="Логотип" />
    </div>
  );
}

// JSX компилируется в React.createElement()
// <h1>Привет</h1>  =>  React.createElement('h1', null, 'Привет')`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 1, text: 'JSX — это не HTML. Это синтаксический сахар над React.createElement()' },
      { line: 5, text: 'Выражения JavaScript вставляются через фигурные скобки {}' },
      { line: 9, text: 'className вместо class, потому что class — зарезервированное слово в JS' },
      { line: 11, text: '&& позволяет условно отображать элементы — если isLoggedIn false, ничего не рендерится' },
    ],
    tryIt: {
      starterCode: `function Greeting() {
  const city = 'Москва';
  // Добавьте переменную weather со значением 'солнечно'
  // и отобразите её в параграфе

  return (
    <div>
      <h2>Город: {city}</h2>
    </div>
  );
}`,
      task: 'Добавьте переменную weather и отобразите её значение в теге <p>',
    },
    quiz: [
      {
        question: 'Как в JSX задать CSS-класс элементу?',
        options: ['class="name"', 'className="name"', 'cssClass="name"', 'style="name"'],
        answer: 1,
      },
      {
        question: 'Как вставить JavaScript-выражение внутрь JSX?',
        options: ['${expression}', '{{expression}}', '{expression}', '(expression)'],
        answer: 2,
      },
    ],
  },
  {
    id: 'react-02',
    title: 'Функциональные компоненты и props',
    description: 'Компоненты — строительные блоки React-приложения. Props позволяют передавать данные от родителя к дочернему компоненту.',
    code: `// Функциональный компонент принимает props как аргумент
function UserCard({ name, age, avatar, isOnline }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} />
      <h3>{name}</h3>
      <p>Возраст: {age}</p>
      <span className={isOnline ? 'online' : 'offline'}>
        {isOnline ? 'Онлайн' : 'Офлайн'}
      </span>
    </div>
  );
}

// Props можно задавать значения по умолчанию
UserCard.defaultProps = {
  isOnline: false,
  avatar: '/default-avatar.png',
};

// Использование компонента
function App() {
  return (
    <div>
      <UserCard name="Алекс" age={25} isOnline={true} />
      <UserCard name="Мария" age={30} />
    </div>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 2, text: 'Деструктуризация props прямо в параметрах функции — удобный современный подход' },
      { line: 8, text: 'Тернарный оператор в JSX для условного применения className или текста' },
      { line: 15, text: 'defaultProps задаёт значения по умолчанию, если prop не передан' },
      { line: 23, text: 'Булевы props можно передавать без значения: isOnline={true} эквивалентно просто isOnline' },
    ],
    tryIt: {
      starterCode: `function ProductCard({ title, price }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{price} руб.</p>
    </div>
  );
}

function App() {
  return (
    <div>
      {/* Используйте компонент ProductCard здесь */}
    </div>
  );
}`,
      task: 'Добавьте два компонента ProductCard с разными товарами и ценами',
    },
    quiz: [
      {
        question: 'В каком направлении передаются props в React?',
        options: ['От дочернего к родительскому', 'От родительского к дочернему', 'В обоих направлениях', 'Через глобальное хранилище'],
        answer: 1,
      },
      {
        question: 'Можно ли изменить props внутри компонента?',
        options: ['Да, через this.props', 'Да, напрямую', 'Нет, props доступны только для чтения', 'Только через setState'],
        answer: 2,
      },
    ],
  },
  {
    id: 'react-03',
    title: 'useState — состояние компонента',
    description: 'useState — хук для добавления локального состояния в функциональные компоненты. Изменение состояния вызывает перерендер.',
    code: `import { useState } from 'react';

function Counter() {
  // useState возвращает [текущее значение, функцию обновления]
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => setCount(prev => prev + step);
  const decrement = () => setCount(prev => prev - step);
  const reset = () => setCount(0);

  return (
    <div>
      <h2>Счётчик: {count}</h2>
      <div>
        <label>Шаг: </label>
        <input
          type="number"
          value={step}
          onChange={e => setStep(Number(e.target.value))}
          min="1"
        />
      </div>
      <button onClick={decrement}>−</button>
      <button onClick={reset}>Сброс</button>
      <button onClick={increment}>+</button>
    </div>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 5, text: 'useState(0) — начальное значение 0. Возвращает массив: [значение, сеттер]' },
      { line: 8, text: 'Функциональное обновление prev => prev + step гарантирует работу с актуальным состоянием' },
      { line: 19, text: 'Обработчик onChange обновляет состояние при каждом изменении поля ввода' },
    ],
    tryIt: {
      starterCode: `import { useState } from 'react';

function ToggleButton() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div>
      <p>Состояние: {isOn ? 'Включено' : 'Выключено'}</p>
      {/* Добавьте кнопку, которая переключает isOn */}
    </div>
  );
}`,
      task: 'Добавьте кнопку, которая переключает состояние isOn между true и false',
    },
    quiz: [
      {
        question: 'Что происходит при вызове функции обновления useState?',
        options: ['Состояние меняется немедленно синхронно', 'Компонент перерисовывается с новым значением', 'Создаётся новый компонент', 'Обновляются все компоненты в приложении'],
        answer: 1,
      },
      {
        question: 'Каков правильный способ обновить массив в useState?',
        options: ['arr.push(item)', 'setArr(arr.push(item))', 'setArr([...arr, item])', 'arr[arr.length] = item'],
        answer: 2,
      },
    ],
  },
  {
    id: 'react-04',
    title: 'useEffect — побочные эффекты',
    description: 'useEffect позволяет выполнять побочные эффекты: запросы к API, подписки на события, работу с DOM после рендера.',
    code: `import { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Запуск эффекта при изменении userId
  useEffect(() => {
    setLoading(true);

    fetch(\`https://api.example.com/users/\${userId}\`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });

    // Функция очистки (cleanup)
    return () => {
      // Отмена запроса, отписка от событий
      console.log('Очистка эффекта');
    };
  }, [userId]); // Массив зависимостей

  if (loading) return <p>Загрузка...</p>;

  return (
    <div>
      <h2>{user?.name}</h2>
      <p>{user?.email}</p>
    </div>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 8, text: 'useEffect принимает функцию-эффект и массив зависимостей' },
      { line: 18, text: 'Возвращаемая функция — это cleanup: вызывается перед следующим эффектом или при размонтировании' },
      { line: 22, text: 'Массив зависимостей [userId]: эффект перезапускается только при изменении userId' },
    ],
    tryIt: {
      starterCode: `import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    // Создайте интервал, который увеличивает seconds каждую секунду
    // Не забудьте вернуть функцию очистки!

  }, []);

  return <p>Прошло секунд: {seconds}</p>;
}`,
      task: 'Реализуйте таймер с помощью setInterval внутри useEffect. Верните функцию очистки с clearInterval.',
    },
    quiz: [
      {
        question: 'Когда useEffect с пустым массивом зависимостей [] запускается?',
        options: ['При каждом рендере', 'Только один раз после первого рендера', 'Никогда', 'При каждом обновлении состояния'],
        answer: 1,
      },
      {
        question: 'Для чего нужна функция очистки (cleanup) в useEffect?',
        options: ['Для сброса состояния', 'Для отмены подписок и таймеров при размонтировании', 'Для очистки кэша браузера', 'Для принудительного обновления компонента'],
        answer: 1,
      },
    ],
  },
  {
    id: 'react-05',
    title: 'useRef — рефы',
    description: 'useRef возвращает мутируемый объект, который не вызывает перерендер при изменении. Используется для доступа к DOM и хранения значений между рендерами.',
    code: `import { useState, useRef, useEffect } from 'react';

function VideoPlayer() {
  const videoRef = useRef(null);
  const renderCount = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Считаем рендеры без перерендера
  useEffect(() => {
    renderCount.current += 1;
  });

  const togglePlay = () => {
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div>
      <p>Количество рендеров: {renderCount.current}</p>
      <video ref={videoRef} src="video.mp4" />
      <button onClick={togglePlay}>
        {isPlaying ? 'Пауза' : 'Воспроизвести'}
      </button>
    </div>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 4, text: 'useRef(null) создаёт объект { current: null }, который будет привязан к DOM-элементу' },
      { line: 5, text: 'useRef можно использовать для хранения любых значений без вызова перерендера' },
      { line: 15, text: 'videoRef.current даёт прямой доступ к DOM-элементу и его методам' },
      { line: 24, text: 'Атрибут ref привязывает ссылку к конкретному DOM-элементу' },
    ],
    tryIt: {
      starterCode: `import { useRef } from 'react';

function FocusInput() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    // Установите фокус на inputRef.current
  };

  return (
    <div>
      <input ref={inputRef} placeholder="Кликните кнопку..." />
      <button onClick={handleFocus}>Фокус на поле</button>
    </div>
  );
}`,
      task: 'Реализуйте функцию handleFocus, которая устанавливает фокус на поле ввода через ref',
    },
    quiz: [
      {
        question: 'Что происходит при изменении ref.current?',
        options: ['Компонент перерисовывается', 'Ничего — изменение не вызывает рендер', 'Вызывается useEffect', 'Обновляются дочерние компоненты'],
        answer: 1,
      },
    ],
  },
  {
    id: 'react-06',
    title: 'Обработка событий в React',
    description: 'React использует синтетические события. Обработчики передаются как props в camelCase нотации.',
    code: `import { useState } from 'react';

function EventDemo() {
  const [message, setMessage] = useState('');
  const [position, setPosition] = useState({ x: 0, y: 0 });

  // Обработчик клика
  const handleClick = (e) => {
    e.preventDefault(); // Отменяем стандартное поведение
    setMessage('Кнопка нажата!');
  };

  // Обработчик движения мыши
  const handleMouseMove = (e) => {
    setPosition({ x: e.clientX, y: e.clientY });
  };

  // Обработчик клавиатуры
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setMessage('Enter нажат!');
    }
    if (e.key === 'Escape') {
      setMessage('');
    }
  };

  return (
    <div onMouseMove={handleMouseMove}>
      <p>Мышь: {position.x}, {position.y}</p>
      <input onKeyDown={handleKeyDown} placeholder="Нажмите Enter или Escape" />
      <button onClick={handleClick}>Нажми меня</button>
      {message && <p>{message}</p>}
    </div>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 8, text: 'Объект события e — синтетическое событие React, совместимое с нативными событиями браузера' },
      { line: 9, text: 'e.preventDefault() отменяет стандартное поведение браузера (например, отправку формы)' },
      { line: 19, text: 'e.key содержит строковое название клавиши: "Enter", "Escape", "ArrowUp" и т.д.' },
      { line: 28, text: 'Обработчики событий в JSX пишутся в camelCase: onClick, onMouseMove, onKeyDown' },
    ],
    tryIt: {
      starterCode: `import { useState } from 'react';

function DoubleClick() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Двойных кликов: {count}</p>
      {/* Добавьте кнопку с обработчиком двойного клика onDoubleClick */}
    </div>
  );
}`,
      task: 'Добавьте кнопку с обработчиком onDoubleClick, который увеличивает счётчик count',
    },
    quiz: [
      {
        question: 'Как передать параметр в обработчик события в JSX?',
        options: ['onClick={handler(param)}', 'onClick={() => handler(param)}', 'onClick={handler, param}', 'onClick="handler(param)"'],
        answer: 1,
      },
    ],
  },
  {
    id: 'react-07',
    title: 'Условный рендеринг',
    description: 'React позволяет условно показывать или скрывать элементы с помощью if, тернарного оператора и оператора &&.',
    code: `import { useState } from 'react';

function AuthStatus({ user }) {
  // Ранний возврат из компонента
  if (!user) {
    return <p>Пожалуйста, войдите в систему</p>;
  }

  return <p>Добро пожаловать, {user.name}!</p>;
}

function Dashboard() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | error

  return (
    <div>
      {/* Тернарный оператор */}
      {isAdmin ? (
        <AdminPanel />
      ) : (
        <UserPanel />
      )}

      {/* Оператор && — рендерит только если условие true */}
      {notifications.length > 0 && (
        <div className="notifications">
          У вас {notifications.length} уведомлений
        </div>
      )}

      {/* Множественные условия */}
      {status === 'loading' && <Spinner />}
      {status === 'error' && <ErrorMessage />}
      {status === 'idle' && <Content />}
    </div>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 4, text: 'Ранний возврат (early return) — простой способ отрисовать другой UI при определённом условии' },
      { line: 19, text: 'Тернарный оператор для выбора между двумя вариантами рендеринга' },
      { line: 26, text: 'Оператор && рендерит правую часть только если левая часть истинна. Осторожно с числом 0!' },
    ],
    tryIt: {
      starterCode: `import { useState } from 'react';

function Spoiler({ text }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setIsVisible(!isVisible)}>
        {/* Показывайте "Скрыть" или "Показать" в зависимости от isVisible */}
      </button>
      {/* Покажите <p>{text}</p> только когда isVisible равно true */}
    </div>
  );
}`,
      task: 'Реализуйте компонент спойлера: кнопка переключает видимость текста',
    },
    quiz: [
      {
        question: 'Почему опасно использовать && с числом 0?',
        options: ['Это вызывает ошибку', '0 рендерится как текст на странице', 'Компонент не обновится', '0 воспринимается как true'],
        answer: 1,
      },
    ],
  },
  {
    id: 'react-08',
    title: 'Списки и ключи',
    description: 'Для рендеринга списков используется метод .map(). Каждый элемент списка должен иметь уникальный атрибут key.',
    code: `import { useState } from 'react';

const initialTodos = [
  { id: 1, text: 'Изучить React', done: false },
  { id: 2, text: 'Создать проект', done: false },
  { id: 3, text: 'Задеплоить на сервер', done: true },
];

function TodoList() {
  const [todos, setTodos] = useState(initialTodos);

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
            {todo.text}
          </span>
          <button onClick={() => toggleTodo(todo.id)}>✓</button>
          <button onClick={() => deleteTodo(todo.id)}>✗</button>
        </li>
      ))}
    </ul>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 23, text: 'Метод .map() создаёт новый массив JSX-элементов для каждого элемента данных' },
      { line: 24, text: 'key — обязательный атрибут для элементов списка. Должен быть уникальным среди соседей' },
      { line: 13, text: 'Для обновления элемента в массиве используем .map() с созданием нового объекта через spread' },
    ],
    tryIt: {
      starterCode: `function FruitList() {
  const fruits = ['Яблоко', 'Банан', 'Апельсин', 'Манго'];

  return (
    <ul>
      {/* Отрисуйте каждый фрукт в теге <li> с ключом */}
    </ul>
  );
}`,
      task: 'Используйте .map() для отрисовки списка фруктов. Добавьте key к каждому <li>.',
    },
    quiz: [
      {
        question: 'Почему нельзя использовать индекс массива как key?',
        options: ['Это синтаксически неверно', 'При изменении порядка элементов React не сможет корректно их отследить', 'Индексы не поддерживаются React', 'Это приводит к бесконечному рендеру'],
        answer: 1,
      },
    ],
  },
  {
    id: 'react-09',
    title: 'Формы и controlled inputs',
    description: 'Управляемые компоненты (controlled inputs) хранят значение формы в состоянии React, что даёт полный контроль над вводом.',
    code: `import { useState } from 'react';

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Имя обязательно';
    if (!formData.email.includes('@')) newErrors.email = 'Неверный email';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    console.log('Данные формы:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Имя" />
      {errors.name && <span>{errors.name}</span>}
      <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
      <input name="password" type="password" value={formData.password} onChange={handleChange} />
      <select name="role" value={formData.role} onChange={handleChange}>
        <option value="user">Пользователь</option>
        <option value="admin">Администратор</option>
      </select>
      <button type="submit">Зарегистрироваться</button>
    </form>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 12, text: 'Один обработчик handleChange для всех полей — используем name атрибут как ключ' },
      { line: 13, text: 'Вычисляемое свойство [name] позволяет динамически указывать ключ объекта' },
      { line: 23, text: 'e.preventDefault() предотвращает перезагрузку страницы при отправке формы' },
      { line: 33, text: 'value и onChange вместе делают input управляемым — его состояние в React, а не в DOM' },
    ],
    tryIt: {
      starterCode: `import { useState } from 'react';

function SearchForm() {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Поиск: ' + query);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Добавьте управляемый input для поискового запроса */}
      <button type="submit">Найти</button>
    </form>
  );
}`,
      task: 'Добавьте управляемый input: value={query} и onChange обновляет состояние query',
    },
    quiz: [
      {
        question: 'Что делает input управляемым (controlled) в React?',
        options: ['Атрибут required', 'Атрибуты value и onChange, связанные с состоянием', 'Тип input="text"', 'Обёртка в тег form'],
        answer: 1,
      },
    ],
  },
  {
    id: 'react-10',
    title: 'Поднятие состояния (Lifting State Up)',
    description: 'Когда несколько компонентов должны разделять состояние, его поднимают в ближайшего общего предка и передают вниз через props.',
    code: `import { useState } from 'react';

// Дочерний компонент — получает значение и callback
function TemperatureInput({ scale, temperature, onChange }) {
  const label = scale === 'C' ? 'Цельсий' : 'Фаренгейт';
  return (
    <div>
      <label>{label}: </label>
      <input value={temperature} onChange={e => onChange(e.target.value)} />
    </div>
  );
}

// Конвертеры
const toFahrenheit = c => (c * 9/5) + 32;
const toCelsius = f => (f - 32) * 5/9;

// Родительский компонент хранит состояние
function TemperatureConverter() {
  const [celsius, setCelsius] = useState('');

  const fahrenheit = celsius !== '' ? toFahrenheit(Number(celsius)).toFixed(1) : '';

  return (
    <div>
      <TemperatureInput
        scale="C"
        temperature={celsius}
        onChange={setCelsius}
      />
      <TemperatureInput
        scale="F"
        temperature={fahrenheit}
        onChange={f => setCelsius(toCelsius(Number(f)).toFixed(1))}
      />
      <p>Вода {Number(celsius) >= 100 ? 'кипит' : 'не кипит'}</p>
    </div>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 4, text: 'TemperatureInput не хранит состояние — он управляемый. Состояние живёт выше' },
      { line: 9, text: 'onChange — callback, переданный от родителя. Дочерний компонент сообщает об изменениях через него' },
      { line: 19, text: 'Состояние поднято в TemperatureConverter — единственный источник истины' },
      { line: 32, text: 'Второй input передаёт функцию-конвертер как onChange — родитель решает, как обработать данные' },
    ],
    tryIt: {
      starterCode: `import { useState } from 'react';

function Input({ value, onChange, label }) {
  return (
    <div>
      <label>{label}: </label>
      <input value={value} onChange={e => onChange(e.target.value)} />
    </div>
  );
}

function NameDisplay() {
  // Добавьте состояние firstName и lastName
  // Передайте их в компоненты Input ниже

  return (
    <div>
      <Input label="Имя" value={''} onChange={() => {}} />
      <Input label="Фамилия" value={''} onChange={() => {}} />
      <p>Полное имя: {/* firstname + ' ' + lastname */}</p>
    </div>
  );
}`,
      task: 'Добавьте состояние для firstName и lastName, подключите Input компоненты и отобразите полное имя',
    },
    quiz: [
      {
        question: 'Зачем поднимать состояние вверх?',
        options: ['Для улучшения производительности', 'Чтобы несколько компонентов могли синхронно работать с одними данными', 'Чтобы уменьшить количество ре-рендеров', 'Это требование React Router'],
        answer: 1,
      },
    ],
  },
  {
    id: 'react-11',
    title: 'useContext и Context API',
    description: 'Context позволяет передавать данные глубоко по дереву компонентов без "пробрасывания пропсов" через промежуточные компоненты.',
    code: `import { createContext, useContext, useState } from 'react';

// 1. Создаём контекст
const ThemeContext = createContext('light');
const UserContext = createContext(null);

// 2. Провайдер оборачивает дерево компонентов
function App() {
  const [theme, setTheme] = useState('light');
  const [user] = useState({ name: 'Алекс', role: 'admin' });

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <UserContext.Provider value={user}>
        <Header />
        <Main />
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
}

// 3. Потребитель использует useContext
function Header() {
  const { theme, setTheme } = useContext(ThemeContext);
  const user = useContext(UserContext);

  return (
    <header className={theme}>
      <span>Привет, {user.name}!</span>
      <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
        Тема: {theme}
      </button>
    </header>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 4, text: 'createContext(defaultValue) — создаёт контекст. Значение по умолчанию используется без провайдера' },
      { line: 13, text: 'Provider.value — данные, которые будут доступны всем потребителям внутри' },
      { line: 23, text: 'useContext(ThemeContext) — подписывается на контекст. Компонент перерисуется при изменении value' },
    ],
    tryIt: {
      starterCode: `import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext('ru');

function LanguageSelector() {
  // Используйте useContext для получения текущего языка
  const lang = useContext(LanguageContext);
  return <p>Текущий язык: {lang}</p>;
}

function App() {
  const [lang, setLang] = useState('ru');
  return (
    // Оберните в Provider и передайте lang как value
    <div>
      <button onClick={() => setLang('en')}>English</button>
      <button onClick={() => setLang('ru')}>Русский</button>
      <LanguageSelector />
    </div>
  );
}`,
      task: 'Оберните компонент в LanguageContext.Provider и передайте lang как value',
    },
    quiz: [
      {
        question: 'Какую проблему решает Context API?',
        options: ['Глобальное управление сетевыми запросами', 'Props drilling — передачу данных через множество промежуточных компонентов', 'Оптимизацию рендеринга', 'Маршрутизацию в приложении'],
        answer: 1,
      },
    ],
  },
  {
    id: 'react-12',
    title: 'useReducer',
    description: 'useReducer — альтернатива useState для сложной логики состояния. Подходит когда следующее состояние зависит от предыдущего или есть много связанных обновлений.',
    code: `import { useReducer } from 'react';

// Начальное состояние
const initialState = { count: 0, step: 1, history: [] };

// Редьюсер — чистая функция (state, action) => newState
function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return {
        ...state,
        count: state.count + state.step,
        history: [...state.history, state.count + state.step],
      };
    case 'DECREMENT':
      return { ...state, count: state.count - state.step };
    case 'SET_STEP':
      return { ...state, step: action.payload };
    case 'RESET':
      return initialState;
    default:
      throw new Error(\`Неизвестный action: \${action.type}\`);
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Счёт: {state.count} | Шаг: {state.step}</p>
      <input type="number" value={state.step}
        onChange={e => dispatch({ type: 'SET_STEP', payload: Number(e.target.value) })} />
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>−</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Сброс</button>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <p>История: {state.history.join(', ')}</p>
    </div>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 6, text: 'Редьюсер — чистая функция: принимает текущее состояние и действие, возвращает новое состояние' },
      { line: 7, text: 'switch по action.type — стандартный паттерн для обработки разных типов действий' },
      { line: 25, text: 'dispatch(action) — отправляет действие в редьюсер. action — объект с полем type' },
      { line: 30, text: 'payload — соглашение для передачи данных вместе с действием' },
    ],
    tryIt: {
      starterCode: `import { useReducer } from 'react';

const initialState = { items: [], input: '' };

function reducer(state, action) {
  switch (action.type) {
    case 'SET_INPUT':
      return { ...state, input: action.payload };
    case 'ADD_ITEM':
      // Добавьте item из state.input в items, очистите input
    default:
      return state;
  }
}

function ShoppingList() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <input value={state.input} onChange={e => dispatch({ type: 'SET_INPUT', payload: e.target.value })} />
      <button onClick={() => dispatch({ type: 'ADD_ITEM' })}>Добавить</button>
      <ul>{state.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
    </div>
  );
}`,
      task: 'Реализуйте обработку action ADD_ITEM: добавьте элемент из state.input в массив items и очистите input',
    },
    quiz: [
      {
        question: 'Когда стоит использовать useReducer вместо useState?',
        options: ['Всегда, useReducer лучше', 'Когда состояние сложное и логика обновления связана между собой', 'Только в больших приложениях', 'Когда нужна асинхронная логика'],
        answer: 1,
      },
    ],
  },
  {
    id: 'react-13',
    title: 'useMemo и useCallback',
    description: 'Хуки для оптимизации производительности: useMemo кэширует вычисленные значения, useCallback — функции, чтобы избежать лишних ре-рендеров.',
    code: `import { useState, useMemo, useCallback, memo } from 'react';

// memo — HOC предотвращает ре-рендер если props не изменились
const ExpensiveList = memo(({ items, onDelete }) => {
  console.log('ExpensiveList перерисован');
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {item.name}
          <button onClick={() => onDelete(item.id)}>Удалить</button>
        </li>
      ))}
    </ul>
  );
});

function App() {
  const [items, setItems] = useState([
    { id: 1, name: 'Элемент 1', price: 100 },
    { id: 2, name: 'Элемент 2', price: 200 },
  ]);
  const [filter, setFilter] = useState('');

  // useMemo: пересчёт только при изменении items или filter
  const filteredItems = useMemo(() => {
    console.log('Фильтрация...');
    return items.filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);

  // useCallback: стабильная ссылка на функцию
  const handleDelete = useCallback((id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []); // Зависимостей нет — функция создаётся один раз

  return (
    <div>
      <input value={filter} onChange={e => setFilter(e.target.value)} placeholder="Фильтр..." />
      <ExpensiveList items={filteredItems} onDelete={handleDelete} />
    </div>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 3, text: 'React.memo — оборачивает компонент и предотвращает ре-рендер при неизменившихся props' },
      { line: 25, text: 'useMemo(() => value, [deps]) — кэширует результат вычислений до изменения зависимостей' },
      { line: 32, text: 'useCallback(() => fn, [deps]) — кэширует саму функцию. Без него при каждом рендере создаётся новая ссылка' },
    ],
    tryIt: {
      starterCode: `import { useState, useMemo } from 'react';

function PrimeNumbers({ limit }) {
  // Оберните вычисление в useMemo
  const primes = [];
  for (let i = 2; i <= limit; i++) {
    let isPrime = true;
    for (let j = 2; j < i; j++) {
      if (i % j === 0) { isPrime = false; break; }
    }
    if (isPrime) primes.push(i);
  }

  return <p>Простые числа до {limit}: {primes.join(', ')}</p>;
}`,
      task: 'Оберните вычисление простых чисел в useMemo с зависимостью [limit]',
    },
    quiz: [
      {
        question: 'Зачем useCallback передавать в дочерний компонент, обёрнутый в memo?',
        options: ['Для асинхронных операций', 'Без useCallback функция создаётся заново при каждом рендере, что делает memo бесполезным', 'Для правильной работы с контекстом', 'Это не нужно'],
        answer: 1,
      },
    ],
  },
  {
    id: 'react-14',
    title: 'React Router v6',
    description: 'React Router v6 — стандартная библиотека для маршрутизации в React. Позволяет создавать многостраничные SPA-приложения.',
    code: `import { BrowserRouter, Routes, Route, Link, NavLink, useParams, useNavigate } from 'react-router-dom';

// Компоненты страниц
function Home() { return <h1>Главная страница</h1>; }
function About() { return <h1>О нас</h1>; }
function NotFound() { return <h1>404 — Страница не найдена</h1>; }

function UserPage() {
  const { userId } = useParams(); // Получаем параметр из URL
  const navigate = useNavigate();

  return (
    <div>
      <h1>Пользователь #{userId}</h1>
      <button onClick={() => navigate(-1)}>Назад</button>
      <button onClick={() => navigate('/users')}>Все пользователи</button>
    </div>
  );
}

// Навигация
function Navbar() {
  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Главная</NavLink>
      <NavLink to="/about">О нас</NavLink>
      <Link to="/users/42">Пользователь 42</Link>
    </nav>
  );
}

// Корневой компонент с роутером
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users/:userId" element={<UserPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}`,
    language: 'jsx',
    livePreview: false,
    annotations: [
      { line: 9, text: 'useParams() возвращает объект с динамическими параметрами URL. :userId в пути → { userId: "42" }' },
      { line: 10, text: 'useNavigate() возвращает функцию для программной навигации. navigate(-1) — кнопка "Назад"' },
      { line: 23, text: 'NavLink автоматически добавляет класс active к активной ссылке. className принимает функцию' },
      { line: 37, text: 'path="*" — маршрут по умолчанию, совпадает с любым путём. Используется для страницы 404' },
    ],
    tryIt: {
      starterCode: `import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() { return <h2>Главная</h2>; }
function Contact() { return <h2>Контакты</h2>; }

function App() {
  return (
    <BrowserRouter>
      <nav>
        {/* Добавьте Link компоненты для навигации */}
      </nav>
      <Routes>
        {/* Добавьте маршруты для / и /contact */}
      </Routes>
    </BrowserRouter>
  );
}`,
      task: 'Добавьте Link для навигации и Route для главной страницы и страницы контактов',
    },
    quiz: [
      {
        question: 'Как получить динамический параметр из URL в компоненте?',
        options: ['props.params', 'useParams()', 'this.props.match.params', 'getParams()'],
        answer: 1,
      },
      {
        question: 'Чем NavLink отличается от Link?',
        options: ['NavLink быстрее', 'NavLink добавляет класс active к текущему активному маршруту', 'NavLink работает только в мобильных приложениях', 'Нет разницы'],
        answer: 1,
      },
    ],
  },
];

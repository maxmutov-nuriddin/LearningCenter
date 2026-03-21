import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Editor from '@monaco-editor/react';
import './CodeEditor.css';

export default function CodeEditor({ starterCode, language = 'javascript', task }) {
  const { t } = useTranslation();
  const [code, setCode] = useState(starterCode || '');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [outputType, setOutputType] = useState('idle'); // idle | success | error

  const runCode = () => {
    setIsRunning(true);
    setOutput('');
    setOutputType('idle');

    // HTML/CSS — показываем сообщение (LivePreview уже рендерит)
    if (language === 'html' || language === 'css') {
      setOutput(language === 'html' ? '✓ HTML отображается в превью выше' : '✓ CSS применён в превью выше');
      setOutputType('success');
      setIsRunning(false);
      return;
    }

    // JSX/TSX/TypeScript — нельзя запустить без транспиляции
    if (language === 'jsx' || language === 'tsx' || language === 'typescript') {
      setOutput('ℹ JSX/TypeScript требует транспиляции (Babel/tsc) — запуск в браузере недоступен.\nПопробуйте код в CodeSandbox или локальном проекте.');
      setOutputType('idle');
      setIsRunning(false);
      return;
    }

    // Уникальный токен чтобы не путать сообщения от других iframe
    const token = `devlearn_${Date.now()}`;

    const srcDoc = `<!DOCTYPE html><html><body><script>
      const __logs = [];
      const __errors = [];

      console.log = (...args) => {
        __logs.push(args.map(a => {
          if (a === null) return 'null';
          if (a === undefined) return 'undefined';
          if (typeof a === 'object') {
            try { return JSON.stringify(a, null, 2); } catch { return String(a); }
          }
          return String(a);
        }).join(' '));
      };
      console.error = (...args) => {
        __errors.push(args.map(a => String(a)).join(' '));
      };
      console.warn = console.log;

      window.onerror = (msg, src, line) => {
        __errors.push('Ошибка (строка ' + line + '): ' + msg);
        return true;
      };

      try {
        ${code}
      } catch(e) {
        __errors.push('Ошибка: ' + e.message);
      }

      window.parent.postMessage(
        { token: '${token}', logs: __logs, errors: __errors },
        '*'
      );
    <\/script></body></html>`;

    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.style.cssText = 'display:none;width:0;height:0;border:none;position:absolute';
    document.body.appendChild(iframe);

    // Слушаем ответ ДО установки srcdoc
    const handler = (event) => {
      if (!event.data || event.data.token !== token) return;
      window.removeEventListener('message', handler);
      clearTimeout(fallbackTimer);
      if (document.body.contains(iframe)) document.body.removeChild(iframe);

      const allLogs   = event.data.logs   || [];
      const allErrors = event.data.errors || [];

      if (allErrors.length > 0) {
        setOutput(allErrors.join('\n'));
        setOutputType('error');
      } else {
        setOutput(allLogs.join('\n') || '// Код выполнен без вывода');
        setOutputType('success');
      }
      setIsRunning(false);
    };

    window.addEventListener('message', handler);

    // srcdoc — устанавливает HTML без доступа к contentDocument (обходит SecurityError)
    iframe.srcdoc = srcDoc;

    // Fallback если скрипт завис (5 сек)
    const fallbackTimer = setTimeout(() => {
      window.removeEventListener('message', handler);
      if (document.body.contains(iframe)) document.body.removeChild(iframe);
      setOutput('Время ожидания истекло (5 сек)');
      setOutputType('error');
      setIsRunning(false);
    }, 5000);
  };

  const resetCode = () => {
    setCode(starterCode || '');
    setOutput('');
    setOutputType('idle');
  };

  const langMap = {
    javascript: 'javascript',
    html: 'html',
    css: 'css',
    jsx: 'javascript',
    typescript: 'typescript',
    json: 'json',
  };

  return (
    <div className="code-editor-wrapper">
      <div className="editor-header">
        <div className="editor-title-row">
          <span className="editor-icon">✏️</span>
          <span className="editor-title">{t('lesson.try_it')}</span>
        </div>
        {task && <p className="editor-task">{task}</p>}
      </div>

      <div className="editor-container">
        <Editor
          height="260px"
          language={langMap[language] || 'javascript'}
          value={code}
          onChange={(val) => setCode(val || '')}
          theme="vs-dark"
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            lineNumbers: 'on',
            roundedSelection: true,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on',
            padding: { top: 12, bottom: 12 },
            overviewRulerLanes: 0,
            hideCursorInOverviewRuler: true,
            scrollbar: { vertical: 'auto', horizontal: 'auto' },
          }}
        />
      </div>

      <div className="editor-actions">
        <button
          className="btn-run"
          onClick={runCode}
          disabled={isRunning}
        >
          {isRunning ? '⏳ ...' : `▶ ${t('lesson.run_code')}`}
        </button>
        <button className="btn-reset" onClick={resetCode}>
          ↺ {t('lesson.reset_code')}
        </button>
      </div>

      {output && (
        <div className={`editor-output ${outputType}`}>
          <div className="output-header">
            <span>{outputType === 'error' ? '✖' : '›'} {t('lesson.output')}</span>
          </div>
          <pre className="output-content">{output}</pre>
        </div>
      )}
    </div>
  );
}

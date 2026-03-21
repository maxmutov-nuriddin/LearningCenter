import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './LivePreview.css';

export default function LivePreview({ code, language }) {
  const { t } = useTranslation();
  const iframeRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  const buildSrcDoc = () => {
    if (language === 'html') {
      // If code already has full HTML structure
      if (code.includes('<!DOCTYPE') || code.includes('<html')) {
        return code;
      }
      // Wrap HTML snippets
      return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      padding: 16px;
      background: #ffffff;
      color: #1a1a1a;
      margin: 0;
    }
    * { box-sizing: border-box; }
  </style>
</head>
<body>
${code}
</body>
</html>`;
    }

    if (language === 'css') {
      return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: sans-serif; padding: 20px; margin: 0; background: #fff; }
    ${code}
  </style>
</head>
<body>
  <div class="demo">
    <h1>Заголовок</h1>
    <p>Параграф текста для демонстрации стилей.</p>
    <button class="btn">Кнопка</button>
    <ul><li>Элемент 1</li><li>Элемент 2</li><li>Элемент 3</li></ul>
    <div class="card" style="border:1px solid #ccc;padding:16px;margin:10px 0;border-radius:8px">
      Карточка
    </div>
  </div>
</body>
</html>`;
    }

    if (language === 'javascript') {
      return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: monospace; padding: 16px; background: #0d1117; color: #e6edf3; margin: 0; }
    .console-line { padding: 2px 0; border-bottom: 1px solid #21262d; }
    .console-line.error { color: #ff7b72; }
    .console-prompt { color: #7ee787; margin-right: 8px; }
    #output { max-height: 300px; overflow-y: auto; }
  </style>
</head>
<body>
  <div id="output"></div>
  <script>
    const output = document.getElementById('output');
    const origLog = console.log;
    const origError = console.error;
    const origWarn = console.warn;

    function addLine(msg, type='log') {
      const div = document.createElement('div');
      div.className = 'console-line' + (type === 'error' ? ' error' : '');
      const prompt = document.createElement('span');
      prompt.className = 'console-prompt';
      prompt.textContent = type === 'error' ? '✖' : '›';
      div.appendChild(prompt);
      div.appendChild(document.createTextNode(
        typeof msg === 'object' ? JSON.stringify(msg, null, 2) : String(msg)
      ));
      output.appendChild(div);
    }

    console.log = (...args) => { args.forEach(a => addLine(a, 'log')); origLog(...args); };
    console.error = (...args) => { args.forEach(a => addLine(a, 'error')); origError(...args); };
    console.warn = (...args) => { args.forEach(a => addLine(a, 'warn')); origWarn(...args); };

    window.onerror = (msg, src, line, col, err) => {
      addLine(\`Error: \${msg} (line \${line})\`, 'error');
      return true;
    };

    try {
      ${code}
    } catch(e) {
      addLine('Error: ' + e.message, 'error');
    }
  </script>
</body>
</html>`;
    }

    return '<p>Preview not available for this language</p>';
  };

  useEffect(() => {
    setIsLoading(true);
  }, [code]);

  return (
    <div className="live-preview">
      <div className="live-preview-header">
        <span className="live-indicator">
          <span className="live-dot"></span>
          {t('lesson.live_preview')}
        </span>
      </div>
      <div className="live-preview-body">
        {isLoading && (
          <div className="preview-loading">
            <div className="loading-spinner" />
          </div>
        )}
        <iframe
          ref={iframeRef}
          srcDoc={buildSrcDoc()}
          sandbox="allow-scripts allow-modals"
          title="Live Preview"
          className="preview-iframe"
          onLoad={() => setIsLoading(false)}
        />
      </div>
    </div>
  );
}

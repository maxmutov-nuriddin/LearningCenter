import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import './CodeBlock.css';

export default function CodeBlock({ code, language = 'javascript', showAnnotations = false, annotations = [] }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [hoveredLine, setHoveredLine] = useState(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const annotationMap = {};
  annotations.forEach((a) => { annotationMap[a.line] = a.text; });

  return (
    <div className="code-block-wrapper">
      <div className="code-block-header">
        <span className="code-lang-badge">{language}</span>
        <button className="copy-btn" onClick={handleCopy}>
          {copied ? `✓ ${t('common.copied')}` : `📋 ${t('common.copy')}`}
        </button>
      </div>

      <div className="code-block-body">
        <SyntaxHighlighter
          language={language === 'jsx' ? 'jsx' : language}
          style={vscDarkPlus}
          showLineNumbers
          wrapLines={showAnnotations}
          lineProps={(lineNumber) => {
            const annotation = annotationMap[lineNumber];
            return annotation ? {
              style: { cursor: 'pointer', backgroundColor: hoveredLine === lineNumber ? 'rgba(255,255,0,0.08)' : undefined },
              onMouseEnter: () => setHoveredLine(lineNumber),
              onMouseLeave: () => setHoveredLine(null),
            } : {};
          }}
          customStyle={{
            margin: 0,
            borderRadius: '0 0 10px 10px',
            fontSize: '0.875rem',
            background: '#0d1117',
            padding: '1.25rem',
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>

      {showAnnotations && annotations.length > 0 && (
        <div className="annotations-section">
          <h4 className="annotations-title">{t('lesson.annotations')}</h4>
          {annotations.map((ann) => (
            <div
              key={ann.line}
              className={`annotation-item ${hoveredLine === ann.line ? 'highlighted' : ''}`}
              onMouseEnter={() => setHoveredLine(ann.line)}
              onMouseLeave={() => setHoveredLine(null)}
            >
              <span className="annotation-line">{t('lesson.line')} {ann.line}</span>
              <span className="annotation-text">{ann.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

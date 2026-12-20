/**
 * Renders LaTeX formulas inside a DOM container using vendored KaTeX auto-render.
 */
export function renderMath(element) {
  if (!element) return;
  const run = () => {
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(element, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false,
        strict: 'ignore'
      });
      return true;
    }
    return false;
  };

  if (!run()) {
    let retries = 0;
    const timer = window.setInterval(() => {
      retries += 1;
      if (run() || retries >= 40) {
        window.clearInterval(timer);
      }
    }, 50);
  }
}

export function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatDuration(seconds) {
  const s = Math.max(0, Math.floor(seconds || 0));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

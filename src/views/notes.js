import { CHAPTERS, getChapterById } from '../data/chapters.js';
import { CHAPTER_DIAGRAMS } from '../data/diagrams.js?v=20261220b';
import { loadProgress, toggleChapterRead } from '../utils/storage.js';
import { escapeHtml } from '../utils/math.js';

export function renderNotes(root, chapterId, navigate, onProgressChange) {
  const chapter = getChapterById(chapterId || 1);
  const progress = loadProgress();
  const isRead = progress.readChapters.includes(chapter.id);

  const tabsHtml = CHAPTERS.map(
    (c) => `
      <button
        type="button"
        class="tab-btn ${c.id === chapter.id ? 'is-active' : ''}"
        data-chapter-tab="${c.id}"
      >
        ${c.code}
      </button>
    `
  ).join('');

  const sectionsHtml = chapter.sections
    .map((sec) => {
      const bulletsHtml = sec.bullets?.length
        ? `<ul class="note-list">${sec.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`
        : '';

      const formulasHtml = sec.formulas?.length
        ? sec.formulas
            .map(
              (f) => `
            <div class="formula-box">
              <div class="formula-box-label">${escapeHtml(f.label)}</div>
              <div class="formula-box-math">${f.math}</div>
              ${f.note ? `<div class="formula-box-note">${f.note}</div>` : ''}
            </div>
          `
            )
            .join('')
        : '';

      return `
        <section class="note-section">
          <h3>${escapeHtml(sec.heading)}</h3>
          ${bulletsHtml}
          ${formulasHtml}
        </section>
      `;
    })
    .join('');

  const trapsHtml = chapter.traps?.length
    ? `
      <div class="callout callout-warn">
        <div class="callout-title">Bẫy hay mất điểm trong đề thi ${chapter.code}</div>
        <ul class="note-list">
          ${chapter.traps.map((t) => `<li>${t}</li>`).join('')}
        </ul>
      </div>
    `
    : '';

  const diagramEntry = CHAPTER_DIAGRAMS[chapter.id];
  const diagramItems = diagramEntry
    ? diagramEntry.extra
      ? [diagramEntry, diagramEntry.extra]
      : [diagramEntry]
    : [];

  const diagramsHtml = diagramItems
    .map(
      (d) => `
      <figure class="diagram-figure">
        <div class="diagram-head">${escapeHtml(d.title)}</div>
        <div class="diagram-canvas">${d.svg}</div>
        <figcaption class="diagram-caption">${escapeHtml(d.caption)}</figcaption>
      </figure>
    `
    )
    .join('');

  const prevChapter = chapter.id > 1 ? getChapterById(chapter.id - 1) : null;
  const nextChapter = chapter.id < CHAPTERS.length ? getChapterById(chapter.id + 1) : null;

  root.innerHTML = `
    <header class="page-header">
      <div class="page-kicker">TÀI LIỆU CHƯƠNG · ${escapeHtml(chapter.source)}</div>
      <h2 class="page-title">${chapter.code}. ${escapeHtml(chapter.title)}</h2>
      <p class="page-lead">${escapeHtml(chapter.summary)}</p>
    </header>

    <div class="chapter-tabs no-print" role="tablist" aria-label="Chọn chương học">
      ${tabsHtml}
    </div>

    <div class="toolbar-row no-print">
      <div class="toolbar-group">
        <button id="btn-toggle-read" type="button" class="btn ${isRead ? 'btn-primary' : ''}">
          ${isRead ? '✓ Đã đánh dấu ôn xong' : 'Đánh dấu đã ôn xong chương này'}
        </button>
        <button id="btn-drill-chapter" type="button" class="btn">
          Luyện câu hỏi ${chapter.code}
        </button>
      </div>
      <div class="toolbar-group">
        <button id="btn-print-chapter" type="button" class="btn btn-sm">In chương này</button>
      </div>
    </div>

    <article class="panel">
      ${diagramsHtml}
      ${sectionsHtml}

      <div class="example-box">
        <div class="example-box-head">${escapeHtml(chapter.example.title)}</div>
        <div class="example-box-body">${chapter.example.body}</div>
      </div>

      ${trapsHtml}
    </article>

    <nav class="chapter-pager no-print" aria-label="Chuyển chương">
      <div>
        ${
          prevChapter
            ? `<button class="btn" data-chapter-tab="${prevChapter.id}" type="button">← ${prevChapter.code}: ${escapeHtml(prevChapter.shortTitle)}</button>`
            : ''
        }
      </div>
      <div>
        ${
          nextChapter
            ? `<button class="btn btn-primary" data-chapter-tab="${nextChapter.id}" type="button">${nextChapter.code}: ${escapeHtml(nextChapter.shortTitle)} →</button>`
            : `<button class="btn btn-primary" id="btn-go-exam" type="button">Hoàn tất 8 chương · Vào thi thử →</button>`
        }
      </div>
    </nav>
  `;

  root.querySelectorAll('[data-chapter-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate(`notes/${btn.getAttribute('data-chapter-tab')}`);
    });
  });

  root.querySelector('#btn-toggle-read')?.addEventListener('click', () => {
    toggleChapterRead(chapter.id);
    if (onProgressChange) onProgressChange();
    navigate(`notes/${chapter.id}`, { force: true, keepScroll: true });
  });

  root.querySelector('#btn-drill-chapter')?.addEventListener('click', () => {
    navigate(`drill/${chapter.id}`);
  });

  root.querySelector('#btn-print-chapter')?.addEventListener('click', () => {
    window.print();
  });

  root.querySelector('#btn-go-exam')?.addEventListener('click', () => {
    navigate('exam');
  });
}

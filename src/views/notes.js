import { CHAPTERS, getChapterById } from '../data/chapters.js?v=20261220c';
import { CHAPTER_DIAGRAMS } from '../data/diagrams.js?v=20261220b';
import { getVideoById } from '../data/videos.js?v=20261220d';
import { loadProgress, toggleChapterRead } from '../utils/storage.js';
import { escapeHtml } from '../utils/math.js';

function renderTableBlock(table) {
  if (!table || !table.headers?.length) return '';
  const captionHtml = table.caption
    ? `<div class="table-caption">${escapeHtml(table.caption)}</div>`
    : '';
  const headHtml = table.headers.map((h) => `<th>${h}</th>`).join('');
  const bodyHtml = table.rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
    .join('');

  return `
    <div class="data-table-wrap">
      ${captionHtml}
      <table class="data-table">
        <thead><tr>${headHtml}</tr></thead>
        <tbody>${bodyHtml}</tbody>
      </table>
    </div>
  `;
}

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

  const examplesList = chapter.examples?.length
    ? chapter.examples
    : chapter.example
      ? [chapter.example]
      : [];

  const tocItems = [
    ...chapter.sections.map((sec, idx) => ({
      id: `note-sec-${idx + 1}`,
      label: sec.heading,
      ref: sec.slideRef || ''
    })),
    ...(examplesList.length
      ? [
          {
            id: 'note-sec-examples',
            label: `Ví dụ giải tay chi tiết (${examplesList.length} bài)`,
            ref: 'Thực hành'
          }
        ]
      : []),
    ...(chapter.traps?.length
      ? [
          {
            id: 'note-sec-traps',
            label: `Bẫy hay mất điểm trong đề thi ${chapter.code}`,
            ref: 'Lưu ý thi'
          }
        ]
      : [])
  ];

  const tocHtml = `
    <nav class="chapter-toc no-print" aria-label="Mục lục chương">
      <div class="chapter-toc-head">
        <span class="chapter-toc-title">Mục lục chi tiết ${chapter.code}</span>
        <span class="chapter-toc-meta">${chapter.sections.length} phần · ${examplesList.length} ví dụ giải tay · ${chapter.formulaRows.length} công thức</span>
      </div>
      <ol class="chapter-toc-list">
        ${tocItems
          .map(
            (item) => `
          <li>
            <button type="button" class="toc-link" data-scroll-target="${item.id}">
              <span>${escapeHtml(item.label)}</span>
              ${item.ref ? `<span class="toc-link-ref">${escapeHtml(item.ref)}</span>` : ''}
            </button>
          </li>
        `
          )
          .join('')}
      </ol>
    </nav>
  `;

  const sectionsHtml = chapter.sections
    .map((sec, idx) => {
      const paragraphsHtml = sec.paragraphs?.length
        ? sec.paragraphs.map((p) => `<p class="note-para">${p}</p>`).join('')
        : '';

      const bulletsHtml = sec.bullets?.length
        ? `<ul class="note-list">${sec.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`
        : '';

      const tablesList = sec.tables?.length
        ? sec.tables
        : sec.table
          ? [sec.table]
          : [];
      const tablesHtml = tablesList.map(renderTableBlock).join('');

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

      const calloutHtml = sec.callout
        ? `
          <div class="callout ${sec.callout.tone === 'warn' ? 'callout-warn' : 'callout-info'}">
            <div class="callout-title">${escapeHtml(sec.callout.title)}</div>
            <div>${sec.callout.body}</div>
          </div>
        `
        : '';

      return `
        <section id="note-sec-${idx + 1}" class="note-section">
          <div class="note-section-head">
            <h3>${escapeHtml(sec.heading)}</h3>
            ${sec.slideRef ? `<span class="section-slide-ref">${escapeHtml(sec.slideRef)}</span>` : ''}
          </div>
          ${paragraphsHtml}
          ${bulletsHtml}
          ${tablesHtml}
          ${formulasHtml}
          ${calloutHtml}
        </section>
      `;
    })
    .join('');

  const examplesHtml = examplesList.length
    ? `
      <section id="note-sec-examples" class="note-section">
        <div class="note-section-head">
          <h3>Ví dụ giải tay chi tiết theo slide</h3>
          <span class="section-slide-ref">${examplesList.length} bài tập mẫu</span>
        </div>
        ${examplesList
          .map(
            (ex) => `
          <div class="example-box">
            <div class="example-box-head">${escapeHtml(ex.title)}</div>
            <div class="example-box-body">${ex.body}</div>
          </div>
        `
          )
          .join('')}
      </section>
    `
    : '';

  const trapsHtml = chapter.traps?.length
    ? `
      <section id="note-sec-traps" class="note-section">
        <div class="callout callout-warn">
          <div class="callout-title">Bẫy hay mất điểm trong đề thi ${chapter.code}</div>
          <ul class="note-list">
            ${chapter.traps.map((t) => `<li>${t}</li>`).join('')}
          </ul>
        </div>
      </section>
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
  const chapterVideo = getVideoById(`ch${chapter.id}`);

  const inlineVideoHtml = `
    <details class="inline-video-box no-print">
      <summary class="inline-video-summary">
        <span>Video giảng chậm ${chapter.code} (${escapeHtml(chapterVideo.duration)}) · Có giọng đọc &amp; phụ đề</span>
        <span class="tag tag-accent">Mở xem ngay</span>
      </summary>
      <div class="inline-video-body">
        <div class="video-stage">
          <video class="lecture-video-el" controls playsinline preload="none" src="${chapterVideo.src}">
            Trình duyệt của bạn không hỗ trợ phát video HTML5.
          </video>
        </div>
        <div class="btn-row" style="margin-top: 10px; justify-content: space-between;">
          <button type="button" class="btn btn-sm" id="btn-open-full-video">Mở trang Video bài giảng (đủ 10 phần)</button>
          <a class="btn btn-sm" href="${chapterVideo.src}" download="HUCE-ML-${chapterVideo.id}.mp4">Tải MP4 ${chapter.code}</a>
        </div>
      </div>
    </details>
  `;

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
      ${inlineVideoHtml}
      ${tocHtml}
      ${diagramsHtml}
      ${sectionsHtml}
      ${examplesHtml}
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

  root.querySelectorAll('[data-scroll-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-scroll-target');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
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

  root.querySelector('#btn-open-full-video')?.addEventListener('click', () => {
    navigate(`video/${chapterVideo.id}`);
  });
}

import { CHAPTERS } from '../data/chapters.js?v=20261220c';
import { getAllDrillQuestions } from '../data/drill-bank.js?v=20261221a';
import { gradeQuestion } from '../utils/grading.js';
import { loadProgress, recordDrillAttempt } from '../utils/storage.js';
import { escapeHtml, renderMath } from '../utils/math.js';

const drillState = {
  chapter: 0,
  type: 'all',
  level: 'all',
  status: 'all'
};

export function renderDrill(root, initialChapter, navigate, onProgressChange) {
  if (initialChapter !== undefined && initialChapter !== null && initialChapter !== '') {
    drillState.chapter = Number(initialChapter) || 0;
  }

  const allQuestions = getAllDrillQuestions();
  const progress = loadProgress();

  const filtered = allQuestions.filter((q) => {
    if (drillState.chapter && q.chapter !== drillState.chapter) return false;
    if (drillState.type !== 'all' && q.type !== drillState.type) return false;
    if (drillState.level === 'hardcore' && q.difficulty !== 'hardcore') return false;
    if (drillState.level === 'standard' && q.difficulty === 'hardcore') return false;
    const prev = progress.drillHistory[q.id];
    if (drillState.status === 'todo' && prev?.isCorrect) return false;
    if (drillState.status === 'wrong' && (!prev || prev.isCorrect)) return false;
    return true;
  });

  const chapterTabsHtml = [
    `<button type="button" class="tab-btn ${drillState.chapter === 0 ? 'is-active' : ''}" data-drill-tab="0">Tất cả (${allQuestions.length})</button>`,
    ...CHAPTERS.map((c) => {
      const chQs = allQuestions.filter((q) => q.chapter === c.id);
      const chOk = chQs.filter((q) => progress.drillHistory[q.id]?.isCorrect).length;
      return `<button type="button" class="tab-btn ${drillState.chapter === c.id ? 'is-active' : ''}" data-drill-tab="${c.id}">${c.code} (${chOk}/${chQs.length})</button>`;
    })
  ].join('');

  const chapterOpts = [
    `<option value="0" ${drillState.chapter === 0 ? 'selected' : ''}>Tất cả 8 chương (${allQuestions.length} câu)</option>`,
    ...CHAPTERS.map((c) => {
      const count = allQuestions.filter((q) => q.chapter === c.id).length;
      return `<option value="${c.id}" ${drillState.chapter === c.id ? 'selected' : ''}>${c.code}: ${escapeHtml(c.shortTitle)} (${count})</option>`;
    })
  ].join('');

  const cardsHtml = filtered.length
    ? filtered
        .map((q, idx) => renderDrillCard(q, idx + 1, progress.drillHistory[q.id]))
        .join('')
    : `<div class="panel"><p class="stat-sub">Không có câu hỏi nào khớp với bộ lọc hiện tại. Hãy đổi bộ lọc để tiếp tục luyện tập.</p></div>`;

  root.innerHTML = `
    <header class="page-header">
      <div class="page-kicker">LUYỆN THEO CHƯƠNG · CHẤM NGAY TỪNG CÂU</div>
      <h2 class="page-title">Luyện tập theo chương (Điền số &amp; Lý thuyết)</h2>
      <p class="page-lead">
        Luyện tính tay và kiểm tra các bẫy lý thuyết theo từng chương, bám sát 100% nội dung slide. Ô nhập số chấp nhận cả dấu chấm <code>.</code> và dấu phẩy <code>,</code>, chấm điểm kèm lời giải ngay khi bấm <strong>Kiểm tra</strong>.
      </p>
    </header>

    <div class="chapter-tabs" role="tablist" aria-label="Chọn nhanh chương luyện tập">
      ${chapterTabsHtml}
    </div>

    <div class="toolbar-row">
      <div class="toolbar-group">
        <label class="toolbar-label" for="drill-ch-select">Chương:</label>
        <select id="drill-ch-select" class="field-select">${chapterOpts}</select>

        <label class="toolbar-label" for="drill-type-select">Dạng:</label>
        <select id="drill-type-select" class="field-select">
          <option value="all" ${drillState.type === 'all' ? 'selected' : ''}>Tất cả dạng</option>
          <option value="numerical" ${drillState.type === 'numerical' ? 'selected' : ''}>Điền số tính tay</option>
          <option value="mcq" ${drillState.type === 'mcq' ? 'selected' : ''}>Trắc nghiệm lý thuyết</option>
        </select>

        <label class="toolbar-label" for="drill-level-select">Mức độ:</label>
        <select id="drill-level-select" class="field-select">
          <option value="all" ${drillState.level === 'all' ? 'selected' : ''}>Tất cả mức độ</option>
          <option value="hardcore" ${drillState.level === 'hardcore' ? 'selected' : ''}>Thực chiến · Không công thức</option>
          <option value="standard" ${drillState.level === 'standard' ? 'selected' : ''}>Chuẩn &amp; Ôn tập</option>
        </select>

        <label class="toolbar-label" for="drill-status-select">Trạng thái:</label>
        <select id="drill-status-select" class="field-select">
          <option value="all" ${drillState.status === 'all' ? 'selected' : ''}>Tất cả</option>
          <option value="todo" ${drillState.status === 'todo' ? 'selected' : ''}>Chưa làm đúng</option>
          <option value="wrong" ${drillState.status === 'wrong' ? 'selected' : ''}>Đang làm sai</option>
        </select>
      </div>
      <div class="toolbar-group">
        <span class="tag tag-accent">Hiển thị ${filtered.length} câu</span>
      </div>
    </div>

    <div id="drill-list">
      ${cardsHtml}
    </div>
  `;

  root.querySelectorAll('[data-drill-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      drillState.chapter = Number(btn.getAttribute('data-drill-tab')) || 0;
      navigate(drillState.chapter ? `drill/${drillState.chapter}` : 'drill', { force: true });
    });
  });

  root.querySelector('#drill-ch-select').addEventListener('change', (e) => {
    drillState.chapter = Number(e.target.value);
    navigate(drillState.chapter ? `drill/${drillState.chapter}` : 'drill', { force: true });
  });

  root.querySelector('#drill-type-select').addEventListener('change', (e) => {
    drillState.type = e.target.value;
    renderDrill(root, drillState.chapter, navigate, onProgressChange);
    renderMath(root);
  });

  root.querySelector('#drill-level-select').addEventListener('change', (e) => {
    drillState.level = e.target.value;
    renderDrill(root, drillState.chapter, navigate, onProgressChange);
    renderMath(root);
  });

  root.querySelector('#drill-status-select').addEventListener('change', (e) => {
    drillState.status = e.target.value;
    renderDrill(root, drillState.chapter, navigate, onProgressChange);
    renderMath(root);
  });

  // Wire up interactive per-card checking
  filtered.forEach((q) => {
    const card = root.querySelector(`[data-drill-card="${q.id}"]`);
    if (!card) return;

    const checkBtn = card.querySelector('[data-action="check"]');
    const toggleSolBtn = card.querySelector('[data-action="solution"]');
    const numInput = card.querySelector('input[type="text"]');
    const feedbackSlot = card.querySelector('[data-feedback-slot]');
    const statusBadge = card.querySelector('[data-status-badge]');

    const performCheck = () => {
      let userAnswer = '';
      if (q.type === 'numerical') {
        userAnswer = numInput ? numInput.value : '';
      } else {
        const checked = card.querySelector(`input[name="mcq-${q.id}"]:checked`);
        userAnswer = checked ? checked.value : '';
      }

      const result = gradeQuestion(q, userAnswer);
      if (!result.answered) {
        feedbackSlot.innerHTML = `<div class="feedback-box is-wrong"><div class="feedback-status">Bạn chưa nhập hoặc chọn đáp án.</div></div>`;
        return;
      }

      recordDrillAttempt(q.id, q.chapter, result.isCorrect, userAnswer);
      if (onProgressChange) onProgressChange();

      if (statusBadge) {
        statusBadge.className = `tag ${result.isCorrect ? 'tag-ok' : 'tag-err'}`;
        statusBadge.textContent = result.isCorrect ? 'Đúng' : 'Chưa đúng';
      }

      if (q.type === 'mcq') {
        card.querySelectorAll('.mcq-option').forEach((optEl, optIdx) => {
          optEl.classList.remove('is-correct', 'is-wrong');
          if (optIdx === q.answerIndex) {
            optEl.classList.add('is-correct');
          } else if (Number(userAnswer) === optIdx && !result.isCorrect) {
            optEl.classList.add('is-wrong');
          }
        });
      }

      feedbackSlot.innerHTML = buildFeedbackHtml(q, result);
      renderMath(feedbackSlot);
    };

    checkBtn?.addEventListener('click', performCheck);

    numInput?.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        performCheck();
      }
    });

    card.querySelectorAll('.mcq-option input[type="radio"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        card.querySelectorAll('.mcq-option').forEach((el) => el.classList.remove('is-selected'));
        radio.closest('.mcq-option')?.classList.add('is-selected');
      });
    });

    toggleSolBtn?.addEventListener('click', () => {
      if (feedbackSlot.dataset.solShown === '1') {
        feedbackSlot.innerHTML = '';
        feedbackSlot.dataset.solShown = '0';
        toggleSolBtn.textContent = 'Xem lời giải';
      } else {
        const expected =
          q.type === 'mcq' ? q.options[q.answerIndex] : q.answerDisplay || String(q.answer);
        feedbackSlot.innerHTML = `
          <div class="feedback-box">
            <div class="feedback-status">Đáp án chuẩn: ${escapeHtml(expected)}</div>
            <div class="feedback-solution">${q.solution}</div>
          </div>
        `;
        feedbackSlot.dataset.solShown = '1';
        toggleSolBtn.textContent = 'Ẩn lời giải';
        renderMath(feedbackSlot);
      }
    });
  });
}

function renderDrillCard(q, index, prevRecord) {
  const typeLabel = q.type === 'numerical' ? 'Điền số' : 'Trắc nghiệm';
  const statusTag = prevRecord
    ? `<span data-status-badge class="tag ${prevRecord.isCorrect ? 'tag-ok' : 'tag-err'}">${prevRecord.isCorrect ? 'Đã làm đúng' : 'Làm sai trước đó'}</span>`
    : `<span data-status-badge class="tag">Chưa làm</span>`;

  let inputHtml = '';
  if (q.type === 'numerical') {
    const prevVal = prevRecord?.userAnswer ? escapeHtml(prevRecord.userAnswer) : '';
    inputHtml = `
      <div class="answer-area">
        <input
          type="text"
          inputmode="decimal"
          class="field-input field-input-num"
          placeholder="Nhập số (vd: 0.6667)"
          value="${prevVal}"
          aria-label="Đáp án câu ${index}"
        />
        <button type="button" class="btn btn-primary btn-sm" data-action="check">Kiểm tra</button>
        <button type="button" class="btn btn-sm" data-action="solution">Xem lời giải</button>
      </div>
      ${q.hint ? `<div class="answer-hint" style="margin-top: 6px;">Gợi ý định dạng: ${escapeHtml(q.hint)}</div>` : ''}
    `;
  } else {
    const letters = ['A', 'B', 'C', 'D'];
    inputHtml = `
      <div class="mcq-options">
        ${q.options
          .map(
            (opt, i) => `
          <label class="mcq-option ${prevRecord && Number(prevRecord.userAnswer) === i ? 'is-selected' : ''}">
            <input type="radio" name="mcq-${q.id}" value="${i}" ${prevRecord && Number(prevRecord.userAnswer) === i ? 'checked' : ''} />
            <span><strong>${letters[i]}.</strong> ${escapeHtml(opt)}</span>
          </label>
        `
          )
          .join('')}
      </div>
      <div class="answer-area">
        <button type="button" class="btn btn-primary btn-sm" data-action="check">Kiểm tra</button>
        <button type="button" class="btn btn-sm" data-action="solution">Xem lời giải</button>
      </div>
    `;
  }

  return `
    <article class="question-card" data-drill-card="${q.id}">
      <div class="question-card-head">
        <div class="question-meta">
          <span class="question-number">Câu ${index}</span>
          <span class="tag tag-accent">${escapeHtml(q.tag)}</span>
          <span class="tag">${typeLabel}</span>
          ${q.difficulty === 'hardcore' ? '<span class="tag tag-hardcore">Không CT</span>' : ''}
          <span class="tag">${escapeHtml(q.sourceLabel || '')}</span>
        </div>
        <div>${statusTag}</div>
      </div>
      <div class="question-body">
        <div class="question-prompt">${q.prompt}</div>
        ${inputHtml}
        <div data-feedback-slot></div>
      </div>
    </article>
  `;
}

function buildFeedbackHtml(q, result) {
  const statusText = result.isCorrect
    ? `Chính xác! Đáp án chuẩn là: ${escapeHtml(result.expectedDisplay)}`
    : `Chưa chính xác. Đáp án đúng là: ${escapeHtml(result.expectedDisplay)}`;

  return `
    <div class="feedback-box ${result.isCorrect ? 'is-correct' : 'is-wrong'}">
      <div class="feedback-status">${statusText}</div>
      <div class="feedback-solution">${q.solution}</div>
    </div>
  `;
}

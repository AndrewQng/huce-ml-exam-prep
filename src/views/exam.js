import { MOCK_EXAMS } from '../data/mock-exams.js?v=20261221a';
import { generateParametricExam } from '../data/exam-generator.js?v=20261221a';
import { gradeQuestion } from '../utils/grading.js';
import { loadProgress, recordExamAttempt } from '../utils/storage.js';
import { escapeHtml, formatDuration, renderMath } from '../utils/math.js';

const session = {
  mode: 'lobby', // 'lobby' | 'running' | 'review'
  selectedMinutes: 60,
  hideHints: false,
  genConfig: {
    count: 15,
    difficulty: 'hardcore',
    mix: 'numerical'
  },
  exam: null,
  answers: {},
  flags: {},
  currentIndex: 0,
  showAllMode: false,
  startedAt: 0,
  remainingSec: 0,
  elapsedSec: 0,
  timerId: null,
  reviewResults: null
};

export function stopExamTimer() {
  if (session.timerId !== null) {
    window.clearInterval(session.timerId);
    session.timerId = null;
  }
}

export function renderExam(root, navigate, onProgressChange) {
  if (session.mode === 'running' && session.exam) {
    renderRunner(root, navigate, onProgressChange);
    return;
  }
  if (session.mode === 'review' && session.exam && session.reviewResults) {
    renderReview(root, navigate, onProgressChange);
    return;
  }
  renderLobby(root, navigate, onProgressChange);
}

function startExam(examObj, root, navigate, onProgressChange) {
  stopExamTimer();
  session.mode = 'running';
  session.exam = examObj;
  session.answers = {};
  session.flags = {};
  session.currentIndex = 0;
  session.showAllMode = false;
  session.startedAt = Date.now();
  session.elapsedSec = 0;
  session.remainingSec = session.selectedMinutes > 0 ? session.selectedMinutes * 60 : 0;
  session.reviewResults = null;

  if (session.selectedMinutes > 0) {
    session.timerId = window.setInterval(() => {
      session.remainingSec -= 1;
      session.elapsedSec = Math.floor((Date.now() - session.startedAt) / 1000);
      const timerEl = document.getElementById('lms-timer-display');
      if (timerEl) {
        timerEl.textContent = formatDuration(session.remainingSec);
        if (session.remainingSec <= 300) {
          timerEl.classList.add('is-urgent');
        }
      }
      if (session.remainingSec <= 0) {
        submitExam(root, navigate, onProgressChange);
      }
    }, 1000);
  }

  renderRunner(root, navigate, onProgressChange);
  renderMath(root);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function submitExam(root, navigate, onProgressChange) {
  stopExamTimer();
  const exam = session.exam;
  if (!exam) return;

  const durationSec = Math.max(1, Math.floor((Date.now() - session.startedAt) / 1000));
  const perQuestion = exam.questions.map((q) => {
    const userAnswer = session.answers[q.id] ?? '';
    return {
      question: q,
      userAnswer,
      grade: gradeQuestion(q, userAnswer)
    };
  });

  const correctCount = perQuestion.reduce((sum, item) => sum + item.grade.score, 0);
  const totalCount = exam.questions.length;
  const grade10 = Math.round(((correctCount / totalCount) * 10) * 100) / 100;

  const chapterMap = {};
  perQuestion.forEach(({ question, grade }) => {
    if (!chapterMap[question.chapter]) {
      chapterMap[question.chapter] = { chapter: question.chapter, correct: 0, total: 0 };
    }
    chapterMap[question.chapter].total += 1;
    if (grade.isCorrect) chapterMap[question.chapter].correct += 1;
  });

  const chapterBreakdown = Object.values(chapterMap).sort((a, b) => a.chapter - b.chapter);

  session.mode = 'review';
  session.elapsedSec = durationSec;
  session.reviewResults = {
    perQuestion,
    correctCount,
    totalCount,
    grade10,
    durationSec,
    chapterBreakdown
  };

  recordExamAttempt({
    examId: exam.id,
    examCode: exam.code,
    examTitle: exam.title,
    score: grade10,
    total: 10,
    correctCount,
    questionCount: totalCount,
    durationSec,
    timestamp: Date.now()
  });

  if (onProgressChange) onProgressChange();
  renderReview(root, navigate, onProgressChange);
  renderMath(root);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function levelBadgeClass(levelKey) {
  if (levelKey === 'hardcore') return 'tag-hardcore';
  if (levelKey === 'hard') return 'tag-err';
  if (levelKey === 'medium') return 'tag-warn';
  return 'tag-ok';
}

function renderLobby(root, navigate, onProgressChange) {
  const progress = loadProgress();
  const origExam = MOCK_EXAMS.find((e) => e.category === 'original') || MOCK_EXAMS[0];
  const hardcoreExams = MOCK_EXAMS.filter((e) => e.category === 'hardcore');
  const stdExams = MOCK_EXAMS.filter((e) => e.category === 'standard');

  const timeOptions = [
    { val: 30, label: '30 phút' },
    { val: 45, label: '45 phút' },
    { val: 60, label: '60 phút' },
    { val: 75, label: '75 phút' },
    { val: 90, label: '90 phút' },
    { val: 0, label: 'Không giới hạn' }
  ]
    .map(
      (opt) => `
      <button
        type="button"
        class="tab-btn ${session.selectedMinutes === opt.val ? 'is-active' : ''}"
        data-time-opt="${opt.val}"
      >
        ${opt.label}
      </button>
    `
    )
    .join('');

  const historyHtml = progress.examHistory.length
    ? `
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Đề thi</th>
              <th>Mã</th>
              <th>Điểm (thang 10)</th>
              <th>Số câu đúng</th>
              <th>Thời gian làm</th>
              <th>Ngày giờ nộp</th>
            </tr>
          </thead>
          <tbody>
            ${progress.examHistory
              .slice(0, 12)
              .map((h) => {
                const qTotal = h.questionCount || h.total || 10;
                const qRight = h.correctCount !== undefined ? h.correctCount : h.score;
                const score10 = h.total === 10 ? h.score : (h.score / qTotal) * 10;
                return `
              <tr>
                <td><strong>${escapeHtml(h.examTitle)}</strong></td>
                <td><span class="tag">${escapeHtml(h.examCode)}</span></td>
                <td><strong>${score10.toFixed(2)} / 10.00</strong></td>
                <td>${qRight} / ${qTotal} (${Math.round((qRight / qTotal) * 100)}%)</td>
                <td>${formatDuration(h.durationSec)}</td>
                <td>${new Date(h.timestamp).toLocaleString('vi-VN')}</td>
              </tr>
            `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `
    : '<p class="stat-sub">Chưa có bài thi thử nào được lưu.</p>';

  root.innerHTML = `
    <header class="page-header">
      <div class="page-kicker">PHÒNG THI THỬ · HUCE LMS (THANG ĐIỂM 10)</div>
      <h2 class="page-title">Phòng thi thử chuẩn HUCE LMS</h2>
      <p class="page-lead">
        Toàn bộ câu hỏi bám sát 100% nội dung trong 8 chương slide. Trong lúc thi, hệ thống ẩn lời giải, đếm ngược thời gian, hỗ trợ cắm cờ xem lại và chấp nhận cả dấu chấm <code>.</code> lẫn dấu phẩy <code>,</code> thập phân.
      </p>
    </header>

    <div class="callout callout-info">
      <div class="callout-title">Lưu ý trước buổi thi thật (Thông báo lớp 68PM1 &amp; PM2)</div>
      Nội dung thi nằm trọn trong slide bài giảng, nhưng số câu và độ khó sẽ thay đổi so với đề mẫu. Khi đi thi cần mang laptop cá nhân, tự chuẩn bị mạng và kiểm tra trước việc mở <strong>Safe Exam Browser (SEB)</strong> bằng đề mẫu trên LMS.
    </div>

    <div class="toolbar-row">
      <div class="toolbar-group">
        <span class="toolbar-label">Thời lượng bài thi:</span>
        ${timeOptions}
      </div>
      <div class="toolbar-group">
        <label class="toolbar-check">
          <input type="checkbox" id="chk-hide-hints" ${session.hideHints ? 'checked' : ''} />
          <span>Ẩn mọi gợi ý định dạng (Chế độ SEB cứng)</span>
        </label>
      </div>
    </div>

    <h3 class="section-heading">1. Đề gốc HUCE LMS và Bộ sinh đề tùy chỉnh</h3>

    <div class="exam-list-card">
      <div class="exam-list-info">
        <div style="margin-bottom: 6px;">
          <span class="tag tag-accent">${origExam.code}</span>
          <span class="tag">${origExam.questions.length} câu điền số</span>
          <span class="tag tag-ok">${origExam.level}</span>
        </div>
        <div class="exam-list-title">${escapeHtml(origExam.title)}</div>
        <div class="exam-list-meta">${escapeHtml(origExam.description)}</div>
      </div>
      <button type="button" class="btn btn-primary" data-start-fixed="${origExam.id}">Bắt đầu làm đề gốc</button>
    </div>

    <div class="panel panel-surface">
      <div class="panel-header">
        <div>
          <span class="tag tag-hardcore" style="margin-right: 6px;">ĐỀ SINH TỰ ĐỘNG</span>
          <span class="panel-title">Tạo đề mới đổi số liệu (có chế độ Thực chiến Không công thức)</span>
        </div>
      </div>
      <p class="stat-sub" style="margin-bottom: 12px;">
        Mỗi lần tạo sẽ sinh bộ số liệu hoàn toàn mới từ 8 chương slide, chấm quy đổi về thang điểm 10 kèm lời giải chi tiết. Chọn mức <strong>Thực chiến · Không công thức</strong> để ẩn hoàn toàn công thức chung, chỉ giữ keyword.
      </p>
      <div class="toolbar-group" style="margin-bottom: 14px;">
        <label class="toolbar-label" for="gen-count">Số câu:</label>
        <select id="gen-count" class="field-select">
          <option value="10" ${session.genConfig.count === 10 ? 'selected' : ''}>10 câu</option>
          <option value="15" ${session.genConfig.count === 15 ? 'selected' : ''}>15 câu (Khuyên dùng)</option>
          <option value="20" ${session.genConfig.count === 20 ? 'selected' : ''}>20 câu (Tổng lực)</option>
          <option value="25" ${session.genConfig.count === 25 ? 'selected' : ''}>25 câu (Tử chiến)</option>
        </select>

        <label class="toolbar-label" for="gen-diff">Mức độ:</label>
        <select id="gen-diff" class="field-select">
          <option value="hardcore" ${session.genConfig.difficulty === 'hardcore' ? 'selected' : ''}>Thực chiến · Không công thức (Chỉ keyword)</option>
          <option value="hard" ${session.genConfig.difficulty === 'hard' ? 'selected' : ''}>Nâng cao (nhiều bước tính)</option>
          <option value="mixed" ${session.genConfig.difficulty === 'mixed' ? 'selected' : ''}>Hỗn hợp (Cơ bản + Nâng cao)</option>
          <option value="basic" ${session.genConfig.difficulty === 'basic' ? 'selected' : ''}>Cơ bản (giống đề mẫu)</option>
        </select>

        <label class="toolbar-label" for="gen-mix">Dạng câu:</label>
        <select id="gen-mix" class="field-select">
          <option value="numerical" ${session.genConfig.mix === 'numerical' ? 'selected' : ''}>100% Điền số tính tay</option>
          <option value="mixed" ${session.genConfig.mix === 'mixed' ? 'selected' : ''}>70% Điền số + 30% Trắc nghiệm</option>
        </select>
      </div>
      <button type="button" class="btn btn-primary" id="btn-start-generated">Tạo đề mới &amp; Thi ngay</button>
    </div>

    <h3 class="section-heading">2. Bộ ${hardcoreExams.length} đề Thực chiến Không công thức (Chỉ keyword · 15, 20 và 25 câu)</h3>
    <div class="callout callout-warn" style="margin-bottom: 14px;">
      <div class="callout-title">Quy tắc bộ đề Thực chiến (Không công thức)</div>
      Bỏ hoàn toàn mọi công thức chuẩn trong đề bài và gợi ý (chỉ nêu <strong>keyword thuật ngữ</strong> trừ hàm riêng của bài toán không có công thức chung). Buộc thí sinh tự nhớ công thức, tự giải ngược và xâu chuỗi nhiều bước.
    </div>
    ${hardcoreExams
      .map(
        (ex) => `
      <div class="exam-list-card">
        <div class="exam-list-info">
          <div style="margin-bottom: 6px;">
            <span class="tag tag-hardcore">${ex.code}</span>
            <span class="tag">${ex.questions.length} câu</span>
            <span class="tag ${levelBadgeClass(ex.levelKey)}">${escapeHtml(ex.level)}</span>
            <span class="tag">Khuyên dùng ${ex.defaultMinutes} phút</span>
          </div>
          <div class="exam-list-title">${escapeHtml(ex.title)}</div>
          <div class="exam-list-meta">${escapeHtml(ex.description)}</div>
        </div>
        <button type="button" class="btn btn-primary" data-start-fixed="${ex.id}">Bắt đầu thi</button>
      </div>
    `
      )
      .join('')}

    <h3 class="section-heading">3. Bộ ${stdExams.length} đề thi thử phân tầng theo độ khó (10, 15 và 20 câu)</h3>
    ${stdExams
      .map(
        (ex) => `
      <div class="exam-list-card">
        <div class="exam-list-info">
          <div style="margin-bottom: 6px;">
            <span class="tag">${ex.code}</span>
            <span class="tag">${ex.questions.length} câu</span>
            <span class="tag ${levelBadgeClass(ex.levelKey)}">${escapeHtml(ex.level)}</span>
          </div>
          <div class="exam-list-title">${escapeHtml(ex.title)}</div>
          <div class="exam-list-meta">${escapeHtml(ex.description)}</div>
        </div>
        <button type="button" class="btn" data-start-fixed="${ex.id}">Bắt đầu thi</button>
      </div>
    `
      )
      .join('')}

    <h3 class="section-heading">4. Lịch sử các lượt nộp bài</h3>
    <div class="panel">
      ${historyHtml}
    </div>
  `;

  root.querySelectorAll('[data-time-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      session.selectedMinutes = Number(btn.getAttribute('data-time-opt'));
      renderLobby(root, navigate, onProgressChange);
    });
  });

  root.querySelector('#chk-hide-hints')?.addEventListener('change', (e) => {
    session.hideHints = e.target.checked;
  });

  root.querySelector('#gen-count')?.addEventListener('change', (e) => {
    session.genConfig.count = Number(e.target.value);
  });
  root.querySelector('#gen-diff')?.addEventListener('change', (e) => {
    session.genConfig.difficulty = e.target.value;
  });
  root.querySelector('#gen-mix')?.addEventListener('change', (e) => {
    session.genConfig.mix = e.target.value;
  });

  root.querySelectorAll('[data-start-fixed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-start-fixed');
      const found = MOCK_EXAMS.find((e) => e.id === id);
      if (found) startExam(found, root, navigate, onProgressChange);
    });
  });

  root.querySelector('#btn-start-generated')?.addEventListener('click', () => {
    const genExam = generateParametricExam(session.genConfig);
    startExam(genExam, root, navigate, onProgressChange);
  });
}

function renderRunner(root, navigate, onProgressChange) {
  const exam = session.exam;
  const total = exam.questions.length;
  const pointPerQ = (10 / total).toFixed(2);
  const answeredCount = countAnswered();

  const visibleIndices = session.showAllMode
    ? exam.questions.map((_, i) => i)
    : [session.currentIndex];

  const questionsHtml = visibleIndices
    .map((idx) => {
      const q = exam.questions[idx];
      const val = session.answers[q.id] ?? '';
      const isFlagged = Boolean(session.flags[q.id]);

      let inputBlock = '';
      if (q.type === 'numerical') {
        inputBlock = `
          <div class="answer-area">
            <label class="toolbar-label" for="exam-input-${q.id}">Answer:</label>
            <input
              id="exam-input-${q.id}"
              type="text"
              inputmode="decimal"
              class="field-input field-input-num"
              data-exam-num="${q.id}"
              value="${escapeHtml(val)}"
              placeholder="Nhập giá trị số..."
              autocomplete="off"
            />
          </div>
          ${!session.hideHints && q.hint ? `<div class="answer-hint" style="margin-top: 6px;">Định dạng: ${escapeHtml(q.hint)}</div>` : ''}
        `;
      } else {
        const letters = ['A', 'B', 'C', 'D'];
        inputBlock = `
          <div class="mcq-options">
            ${q.options
              .map(
                (opt, optIdx) => `
              <label class="mcq-option ${val !== '' && Number(val) === optIdx ? 'is-selected' : ''}">
                <input
                  type="radio"
                  name="exam-mcq-${q.id}"
                  data-exam-mcq="${q.id}"
                  value="${optIdx}"
                  ${val !== '' && Number(val) === optIdx ? 'checked' : ''}
                />
                <span><strong>${letters[optIdx]}.</strong> ${escapeHtml(opt)}</span>
              </label>
            `
              )
              .join('')}
          </div>
        `;
      }

      return `
        <article class="question-card" id="exam-q-${idx + 1}">
          <div class="question-card-head">
            <div class="question-meta">
              <span class="question-number">Question ${idx + 1}</span>
              <span class="tag">Marked out of ${pointPerQ}</span>
              <span class="tag tag-accent">${escapeHtml(q.tag)}</span>
            </div>
            <button
              type="button"
              class="flag-btn ${isFlagged ? 'is-flagged' : ''}"
              data-flag-qid="${q.id}"
            >
              ${isFlagged ? '⚑ Đã cắm cờ' : '⚐ Flag question'}
            </button>
          </div>
          <div class="question-body">
            <div class="question-prompt">${q.prompt}</div>
            ${inputBlock}
          </div>
        </article>
      `;
    })
    .join('');

  const navTilesHtml = exam.questions
    .map((q, idx) => {
      const answered = session.answers[q.id] !== undefined && String(session.answers[q.id]).trim() !== '';
      const flagged = Boolean(session.flags[q.id]);
      const isCurr = !session.showAllMode && idx === session.currentIndex;
      const cls = [
        'lms-q-tile',
        answered ? 'is-answered' : '',
        flagged ? 'is-flagged' : '',
        isCurr ? 'is-current' : ''
      ]
        .filter(Boolean)
        .join(' ');
      return `<button type="button" class="${cls}" data-jump-idx="${idx}" title="Câu ${idx + 1}">${idx + 1}</button>`;
    })
    .join('');

  const pagerHtml = !session.showAllMode
    ? `
      <div class="chapter-pager" style="margin-top: 16px;">
        <button type="button" class="btn" id="btn-prev-q" ${session.currentIndex === 0 ? 'disabled' : ''}>← Câu trước</button>
        <span class="stat-sub">Câu ${session.currentIndex + 1} / ${total}</span>
        ${
          session.currentIndex < total - 1
            ? `<button type="button" class="btn btn-primary" id="btn-next-q">Câu tiếp theo →</button>`
            : `<button type="button" class="btn btn-primary" id="btn-submit-inline">Nộp bài &amp; Chấm điểm</button>`
        }
      </div>
    `
    : '';

  root.innerHTML = `
    <header class="page-header">
      <div class="page-kicker">${escapeHtml(exam.code)} · ${total} CÂU · ĐANG LÀM BÀI</div>
      <h2 class="page-title">${escapeHtml(exam.title)}</h2>
    </header>

    <div class="toolbar-row">
      <div class="toolbar-group">
        <span class="tag tag-accent">Đã trả lời: ${answeredCount} / ${total}</span>
        <button type="button" class="btn btn-sm" id="btn-toggle-view-mode">
          ${session.showAllMode ? 'Chế độ: Từng câu một' : `Chế độ: Hiện cả ${total} câu`}
        </button>
      </div>
      <div class="toolbar-group">
        <button type="button" class="btn btn-danger btn-sm" id="btn-abort-exam">Thoát đề</button>
      </div>
    </div>

    <div class="lms-layout">
      <div>
        ${questionsHtml}
        ${pagerHtml}
      </div>

      <aside class="lms-sidebar" aria-label="Bảng điều hướng câu hỏi">
        <div class="lms-nav-title">Thời gian còn lại</div>
        <div id="lms-timer-display" class="lms-timer ${session.selectedMinutes > 0 && session.remainingSec <= 300 ? 'is-urgent' : ''}">
          ${session.selectedMinutes > 0 ? formatDuration(session.remainingSec) : 'Tự do'}
        </div>

        <div class="lms-nav-title">Quiz navigation (${total} câu)</div>
        <div class="lms-q-grid">
          ${navTilesHtml}
        </div>

        <div class="lms-legend">
          <span>■ Nền xanh nhạt: Đã nhập đáp án</span>
          <span>▲ Góc cam trên phải: Đã cắm cờ</span>
        </div>

        <button type="button" class="btn btn-primary" style="width: 100%;" id="btn-submit-exam">
          Nộp bài &amp; Chấm điểm
        </button>
      </aside>
    </div>
  `;

  root.querySelectorAll('[data-exam-num]').forEach((input) => {
    input.addEventListener('input', (e) => {
      const qid = e.target.getAttribute('data-exam-num');
      session.answers[qid] = e.target.value;
      updateNavTilesLive(root);
    });
  });

  root.querySelectorAll('[data-exam-mcq]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      const qid = e.target.getAttribute('data-exam-mcq');
      session.answers[qid] = e.target.value;
      const card = e.target.closest('.question-card');
      card?.querySelectorAll('.mcq-option').forEach((el) => el.classList.remove('is-selected'));
      e.target.closest('.mcq-option')?.classList.add('is-selected');
      updateNavTilesLive(root);
    });
  });

  root.querySelectorAll('[data-flag-qid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.getAttribute('data-flag-qid');
      session.flags[qid] = !session.flags[qid];
      renderRunner(root, navigate, onProgressChange);
      renderMath(root);
    });
  });

  root.querySelectorAll('[data-jump-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-jump-idx'));
      if (session.showAllMode) {
        document.getElementById(`exam-q-${idx + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        session.currentIndex = idx;
        renderRunner(root, navigate, onProgressChange);
        renderMath(root);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });
  });

  root.querySelector('#btn-prev-q')?.addEventListener('click', () => {
    if (session.currentIndex > 0) {
      session.currentIndex -= 1;
      renderRunner(root, navigate, onProgressChange);
      renderMath(root);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  });

  root.querySelector('#btn-next-q')?.addEventListener('click', () => {
    if (session.currentIndex < total - 1) {
      session.currentIndex += 1;
      renderRunner(root, navigate, onProgressChange);
      renderMath(root);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  });

  root.querySelector('#btn-toggle-view-mode')?.addEventListener('click', () => {
    session.showAllMode = !session.showAllMode;
    renderRunner(root, navigate, onProgressChange);
    renderMath(root);
  });

  const handleSubmit = () => {
    const unanswered = exam.questions.length - countAnswered();
    if (
      unanswered > 0 &&
      !window.confirm(`Bạn còn ${unanswered} câu chưa trả lời. Xác nhận nộp bài và chấm điểm?`)
    ) {
      return;
    }
    submitExam(root, navigate, onProgressChange);
  };

  root.querySelector('#btn-submit-exam')?.addEventListener('click', handleSubmit);
  root.querySelector('#btn-submit-inline')?.addEventListener('click', handleSubmit);

  root.querySelector('#btn-abort-exam')?.addEventListener('click', () => {
    if (window.confirm('Thoát khỏi bài thi hiện tại? Bài làm chưa nộp sẽ không được lưu.')) {
      stopExamTimer();
      session.mode = 'lobby';
      session.exam = null;
      renderLobby(root, navigate, onProgressChange);
    }
  });
}

function countAnswered() {
  if (!session.exam) return 0;
  return session.exam.questions.filter(
    (q) => session.answers[q.id] !== undefined && String(session.answers[q.id]).trim() !== ''
  ).length;
}

function updateNavTilesLive(root) {
  if (!session.exam) return;
  const tiles = root.querySelectorAll('[data-jump-idx]');
  session.exam.questions.forEach((q, idx) => {
    const answered = session.answers[q.id] !== undefined && String(session.answers[q.id]).trim() !== '';
    tiles[idx]?.classList.toggle('is-answered', answered);
  });
  const countBadge = root.querySelector('.toolbar-row .tag-accent');
  if (countBadge) {
    countBadge.textContent = `Đã trả lời: ${countAnswered()} / ${session.exam.questions.length}`;
  }
}

function renderReview(root, navigate, onProgressChange) {
  const exam = session.exam;
  const res = session.reviewResults;
  const pct = Math.round((res.correctCount / res.totalCount) * 100);
  const pointPerQ = (10 / res.totalCount).toFixed(2);

  const chapterSummaryRows = res.chapterBreakdown
    .map(
      (b) => `
      <tr>
        <td><strong>Chương ${b.chapter}</strong></td>
        <td>${b.correct} / ${b.total}</td>
        <td>
          <span class="tag ${b.correct === b.total ? 'tag-ok' : b.correct === 0 ? 'tag-err' : 'tag-warn'}">
            ${Math.round((b.correct / b.total) * 100)}%
          </span>
        </td>
        <td><button type="button" class="btn btn-sm" data-goto-note="${b.chapter}">Ôn lại Ch.${b.chapter}</button></td>
      </tr>
    `
    )
    .join('');

  const reviewCardsHtml = res.perQuestion
    .map(({ question, userAnswer, grade }, idx) => {
      const statusClass = grade.isCorrect ? 'tag-ok' : 'tag-err';
      const statusLabel = grade.isCorrect
        ? `Correct · ${pointPerQ} / ${pointPerQ}`
        : grade.answered
        ? `Incorrect · 0.00 / ${pointPerQ}`
        : `Not answered · 0.00 / ${pointPerQ}`;

      let submittedDisplay = '<em>(Bỏ trống)</em>';
      if (grade.answered) {
        if (question.type === 'mcq') {
          const letters = ['A', 'B', 'C', 'D'];
          const optIdx = Number(userAnswer);
          submittedDisplay = `<strong>${letters[optIdx]}.</strong> ${escapeHtml(question.options[optIdx] || '')}`;
        } else {
          submittedDisplay = `<code>${escapeHtml(userAnswer)}</code>`;
        }
      }

      return `
        <article class="question-card" id="review-q-${idx + 1}">
          <div class="question-card-head">
            <div class="question-meta">
              <span class="question-number">Question ${idx + 1}</span>
              <span class="tag tag-accent">${escapeHtml(question.tag)}</span>
            </div>
            <span class="tag ${statusClass}">${statusLabel}</span>
          </div>
          <div class="question-body">
            <div class="question-prompt">${question.prompt}</div>
            <div class="stat-sub" style="margin-bottom: 10px;">
              Bài làm của bạn: ${submittedDisplay}
            </div>
            <div class="feedback-box ${grade.isCorrect ? 'is-correct' : 'is-wrong'}">
              <div class="feedback-status">
                The correct answer is: ${escapeHtml(grade.expectedDisplay)}
              </div>
              <div class="feedback-solution">${question.solution}</div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  const navTilesHtml = res.perQuestion
    .map(
      ({ grade }, idx) =>
        `<button type="button" class="lms-q-tile ${grade.isCorrect ? 'is-correct' : 'is-wrong'}" data-review-jump="${idx + 1}">${idx + 1}</button>`
    )
    .join('');

  root.innerHTML = `
    <header class="page-header">
      <div class="page-kicker">ATTEMPT REVIEW · HUCE LMS</div>
      <h2 class="page-title">Kết quả: ${escapeHtml(exam.title)}</h2>
    </header>

    <div class="score-banner">
      <div class="score-banner-grade">Grade: ${res.grade10.toFixed(2)} out of 10.00 (${pct}%)</div>
      <div class="stat-sub" style="margin-top: 6px;">
        Thời gian hoàn thành: <strong>${formatDuration(res.durationSec)}</strong> · Đúng ${res.correctCount} / ${res.totalCount} câu (quy đổi thang 10)
      </div>
      <div class="btn-row" style="margin-top: 14px;">
        <button type="button" class="btn btn-primary" id="btn-retake-same">Làm lại đề này</button>
        <button type="button" class="btn" id="btn-new-parametric">Tạo đề mới (${session.genConfig.count} câu) &amp; Thi tiếp</button>
        <button type="button" class="btn" id="btn-back-lobby">Về danh sách đề thi</button>
      </div>
    </div>

    <h3 class="section-heading">Phân tích đúng/sai theo từng Chương học</h3>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Chương</th>
            <th>Số câu đúng</th>
            <th>Tỷ lệ</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>${chapterSummaryRows}</tbody>
      </table>
    </div>

    <h3 class="section-heading">Chi tiết lời giải từng câu</h3>
    <div class="lms-layout">
      <div>${reviewCardsHtml}</div>
      <aside class="lms-sidebar">
        <div class="lms-nav-title">Tổng kết ${res.totalCount} câu</div>
        <div class="lms-q-grid">${navTilesHtml}</div>
        <div class="lms-legend">
          <span>■ Xanh lá: Trả lời đúng</span>
          <span>■ Đỏ nhạt: Sai / Bỏ trống</span>
        </div>
        <button type="button" class="btn" style="width: 100%;" id="btn-finish-review">Finish review</button>
      </aside>
    </div>
  `;

  root.querySelectorAll('[data-review-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qNum = btn.getAttribute('data-review-jump');
      document.getElementById(`review-q-${qNum}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  root.querySelectorAll('[data-goto-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      session.mode = 'lobby';
      navigate(`notes/${btn.getAttribute('data-goto-note')}`);
    });
  });

  root.querySelector('#btn-retake-same')?.addEventListener('click', () => {
    startExam(exam, root, navigate, onProgressChange);
  });

  root.querySelector('#btn-new-parametric')?.addEventListener('click', () => {
    startExam(generateParametricExam(session.genConfig), root, navigate, onProgressChange);
  });

  const goLobby = () => {
    session.mode = 'lobby';
    session.exam = null;
    session.reviewResults = null;
    renderLobby(root, navigate, onProgressChange);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  root.querySelector('#btn-back-lobby')?.addEventListener('click', goLobby);
  root.querySelector('#btn-finish-review')?.addEventListener('click', goLobby);
}

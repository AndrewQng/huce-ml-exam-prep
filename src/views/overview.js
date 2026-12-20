import { CHAPTERS } from '../data/chapters.js?v=20261220c';
import { getAllDrillQuestions } from '../data/drill-bank.js?v=20261221a';
import { MOCK_EXAMS } from '../data/mock-exams.js?v=20261221a';
import { loadProgress } from '../utils/storage.js';
import { escapeHtml, formatDuration } from '../utils/math.js';

export function renderOverview(root, navigate) {
  const progress = loadProgress();
  const drillQuestions = getAllDrillQuestions();
  const drillEntries = Object.values(progress.drillHistory);
  const drillCorrect = drillEntries.filter((x) => x.isCorrect).length;
  const bestExam = progress.examHistory.reduce((max, e) => Math.max(max, e.score), 0);
  const hasExams = progress.examHistory.length > 0;

  const chapterCardsHtml = CHAPTERS.map((ch) => {
    const isRead = progress.readChapters.includes(ch.id);
    const chQuestions = drillQuestions.filter((q) => q.chapter === ch.id);
    const chCorrect = chQuestions.filter((q) => progress.drillHistory[q.id]?.isCorrect).length;

    return `
      <article class="chapter-card">
        <div>
          <div class="chapter-card-top">
            <span class="tag tag-accent">${ch.code}</span>
            <span class="tag ${isRead ? 'tag-ok' : ''}">${isRead ? 'Đã ôn xong' : 'Chưa đánh dấu'}</span>
          </div>
          <h3 class="chapter-card-title">${escapeHtml(ch.title)}</h3>
          <p class="chapter-card-desc">${escapeHtml(ch.summary)}</p>
        </div>
        <div>
          <div class="stat-sub" style="margin-bottom: 10px;">
            ${ch.sections.length} phần lý thuyết · ${ch.formulaRows.length} công thức · Luyện đúng <strong>${chCorrect}/${chQuestions.length}</strong> câu
          </div>
          <div class="btn-row">
            <button class="btn btn-sm" data-nav="notes/${ch.id}" type="button">Đọc tài liệu</button>
            <button class="btn btn-sm" data-nav="drill/${ch.id}" type="button">Luyện chương này</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  const historyHtml = hasExams
    ? `
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Đề thi</th>
              <th>Loại</th>
              <th>Điểm</th>
              <th>Thời gian làm</th>
              <th>Thời điểm nộp</th>
            </tr>
          </thead>
          <tbody>
            ${progress.examHistory
              .slice(0, 8)
              .map(
                (h) => `
              <tr>
                <td><strong>${escapeHtml(h.examTitle)}</strong></td>
                <td><span class="tag">${escapeHtml(h.examCode)}</span></td>
                <td><strong>${h.score.toFixed(2)} / ${h.total.toFixed(2)}</strong> (${Math.round((h.score / h.total) * 100)}%)</td>
                <td>${formatDuration(h.durationSec)}</td>
                <td>${new Date(h.timestamp).toLocaleString('vi-VN')}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `
    : '<p class="stat-sub">Chưa có lượt thi thử nào. Bạn có thể bắt đầu bằng <strong>Đề gốc HUCE LMS</strong> để quen giao diện, rồi làm tiếp các đề Vận dụng và Nâng cao 15 đến 20 câu.</p>';

  root.innerHTML = `
    <header class="page-header">
      <div class="page-kicker">HỌC PHẦN 608807 · ĐH XÂY DỰNG HÀ NỘI</div>
      <h2 class="page-title">Ôn tập và Thi thử Học máy</h2>
      <p class="page-lead">
        Toàn bộ tài liệu, sơ đồ minh họa và đề thi bám sát 100% nội dung 8 chương slide bài giảng (I2ML) và hình thức làm bài trên HUCE LMS. Tiến độ học và điểm thi được lưu trực tiếp trên trình duyệt.
      </p>
    </header>

    <section class="stats-grid" aria-label="Thống kê tiến độ">
      <div class="stat-box">
        <div class="stat-label">Tài liệu đã ôn</div>
        <div class="stat-value">${progress.readChapters.length} / ${CHAPTERS.length}</div>
        <div class="stat-sub">8 chương thuần slide</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Luyện tập đúng</div>
        <div class="stat-value">${drillCorrect} / ${drillQuestions.length}</div>
        <div class="stat-sub">Điền số &amp; Trắc nghiệm</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Lượt thi thử</div>
        <div class="stat-value">${progress.examHistory.length}</div>
        <div class="stat-sub">${MOCK_EXAMS.length} đề phân tầng + sinh tự động</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Điểm cao nhất</div>
        <div class="stat-value">${hasExams ? bestExam.toFixed(1) + ' / 10' : 'Chưa có'}</div>
        <div class="stat-sub">Quy đổi thang điểm 10</div>
      </div>
    </section>

    <section class="panel panel-surface">
      <div class="panel-header">
        <h3 class="panel-title">Bắt đầu nhanh</h3>
        <span class="tag tag-accent">5 chế độ ôn thi</span>
      </div>
      <div class="btn-row">
        <button class="btn btn-primary" data-nav="video" type="button">Xem Video bài giảng (21p36s)</button>
        <button class="btn" data-nav="exam" type="button">Vào phòng thi thử HUCE LMS</button>
        <button class="btn" data-nav="notes/1" type="button">Đọc tài liệu từ Chương 1</button>
        <button class="btn" data-nav="formulas" type="button">Bảng công thức (In A4)</button>
        <button class="btn" data-nav="drill" type="button">Luyện tập theo chương</button>
      </div>
    </section>

    <h3 class="section-heading">Bản đồ 8 Chương học (Hệ thống đánh số slide &amp; đề thi HUCE)</h3>
    <div class="chapter-grid">
      ${chapterCardsHtml}
    </div>

    <h3 class="section-heading">Lịch sử thi thử gần đây</h3>
    <div class="panel">
      ${historyHtml}
    </div>
  `;

  root.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate(btn.getAttribute('data-nav'));
    });
  });
}

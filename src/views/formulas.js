import { CHAPTERS } from '../data/chapters.js';
import { escapeHtml } from '../utils/math.js';

export function renderFormulas(root, selectedChapter, navigate) {
  const filterId = selectedChapter ? Number(selectedChapter) : 0;
  const visibleChapters = filterId ? CHAPTERS.filter((c) => c.id === filterId) : CHAPTERS;

  const filterButtons = [
    `<button type="button" class="tab-btn ${filterId === 0 ? 'is-active' : ''}" data-formula-filter="0">Tất cả 8 chương</button>`,
    ...CHAPTERS.map(
      (c) =>
        `<button type="button" class="tab-btn ${filterId === c.id ? 'is-active' : ''}" data-formula-filter="${c.id}">${c.code}</button>`
    )
  ].join('');

  const blocksHtml = visibleChapters
    .map(
      (ch) => `
      <section class="formula-chapter-block">
        <div class="formula-chapter-title">${ch.code}. ${escapeHtml(ch.title)}</div>
        <div class="data-table-wrap" style="margin-top: 0;">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 28%;">Công thức / Ký hiệu</th>
                <th style="width: 42%;">Biểu thức toán học</th>
                <th style="width: 30%;">Điều kiện &amp; Lưu ý thi</th>
              </tr>
            </thead>
            <tbody>
              ${ch.formulaRows
                .map(
                  (row) => `
                <tr>
                  <td><strong>${row.name}</strong></td>
                  <td>${row.math}</td>
                  <td>${row.note}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>
    `
    )
    .join('');

  root.innerHTML = `
    <header class="page-header">
      <div class="page-kicker">TRA CỨU NHANH · BẢNG CÔNG THỨC CHUẨN HUCE</div>
      <h2 class="page-title">Bảng công thức tổng hợp 8 Chương</h2>
      <p class="page-lead">
        Tổng hợp toàn bộ công thức tính tay, ký hiệu biến và điều kiện áp dụng theo đúng bộ slide bài giảng.
        Hỗ trợ in trực tiếp ra giấy A4 gọn gàng không dính menu điều hướng.
      </p>
    </header>

    <div class="toolbar-row no-print">
      <div class="toolbar-group">
        ${filterButtons}
      </div>
      <div class="toolbar-group">
        <button id="btn-print-formulas" type="button" class="btn btn-primary btn-sm">In bảng công thức (A4)</button>
      </div>
    </div>

    ${blocksHtml}
  `;

  root.querySelectorAll('[data-formula-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = Number(btn.getAttribute('data-formula-filter'));
      navigate(val ? `formulas/${val}` : 'formulas');
    });
  });

  root.querySelector('#btn-print-formulas')?.addEventListener('click', () => {
    window.print();
  });
}

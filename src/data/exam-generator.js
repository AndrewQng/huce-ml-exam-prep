import { roundTo } from '../utils/grading.js';
import { CONCEPTUAL_QUESTIONS } from './drill-bank.js?v=20261221a';
import { HARD_CONCEPTUAL_QUESTIONS } from './hard-bank.js?v=20261221a';

/**
 * Customizable Parametric Mock Exam Generator (100% pure slide content, Ch.1-Ch.8).
 * Supports flexible count (10 / 15 / 20 / 25), difficulty ('basic' | 'mixed' | 'hard' | 'hardcore'),
 * and question mix ('numerical' | 'mixed' with 30% conceptual slide traps).
 */

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ============================================================================
// BASIC GENERATORS (1-2 steps, sample-exam level)
// ============================================================================

function genBasicCh1Encoding(id) {
  const numNumeric = randInt(2, 5);
  const k1 = randInt(3, 7);
  const twoCats = Math.random() < 0.5;
  if (!twoCats) {
    const useOneHot = Math.random() < 0.3;
    const ans = useOneHot ? numNumeric + k1 : numNumeric + (k1 - 1);
    const label = useOneHot ? 'Mã hóa One-hot' : 'Mã hóa Dummy';
    return {
      id,
      chapter: 1,
      difficulty: 'basic',
      tag: 'Ch.1: Dữ liệu & Mã hóa',
      type: 'numerical',
      prompt: `<p>Tập dữ liệu có ${numNumeric} đặc trưng số và 1 biến phân loại <em>Khu vực</em> gồm $k = ${k1}$ giá trị rời rạc. Người ta dùng <strong>${label}</strong> cho biến phân loại này.</p><p>Tổng số đặc trưng đầu vào sau mã hóa (không tính cột hằng số 1) là bao nhiêu?</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0,
      hint: 'Nhập số nguyên.',
      solution: useOneHot
        ? `<p>One-hot tạo $\\tilde{k} = ${k1}$ cột. Tổng số đặc trưng là $${numNumeric} + ${k1} = ${ans}$.</p>`
        : `<p>Dummy tạo $\\tilde{k} = ${k1} - 1 = ${k1 - 1}$ cột giả. Tổng số đặc trưng là $${numNumeric} + ${k1 - 1} = ${ans}$.</p>`
    };
  }
  const k2 = randInt(3, 6);
  const ans = numNumeric + (k1 - 1) + (k2 - 1);
  return {
    id,
    chapter: 1,
    difficulty: 'basic',
    tag: 'Ch.1: Dữ liệu & Mã hóa',
    type: 'numerical',
    prompt: `<p>Tập dữ liệu gồm ${numNumeric} đặc trưng số và 2 biến phân loại có số mức lần lượt là $k_1 = ${k1}$ và $k_2 = ${k2}$. Ta dùng <strong>Mã hóa Dummy</strong> cho cả hai biến.</p><p>Tổng số đặc trưng đầu vào (không tính cột hằng số 1) là bao nhiêu?</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0,
    hint: 'Nhập số nguyên.',
    solution: `<p>Hai biến phân loại sinh $(${k1}-1) + (${k2}-1) = ${k1 + k2 - 2}$ cột giả. Tổng cộng là $${numNumeric} + ${k1 + k2 - 2} = ${ans}$.</p>`
  };
}

function genBasicCh1GD(id) {
  const a = pick([1, 2, 3, 4]);
  const center = randInt(-3, 5);
  const d = randInt(1, 9);
  const delta = pick([-3, -2, 2, 3, 4]);
  const theta0 = center + delta;
  const alpha = pick([0.1, 0.2, 0.25]);
  const grad = 2 * a * (theta0 - center);
  const theta1 = roundTo(theta0 - alpha * grad, 4);

  const sqExpr = center === 0 ? '\\theta^2' : center > 0 ? `(\\theta - ${center})^2` : `(\\theta + ${Math.abs(center)})^2`;
  const derivExpr = center === 0 ? `${2 * a}\\theta` : center > 0 ? `${2 * a}(\\theta - ${center})` : `${2 * a}(\\theta + ${Math.abs(center)})`;

  return {
    id,
    chapter: 1,
    difficulty: 'basic',
    tag: 'Ch.1: Gradient Descent (1 bước)',
    type: 'numerical',
    prompt: `<p>Cho hàm rủi ro $\\mathcal{R}_{emp}(\\theta) = ${a === 1 ? '' : a}${sqExpr} + ${d}$. Khởi tạo tại $\\theta^{[0]} = ${theta0}$ với tốc độ học $\\alpha = ${alpha}$.</p><p>Tính giá trị $\\theta^{[1]}$ sau 1 bước cập nhật Gradient Descent.</p>`,
    answer: theta1,
    answerDisplay: String(theta1),
    tolerance: 0.01,
    hint: 'θ[1] = θ[0] - α · R\'(θ[0]).',
    solution: `<p>Đạo hàm là $${derivExpr}$. Tại $\\theta^{[0]} = ${theta0}$, đạo hàm bằng $${grad}$. Cập nhật: $\\theta^{[1]} = ${theta0} - ${alpha} \\times (${grad}) = ${theta1}$.</p>`
  };
}

function genBasicCh2Regression(id) {
  const b0 = pick([0.5, 1, 1.5, 2, -1]);
  const b1 = pick([1, 2, 3, -2]);
  const xs = [1, 2, 3];
  const rs = xs.map(() => pick([-1, -0.5, 0.5, 1, 1.5]));
  const yHats = xs.map((x) => roundTo(b0 + b1 * x, 2));
  const ys = xs.map((_, i) => roundTo(yHats[i] + rs[i], 2));
  const sse = roundTo(rs.reduce((s, r) => s + r * r, 0), 4);
  const mode = pick(['sse', 'sse', 'mse', 'l1']);
  const signB1 = b1 >= 0 ? `+ ${b1}x` : `- ${Math.abs(b1)}x`;
  const pts = xs.map((x, i) => `$(${x}, ${ys[i]})$`).join(', ');

  if (mode === 'l1') {
    const l1 = roundTo(rs.reduce((s, r) => s + Math.abs(r), 0), 4);
    return {
      id,
      chapter: 2,
      difficulty: 'basic',
      tag: 'Ch.2: Hồi quy tuyến tính (L1)',
      type: 'numerical',
      prompt: `<p>Xét mô hình $f(x) = ${b0} ${signB1}$ trên 3 điểm: ${pts}.</p><p>Tính tổng mất mát <strong>L1</strong>: $\\sum_{i=1}^3 |y^{(i)} - f(x^{(i)})|$.</p>`,
      answer: l1,
      answerDisplay: String(l1),
      tolerance: 0.01,
      hint: 'Tổng trị tuyệt đối phần dư (không chia 3).',
      solution: `<p>Dự đoán là $(${yHats.join(', ')})$, sai số tuyệt đối là $(${rs.map((r) => Math.abs(r)).join(', ')})$. Tổng L1 bằng $${l1}$.</p>`
    };
  }
  const askMse = mode === 'mse';
  const ans = askMse ? roundTo(sse / 3, 4) : sse;
  return {
    id,
    chapter: 2,
    difficulty: 'basic',
    tag: askMse ? 'Ch.2: Hồi quy tuyến tính (MSE)' : 'Ch.2: Hồi quy tuyến tính (SSE)',
    type: 'numerical',
    prompt: `<p>Xét mô hình $f(x) = ${b0} ${signB1}$ trên 3 điểm: ${pts}.</p><p>Tính ${askMse ? '<strong>MSE</strong> $= \\frac{1}{3}\\sum_{i=1}^3 (y^{(i)} - f(x^{(i)}))^2$' : '<strong>SSE</strong> $= \\sum_{i=1}^3 (y^{(i)} - f(x^{(i)}))^2$'}. (Làm tròn đến 4 chữ số thập phân nếu cần).</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: askMse ? 0.001 : 0.01,
    hint: askMse ? 'Chia SSE cho 3.' : 'Tổng bình phương phần dư (không chia 3).',
    solution: `<p>Dự đoán là $(${yHats.join(', ')})$, phần dư là $(${rs.join(', ')})$. Ta có $\\text{SSE} = ${sse}$${askMse ? `, chia $3$ được $\\text{MSE} \\approx ${ans}$` : ''}.</p>`
  };
}

function genBasicCh3Laplace(id) {
  const nk = randInt(6, 18);
  const M = pick([3, 4, 5]);
  const alpha = pick([1, 1, 2]);
  const nkjm = randInt(0, Math.min(4, nk - 1));
  const ans = roundTo((nkjm + alpha) / (nk + alpha * M), 4);
  return {
    id,
    chapter: 3,
    difficulty: 'basic',
    tag: 'Ch.3: Naive Bayes (Laplace)',
    type: 'numerical',
    prompt: `<p>Trong Naive Bayes, lớp $k$ có $n_k = ${nk}$ mẫu huấn luyện. Đặc trưng $X_j$ nhận $M_j = ${M}$ giá trị, trong đó $n_{kjm} = ${nkjm}$ mẫu thuộc lớp $k$ có $X_j = m$.</p><p>Áp dụng làm mượt Laplace với $\\alpha = ${alpha}$, tính $\\hat{p}(X_j = m \\mid y = k)$. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: ans,
    answerDisplay: ans.toFixed(4),
    tolerance: 0.001,
    hint: 'Làm tròn 4 chữ số thập phân.',
    solution: `<p>$$\\hat{p}_{kjm} = \\frac{${nkjm} + ${alpha}}{${nk} + ${alpha} \\times ${M}} = \\frac{${nkjm + alpha}}{${nk + alpha * M}} \\approx ${ans.toFixed(4)}$$</p>`
  };
}

function genBasicCh3QdaParams(id) {
  const g = randInt(2, 5);
  const p = randInt(3, 7);
  const oneMat = (p * (p + 1)) / 2;
  const mode = pick(['qda', 'lda', 'diff']);
  if (mode === 'lda') {
    return {
      id,
      chapter: 3,
      difficulty: 'basic',
      tag: 'Ch.3: Tham số hiệp phương sai LDA',
      type: 'numerical',
      prompt: `<p>Bài toán phân loại gồm $g = ${g}$ lớp trên không gian $p = ${p}$ chiều sử dụng <strong>LDA</strong> (dùng chung 1 ma trận hiệp phương sai đối xứng).</p><p>Số tham số độc lập riêng cho ma trận hiệp phương sai là bao nhiêu?</p>`,
      answer: oneMat,
      answerDisplay: String(oneMat),
      tolerance: 0,
      hint: 'p(p + 1) / 2.',
      solution: `<p>LDA dùng chung 1 ma trận đối xứng $${p} \\times ${p}$, gồm $\\frac{${p} \\times ${p + 1}}{2} = ${oneMat}$ tham số độc lập.</p>`
    };
  }
  const ans = mode === 'diff' ? (g - 1) * oneMat : g * oneMat;
  return {
    id,
    chapter: 3,
    difficulty: 'basic',
    tag: mode === 'diff' ? 'Ch.3: Chênh lệch tham số QDA và LDA' : 'Ch.3: Tham số hiệp phương sai QDA',
    type: 'numerical',
    prompt:
      mode === 'diff'
        ? `<p>Với bài toán phân loại $g = ${g}$ lớp trên không gian $p = ${p}$ chiều, mô hình <strong>QDA</strong> cần ước lượng nhiều hơn <strong>LDA</strong> bao nhiêu tham số độc lập ở phần ma trận hiệp phương sai?</p>`
        : `<p>Bài toán phân loại gồm $g = ${g}$ lớp trên không gian $p = ${p}$ chiều dùng <strong>QDA</strong> (mỗi lớp một ma trận $\\hat{\\Sigma}_k$ riêng).</p><p>Tổng số tham số độc lập riêng cho các ma trận hiệp phương sai của cả ${g} lớp là bao nhiêu?</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0,
    hint: 'Nhập số nguyên.',
    solution:
      mode === 'diff'
        ? `<p>Mỗi ma trận có $${oneMat}$ tham số. QDA cần $${g * oneMat}$, LDA cần $${oneMat}$, hiệu là $${ans}$.</p>`
        : `<p>Mỗi ma trận $${p} \\times ${p}$ đối xứng có $${oneMat}$ tham số. Với $g = ${g}$ lớp: $${g} \\times ${oneMat} = ${ans}$.</p>`
  };
}

function genBasicCh4CostsOrF1(id) {
  if (Math.random() < 0.6) {
    const n = pick([100, 200]);
    const fp = randInt(2, 10);
    const fn = randInt(4, 15);
    const tp = randInt(8, 25);
    const tn = n - fp - fn - tp;
    const cFp = pick([5000, 8000, 10000, 12000]);
    const cFn = pick([100, 200, 400, 500]);
    const total = fp * cFp + fn * cFn;
    const ans = roundTo(total / n, 2);
    return {
      id,
      chapter: 4,
      difficulty: 'basic',
      tag: 'Ch.4: Chi phí trung bình (Costs)',
      type: 'numerical',
      prompt: `<p>Đánh giá mô hình tín dụng trên $n = ${n}$ hồ sơ: $TN = ${tn}$, $FP = ${fp}$, $FN = ${fn}$, $TP = ${tp}$. Chi phí duyệt nhầm ($FP$) là <strong>${cFp.toLocaleString('vi-VN')} EUR</strong>, chi phí từ chối nhầm ($FN$) là <strong>${cFn.toLocaleString('vi-VN')} EUR</strong>, đoán đúng là 0 EUR.</p><p>Tính chi phí trung bình trên mỗi hồ sơ (EUR).</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0.01,
      hint: 'Chia tổng chi phí cho n.',
      solution: `<p>$$\\text{Costs} = \\frac{${cFp} \\times ${fp} + ${cFn} \\times ${fn}}{${n}} = ${ans}\\text{ EUR}$$</p>`
    };
  }
  const tp = randInt(12, 40);
  const fp = randInt(4, 20);
  const fn = randInt(4, 20);
  const tn = randInt(100, 300);
  const f1 = roundTo((2 * tp) / (2 * tp + fp + fn), 4);
  return {
    id,
    chapter: 4,
    difficulty: 'basic',
    tag: 'Ch.4: Điểm F1-score',
    type: 'numerical',
    prompt: `<p>Ma trận nhầm lẫn của bộ phân loại nhị phân gồm $TP = ${tp}$, $FP = ${fp}$, $FN = ${fn}$, $TN = ${tn}$.</p><p>Tính điểm $F_1$-score. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: f1,
    answerDisplay: f1.toFixed(4),
    tolerance: 0.001,
    hint: 'F1 = 2·TP / (2·TP + FP + FN).',
    solution: `<p>$$F_1 = \\frac{${2 * tp}}{${2 * tp + fp + fn}} \\approx ${f1.toFixed(4)}$$</p>`
  };
}

function genBasicCh4AUC(id) {
  const nPos = pick([2, 3]);
  const nNeg = pick([2, 3]);
  const totalN = nPos + nNeg;
  const scores = [0.95, 0.85, 0.72, 0.60, 0.45, 0.25].slice(0, totalN);
  let labels = [...Array(nPos).fill('Pos'), ...Array(nNeg).fill('Neg')];
  for (let attempt = 0; attempt < 15; attempt++) {
    labels = shuffle(labels);
    let wins = 0;
    for (let i = 0; i < totalN; i++) {
      if (labels[i] === 'Pos') {
        for (let j = i + 1; j < totalN; j++) {
          if (labels[j] === 'Neg') wins++;
        }
      }
    }
    const auc = wins / (nPos * nNeg);
    if (auc >= 0.25 && auc <= 0.9) break;
  }
  let wins = 0;
  for (let i = 0; i < totalN; i++) {
    if (labels[i] === 'Pos') {
      for (let j = i + 1; j < totalN; j++) {
        if (labels[j] === 'Neg') wins++;
      }
    }
  }
  const ans = roundTo(wins / (nPos * nNeg), 4);
  const listHtml = scores
    .map((s, i) => `<li>Mẫu ${i + 1} (<code>${labels[i]}</code>): <strong>${s.toFixed(2)}</strong></li>`)
    .join('');
  return {
    id,
    chapter: 4,
    difficulty: 'basic',
    tag: 'Ch.4: Đường cong ROC & AUC',
    type: 'numerical',
    prompt: `<p>Cho ${totalN} mẫu kiểm thử (${nPos} <code>Pos</code>, ${nNeg} <code>Neg</code>) với xác suất dự đoán:</p><ul>${listHtml}</ul><p>Tính giá trị AUC. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: ans,
    answerDisplay: ans.toFixed(4),
    tolerance: 0.001,
    hint: 'Đếm số cặp có điểm Pos > Neg rồi chia cho n+ × n-.',
    solution: `<p>Có $${wins}$ cặp thắng trên tổng $${nPos * nNeg}$ cặp, nên $\\text{AUC} = \\frac{${wins}}{${nPos * nNeg}} \\approx ${ans.toFixed(4)}$.</p>`
  };
}

function genBasicCh5Gower(id) {
  const s1 = pick([1000, 1500, 2000]);
  const s2 = s1 + pick([200, 300, 400, 500]);
  const s3 = s2 + pick([200, 400, 500, 600]);
  const range = s3 - s1;
  if (Math.random() < 0.6) {
    const pair = pick([
      [1, 3, s1, s3],
      [2, 3, s2, s3]
    ]);
    const diff = Math.abs(pair[2] - pair[3]);
    const ans = roundTo(diff / range, 4);
    return {
      id,
      chapter: 5,
      difficulty: 'basic',
      tag: 'Ch.5: Khoảng cách Gower có NA',
      type: 'numerical',
      prompt: `<p>Cho 3 quan sát gồm Giới tính (định danh) và Lương (số): $x^{(1)}=(\\text{Nam}, ${s1})$, $x^{(2)}=(\\text{Nữ}, ${s2})$, $x^{(3)}=(\\text{NA}, ${s3})$.</p><p>Tính khoảng cách Gower $d_{\\text{gower}}(x^{(${pair[0]})}, x^{(${pair[1]})})$. (Làm tròn đến 4 chữ số thập phân).</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0.001,
      hint: 'Giới tính bị NA nên δ_1 = 0.',
      solution: `<p>$\\delta_1 = 0$, $\\text{range}_{\\text{Lương}} = ${range}$. Ta có $d_{\\text{gower}} = \\frac{|${pair[2]} - ${pair[3]}|}{${range}} = \\frac{${diff}}{${range}} \\approx ${ans}$.</p>`
    };
  }
  const same = Math.random() < 0.4;
  const dCat = same ? 0 : 1;
  const dNum = (s2 - s1) / range;
  const ans = roundTo((dCat + dNum) / 2, 4);
  return {
    id,
    chapter: 5,
    difficulty: 'basic',
    tag: 'Ch.5: Khoảng cách Gower hỗn hợp',
    type: 'numerical',
    prompt: `<p>Cho 3 quan sát: $x^{(1)}=(\\text{Nam}, ${s1})$, $x^{(2)}=(${same ? '\\text{Nam}' : '\\text{Nữ}'}, ${s2})$, $x^{(3)}=(\\text{Nữ}, ${s3})$.</p><p>Tính $d_{\\text{gower}}(x^{(1)}, x^{(2)})$. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.001,
    hint: 'Cả 2 đặc trưng hợp lệ nên chia cho 2.',
    solution: `<p>$\\text{range} = ${range}$, $d_1 = ${dCat}$, $d_2 = \\frac{${s2 - s1}}{${range}} \\approx ${roundTo(dNum, 4)}$. Trung bình hai cột bằng $${ans}$.</p>`
  };
}

function genBasicCh6CCP(id) {
  const leaves = randInt(2, 7);
  const risk = roundTo(randInt(80, 220) / 10, 1);
  const alpha = pick([0.5, 1.0, 1.5, 2.0, 2.5]);
  const ans = roundTo(risk + alpha * leaves, 2);
  return {
    id,
    chapter: 6,
    difficulty: 'basic',
    tag: 'Ch.6: Hậu cắt tỉa CCP',
    type: 'numerical',
    prompt: `<p>Khi cắt tỉa CCP với hệ số phạt $\\alpha = ${alpha}$, cây con $\\mathcal{T}_1$ có $|\\mathcal{T}_1| = ${leaves}$ nút lá và rủi ro huấn luyện là <strong>${risk}</strong>.</p><p>Tính $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) = \\mathcal{R}_{emp}(\\mathcal{T}_1) + \\alpha |\\mathcal{T}_1|$.</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.01,
    hint: 'R_reg = R_emp + α · |T|.',
    solution: `<p>$$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) = ${risk} + ${alpha} \\times ${leaves} = ${ans}$$</p>`
  };
}

function genBasicCh7RFVar(id) {
  const M = pick([5, 10, 20, 25]);
  const sigma2 = pick([2, 4, 5, 8, 10]);
  const rho = pick([0.1, 0.2, 0.25, 0.3, 0.4]);
  const ans = roundTo(rho * sigma2 + ((1 - rho) / M) * sigma2, 4);
  return {
    id,
    chapter: 7,
    difficulty: 'basic',
    tag: 'Ch.7: Phương sai Random Forest',
    type: 'numerical',
    prompt: `<p>Random Forest gồm $M = ${M}$ cây có phương sai mỗi cây $\\sigma^2 = ${sigma2}$ và tương quan cặp $\\rho = ${rho}$.</p><p>Tính phương sai $\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1 - \\rho}{M}\\sigma^2$. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.001,
    hint: 'Thay trực tiếp vào công thức phương sai rừng.',
    solution: `<p>$$\\text{Var}(\\hat{f}) = ${rho} \\times ${sigma2} + \\frac{${roundTo(1 - rho, 2)}}{${M}} \\times ${sigma2} = ${ans}$$</p>`
  };
}

function genBasicCh8MLP(id) {
  const x1 = pick([-2, -1, 1, 2, 3]);
  const x2 = pick([-2, -1, 1, 2, 3]);
  const w11 = randInt(-3, 4);
  const w21 = randInt(-3, 4);
  const w12 = randInt(-3, 4);
  const w22 = randInt(-3, 4);
  const b1 = randInt(-4, 4);
  const b2 = randInt(-4, 4);
  const u1 = pick([-3, -2, -1, 1, 2, 3]);
  const u2 = pick([-3, -2, -1, 1, 2, 3]);
  const c = randInt(-3, 5);

  const z1in = w11 * x1 + w21 * x2 + b1;
  const z2in = w12 * x1 + w22 * x2 + b2;
  const z1out = Math.max(0, z1in);
  const z2out = Math.max(0, z2in);
  const ans = u1 * z1out + u2 * z2out + c;

  return {
    id,
    chapter: 8,
    difficulty: 'basic',
    tag: 'Ch.8: Lan truyền xuôi MLP (ReLU)',
    type: 'numerical',
    prompt: `<p>Cho mạng MLP nhận $x = (${x1}, ${x2})^\\top$. Tầng ẩn 2 nơ-ron ReLU có $W = \\begin{pmatrix} ${w11} & ${w12} \\\\ ${w21} & ${w22} \\end{pmatrix}$ (cột 1 nối nơ-ron 1, cột 2 nối nơ-ron 2) và $b = (${b1}, ${b2})^\\top$. Tầng ra hồi quy (Identity) có $u = (${u1}, ${u2})^\\top$ và $c = ${c}$.</p><p>Tính đầu ra $f(x)$.</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.01,
    hint: 'Nhân từng cột của W với x rồi cộng b.',
    solution: `<ol><li>$z_{1,\\text{in}} = (${w11})(${x1}) + (${w21})(${x2}) + (${b1}) = ${z1in}$; $z_{2,\\text{in}} = (${w12})(${x1}) + (${w22})(${x2}) + (${b2}) = ${z2in}$.</li><li>ReLU: $z_{\\text{out}} = (${z1out}, ${z2out})^\\top$.</li><li>Đầu ra: $f(x) = (${u1})(${z1out}) + (${u2})(${z2out}) + (${c}) = ${ans}$.</li></ol>`
  };
}

// ============================================================================
// HARD / MULTI-STEP GENERATORS (real-exam depth from slide formulas)
// ============================================================================

function genHardCh1GD2Step(id) {
  const a = pick([1, 2]);
  const center = randInt(-3, 4);
  const delta = pick([-4, -2, 2, 4]);
  const theta0 = center + delta;
  const alpha = pick([0.1, 0.2, 0.25]);
  const g0 = 2 * a * (theta0 - center);
  const theta1 = roundTo(theta0 - alpha * g0, 4);
  const g1 = 2 * a * (theta1 - center);
  const theta2 = roundTo(theta1 - alpha * g1, 4);
  const sqExpr = center === 0 ? '\\theta^2' : center > 0 ? `(\\theta - ${center})^2` : `(\\theta + ${Math.abs(center)})^2`;
  return {
    id,
    chapter: 1,
    difficulty: 'hard',
    tag: 'Ch.1: Gradient Descent (2 bước)',
    type: 'numerical',
    prompt: `<p>Xét $\\mathcal{R}_{emp}(\\theta) = ${a === 1 ? '' : a}${sqExpr} + 5$. Khởi tạo tại $\\theta^{[0]} = ${theta0}$ với tốc độ học $\\alpha = ${alpha}$.</p><p>Tính giá trị $\\theta^{[2]}$ sau <strong>2 bước</strong> cập nhật Gradient Descent liên tiếp. (Làm tròn đến 4 chữ số thập phân nếu cần).</p>`,
    answer: theta2,
    answerDisplay: String(theta2),
    tolerance: 0.01,
    hint: 'Cập nhật θ[0] → θ[1], sau đó tính lại đạo hàm tại θ[1] để ra θ[2].',
    solution: `<p>Bước 1: đạo hàm tại $${theta0}$ bằng $${g0}$, nên $\\theta^{[1]} = ${theta1}$. Bước 2: đạo hàm tại $${theta1}$ bằng $${roundTo(g1, 4)}$, nên $\\theta^{[2]} = ${theta2}$.</p>`
  };
}

function genHardCh2RungeOrR2(id) {
  if (Math.random() < 0.45) {
    const root = randInt(4, 10);
    const m = root * root;
    const ans = 2 * root - 1;
    return {
      id,
      chapter: 2,
      difficulty: 'hard',
      tag: 'Ch.2: Điều kiện ổn định Runge',
      type: 'numerical',
      prompt: `<p>Theo slide Ch.2 trang 30, khi nội suy $m = ${m}$ điểm cách đều bằng đa thức bậc $d$, điều kiện tránh hiện tượng Runge là $d < 2\\sqrt{m}$.</p><p>Bậc đa thức nguyên lớn nhất thỏa mãn điều kiện ổn định là bao nhiêu?</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0,
      hint: 'Lưu ý dấu nhỏ hơn ngặt (<).',
      solution: `<p>Ta có $2\\sqrt{${m}} = ${2 * root}$. Do $d < ${2 * root}$, bậc nguyên lớn nhất là $d = ${ans}$.</p>`
    };
  }
  const step = pick([2, 3, 4]);
  const meanY = pick([4, 6, 8]);
  const y = [meanY - step, meanY, meanY + step];
  const err = pick([step + 1, step + 2]);
  const yHat = [y[0] + err, meanY, y[2] - err];
  const sseModel = 2 * err * err;
  const sseBase = 2 * step * step;
  const r2 = roundTo(1 - sseModel / sseBase, 4);
  return {
    id,
    chapter: 4,
    difficulty: 'hard',
    tag: 'Ch.4: Hệ số xác định R² kiểm thử',
    type: 'numerical',
    prompt: `<p>Trên tập kiểm thử 3 điểm có nhãn thực $y = (${y.join(', ')})$ (trung bình $\\bar{y} = ${meanY}$), mô hình dự đoán $\\hat{y} = (${yHat.join(', ')})$.</p><p>Tính hệ số xác định $R^2$ (có thể âm). (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: r2,
    answerDisplay: String(r2),
    tolerance: 0.01,
    hint: 'R² = 1 - SSE_model / SSE_hang_so.',
    solution: `<p>$\\text{SSE}_{\\text{mô hình}} = ${sseModel}$, $\\text{SSE}_{\\text{hằng số}} = ${sseBase}$. Suy ra $R^2 = 1 - \\frac{${sseModel}}{${sseBase}} = ${r2}$.</p>`
  };
}

function genHardCh3TotalQdaOrBayes(id) {
  if (Math.random() < 0.5) {
    const g = randInt(2, 4);
    const p = randInt(2, 5);
    const ans = g - 1 + g * p + (g * p * (p + 1)) / 2;
    return {
      id,
      chapter: 3,
      difficulty: 'hard',
      tag: 'Ch.3: Tổng toàn bộ tham số QDA',
      type: 'numerical',
      prompt: `<p>Mô hình QDA phân loại $g = ${g}$ lớp trên không gian $p = ${p}$ chiều. Tính <strong>tổng toàn bộ tham số độc lập</strong> cần ước lượng của cả mô hình, gồm các tiên nghiệm $\\pi_k$, kỳ vọng $\\mu_k$ và các ma trận hiệp phương sai $\\Sigma_k$.</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0,
      hint: '(g - 1) + g·p + g·p(p + 1)/2.',
      solution: `<p>Tiên nghiệm: $${g - 1}$; kỳ vọng: $${g * p}$; hiệp phương sai: $${(g * p * (p + 1)) / 2}$. Tổng cộng bằng $${ans}$.</p>`
    };
  }
  const p1 = pick([0.02, 0.03, 0.04, 0.05]);
  const p2 = pick([0.06, 0.08, 0.10, 0.12]);
  const pi1 = pick([0.2, 0.25, 0.3, 0.4]);
  const pi2 = roundTo(1 - pi1, 2);
  const ans = roundTo((p1 * pi1) / (p1 * pi1 + p2 * pi2), 4);
  return {
    id,
    chapter: 3,
    difficulty: 'hard',
    tag: 'Ch.3: Xác suất hậu nghiệm LDA (Lệch prior)',
    type: 'numerical',
    prompt: `<p>Trong LDA 1D gồm 2 lớp $C_1, C_2$, tại quan sát $x$ có $p(x \\mid C_1) = ${p1}$, $p(x \\mid C_2) = ${p2}$ và xác suất tiên nghiệm lệch $\\pi_1 = ${pi1}$, $\\pi_2 = ${pi2}$.</p><p>Tính xác suất hậu nghiệm $P(C_1 \\mid x)$. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: ans,
    answerDisplay: ans.toFixed(4),
    tolerance: 0.001,
    hint: 'Áp dụng định lý Bayes.',
    solution: `<p>$$P(C_1 \\mid x) = \\frac{${p1} \\times ${pi1}}{${p1} \\times ${pi1} + ${p2} \\times ${pi2}} \\approx ${ans.toFixed(4)}$$</p>`
  };
}

function genHardCh4MWUOrPAUC(id) {
  if (Math.random() < 0.5) {
    const nPos = randInt(3, 5);
    const nNeg = randInt(4, 6);
    const minR = (nPos * (nPos + 1)) / 2;
    const uVal = randInt(Math.ceil(0.35 * nPos * nNeg), Math.floor(0.95 * nPos * nNeg));
    const rPos = minR + uVal;
    const ans = roundTo(uVal / (nPos * nNeg), 4);
    return {
      id,
      chapter: 4,
      difficulty: 'hard',
      tag: 'Ch.4: AUC qua Mann-Whitney U',
      type: 'numerical',
      prompt: `<p>Trên tập kiểm thử có $n_+ = ${nPos}$ mẫu Dương và $n_- = ${nNeg}$ mẫu Âm, khi xếp toàn bộ $${nPos + nNeg}$ mẫu theo điểm số <strong>tăng dần</strong> (từ hạng 1 đến ${nPos + nNeg}), tổng thứ hạng của các mẫu Dương là $R_+ = ${rPos}$.</p><p>Tính giá trị AUC. (Làm tròn đến 4 chữ số thập phân).</p>`,
      answer: ans,
      answerDisplay: ans.toFixed(4),
      tolerance: 0.001,
      hint: 'U = R+ - n+(n+ + 1)/2; AUC = U / (n+ · n-).',
      solution: `<p>$U = ${rPos} - ${minR} = ${uVal}$, suy ra $\\text{AUC} = \\frac{${uVal}}{${nPos * nNeg}} \\approx ${ans.toFixed(4)}$.</p>`
    };
  }
  const e = pick([0.2, 0.4]);
  const pMin = roundTo(0.5 * e * e, 4);
  const pMax = e;
  const frac = pick([0.25, 0.5, 0.75, 0.8]);
  const pVal = roundTo(pMin + frac * (pMax - pMin), 4);
  const ans = roundTo(0.5 * (1 + (pVal - pMin) / (pMax - pMin)), 4);
  return {
    id,
    chapter: 4,
    difficulty: 'hard',
    tag: 'Ch.4: Chuẩn hóa Partial AUC (pAUC)',
    type: 'numerical',
    prompt: `<p>Trên vùng $\\text{FPR} \\in [0, ${e}]$, biết $\\text{pAUC}_{\\min} = ${pMin}$ và $\\text{pAUC}_{\\max} = ${pMax}$. Một mô hình đạt $\\text{pAUC} = ${pVal}$.</p><p>Tính giá trị chuẩn hóa $\\text{pAUC}_{\\text{corrected}}$ trên đoạn $[0.5, 1]$. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.001,
    hint: '0.5 · (1 + (pAUC - pAUC_min) / (pAUC_max - pAUC_min)).',
    solution: `<p>$$\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{${pVal} - ${pMin}}{${pMax} - ${pMin}}\\right) = ${ans}$$</p>`
  };
}

function genHardCh5WeightedKNN(id) {
  const d1 = pick([1, 2]);
  const d2 = d1 * pick([2, 3, 4]);
  const y1 = randInt(4, 16);
  const y2 = y1 + pick([4, 6, 8, 10]);
  const w1 = 1 / d1;
  const w2 = 1 / d2;
  const ans = roundTo((w1 * y1 + w2 * y2) / (w1 + w2), 4);
  return {
    id,
    chapter: 5,
    difficulty: 'hard',
    tag: 'Ch.5: k-NN hồi quy có trọng số khoảng cách',
    type: 'numerical',
    prompt: `<p>Với $k = 2$, điểm $x$ có 2 láng giềng gần nhất: điểm 1 cách $d_1 = ${d1}$ có $y^{(1)} = ${y1}$; điểm 2 cách $d_2 = ${d2}$ có $y^{(2)} = ${y2}$. Dùng trọng số nghịch đảo khoảng cách $w^{(i)} = 1 / d_i$.</p><p>Tính dự đoán $\\hat{f}(x)$. (Làm tròn đến 4 chữ số thập phân nếu cần).</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.01,
    hint: 'f̂(x) = (w1·y1 + w2·y2) / (w1 + w2).',
    solution: `<p>$w^{(1)} = 1/${d1}$, $w^{(2)} = 1/${d2}$. Trung bình có trọng số bằng $\\frac{${roundTo(w1 * y1 + w2 * y2, 4)}}{${roundTo(w1 + w2, 4)}} \\approx ${ans}$.</p>`
  };
}

function genHardCh6CcpThresholdOrGini(id) {
  if (Math.random() < 0.5) {
    const l1 = randInt(2, 4);
    const diffL = randInt(2, 4);
    const l0 = l1 + diffL;
    const alpha = pick([1.5, 2, 2.5, 3, 4]);
    const r0 = randInt(8, 16);
    const r1 = roundTo(r0 + alpha * diffL, 2);
    return {
      id,
      chapter: 6,
      difficulty: 'hard',
      tag: 'Ch.6: Tìm ngưỡng phạt α trong CCP',
      type: 'numerical',
      prompt: `<p>Cây đầy đủ $\\mathcal{T}_0$ có $|\\mathcal{T}_0| = ${l0}$ lá và $\\mathcal{R}_{emp}(\\mathcal{T}_0) = ${r0}$. Cây con $\\mathcal{T}_1$ có $|\\mathcal{T}_1| = ${l1}$ lá và $\\mathcal{R}_{emp}(\\mathcal{T}_1) = ${r1}$.</p><p>Tại giá trị $\\alpha$ bằng bao nhiêu thì hai cây có cùng hàm mục tiêu $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_0) = \\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1)$?</p>`,
      answer: alpha,
      answerDisplay: String(alpha),
      tolerance: 0.01,
      hint: 'Giải phương trình R_emp(T0) + α|T0| = R_emp(T1) + α|T1|.',
      solution: `<p>$${r0} + ${l0}\\alpha = ${r1} + ${l1}\\alpha \\iff ${diffL}\\alpha = ${roundTo(r1 - r0, 2)} \\iff \\alpha = ${alpha}$.</p>`
    };
  }
  const n1Pos = randInt(1, 3);
  const n1Neg = 4 - n1Pos;
  const n2Pos = randInt(1, 5);
  const n2Neg = 6 - n2Pos;
  const g1 = 2 * (n1Pos / 4) * (n1Neg / 4);
  const g2 = 2 * (n2Pos / 6) * (n2Neg / 6);
  const ans = roundTo(0.4 * g1 + 0.6 * g2, 4);
  return {
    id,
    chapter: 6,
    difficulty: 'hard',
    tag: 'Ch.6: Độ vẩn đục Gini sau phép chia',
    type: 'numerical',
    prompt: `<p>Nút cha 10 mẫu được tách thành $\\mathcal{N}_1$ gồm 4 mẫu (${n1Pos} Dương, ${n1Neg} Âm) và $\\mathcal{N}_2$ gồm 6 mẫu (${n2Pos} Dương, ${n2Neg} Âm).</p><p>Tính độ vẩn đục Gini trung bình có trọng số $\\bar{I}_G$. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: ans,
    answerDisplay: ans.toFixed(4),
    tolerance: 0.001,
    hint: '0.4·Gini(N1) + 0.6·Gini(N2), với Gini nhị phân = 2p(1 - p).',
    solution: `<p>$I_G(\\mathcal{N}_1) = ${roundTo(g1, 4)}$, $I_G(\\mathcal{N}_2) = ${roundTo(g2, 4)}$. Trung bình trọng số bằng $0.4(${roundTo(g1, 4)}) + 0.6(${roundTo(g2, 4)}) \\approx ${ans.toFixed(4)}$.</p>`
  };
}

function genHardCh7InverseMOrOOB(id) {
  if (Math.random() < 0.5) {
    const sigma2 = pick([5, 10, 20]);
    const rho = pick([0.2, 0.25, 0.4]);
    const M = pick([8, 10, 16, 20]);
    const targetVar = roundTo(rho * sigma2 + ((1 - rho) / M) * sigma2, 4);
    return {
      id,
      chapter: 7,
      difficulty: 'hard',
      tag: 'Ch.7: Tính ngược số cây M trong Random Forest',
      type: 'numerical',
      prompt: `<p>Trong Random Forest, mỗi cây có phương sai $\\sigma^2 = ${sigma2}$ và tương quan cặp $\\rho = ${rho}$. Để phương sai cả rừng giảm xuống đúng bằng $\\text{Var}(\\hat{f}) = ${targetVar}$, cần tối thiểu bao nhiêu cây $M$?</p>`,
      answer: M,
      answerDisplay: String(M),
      tolerance: 0,
      hint: 'Giải phương trình ρσ² + ((1 - ρ)/M)σ² = Var mục tiêu theo M.',
      solution: `<p>$${roundTo(rho * sigma2, 4)} + \\frac{${roundTo((1 - rho) * sigma2, 4)}}{M} = ${targetVar} \\implies M = ${M}$ cây.</p>`
    };
  }
  const preds = [randInt(8, 22), randInt(8, 22), randInt(8, 22), randInt(8, 22), randInt(8, 22)];
  const oobSet = pick([
    [1, 2, 4],
    [0, 2, 4],
    [0, 1, 3]
  ]);
  const sum = oobSet.reduce((acc, idx) => acc + preds[idx], 0);
  const ans = roundTo(sum / oobSet.length, 4);
  return {
    id,
    chapter: 7,
    difficulty: 'hard',
    tag: 'Ch.7: Dự đoán Ngoài túi (OOB)',
    type: 'numerical',
    prompt: `<p>Random Forest gồm $M = 5$ cây dự đoán cho $x^{(i)}$ lần lượt là $(${preds.join(', ')})$. Biết $x^{(i)}$ chỉ thuộc tập <strong>OOB</strong> của các cây số <strong>${oobSet.map((i) => i + 1).join(', ')}</strong>.</p><p>Tính dự đoán ngoài túi $\\hat{f}_{\\text{OOB}}^{(i)}$. (Làm tròn đến 4 chữ số thập phân nếu cần).</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.001,
    hint: 'Chỉ lấy trung bình các cây mà x^(i) nằm ngoài túi.',
    solution: `<p>$$\\hat{f}_{\\text{OOB}}^{(i)} = \\frac{${oobSet.map((idx) => preds[idx]).join(' + ')}}{${oobSet.length}} \\approx ${ans}$$</p>`
  };
}

function genHardCh8BackpropOrParams(id) {
  if (Math.random() < 0.5) {
    const p = randInt(4, 10);
    const m = randInt(3, 8);
    const g = randInt(2, 5);
    const ans = p * m + m + m * g + g;
    return {
      id,
      chapter: 8,
      difficulty: 'hard',
      tag: 'Ch.8: Đếm số tham số MLP',
      type: 'numerical',
      prompt: `<p>Một mạng MLP 1 tầng ẩn có $p = ${p}$ đầu vào, $m = ${m}$ nơ-ron tầng ẩn và $g = ${g}$ nơ-ron tầng ra (mỗi nơ-ron ẩn và ra đều có 1 bias).</p><p>Tổng số tham số học được của mạng là bao nhiêu?</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0,
      hint: '(p·m + m) + (m·g + g).',
      solution: `<p>Tầng ẩn cần $${p * m + m}$ tham số, tầng ra cần $${m * g + g}$ tham số, tổng là $${ans}$.</p>`
    };
  }
  const y = randInt(5, 14);
  const f = y + pick([-4, -3, -2, 2, 3, 4]);
  const u = pick([-3, -2, -1, 1, 2, 3]);
  const x = pick([-2, -1, 1, 2, 3]);
  const zPositive = Math.random() < 0.8;
  const zIn = zPositive ? randInt(1, 5) : -randInt(1, 4);
  const dRelu = zPositive ? 1 : 0;
  const ans = (f - y) * u * dRelu * x;
  return {
    id,
    chapter: 8,
    difficulty: 'hard',
    tag: 'Ch.8: Đạo hàm Lan truyền ngược 1 bước',
    type: 'numerical',
    prompt: `<p>Mạng MLP hồi quy dùng mất mát $L = \\frac{1}{2}(y - f(x))^2$ (đầu ra Identity). Tại mẫu có $y = ${y}$ và $x_1 = ${x}$, mạng dự đoán $f(x) = ${f}$. Nơ-ron ẩn 1 (dùng ReLU) có $z_{1,\\text{in}} = ${zIn}$ và nối ra đầu ra bằng trọng số $u_1 = ${u}$.</p><p>Tính đạo hàm riêng $\\frac{\\partial L}{\\partial W_{11}} = (f(x) - y)\\,u_1\\,\\sigma\'(z_{1,\\text{in}})\\,x_1$.</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.01,
    hint: 'Đạo hàm ReLU bằng 1 nếu z_in > 0 và bằng 0 nếu z_in < 0.',
    solution: `<p>$f(x) - y = ${f - y}$, $u_1 = ${u}$, $\\sigma'(${zIn}) = ${dRelu}$, $x_1 = ${x}$. Nhân lại được $${ans}$.</p>`
  };
}

// ============================================================================
// HARDCORE GENERATORS (Keyword-only, ZERO standard formulas in prompt or hint)
// ============================================================================

function genHardcoreCh1PolyDummyMatrix(id) {
  const nNum = pick([2, 3]);
  const k1 = randInt(3, 6);
  const k2 = randInt(3, 6);
  const polyTerms = nNum + nNum + (nNum * (nNum - 1)) / 2;
  const ans = 1 + polyTerms + (k1 - 1) + (k2 - 1);
  return {
    id,
    chapter: 1,
    difficulty: 'hardcore',
    tag: 'Ch.1: Ma trận thiết kế (Đa thức bậc 2 + Dummy)',
    type: 'numerical',
    prompt: `<p>Một tập dữ liệu gồm $${nNum}$ đặc trưng số thực và $2$ biến phân loại lần lượt có $${k1}$ mức và $${k2}$ mức. Người ta mở rộng nhóm đặc trưng số thành đa thức bậc $2$ đầy đủ (gồm bậc nhất, bình phương và mọi tương tác đôi), dùng <strong>Dummy encoding</strong> cho cả $2$ biến phân loại và chèn thêm cột hằng số hệ số tự do để lập <strong>ma trận thiết kế $X$</strong> cho OLS.</p><p>Hỏi ma trận thiết kế $X$ có tổng cộng bao nhiêu cột?</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0,
    hint: 'Nhập số nguyên.',
    solution: `<p>Gồm $1$ cột hằng số, $${polyTerms}$ cột đa thức bậc $2$ trên $${nNum}$ biến số, cùng $(${k1}-1) + (${k2}-1) = ${k1 + k2 - 2}$ cột giả. Tổng cộng $${ans}$ cột.</p>`
  };
}

function genHardcoreCh1GD2DTwoStep(id) {
  const a1 = pick([1, 2]);
  const a2 = pick([1, 2]);
  const c1 = randInt(-3, 3);
  const c2 = randInt(-3, 3);
  const d1 = pick([-4, -2, 2, 4]);
  const d2 = pick([-4, -2, 2, 4]);
  const t1_0 = c1 + d1;
  const t2_0 = c2 + d2;
  const alpha = pick([0.1, 0.2, 0.25]);
  const t1_1 = t1_0 - alpha * (2 * a1 * (t1_0 - c1));
  const t2_1 = t2_0 - alpha * (2 * a2 * (t2_0 - c2));
  const t1_2 = t1_1 - alpha * (2 * a1 * (t1_1 - c1));
  const t2_2 = t2_1 - alpha * (2 * a2 * (t2_1 - c2));
  const risk2 = roundTo(a1 * (t1_2 - c1) ** 2 + a2 * (t2_2 - c2) ** 2, 4);
  const expr1 = c1 === 0 ? '\\theta_1^2' : c1 > 0 ? `(\\theta_1 - ${c1})^2` : `(\\theta_1 + ${Math.abs(c1)})^2`;
  const expr2 = c2 === 0 ? '\\theta_2^2' : c2 > 0 ? `(\\theta_2 - ${c2})^2` : `(\\theta_2 + ${Math.abs(c2)})^2`;
  return {
    id,
    chapter: 1,
    difficulty: 'hardcore',
    tag: 'Ch.1: Hạ gradient 2 biến (2 bước liên tiếp)',
    type: 'numerical',
    prompt: `<p>Xét hàm rủi ro thực nghiệm $\\mathcal{R}_{\\text{emp}}(\\theta_1, \\theta_2) = ${a1 === 1 ? '' : a1}${expr1} + ${a2 === 1 ? '' : a2}${expr2}$. Khởi tạo tại $\\theta^{[0]} = (${t1_0}, ${t2_0})^\\top$ với tốc độ học $\\alpha = ${alpha}$.</p><p>Sau đúng <strong>2 bước</strong> cập nhật Hạ gradient đồng thời, tính giá trị hàm rủi ro $\\mathcal{R}_{\\text{emp}}(\\theta^{[2]})$.</p>`,
    answer: risk2,
    answerDisplay: String(risk2),
    tolerance: 0.01,
    hint: 'Làm tròn tối đa 4 chữ số thập phân.',
    solution: `<p>Sau bước 1: $\\theta^{[1]} = (${roundTo(t1_1, 4)},\\; ${roundTo(t2_1, 4)})^\\top$. Sau bước 2: $\\theta^{[2]} = (${roundTo(t1_2, 4)},\\; ${roundTo(t2_2, 4)})^\\top$. Thay vào hàm rủi ro thu được $\\mathcal{R}_{\\text{emp}}(\\theta^{[2]}) = ${risk2}$.</p>`
  };
}

function genHardcoreCh2OlsFromTable(id) {
  const x0 = randInt(0, 2);
  const xs = [x0, x0 + 1, x0 + 2, x0 + 3];
  const baseY = randInt(2, 6);
  const ys = [baseY, baseY + randInt(1, 3), baseY + randInt(1, 4), baseY + randInt(4, 7)];
  const meanX = xs.reduce((a, b) => a + b, 0) / 4;
  const meanY = ys.reduce((a, b) => a + b, 0) / 4;
  let num = 0;
  let den = 0;
  for (let i = 0; i < 4; i++) {
    num += (xs[i] - meanX) * (ys[i] - meanY);
    den += (xs[i] - meanX) ** 2;
  }
  const b1 = num / den;
  const b0 = meanY - b1 * meanX;
  const xQuery = x0 + 5;
  const ans = roundTo(b0 + b1 * xQuery, 2);
  const pts = xs.map((x, i) => `(${x}, ${ys[i]})`).join(', ');
  return {
    id,
    chapter: 2,
    difficulty: 'hardcore',
    tag: 'Ch.2: Khớp OLS đơn biến từ bảng số liệu thô',
    type: 'numerical',
    prompt: `<p>Cho $4$ điểm huấn luyện $(x, y)$: $${pts}$. Khớp mô hình <strong>Hồi quy tuyến tính đơn biến</strong> theo phương pháp bình phương tối thiểu (OLS).</p><p>Tính giá trị dự đoán của mô hình tại $x = ${xQuery}$.</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.02,
    hint: 'Làm tròn 2 chữ số thập phân.',
    solution: `<p>Ta có $\\bar{x} = ${meanX}$, $\\bar{y} = ${meanY}$, $\\sum (x_i - \\bar{x})^2 = ${den}$, $\\sum (x_i - \\bar{x})(y_i - \\bar{y}) = ${roundTo(num, 4)}$. Suy ra $\\hat{\\theta}_1 = ${roundTo(b1, 4)}$ và $\\hat{\\theta}_0 = ${roundTo(b0, 4)}$. Dự đoán tại $x = ${xQuery}$ là $${ans}$.</p>`
  };
}

function genHardcoreCh2L1OrRunge(id) {
  if (Math.random() < 0.5) {
    const a = randInt(1, 4);
    const b = a + randInt(1, 3);
    const c = b + randInt(1, 3);
    const d = c + randInt(2, 4);
    const outlier = d + randInt(15, 25);
    const ys = [a, b, c, d, outlier];
    const sumAbs = ys.reduce((acc, v) => acc + Math.abs(v - c), 0);
    const mae = roundTo(sumAbs / 5, 2);
    return {
      id,
      chapter: 2,
      difficulty: 'hardcore',
      tag: 'Ch.2: Hồi quy hằng số tối ưu theo mất mát L1',
      type: 'numerical',
      prompt: `<p>Cho $5$ giá trị nhãn mục tiêu $y = (${ys.join(', ')})$. Xét mô hình dự đoán hằng số tối ưu theo <strong>mất mát $L_1$ (LAD)</strong>.</p><p>Tính sai số tuyệt đối trung bình (<strong>MAE</strong>) của mô hình tối ưu này.</p>`,
      answer: mae,
      answerDisplay: String(mae),
      tolerance: 0.01,
      hint: 'Nhập số thập phân.',
      solution: `<p>Hằng số tối ưu theo mất mát $L_1$ là trung vị $c^* = ${c}$. Tổng độ lệch tuyệt đối bằng $${sumAbs}$, nên $\\text{MAE} = ${sumAbs}/5 = ${mae}$.</p>`
    };
  }
  const d = pick([8, 10, 12, 14, 16]);
  const ans = (d / 2) ** 2 + 1;
  return {
    id,
    chapter: 2,
    difficulty: 'hardcore',
    tag: 'Ch.2: Số điểm tối thiểu tránh hiện tượng Runge',
    type: 'numerical',
    prompt: `<p>Khi nội suy đa thức bậc $d = ${d}$ trên các điểm cách đều theo điều kiện kinh nghiệm tránh <strong>hiện tượng Runge</strong> trong slide Chương 2, cần tối thiểu bao nhiêu điểm dữ liệu nguyên $m$?</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0,
    hint: 'Nhập số nguyên.',
    solution: `<p>Từ điều kiện $d < 2\\sqrt{m}$ (dấu nhỏ hơn ngặt): $${d} < 2\\sqrt{m} \\iff m > ${(d / 2) ** 2}$, nên số điểm nguyên nhỏ nhất là $m = ${ans}$.</p>`
  };
}

function genHardcoreCh3NaiveBayesPosterior(id) {
  const nA = pick([8, 10, 12]);
  const nB = pick([10, 12, 14]);
  const a1 = randInt(2, nA - 2);
  const a2 = pick([0, 1, 2]);
  const b1 = randInt(2, nB - 2);
  const b2 = randInt(1, 4);
  const m1 = 2;
  const m2 = 3;
  const sA = (nA / (nA + nB)) * ((a1 + 1) / (nA + m1)) * ((a2 + 1) / (nA + m2));
  const sB = (nB / (nA + nB)) * ((b1 + 1) / (nB + m1)) * ((b2 + 1) / (nB + m2));
  const ans = roundTo(sA / (sA + sB), 4);
  return {
    id,
    chapter: 3,
    difficulty: 'hardcore',
    tag: 'Ch.3: Xác suất hậu nghiệm Naive Bayes (Laplace)',
    type: 'numerical',
    prompt: `<p>Tập huấn luyện có $${nA + nB}$ mẫu gồm $${nA}$ mẫu lớp $A$ và $${nB}$ mẫu lớp $B$, với $2$ đặc trưng rời rạc $X_1$ ($2$ mức: Cao, Thấp) và $X_2$ ($3$ mức: Đỏ, Xanh, Vàng). Trong lớp $A$ có $${a1}$ mẫu $X_1=\\text{Cao}$ và $${a2}$ mẫu $X_2=\\text{Đỏ}$. Trong lớp $B$ có $${b1}$ mẫu $X_1=\\text{Cao}$ và $${b2}$ mẫu $X_2=\\text{Đỏ}$.</p><p>Áp dụng <strong>Naive Bayes</strong> kèm <strong>làm mượt Laplace</strong> ($\\alpha = 1$), tính xác suất hậu nghiệm cho lớp $A$ tại quan sát $(X_1=\\text{Cao}, X_2=\\text{Đỏ})$.</p>`,
    answer: ans,
    answerDisplay: ans.toFixed(4),
    tolerance: 0.002,
    hint: 'Làm tròn 4 chữ số thập phân.',
    solution: `<p>Điểm chưa chuẩn hóa lớp $A$: $\\frac{${nA}}{${nA + nB}} \\cdot \\frac{${a1 + 1}}{${nA + m1}} \\cdot \\frac{${a2 + 1}}{${nA + m2}} \\approx ${roundTo(sA, 6)}$. Lớp $B$: $\\frac{${nB}}{${nA + nB}} \\cdot \\frac{${b1 + 1}}{${nB + m1}} \\cdot \\frac{${b2 + 1}}{${nB + m2}} \\approx ${roundTo(sB, 6)}$. Chuẩn hóa Bayes cho kết quả $\\approx ${ans.toFixed(4)}$.</p>`
  };
}

function genHardcoreCh3QdaVsLdaOrPooled(id) {
  if (Math.random() < 0.5) {
    const g = randInt(3, 5);
    const p = randInt(3, 6);
    const diff = (g - 1) * ((p * (p + 1)) / 2);
    return {
      id,
      chapter: 3,
      difficulty: 'hardcore',
      tag: 'Ch.3: Chênh lệch số tham số QDA so với LDA',
      type: 'numerical',
      prompt: `<p>Bài toán phân loại $g = ${g}$ lớp trên không gian $p = ${p}$ chiều. Nếu chuyển từ mô hình <strong>LDA</strong> sang mô hình <strong>QDA</strong>, tổng số tham số độc lập toàn mô hình tăng thêm bao nhiêu?</p>`,
      answer: diff,
      answerDisplay: String(diff),
      tolerance: 0,
      hint: 'Nhập số nguyên.',
      solution: `<p>Chênh lệch đến từ $(g - 1) = ${g - 1}$ ma trận hiệp phương sai đối xứng kích thước $${p} \\times ${p}$, tức $${g - 1} \\times ${(p * (p + 1)) / 2} = ${diff}$ tham số.</p>`
    };
  }
  const m1 = randInt(3, 7);
  const s1 = pick([1, 2, 3]);
  const m2 = randInt(10, 15);
  const s2 = pick([1, 2, 3]);
  const c1 = [m1 - s1, m1, m1 + s1];
  const c2 = [m2 - s2, m2, m2 + s2];
  const sse = 2 * s1 * s1 + 2 * s2 * s2;
  const ans = roundTo(sse / 4, 4);
  return {
    id,
    chapter: 3,
    difficulty: 'hardcore',
    tag: 'Ch.3: Phương sai chung không chệch của LDA 1D',
    type: 'numerical',
    prompt: `<p>Trong mô hình <strong>LDA 1 chiều</strong> với $2$ lớp: lớp $1$ có $3$ quan sát $\\{${c1.join(', ')}\\}$ và lớp $2$ có $3$ quan sát $\\{${c2.join(', ')}\\}$.</p><p>Tính ước lượng phương sai dùng chung không chệch $\\hat{\\sigma}^2$ của mô hình LDA trên $6$ mẫu này.</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.01,
    hint: 'Nhập số thập phân.',
    solution: `<p>Tổng bình phương độ lệch trong hai lớp là $${2 * s1 * s1} + ${2 * s2 * s2} = ${sse}$. Chia cho bậc tự do $n - g = 6 - 2 = 4$ thu được $\\hat{\\sigma}^2 = ${ans}$.</p>`
  };
}

function genHardcoreCh4F1OrCostThreshold(id) {
  if (Math.random() < 0.5) {
    const nPos = pick([20, 25, 40, 50]);
    const nNeg = pick([60, 75, 80, 100]);
    const tpr = pick([0.6, 0.7, 0.8, 0.9]);
    const fpr = pick([0.1, 0.2, 0.25]);
    const tp = Math.round(nPos * tpr);
    const fn = nPos - tp;
    const fp = Math.round(nNeg * fpr);
    const f1 = roundTo((2 * tp) / (2 * tp + fp + fn), 4);
    return {
      id,
      chapter: 4,
      difficulty: 'hardcore',
      tag: 'Ch.4: Khôi phục Ma trận nhầm lẫn và tính F1',
      type: 'numerical',
      prompt: `<p>Trên tập kiểm thử gồm $${nPos}$ mẫu Dương và $${nNeg}$ mẫu Âm, bộ phân loại đạt <strong>độ nhạy (TPR)</strong> bằng $${tpr}$ và <strong>tỷ lệ dương tính giả (FPR)</strong> bằng $${fpr}$.</p><p>Tính chỉ số <strong>$F_1$-score</strong> của mô hình.</p>`,
      answer: f1,
      answerDisplay: f1.toFixed(4),
      tolerance: 0.002,
      hint: 'Làm tròn 4 chữ số thập phân.',
      solution: `<p>Ta có $TP = ${tp}, FN = ${fn}, FP = ${fp}$. Suy ra $F_1 = \\frac{2(${tp})}{2(${tp}) + ${fp} + ${fn}} \\approx ${f1.toFixed(4)}$.</p>`
    };
  }
  const cFp = pick([50, 100, 150, 200]);
  const cFn = cFp * pick([3, 4, 7, 9]);
  const ans = roundTo(cFp / (cFp + cFn), 4);
  return {
    id,
    chapter: 4,
    difficulty: 'hardcore',
    tag: 'Ch.4: Ngưỡng xác suất tối ưu theo chi phí bất đối xứng',
    type: 'numerical',
    prompt: `<p>Bài toán phân loại nhị phân có <strong>chi phí bất đối xứng</strong>: dự đoán đúng tốn $0$ EUR; báo động giả ($FP$) tốn $${cFp}$ EUR; bỏ sót ca Dương ($FN$) tốn $${cFn}$ EUR.</p><p>Tính <strong>ngưỡng xác suất tối ưu</strong> để bắt đầu dự đoán lớp Dương theo nguyên tắc tối thiểu hóa chi phí kỳ vọng.</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.001,
    hint: 'Làm tròn tối đa 4 chữ số thập phân.',
    solution: `<p>Cân bằng chi phí kỳ vọng: $${cFp}(1 - t^*) = ${cFn} t^* \\implies t^* = \\frac{${cFp}}{${cFp + cFn}} = ${ans}$.</p>`
  };
}

function genHardcoreCh4AucTiesOrPAUC(id) {
  if (Math.random() < 0.5) {
    const tie = pick([0.55, 0.6, 0.65]);
    const pos = [roundTo(tie + 0.25, 2), tie, roundTo(tie - 0.2, 2)];
    const neg = [roundTo(tie + 0.15, 2), tie, roundTo(tie - 0.3, 2)];
    let wins = 0;
    for (const p of pos) {
      for (const n of neg) {
        if (p > n) wins += 1;
        else if (p === n) wins += 0.5;
      }
    }
    const ans = roundTo(wins / 9, 4);
    return {
      id,
      chapter: 4,
      difficulty: 'hardcore',
      tag: 'Ch.4: Tính AUC có điểm trùng nhau (Ties)',
      type: 'numerical',
      prompt: `<p>Một mô hình chấm điểm cho $3$ mẫu Dương tính lần lượt là $(${pos.join(', ')})$ và $3$ mẫu Âm tính lần lượt là $(${neg.join(', ')})$.</p><p>Tính giá trị <strong>AUC</strong> của mô hình trên $6$ mẫu kiểm thử này.</p>`,
      answer: ans,
      answerDisplay: ans.toFixed(4),
      tolerance: 0.002,
      hint: 'Làm tròn 4 chữ số thập phân.',
      solution: `<p>Trong $9$ cặp (Dương, Âm), đếm cặp thắng $= 1$ và cặp hòa $= 0.5$ cho tổng điểm $${wins}$. Suy ra $\\text{AUC} = ${wins}/9 \\approx ${ans.toFixed(4)}$.</p>`
    };
  }
  const e = pick([0.2, 0.4]);
  const pMin = roundTo(0.5 * e * e, 4);
  const pMax = e;
  const frac = pick([0.25, 0.5, 0.75]);
  const pVal = roundTo(pMin + frac * (pMax - pMin), 4);
  const ans = roundTo(0.5 * (1 + frac), 4);
  return {
    id,
    chapter: 4,
    difficulty: 'hardcore',
    tag: 'Ch.4: Chuẩn hóa pAUC trên vùng FPR giới hạn',
    type: 'numerical',
    prompt: `<p>Trên vùng $\\text{FPR} \\in [0, ${e}]$, đường cong ROC của mô hình đạt diện tích $\\text{pAUC} = ${pVal}$.</p><p>Tính giá trị <strong>pAUC hiệu chỉnh</strong> trên thang chuẩn hóa $[0.5, 1]$.</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.001,
    hint: 'Làm tròn tối đa 4 chữ số thập phân.',
    solution: `<p>Với $e = ${e}$, tự tính được $\\text{pAUC}_{\\min} = \\frac{1}{2}e^2 = ${pMin}$ và $\\text{pAUC}_{\\max} = e = ${pMax}$. Chuẩn hóa cho $\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}(1 + ${frac}) = ${ans}$.</p>`
  };
}

function genHardcoreCh5FullGower(id) {
  const minAge = pick([20, 25, 30]);
  const rangeAge = pick([40, 50]);
  const maxAge = minAge + rangeAge;
  const age2 = minAge + pick([10, 20, 30]);
  const age4 = minAge + 15;
  const sameBlood = Math.random() < 0.4;
  const b2 = sameBlood ? 'A' : 'B';
  const dNom = sameBlood ? 0 : 1;
  const dNum = Math.abs(minAge - age2) / rangeAge;
  const ans = roundTo((dNom + dNum) / 2, 4);
  return {
    id,
    chapter: 5,
    difficulty: 'hardcore',
    tag: 'Ch.5: Khoảng cách Gower (NA & nhị phân bất đối xứng)',
    type: 'numerical',
    prompt: `<p>Cho bảng $4$ bệnh nhân gồm $4$ đặc trưng: <em>Triệu chứng hiếm</em> (nhị phân bất đối xứng, $1$ là có), <em>Nhóm máu</em> (định danh), <em>Tuổi</em> (số) và <em>Huyết áp</em> (số):</p><ul><li>$x^{(1)} = (0, A, ${minAge}, 110)$</li><li>$x^{(2)} = (0, ${b2}, ${age2}, \\text{NA})$</li><li>$x^{(3)} = (1, A, ${maxAge}, 150)$</li><li>$x^{(4)} = (0, O, ${age4}, 130)$</li></ul><p>Tính <strong>khoảng cách Gower</strong> giữa $x^{(1)}$ và $x^{(2)}$.</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.001,
    hint: 'Làm tròn tối đa 4 chữ số thập phân.',
    solution: `<p>Cột 1 (nhị phân bất đối xứng cùng $0$) và cột 4 (NA) có $\\delta = 0$. Cột 2 cho $d_2 = ${dNom}$. Cột 3 có khoảng biến thiên toàn bảng là $${rangeAge}$ nên $d_3 = ${roundTo(dNum, 4)}$. Suy ra $d_{\\text{gower}} = (${dNom} + ${roundTo(dNum, 4)})/2 = ${ans}$.</p>`
  };
}

function genHardcoreCh5WeightedKNNFromCoords(id) {
  const yA = randInt(8, 16);
  const yB = yA + pick([6, 9, 12]);
  const yC = randInt(25, 40);
  const yD = randInt(40, 60);
  // Query at (2, 1): A=(1,1) d=1; B=(4,1) d=2; C=(2,5) d=4; D=(6,6) d=9
  const wA = 1;
  const wB = 0.5;
  const ans = roundTo((wA * yA + wB * yB) / (wA + wB), 4);
  return {
    id,
    chapter: 5,
    difficulty: 'hardcore',
    tag: 'Ch.5: k-NN hồi quy trọng số từ bảng tọa độ',
    type: 'numerical',
    prompt: `<p>Cho $4$ điểm huấn luyện trên mặt phẳng $2$D kèm nhãn hồi quy: $A = (1, 1), y = ${yA}$; $B = (4, 1), y = ${yB}$; $C = (2, 5), y = ${yC}$; $D = (6, 6), y = ${yD}$.</p><p>Dùng <strong>khoảng cách Manhattan</strong> với $k = 2$ và <strong>trọng số nghịch đảo khoảng cách</strong> để dự đoán giá trị hồi quy tại $x = (2, 1)$.</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.01,
    hint: 'Làm tròn tối đa 2 chữ số thập phân.',
    solution: `<p>Khoảng cách Manhattan tới $(2, 1)$: $d(A) = 1$, $d(B) = 2$, $d(C) = 4$, $d(D) = 9$. Hai láng giềng gần nhất là $A$ ($w = 1$) và $B$ ($w = 0.5$). Dự đoán: $\\frac{1(${yA}) + 0.5(${yB})}{1.5} = ${ans}$.</p>`
  };
}

function genHardcoreCh6GiniGainCompare(id) {
  const lPos = pick([3, 4]);
  const lNeg = 5 - lPos;
  const rPos = 5 - lPos;
  const rNeg = 5 - rPos;
  const gParent = 0.5;
  const gChild = 2 * (lPos / 5) * (lNeg / 5);
  const gain1 = gParent - gChild;

  const s2LeftPos = 5;
  const s2LeftNeg = pick([2, 3]);
  const s2LeftTotal = s2LeftPos + s2LeftNeg;
  const s2RightNeg = 10 - s2LeftTotal;
  const g2Left = 2 * (s2LeftPos / s2LeftTotal) * (s2LeftNeg / s2LeftTotal);
  const gain2 = gParent - (s2LeftTotal / 10) * g2Left;
  const bestGain = roundTo(Math.max(gain1, gain2), 4);
  return {
    id,
    chapter: 6,
    difficulty: 'hardcore',
    tag: 'Ch.6: So sánh 2 phép chia theo độ giảm Gini',
    type: 'numerical',
    prompt: `<p>Nút cha có $10$ mẫu ($5$ Dương, $5$ Âm). Xét $2$ phép chia ứng viên:</p><ul><li>$S_1$: trái ($${lPos}$ Dương, $${lNeg}$ Âm), phải ($${rPos}$ Dương, $${rNeg}$ Âm).</li><li>$S_2$: trái ($${s2LeftPos}$ Dương, $${s2LeftNeg}$ Âm), phải ($0$ Dương, $${s2RightNeg}$ Âm).</li></ul><p>Tính <strong>mức giảm độ vẩn đục Gini</strong> của phép chia tốt hơn.</p>`,
    answer: bestGain,
    answerDisplay: bestGain.toFixed(4),
    tolerance: 0.002,
    hint: 'Làm tròn 4 chữ số thập phân.',
    solution: `<p>Gini nút cha $= 0.5$. Ta có $\\Delta I_G(S_1) = ${roundTo(gain1, 4)}$ và $\\Delta I_G(S_2) = ${roundTo(gain2, 4)}$. Mức giảm lớn hơn là $${bestGain.toFixed(4)}$.</p>`
  };
}

function genHardcoreCh6CcpChainOrCatSplits(id) {
  if (Math.random() < 0.5) {
    const r0 = randInt(6, 12);
    const a1 = pick([2, 3]);
    const a2 = a1 + pick([2, 3]);
    // T0: 5 leaves, T1: 3 leaves, T2: 1 leaf
    const r1 = r0 + 2 * a1;
    const r2 = r1 + 2 * a2;
    return {
      id,
      chapter: 6,
      difficulty: 'hardcore',
      tag: 'Ch.6: Ngưỡng phạt CCP qua chuỗi 3 cây con',
      type: 'numerical',
      prompt: `<p>Trong hậu cắt tỉa <strong>CCP</strong>, cây đầy đủ $\\mathcal{T}_0$ có $5$ lá ($\\text{SSE} = ${r0}$), cây trung gian $\\mathcal{T}_1$ có $3$ lá ($\\text{SSE} = ${r1}$), và cây gốc $\\mathcal{T}_2$ có $1$ lá ($\\text{SSE} = ${r2}$).</p><p>Tìm giá trị hệ số phạt $\\alpha$ <strong>nhỏ nhất</strong> để cây gốc $\\mathcal{T}_2$ tối ưu hơn hoặc bằng cả $\\mathcal{T}_0$ lẫn $\\mathcal{T}_1$.</p>`,
      answer: a2,
      answerDisplay: String(a2),
      tolerance: 0.01,
      hint: 'Nhập giá trị số.',
      solution: `<p>So với $\\mathcal{T}_0$ cần $\\alpha \\ge ${(r2 - r0) / 4}$. So với $\\mathcal{T}_1$ cần $\\alpha \\ge ${(r2 - r1) / 2} = ${a2}$. Vậy giá trị nhỏ nhất là $\\alpha = ${a2}$.</p>`
    };
  }
  const m = randInt(5, 8);
  const ans = Math.pow(2, m - 1) - 1 - (m - 1);
  return {
    id,
    chapter: 6,
    difficulty: 'hardcore',
    tag: 'Ch.6: Tiết kiệm phép chia biến phân loại CART',
    type: 'numerical',
    prompt: `<p>Trong cây hồi quy CART ($L_2$), xét biến phân loại có $m = ${m}$ mức. Nếu dùng <strong>lối tắt sắp xếp theo trung bình nhãn</strong> thay cho duyệt vét cạn mọi phân hoạch nhị phân, số phép chia phải kiểm tra giảm đi bao nhiêu?</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0,
    hint: 'Nhập số nguyên.',
    solution: `<p>Duyệt vét cạn cần $2^{${m - 1}} - 1 = ${Math.pow(2, m - 1) - 1}$; lối tắt chỉ cần $${m - 1}$. Số phép chia giảm được là $${ans}$.</p>`
  };
}

function genHardcoreCh7OobMseMulti(id) {
  const y1 = 10;
  const y2 = 20;
  const y3 = 15;
  const e1 = pick([-2, -1, 1, 2]);
  const e2 = pick([-2, -1, 1, 2]);
  const e3 = pick([-3, -2, 2, 3]);
  const p1a = y1 + e1 - 2;
  const p1b = y1 + e1 + 2;
  const p2a = y2 + e2 - 3;
  const p2b = y2 + e2 + 3;
  const p3a = y3 + e3 - 1;
  const p3b = y3 + e3 + 1;
  const ans = roundTo((e1 * e1 + e2 * e2 + e3 * e3) / 3, 4);
  return {
    id,
    chapter: 7,
    difficulty: 'hardcore',
    tag: 'Ch.7: Tính sai số OOB (MSE) cho tập nhiều mẫu',
    type: 'numerical',
    prompt: `<p>Một <strong>Random Forest hồi quy</strong> gồm $4$ cây đánh giá trên $3$ mẫu có nhãn thực $y^{(1)}=${y1}, y^{(2)}=${y2}, y^{(3)}=${y3}$:</p><ul><li>Mẫu 1: Cây 1 (trong túi): $${y1 + 5}$; Cây 2 (OOB): $${p1a}$; Cây 3 (OOB): $${p1b}$; Cây 4 (trong túi): $${y1 - 4}$.</li><li>Mẫu 2: Cây 1 (OOB): $${p2a}$; Cây 2 (trong túi): $${y2 + 6}$; Cây 3 (OOB): $${p2b}$; Cây 4 (trong túi): $${y2 - 5}$.</li><li>Mẫu 3: Cây 1 (OOB): $${p3a}$; Cây 2 (OOB): $${p3b}$; Cây 3 (trong túi): $${y3 + 4}$; Cây 4 (trong túi): $${y3 - 4}$.</li></ul><p>Tính ước lượng <strong>sai số OOB theo thước đo MSE</strong> trên $3$ mẫu trên.</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.002,
    hint: 'Làm tròn 4 chữ số thập phân nếu cần.',
    solution: `<p>Dự đoán OOB lần lượt là $${y1 + e1}$, $${y2 + e2}$, $${y3 + e3}$ với sai số bình phương là $${e1 * e1}, ${e2 * e2}, ${e3 * e3}$. Suy ra $\\text{MSE}_{\\text{OOB}} = (${e1 * e1 + e2 * e2 + e3 * e3})/3 \\approx ${ans}$.</p>`
  };
}

function genHardcoreCh7InverseRhoOrFiniteOob(id) {
  if (Math.random() < 0.5) {
    const M = pick([10, 20]);
    const sigma2 = pick([10, 20, 40]);
    const rho = pick([0.2, 0.25, 0.3, 0.4]);
    const targetVar = roundTo(rho * sigma2 + ((1 - rho) / M) * sigma2, 4);
    return {
      id,
      chapter: 7,
      difficulty: 'hardcore',
      tag: 'Ch.7: Giải ngược hệ số tương quan ρ của Random Forest',
      type: 'numerical',
      prompt: `<p>Một Random Forest gồm $M = ${M}$ cây, mỗi cây có phương sai $\\sigma^2 = ${sigma2}$. Biết phương sai của cả tổ hợp bằng $${targetVar}$.</p><p>Tính <strong>hệ số tương quan cặp $\\rho$</strong> giữa hai cây trong rừng.</p>`,
      answer: rho,
      answerDisplay: String(rho),
      tolerance: 0.002,
      hint: 'Nhập số thập phân.',
      solution: `<p>Giải phương trình $\\rho(${sigma2}) + \\frac{1 - \\rho}{${M}}(${sigma2}) = ${targetVar}$ thu được $\\rho = ${rho}$.</p>`
    };
  }
  const n = pick([4, 5, 6, 8]);
  const ans = roundTo(Math.pow(1 - 1 / n, n), 4);
  return {
    id,
    chapter: 7,
    difficulty: 'hardcore',
    tag: 'Ch.7: Xác suất OOB chính xác trên tập nhỏ',
    type: 'numerical',
    prompt: `<p>Một tập dữ liệu nhỏ gồm $n = ${n}$ mẫu. Ta rút một mẫu <strong>bootstrap</strong> có hoàn lại kích thước $n = ${n}$ để huấn luyện một cây quyết định.</p><p>Tính xác suất chính xác để một quan sát cố định rơi vào tập <strong>OOB</strong> của cây này.</p>`,
    answer: ans,
    answerDisplay: ans.toFixed(4),
    tolerance: 0.001,
    hint: 'Làm tròn 4 chữ số thập phân.',
    solution: `<p>Xác suất chính xác: $(1 - 1/${n})^{${n}} \\approx ${ans.toFixed(4)}$.</p>`
  };
}

function genHardcoreCh8ForwardBackpropUpdate(id) {
  const x1 = pick([1, 2]);
  const x2 = pick([-2, -1]);
  const w11 = pick([1, 2]);
  const w21 = pick([-2, -1]);
  const w12 = pick([-2, -1]);
  const w22 = pick([2, 3]);
  const b1 = 1;
  const b2 = 0;
  const z1In = w11 * x1 + w21 * x2 + b1; // guaranteed > 0
  const z2In = w12 * x1 + w22 * x2 + b2; // guaranteed < 0
  const z1Out = Math.max(0, z1In);
  const z2Out = Math.max(0, z2In);
  const u1 = pick([2, -2]);
  const u2 = pick([1, -1]);
  const c = randInt(-2, 3);
  const fx = u1 * z1Out + u2 * z2Out + c;
  const y = fx + pick([-3, -2, 2, 3]);
  const alpha = 0.1;
  const gradW11 = (fx - y) * u1 * (z1In > 0 ? 1 : 0) * x1;
  const w11New = roundTo(w11 - alpha * gradW11, 2);
  return {
    id,
    chapter: 8,
    difficulty: 'hardcore',
    tag: 'Ch.8: Forward + Backprop + Cập nhật trọng số MLP',
    type: 'numerical',
    prompt: `<p>Mạng <strong>MLP hồi quy</strong> gồm $1$ tầng ẩn ($2$ nơ-ron <strong>ReLU</strong>) và tầng ra tuyến tính, tối ưu theo <strong>mất mát bình phương hệ số $1/2$</strong>. Cho $x = (${x1}, ${x2})^\\top$, nhãn thực $y = ${y}$, ma trận trọng số $W = \\begin{pmatrix} ${w11} & ${w12} \\\\ ${w21} & ${w22} \\end{pmatrix}$ (mỗi cột là $1$ nơ-ron ẩn), bias ẩn $b = (${b1}, ${b2})^\\top$, trọng số ra $u = (${u1}, ${u2})^\\top$ và bias ra $c = ${c}$.</p><p>Tính giá trị mới của trọng số $W_{11}$ sau $1$ bước cập nhật <strong>Lan truyền ngược kèm Hạ gradient</strong> với tốc độ học $\\alpha = ${alpha}$.</p>`,
    answer: w11New,
    answerDisplay: String(w11New),
    tolerance: 0.01,
    hint: 'Nhập số thập phân.',
    solution: `<ol><li>Lan truyền thuận: $z_{1,\\text{in}} = ${z1In} \\implies z_{1,\\text{out}} = ${z1Out}$; $z_{2,\\text{in}} = ${z2In} \\implies z_{2,\\text{out}} = ${z2Out}$; $f(x) = ${fx}$.</li><li>Gradient: $\\frac{\\partial L}{\\partial W_{11}} = (${fx} - ${y})(${u1})(${z1In > 0 ? 1 : 0})(${x1}) = ${gradW11}$.</li><li>Cập nhật: $W_{11}^{[1]} = ${w11} - ${alpha}(${gradW11}) = ${w11New}$.</li></ol>`
  };
}

function genHardcoreCh8DeepParamsOrInverseHidden(id) {
  if (Math.random() < 0.5) {
    const nNum = randInt(4, 7);
    const kCat = randInt(3, 6);
    const p = nNum + (kCat - 1);
    const h1 = randInt(6, 10);
    const h2 = randInt(4, 8);
    const g = randInt(3, 5);
    const ans = p * h1 + h1 + h1 * h2 + h2 + h2 * g + g;
    return {
      id,
      chapter: 8,
      difficulty: 'hardcore',
      tag: 'Ch.8: Tham số MLP 2 tầng ẩn sau Dummy encoding',
      type: 'numerical',
      prompt: `<p>Bài toán phân loại $${g}$ lớp có dữ liệu đầu vào gồm $${nNum}$ đặc trưng số và $1$ biến phân loại $${kCat}$ mức đã mã hóa <strong>Dummy encoding</strong>. Mạng MLP kết nối đầy đủ có $2$ tầng ẩn gồm $${h1}$ và $${h2}$ nơ-ron, tầng ra Softmax (mọi nơ-ron ẩn và ra đều có bias).</p><p>Tính tổng số tham số học được của toàn bộ mạng.</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0,
      hint: 'Nhập số nguyên.',
      solution: `<p>Số chiều vào $p = ${nNum} + (${kCat}-1) = ${p}$. Tổng tham số: $(${p}\\times${h1}+${h1}) + (${h1}\\times${h2}+${h2}) + (${h2}\\times${g}+${g}) = ${ans}$.</p>`
    };
  }
  const p = randInt(5, 10);
  const g = randInt(2, 5);
  const m = randInt(6, 14);
  const totalParams = (p + 1 + g) * m + g;
  return {
    id,
    chapter: 8,
    difficulty: 'hardcore',
    tag: 'Ch.8: Tính ngược số nơ-ron tầng ẩn MLP',
    type: 'numerical',
    prompt: `<p>Một mạng MLP kết nối đầy đủ có $1$ tầng ẩn, nhận $p = ${p}$ đầu vào và có $g = ${g}$ nơ-ron đầu ra (mọi nơ-ron tầng ẩn và tầng ra đều có bias). Biết tổng số tham số học được của cả mạng bằng $${totalParams}$.</p><p>Hỏi tầng ẩn có bao nhiêu nơ-ron?</p>`,
    answer: m,
    answerDisplay: String(m),
    tolerance: 0,
    hint: 'Nhập số nguyên.',
    solution: `<p>Giải phương trình $(${p} + 1 + ${g})m + ${g} = ${totalParams} \\implies m = ${m}$ nơ-ron.</p>`
  };
}

const BASIC_POOL = [
  genBasicCh1Encoding,
  genBasicCh1GD,
  genBasicCh2Regression,
  genBasicCh3Laplace,
  genBasicCh3QdaParams,
  genBasicCh4CostsOrF1,
  genBasicCh4AUC,
  genBasicCh5Gower,
  genBasicCh6CCP,
  genBasicCh7RFVar,
  genBasicCh8MLP
];

const HARD_POOL = [
  genHardCh1GD2Step,
  genHardCh2RungeOrR2,
  genHardCh3TotalQdaOrBayes,
  genHardCh4MWUOrPAUC,
  genHardCh5WeightedKNN,
  genHardCh6CcpThresholdOrGini,
  genHardCh7InverseMOrOOB,
  genHardCh8BackpropOrParams,
  genBasicCh8MLP,
  genBasicCh4AUC,
  genBasicCh5Gower
];

const HARDCORE_POOL = [
  genHardcoreCh1PolyDummyMatrix,
  genHardcoreCh1GD2DTwoStep,
  genHardcoreCh2OlsFromTable,
  genHardcoreCh2L1OrRunge,
  genHardcoreCh3NaiveBayesPosterior,
  genHardcoreCh3QdaVsLdaOrPooled,
  genHardcoreCh4F1OrCostThreshold,
  genHardcoreCh4AucTiesOrPAUC,
  genHardcoreCh5FullGower,
  genHardcoreCh5WeightedKNNFromCoords,
  genHardcoreCh6GiniGainCompare,
  genHardcoreCh6CcpChainOrCatSplits,
  genHardcoreCh7OobMseMulti,
  genHardcoreCh7InverseRhoOrFiniteOob,
  genHardcoreCh8ForwardBackpropUpdate,
  genHardcoreCh8DeepParamsOrInverseHidden
];

export function generateParametricExam(options = {}) {
  const count = [10, 15, 20, 25].includes(Number(options.count)) ? Number(options.count) : 15;
  const difficulty = ['basic', 'hard', 'mixed', 'hardcore'].includes(options.difficulty)
    ? options.difficulty
    : 'mixed';
  const mix = ['numerical', 'mixed'].includes(options.mix) ? options.mix : 'numerical';

  const stamp = Date.now().toString(36);
  const seedTag = `gen-${stamp}`;

  const mcqCount = mix === 'mixed' ? Math.round(count * 0.3) : 0;
  const numCount = count - mcqCount;

  const generators = [];
  if (difficulty === 'basic') {
    const bShuffled = shuffle(BASIC_POOL);
    for (let i = 0; i < numCount; i++) {
      generators.push(bShuffled[i % bShuffled.length]);
    }
  } else if (difficulty === 'hard') {
    const hShuffled = shuffle(HARD_POOL);
    for (let i = 0; i < numCount; i++) {
      generators.push(hShuffled[i % hShuffled.length]);
    }
  } else if (difficulty === 'hardcore') {
    const hcShuffled = shuffle(HARDCORE_POOL);
    for (let i = 0; i < numCount; i++) {
      generators.push(hcShuffled[i % hcShuffled.length]);
    }
  } else {
    const basicHalf = Math.ceil(numCount / 2);
    const hardHalf = numCount - basicHalf;
    const bShuffled = shuffle(BASIC_POOL);
    const hShuffled = shuffle(HARD_POOL);
    for (let i = 0; i < basicHalf; i++) generators.push(bShuffled[i % bShuffled.length]);
    for (let i = 0; i < hardHalf; i++) generators.push(hShuffled[i % hShuffled.length]);
  }

  const numericalQs = generators.map((fn, idx) => fn(`${seedTag}-n${idx + 1}`));
  const mcqPool = difficulty === 'hardcore' ? HARD_CONCEPTUAL_QUESTIONS : CONCEPTUAL_QUESTIONS;
  const mcqQs =
    mcqCount > 0
      ? shuffle(mcqPool)
          .slice(0, mcqCount)
          .map((q, idx) => ({
            ...q,
            id: `${seedTag}-m${idx + 1}`
          }))
      : [];

  const allQuestions = [...numericalQs, ...mcqQs].sort((a, b) => a.chapter - b.chapter);

  const diffLabel =
    difficulty === 'basic'
      ? 'Cơ bản'
      : difficulty === 'hard'
      ? 'Nâng cao'
      : difficulty === 'hardcore'
      ? 'Thực chiến · Không CT'
      : 'Hỗn hợp';
  const mixLabel = mix === 'mixed' ? `${numCount} điền số + ${mcqCount} trắc nghiệm` : `${numCount} câu điền số`;

  return {
    id: seedTag,
    code: difficulty === 'hardcore' ? 'SINH ĐỀ · KHÔNG CT' : 'ĐỀ SINH TỰ ĐỘNG',
    level: diffLabel,
    levelKey: difficulty,
    category: difficulty === 'hardcore' ? 'hardcore' : 'generated',
    title: `Đề sinh tự động #${stamp.slice(-4).toUpperCase()} (${count} câu · ${diffLabel})`,
    description: `Gồm ${mixLabel} từ 8 chương slide${difficulty === 'hardcore' ? ' (chỉ dùng keyword, không cho công thức)' : ''}, chấm quy đổi về thang điểm 10.`,
    defaultMinutes: count >= 25 ? 90 : count >= 20 ? 75 : count >= 15 ? 60 : 45,
    questions: allQuestions
  };
}

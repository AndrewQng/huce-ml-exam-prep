import { roundTo } from '../utils/grading.js';
import { CONCEPTUAL_QUESTIONS } from './drill-bank.js';

/**
 * Customizable Parametric Mock Exam Generator (100% pure slide content, Ch.1-Ch.8).
 * Supports flexible count (10 / 15 / 20), difficulty ('basic' | 'hard' | 'mixed'),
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

export function generateParametricExam(options = {}) {
  const count = [10, 15, 20].includes(Number(options.count)) ? Number(options.count) : 10;
  const difficulty = ['basic', 'hard', 'mixed'].includes(options.difficulty) ? options.difficulty : 'mixed';
  const mix = ['numerical', 'mixed'].includes(options.mix) ? options.mix : 'numerical';

  const stamp = Date.now().toString(36);
  const seedTag = `gen-${stamp}`;

  const mcqCount = mix === 'mixed' ? Math.round(count * 0.3) : 0;
  const numCount = count - mcqCount;

  const generators = [];
  if (difficulty === 'basic') {
    for (let i = 0; i < numCount; i++) {
      generators.push(BASIC_POOL[i % BASIC_POOL.length]);
    }
  } else if (difficulty === 'hard') {
    for (let i = 0; i < numCount; i++) {
      generators.push(HARD_POOL[i % HARD_POOL.length]);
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
  const mcqQs = mcqCount > 0 ? shuffle(CONCEPTUAL_QUESTIONS).slice(0, mcqCount).map((q, idx) => ({
    ...q,
    id: `${seedTag}-m${idx + 1}`
  })) : [];

  const allQuestions = [...numericalQs, ...mcqQs].sort((a, b) => a.chapter - b.chapter);

  const diffLabel = difficulty === 'basic' ? 'Cơ bản' : difficulty === 'hard' ? 'Nâng cao' : 'Hỗn hợp';
  const mixLabel = mix === 'mixed' ? `${numCount} điền số + ${mcqCount} trắc nghiệm` : `${numCount} câu điền số`;

  return {
    id: seedTag,
    code: 'ĐỀ SINH TỰ ĐỘNG',
    level: diffLabel,
    levelKey: difficulty,
    category: 'generated',
    title: `Đề sinh tự động #${stamp.slice(-4).toUpperCase()} (${count} câu · ${diffLabel})`,
    description: `Gồm ${mixLabel} từ 8 chương slide, chấm quy đổi về thang điểm 10.`,
    defaultMinutes: count >= 15 ? 60 : 45,
    questions: allQuestions
  };
}

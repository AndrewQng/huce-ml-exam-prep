import { roundTo } from '../utils/grading.js';

/**
 * Parametric Infinite Mock Exam Generator (HUCE LMS 10-question numerical format).
 * Every generated exam covers ALL 8 chapters with hand-calculable numbers,
 * exact computed answers, and step-by-step LaTeX solutions.
 */

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function genQ1Ch1EncodingOrParams(seedTag) {
  const numNumeric = randInt(2, 5);
  const twoCats = Math.random() < 0.5;
  const k1 = randInt(3, 7);
  if (!twoCats) {
    const useOneHot = Math.random() < 0.25;
    const ans = useOneHot ? numNumeric + k1 : numNumeric + (k1 - 1);
    const methodLabel = useOneHot ? 'Mã hóa One-hot (One-hot encoding)' : 'Mã hóa Dummy (Dummy encoding)';
    return {
      id: `${seedTag}-q1`,
      chapter: 1,
      tag: 'Chương 1 — Dữ liệu & Mã hóa',
      type: 'numerical',
      prompt: `<p>Một tập dữ liệu gồm ${numNumeric} đặc trưng dạng số và 1 đặc trưng phân loại <em>Khu vực</em> có $k = ${k1}$ giá trị rời rạc khác nhau. Người ta áp dụng <strong>${methodLabel}</strong> cho biến phân loại này.</p><p>Hỏi tổng số đặc trưng đầu vào (không tính cột hằng số 1 của hệ số tự do) sau khi mã hóa là bao nhiêu?</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0,
      hint: 'Nhập số nguyên.',
      solution: useOneHot
        ? `<p>One-hot encoding sinh $\\tilde{k} = k = ${k1}$ biến nhị phân. Tổng số đặc trưng $= ${numNumeric} + ${k1} = ${ans}$.</p>`
        : `<p>Dummy encoding sinh $\\tilde{k} = k - 1 = ${k1 - 1}$ biến giả để tránh đa cộng tuyến. Tổng số đặc trưng $= ${numNumeric} + ${k1 - 1} = ${ans}$.</p>`
    };
  }
  const k2 = randInt(3, 6);
  const ans = numNumeric + (k1 - 1) + (k2 - 1);
  return {
    id: `${seedTag}-q1`,
    chapter: 1,
    tag: 'Chương 1 — Dữ liệu & Mã hóa',
    type: 'numerical',
    prompt: `<p>Một tập dữ liệu gồm ${numNumeric} đặc trưng dạng số và 2 đặc trưng phân loại có số lượng mức giá trị lần lượt là $k_1 = ${k1}$ và $k_2 = ${k2}$. Để tránh đa cộng tuyến hoàn hảo trong Hồi quy tuyến tính có $\\theta_0$, ta dùng <strong>Mã hóa Dummy</strong> cho cả 2 biến phân loại.</p><p>Hỏi tổng số đặc trưng đầu vào (không tính cột hằng số 1) sau khi mã hóa là bao nhiêu?</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0,
    hint: 'Nhập số nguyên.',
    solution: `<p>Biến phân loại 1 sinh $${k1} - 1 = ${k1 - 1}$ biến giả; biến 2 sinh $${k2} - 1 = ${k2 - 1}$ biến giả. Tổng số đặc trưng $= ${numNumeric} + ${k1 - 1} + ${k2 - 1} = ${ans}$.</p>`
  };
}

function genQ2GradientDescent(seedTag) {
  const a = pick([1, 2, 3, 4]);
  const center = randInt(-3, 5);
  const d = randInt(1, 9);
  const delta = pick([-3, -2, 2, 3, 4]);
  const theta0 = center + delta;
  const alpha = pick([0.1, 0.2, 0.25]);
  const grad = 2 * a * (theta0 - center);
  const theta1 = roundTo(theta0 - alpha * grad, 4);

  const sqExpr =
    center === 0
      ? '\\theta^2'
      : center > 0
      ? `(\\theta - ${center})^2`
      : `(\\theta + ${Math.abs(center)})^2`;
  const derivExpr =
    center === 0
      ? `${2 * a}\\theta`
      : center > 0
      ? `${2 * a}(\\theta - ${center})`
      : `${2 * a}(\\theta + ${Math.abs(center)})`;

  return {
    id: `${seedTag}-q2`,
    chapter: 2,
    tag: 'Chương 2 — Tối ưu hóa Gradient Descent',
    type: 'numerical',
    prompt: `<p>Giả sử hàm rủi ro thực nghiệm có dạng $\\mathcal{R}_{emp}(\\theta) = ${a === 1 ? '' : a}${sqExpr} + ${d}$. Khởi tạo tại $\\theta^{[0]} = ${theta0}$ và sử dụng tốc độ học $\\alpha = ${alpha}$.</p><p>Tính giá trị $\\theta^{[1]}$ sau 1 bước cập nhật Gradient Descent.</p>`,
    answer: theta1,
    answerDisplay: String(theta1),
    tolerance: 0.01,
    hint: 'θ[1] = θ[0] - α · R\'(θ[0]).',
    solution: `<p>Đạo hàm: $\\frac{d\\mathcal{R}_{emp}}{d\\theta} = ${derivExpr}$. Tại $\\theta^{[0]} = ${theta0}$, gradient $= ${2 * a} \\times (${theta0 - center}) = ${grad}$.</p><p>Cập nhật: $\\theta^{[1]} = ${theta0} - ${alpha} \\times (${grad}) = ${theta1}$.</p>`
  };
}

function genQ3RegressionError(seedTag) {
  const b0 = pick([0.5, 1, 1.5, 2, -1]);
  const b1 = pick([1, 2, 3, -2]);
  const xs = [1, 2, 3];
  const resChoices = [-1, -0.5, 0.5, 1, 1.5];
  const rs = xs.map(() => pick(resChoices));
  const yHats = xs.map((x) => roundTo(b0 + b1 * x, 2));
  const ys = xs.map((_, i) => roundTo(yHats[i] + rs[i], 2));
  const sse = roundTo(rs.reduce((s, r) => s + r * r, 0), 4);
  const mode = pick(['sse', 'sse', 'mse', 'l1']);
  const signB1 = b1 >= 0 ? `+ ${b1}x` : `- ${Math.abs(b1)}x`;
  const pts = xs.map((x, i) => `$(x^{(${i + 1})} = ${x}, y^{(${i + 1})} = ${ys[i]})$`).join(', ');

  if (mode === 'l1') {
    const l1Sum = roundTo(rs.reduce((s, r) => s + Math.abs(r), 0), 4);
    return {
      id: `${seedTag}-q3`,
      chapter: 2,
      tag: 'Chương 2 — Hồi quy tuyến tính (L1)',
      type: 'numerical',
      prompt: `<p>Xét mô hình hồi quy tuyến tính $f(x) = ${b0} ${signB1}$ trên 3 điểm: ${pts}.</p><p>Tính tổng rủi ro thực nghiệm theo <strong>hàm mất mát L1</strong> $\\mathcal{R}_{emp}^{L1} = \\sum_{i=1}^3 |y^{(i)} - f(x^{(i)})|$.</p>`,
      answer: l1Sum,
      answerDisplay: String(l1Sum),
      tolerance: 0.01,
      hint: 'Tổng trị tuyệt đối các phần dư (KHÔNG bình phương, KHÔNG chia 3).',
      solution: `<p>Dự đoán: $\\hat{y} = (${yHats.join(', ')})$. Sai số tuyệt đối: $|r| = (${rs.map((r) => Math.abs(r)).join(', ')})$ $\\Rightarrow \\mathcal{R}_{emp}^{L1} = ${l1Sum}$.</p>`
    };
  }

  const askMse = mode === 'mse';
  const ans = askMse ? roundTo(sse / xs.length, 4) : sse;
  return {
    id: `${seedTag}-q3`,
    chapter: 2,
    tag: askMse ? 'Chương 2 — Hồi quy tuyến tính (MSE)' : 'Chương 2 — Hồi quy tuyến tính (SSE)',
    type: 'numerical',
    prompt: `<p>Xét mô hình hồi quy tuyến tính $f(x) = ${b0} ${signB1}$ trên 3 điểm kiểm tra: ${pts}.</p><p>Hãy tính ${
      askMse
        ? '<strong>Sai số bình phương trung bình (MSE)</strong> $\\frac{1}{3}\\sum_{i=1}^3 (y^{(i)} - f(x^{(i)}))^2$'
        : '<strong>Tổng bình phương sai số (SSE)</strong> $\\mathcal{R}_{emp} = \\sum_{i=1}^3 (y^{(i)} - f(x^{(i)}))^2$'
    }. (Làm tròn đến 4 chữ số thập phân nếu cần).</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: askMse ? 0.001 : 0.01,
    hint: askMse ? 'Tính SSE rồi chia cho n = 3.' : 'Tính tổng bình phương phần dư (KHÔNG chia 3).',
    solution: `<p>Dự đoán: $\\hat{y} = (${yHats.join(', ')})$. Phần dư: $r = (${rs.join(', ')})$.</p><p>$\\text{SSE} = ${rs
      .map((r) => `(${r})^2`)
      .join(' + ')} = ${sse}$${askMse ? `. Chia cho $3$: $\\text{MSE} = \\frac{${sse}}{3} \\approx ${ans}$` : ''}.</p>`
  };
}

function genQ4Ch3LaplaceOrBayes(seedTag) {
  if (Math.random() < 0.72) {
    const nk = randInt(6, 18);
    const M = pick([3, 4, 5]);
    const alpha = pick([1, 1, 1, 2]);
    const nkjm = randInt(0, Math.min(4, nk - 1));
    const num = nkjm + alpha;
    const den = nk + alpha * M;
    const ans = roundTo(num / den, 4);
    return {
      id: `${seedTag}-q4`,
      chapter: 3,
      tag: 'Chương 3 — Naive Bayes (Laplace)',
      type: 'numerical',
      prompt: `<p>Trong mô hình phân loại Naive Bayes, lớp $k$ có tổng cộng $n_k = ${nk}$ quan sát trong tập huấn luyện. Đặc trưng rời rạc $X_j$ có $M_j = ${M}$ giá trị phân biệt, trong đó có $n_{kjm} = ${nkjm}$ quan sát thuộc lớp $k$ mang giá trị $X_j = m$.</p><p>Áp dụng <strong>làm mượt Laplace</strong> với $\\alpha = ${alpha}$, tính xác suất có điều kiện $\\hat{p}(X_j = m \\mid y = k)$. (Làm tròn đến 4 chữ số thập phân).</p>`,
      answer: ans,
      answerDisplay: ans.toFixed(4),
      tolerance: 0.001,
      hint: 'Làm tròn đến 4 chữ số thập phân.',
      solution: `<p>$$\\hat{p}_{kjm} = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j} = \\frac{${nkjm} + ${alpha}}{${nk} + ${alpha} \\times ${M}} = \\frac{${num}}{${den}} \\approx ${ans.toFixed(4)}$$</p>`
    };
  }
  // LDA 1D Bayes posterior with skewed prior (Slide Ch.3 p.45-46)
  const p1 = pick([0.02, 0.03, 0.04, 0.05]);
  const p2 = pick([0.06, 0.08, 0.10, 0.12]);
  const pi1 = pick([0.2, 0.25, 0.3, 0.4]);
  const pi2 = roundTo(1 - pi1, 2);
  const ans = roundTo((p1 * pi1) / (p1 * pi1 + p2 * pi2), 4);
  return {
    id: `${seedTag}-q4`,
    chapter: 3,
    tag: 'Chương 3 — Định lý Bayes (Mô hình sinh)',
    type: 'numerical',
    prompt: `<p>Trong một mô hình phân loại sinh (LDA 1D) gồm 2 lớp $C_1, C_2$, tại quan sát $x$ ta có mật độ điều kiện lớp $p(x \\mid C_1) = ${p1}$, $p(x \\mid C_2) = ${p2}$ và xác suất tiên nghiệm $\\pi_1 = ${pi1}$, $\\pi_2 = ${pi2}$.</p><p>Áp dụng định lý Bayes, tính xác suất hậu nghiệm $P(C_1 \\mid x)$. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: ans,
    answerDisplay: ans.toFixed(4),
    tolerance: 0.001,
    hint: 'P(C1|x) = p(x|C1)π1 / [p(x|C1)π1 + p(x|C2)π2].',
    solution: `<p>$$P(C_1 \\mid x) = \\frac{${p1} \\times ${pi1}}{${p1} \\times ${pi1} + ${p2} \\times ${pi2}} \\approx ${ans.toFixed(4)}$$</p>`
  };
}

function genQ5DiscriminantParams(seedTag) {
  const g = randInt(2, 5);
  const p = randInt(3, 7);
  const oneMat = (p * (p + 1)) / 2;
  const mode = pick(['qda', 'qda', 'lda', 'diff']);
  if (mode === 'lda') {
    return {
      id: `${seedTag}-q5`,
      chapter: 3,
      tag: 'Chương 3 — Phân tích phân biệt LDA',
      type: 'numerical',
      prompt: `<p>Một bài toán phân loại gồm $g = ${g}$ lớp trên không gian $p = ${p}$ chiều sử dụng <strong>Phân tích phân biệt tuyến tính (LDA)</strong> (dùng chung 1 ma trận hiệp phương sai đối xứng $\\hat{\\Sigma}$).</p><p>Hỏi số tham số độc lập cần ước lượng chỉ riêng cho ma trận hiệp phương sai của mô hình LDA này là bao nhiêu?</p>`,
      answer: oneMat,
      answerDisplay: String(oneMat),
      tolerance: 0,
      hint: 'LDA dùng chung 1 ma trận p × p đối xứng.',
      solution: `<p>LDA ước lượng chung 1 ma trận hiệp phương sai đối xứng $p \\times p$: $\\frac{p(p+1)}{2} = \\frac{${p} \\times ${p + 1}}{2} = ${oneMat}$.</p>`
    };
  }
  if (mode === 'diff') {
    const ans = (g - 1) * oneMat;
    return {
      id: `${seedTag}-q5`,
      chapter: 3,
      tag: 'Chương 3 — So sánh tham số LDA vs QDA',
      type: 'numerical',
      prompt: `<p>Bài toán phân loại gồm $g = ${g}$ lớp trên không gian $p = ${p}$ chiều. Hỏi mô hình <strong>QDA</strong> cần ước lượng nhiều hơn mô hình <strong>LDA</strong> bao nhiêu tham số độc lập ở phần ma trận hiệp phương sai?</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0,
      hint: 'Hiệu số: g·p(p+1)/2 - p(p+1)/2.',
      solution: `<p>Mỗi ma trận đối xứng $${p} \\times ${p}$ có $\\frac{${p}\\times ${p + 1}}{2} = ${oneMat}$ tham số. QDA cần $${g} \\times ${oneMat} = ${g * oneMat}$, LDA cần $${oneMat}$ $\\Rightarrow$ chênh lệch $= ${ans}$.</p>`
    };
  }
  const ans = g * oneMat;
  return {
    id: `${seedTag}-q5`,
    chapter: 3,
    tag: 'Chương 3 — Phân tích phân biệt QDA',
    type: 'numerical',
    prompt: `<p>Một bài toán phân loại gồm $g = ${g}$ lớp trên không gian đặc trưng $p = ${p}$ chiều. Khi xây dựng mô hình <strong>Phân tích phân biệt bậc hai (QDA)</strong>, mỗi lớp ước lượng riêng một ma trận hiệp phương sai $\\hat{\\Sigma}_k$ đối xứng kích thước $${p} \\times ${p}$.</p><p>Hỏi tổng số tham số độc lập cần ước lượng chỉ riêng cho các ma trận hiệp phương sai của cả ${g} lớp là bao nhiêu?</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0,
    hint: 'Nhập số nguyên.',
    solution: `<p>Mỗi ma trận đối xứng $${p} \\times ${p}$ có $\\frac{${p} \\times ${p + 1}}{2} = ${oneMat}$ tham số độc lập. Với $g = ${g}$ lớp: $${g} \\times ${oneMat} = ${ans}$.</p>`
  };
}

function genQ6Ch4Metrics(seedTag) {
  const mode = pick(['costs', 'costs', 'f1', 'pauc']);
  if (mode === 'costs') {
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
      id: `${seedTag}-q6`,
      chapter: 4,
      tag: 'Chương 4 — Chi phí bất đối xứng (Costs)',
      type: 'numerical',
      prompt: `<p>Một ngân hàng đánh giá mô hình dự đoán vỡ nợ trên $n = ${n}$ hồ sơ: $TN = ${tn}$, $FP = ${fp}$, $FN = ${fn}$, $TP = ${tp}$. Chi phí duyệt nhầm hồ sơ vỡ nợ ($FP$) là <strong>${cFp.toLocaleString('vi-VN')} EUR</strong>, chi phí từ chối nhầm khách hàng tốt ($FN$) là <strong>${cFn.toLocaleString('vi-VN')} EUR</strong>, đoán đúng tốn <strong>0 EUR</strong>.</p><p>Tính <strong>chi phí trung bình trên mỗi hồ sơ</strong> (đơn vị EUR).</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0.01,
      hint: 'Tính tổng chi phí rồi chia cho n.',
      solution: `<p>$$\\text{Costs} = \\frac{${cFp} \\times ${fp} + ${cFn} \\times ${fn}}{${n}} = \\frac{${total}}{${n}} = ${ans}\\text{ EUR}$$</p>`
    };
  }
  if (mode === 'pauc') {
    const e = pick([0.2, 0.4]);
    const pMin = roundTo(0.5 * e * e, 4);
    const pMax = e;
    const frac = pick([0.25, 0.5, 0.75, 0.8]);
    const pVal = roundTo(pMin + frac * (pMax - pMin), 4);
    const ans = roundTo(0.5 * (1 + (pVal - pMin) / (pMax - pMin)), 4);
    return {
      id: `${seedTag}-q6`,
      chapter: 4,
      tag: 'Chương 4 — Partial AUC chuẩn hóa (pAUC)',
      type: 'numerical',
      prompt: `<p>Trên vùng $\\text{FPR} \\in [0, ${e}]$, biết $\\text{pAUC}_{\\min} = ${pMin}$ và $\\text{pAUC}_{\\max} = ${pMax}$. Một mô hình đạt $\\text{pAUC} = ${pVal}$.</p><p>Tính giá trị chuẩn hóa $\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{\\text{pAUC} - \\text{pAUC}_{\\min}}{\\text{pAUC}_{\\max} - \\text{pAUC}_{\\min}}\\right)$. (Làm tròn đến 4 chữ số thập phân).</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0.001,
      hint: 'Giá trị chuẩn hóa nằm trong [0.5, 1.0].',
      solution: `<p>$$\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{${pVal} - ${pMin}}{${pMax} - ${pMin}}\\right) = ${ans}$$</p>`
    };
  }
  const tp = randInt(12, 40);
  const fp = randInt(4, 20);
  const fn = randInt(4, 20);
  const tn = randInt(100, 300);
  const f1 = roundTo((2 * tp) / (2 * tp + fp + fn), 4);
  return {
    id: `${seedTag}-q6`,
    chapter: 4,
    tag: 'Chương 4 — Điểm F1-score',
    type: 'numerical',
    prompt: `<p>Kết quả ma trận nhầm lẫn của một bộ phân loại nhị phân là: $TP = ${tp}$, $FP = ${fp}$, $FN = ${fn}$, $TN = ${tn}$.</p><p>Tính điểm <strong>$F_1$-score</strong> của mô hình. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: f1,
    answerDisplay: f1.toFixed(4),
    tolerance: 0.001,
    hint: 'F1 = 2·TP / (2·TP + FP + FN).',
    solution: `<p>$$F_1 = \\frac{2 \\cdot TP}{2 \\cdot TP + FP + FN} = \\frac{${2 * tp}}{${2 * tp + fp + fn}} \\approx ${f1.toFixed(4)}$$</p>`
  };
}

function genQ7AUCOrMWU(seedTag) {
  if (Math.random() < 0.3) {
    // Mann-Whitney U ascending rank formula (Slide Ch.4 p.130)
    const nPos = randInt(3, 5);
    const nNeg = randInt(4, 6);
    const minR = (nPos * (nPos + 1)) / 2;
    const uVal = randInt(Math.ceil(0.35 * nPos * nNeg), Math.floor(0.95 * nPos * nNeg));
    const rPos = minR + uVal;
    const ans = roundTo(uVal / (nPos * nNeg), 4);
    return {
      id: `${seedTag}-q7`,
      chapter: 4,
      tag: 'Chương 4 — AUC qua Kiểm định Mann-Whitney U',
      type: 'numerical',
      prompt: `<p>Trên tập kiểm thử gồm $n_+ = ${nPos}$ mẫu Dương và $n_- = ${nNeg}$ mẫu Âm, sau khi sắp xếp toàn bộ $${nPos + nNeg}$ mẫu theo điểm số dự đoán <strong>tăng dần</strong> (từ hạng 1 đến hạng ${nPos + nNeg}), tổng thứ hạng của các mẫu Dương là $R_+ = ${rPos}$.</p><p>Sử dụng $U = R_+ - \\frac{n_+(n_+ + 1)}{2}$ và $\\text{AUC} = \\frac{U}{n_+ n_-}$, tính giá trị <strong>AUC</strong>. (Làm tròn đến 4 chữ số thập phân).</p>`,
      answer: ans,
      answerDisplay: ans.toFixed(4),
      tolerance: 0.001,
      hint: 'Tính U rồi chia cho n+ × n-.',
      solution: `<p>$U = ${rPos} - \\frac{${nPos}(${nPos + 1})}{2} = ${rPos} - ${minR} = ${uVal}$.</p><p>$$\\text{AUC} = \\frac{${uVal}}{${nPos} \\times ${nNeg}} = \\frac{${uVal}}{${nPos * nNeg}} \\approx ${ans.toFixed(4)}$$</p>`
    };
  }

  const nPos = pick([2, 3]);
  const nNeg = pick([2, 3]);
  const totalN = nPos + nNeg;
  const baseScores = [0.95, 0.85, 0.72, 0.60, 0.45, 0.25].slice(0, totalN);
  const labels = [...Array(nPos).fill('Pos'), ...Array(nNeg).fill('Neg')];
  for (let attempt = 0; attempt < 15; attempt++) {
    for (let i = labels.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [labels[i], labels[j]] = [labels[j], labels[i]];
    }
    let wins = 0;
    for (let i = 0; i < totalN; i++) {
      if (labels[i] === 'Pos') {
        for (let j = i + 1; j < totalN; j++) {
          if (labels[j] === 'Neg') wins++;
        }
      }
    }
    const aucTest = wins / (nPos * nNeg);
    if (aucTest >= 0.25 && aucTest <= 0.9) break;
  }

  let wins = 0;
  const breakdown = [];
  for (let i = 0; i < totalN; i++) {
    if (labels[i] === 'Pos') {
      let w = 0;
      for (let j = i + 1; j < totalN; j++) {
        if (labels[j] === 'Neg') w++;
      }
      wins += w;
      breakdown.push(`Mẫu ${i + 1} (${baseScores[i].toFixed(2)}) thắng ${w} mẫu Neg`);
    }
  }
  const totalPairs = nPos * nNeg;
  const ans = roundTo(wins / totalPairs, 4);
  const listHtml = baseScores
    .map((s, i) => `<li>Mẫu ${i + 1} (<code>${labels[i]}</code>): <strong>${s.toFixed(2)}</strong></li>`)
    .join('');

  return {
    id: `${seedTag}-q7`,
    chapter: 4,
    tag: 'Chương 4 — Đường cong ROC & AUC',
    type: 'numerical',
    prompt: `<p>Cho ${totalN} mẫu kiểm thử (${nPos} mẫu <code>Pos</code>, ${nNeg} mẫu <code>Neg</code>) với xác suất dự đoán $\\hat{\\pi}(x)$ như sau:</p><ul>${listHtml}</ul><p>Tính giá trị <strong>AUC</strong> $= \\mathbb{P}(\\hat{\\pi}(x^+) > \\hat{\\pi}(x^-))$. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: ans,
    answerDisplay: ans.toFixed(4),
    tolerance: 0.001,
    hint: 'Đếm số cặp (Pos, Neg) có điểm Pos > Neg rồi chia cho n+ × n-.',
    solution: `<p>Tổng số cặp $= ${nPos} \\times ${nNeg} = ${totalPairs}$. ${breakdown.join('; ')}.</p><p>$$\\text{AUC} = \\frac{${wins}}{${totalPairs}} \\approx ${ans.toFixed(4)}$$</p>`
  };
}

function genQ8Gower(seedTag) {
  const minSal = pick([1000, 1500, 2000]);
  const step1 = pick([200, 300, 400, 500]);
  const step2 = pick([200, 400, 500, 600]);
  const s1 = minSal;
  const s2 = minSal + step1;
  const s3 = s2 + step2;
  const range = s3 - s1;
  const withNA = Math.random() < 0.65;

  if (withNA) {
    const pair = pick([
      [1, 3, s1, s3],
      [2, 3, s2, s3]
    ]);
    const diff = Math.abs(pair[2] - pair[3]);
    const ans = roundTo(diff / range, 4);
    return {
      id: `${seedTag}-q8`,
      chapter: 5,
      tag: 'Chương 5 — Khoảng cách Gower (có NA)',
      type: 'numerical',
      prompt: `<p>Cho 3 quan sát với 2 đặc trưng <em>Giới tính</em> (định danh) và <em>Lương</em> (số thực):</p><ul><li>Quan sát 1: (Nam, ${s1})</li><li>Quan sát 2: (Nữ, ${s2})</li><li>Quan sát 3: (<code>NA</code>, ${s3})</li></ul><p>Tính khoảng cách Gower $d_{\\text{gower}}(x^{(${pair[0]})}, x^{(${pair[1]})})$. (Làm tròn đến 4 chữ số thập phân).</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0.001,
      hint: 'Giới tính bị NA nên δ_1 = 0; tính range Lương trên cả 3 quan sát.',
      solution: `<p>Giới tính khuyết ở quan sát 3 $\\Rightarrow \\delta_1 = 0$. Lương hợp lệ ($\\delta_2 = 1$), $\\text{range} = ${s3} - ${s1} = ${range}$.</p><p>$$d_{\\text{gower}} = \\frac{1 \\cdot \\frac{|${pair[2]} - ${pair[3]}|}{${range}}}{0 + 1} = \\frac{${diff}}{${range}} \\approx ${ans}$$</p>`
    };
  }
  const sameGender = Math.random() < 0.4;
  const g2 = sameGender ? 'Nam' : 'Nữ';
  const dCat = sameGender ? 0 : 1;
  const dNum = Math.abs(s1 - s2) / range;
  const ans = roundTo((dCat + dNum) / 2, 4);
  return {
    id: `${seedTag}-q8`,
    chapter: 5,
    tag: 'Chương 5 — Khoảng cách Gower (Hỗn hợp)',
    type: 'numerical',
    prompt: `<p>Cho 3 quan sát với 2 đặc trưng <em>Giới tính</em> (định danh) và <em>Lương</em> (số thực):</p><ul><li>Quan sát 1: (Nam, ${s1})</li><li>Quan sát 2: (${g2}, ${s2})</li><li>Quan sát 3: (Nữ, ${s3})</li></ul><p>Tính khoảng cách Gower $d_{\\text{gower}}(x^{(1)}, x^{(2)})$. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.001,
    hint: 'Cả 2 đặc trưng hợp lệ nên mẫu số là 2; range Lương = max - min trên cả 3 quan sát.',
    solution: `<p>$\\text{range}_{\\text{Lương}} = ${s3} - ${s1} = ${range}$. Giới tính: $d_1 = ${dCat}$; Lương: $d_2 = \\frac{|${s1} - ${s2}|}{${range}} = ${roundTo(dNum, 4)}$.</p><p>$$d_{\\text{gower}}(x^{(1)}, x^{(2)}) = \\frac{${dCat} + ${roundTo(dNum, 4)}}{2} \\approx ${ans}$$</p>`
  };
}

function genQ9CartAndRF(seedTag) {
  const mode = pick(['ccp', 'ccp', 'rf_var', 'rf_oob']);
  if (mode === 'ccp') {
    const leaves = randInt(2, 7);
    const risk = roundTo(randInt(80, 220) / 10, 1);
    const alpha = pick([0.5, 1.0, 1.5, 2.0, 2.5]);
    const ans = roundTo(risk + alpha * leaves, 2);
    return {
      id: `${seedTag}-q9`,
      chapter: 6,
      tag: 'Chương 6 — Cây quyết định CART (CCP)',
      type: 'numerical',
      prompt: `<p>Khi thực hiện hậu cắt tỉa Cost-Complexity Pruning (CCP) với tham số phạt $\\alpha = ${alpha}$, cây con $\\mathcal{T}_1$ có $|\\mathcal{T}_1| = ${leaves}$ nút lá và tổng rủi ro huấn luyện (SSE) là <strong>${risk}</strong>.</p><p>Tính giá trị hàm mục tiêu điều hòa $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) = \\mathcal{R}_{emp}(\\mathcal{T}_1) + \\alpha |\\mathcal{T}_1|$.</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0.01,
      hint: 'R_reg = R_emp + α · |T|.',
      solution: `<p>$$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) = ${risk} + ${alpha} \\times ${leaves} = ${ans}$$</p>`
    };
  }
  if (mode === 'rf_oob') {
    const preds = [randInt(8, 20), randInt(8, 20), randInt(8, 20), randInt(8, 20), randInt(8, 20)];
    const oobSet = pick([
      [1, 3, 4],
      [0, 2, 4],
      [0, 1, 3]
    ]);
    const oobLabels = oobSet.map((idx) => idx + 1).join(', ');
    const sum = oobSet.reduce((acc, idx) => acc + preds[idx], 0);
    const ans = roundTo(sum / oobSet.length, 4);
    return {
      id: `${seedTag}-q9`,
      chapter: 7,
      tag: 'Chương 7 — Dự đoán Ngoài túi (OOB)',
      type: 'numerical',
      prompt: `<p>Một Random Forest hồi quy gồm $M = 5$ cây đưa ra dự đoán cho $x^{(i)}$ lần lượt là $(${preds.join(', ')})$. Biết $x^{(i)}$ chỉ nằm trong tập <strong>Out-of-Bag (OOB)</strong> của các cây số <strong>${oobLabels}</strong> (các cây còn lại là In-Bag).</p><p>Tính giá trị dự đoán ngoài túi $\\hat{f}_{\\text{OOB}}^{(i)}$. (Làm tròn đến 4 chữ số thập phân nếu cần).</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0.001,
      hint: 'Chỉ lấy trung bình các cây mà x^(i) thuộc tập OOB.',
      solution: `<p>$$\\hat{f}_{\\text{OOB}}^{(i)} = \\frac{${oobSet.map((idx) => preds[idx]).join(' + ')}}{${oobSet.length}} = \\frac{${sum}}{${oobSet.length}} \\approx ${ans}$$</p>`
    };
  }
  const M = pick([5, 10, 20, 25]);
  const sigma2 = pick([2, 4, 5, 8, 10]);
  const rho = pick([0.1, 0.2, 0.25, 0.3, 0.4]);
  const ans = roundTo(rho * sigma2 + ((1 - rho) / M) * sigma2, 4);
  return {
    id: `${seedTag}-q9`,
    chapter: 7,
    tag: 'Chương 7 — Phương sai Random Forest',
    type: 'numerical',
    prompt: `<p>Một mô hình Random Forest gồm $M = ${M}$ cây quyết định có cùng phương sai $\\sigma^2 = ${sigma2}$ và hệ số tương quan từng cặp giữa các cây là $\\rho = ${rho}$.</p><p>Tính phương sai dự đoán $\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1-\\rho}{M}\\sigma^2$ của cả rừng. (Làm tròn đến 4 chữ số thập phân).</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.001,
    hint: 'Áp dụng công thức phương sai Ensemble.',
    solution: `<p>$$\\text{Var}(\\hat{f}) = ${rho} \\times ${sigma2} + \\frac{${roundTo(1 - rho, 2)}}{${M}} \\times ${sigma2} = ${ans}$$</p>`
  };
}

function genQ10MLP(seedTag) {
  if (Math.random() < 0.25) {
    const p = randInt(4, 10);
    const m = randInt(3, 8);
    const g = randInt(1, 5);
    const ans = p * m + m + m * g + g;
    return {
      id: `${seedTag}-q10`,
      chapter: 8,
      tag: 'Chương 8 — Đếm số tham số MLP',
      type: 'numerical',
      prompt: `<p>Một mạng MLP 1 tầng ẩn có $p = ${p}$ đặc trưng đầu vào, $m = ${m}$ nơ-ron tầng ẩn và $g = ${g}$ nơ-ron tầng đầu ra (mỗi nơ-ron ở tầng ẩn và tầng ra đều có 1 hệ số chệch bias).</p><p>Hỏi tổng số tham số học được (trọng số + bias) của mạng là bao nhiêu?</p>`,
      answer: ans,
      answerDisplay: String(ans),
      tolerance: 0,
      hint: '(p·m + m) + (m·g + g).',
      solution: `<p>Tầng ẩn: $${p} \\times ${m} + ${m} = ${p * m + m}$; Tầng đầu ra: $${m} \\times ${g} + ${g} = ${m * g + g}$ $\\Rightarrow$ Tổng $= ${ans}$.</p>`
    };
  }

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
    id: `${seedTag}-q10`,
    chapter: 8,
    tag: 'Chương 8 — Mạng nơ-ron MLP (ReLU)',
    type: 'numerical',
    prompt: `<p>Xét mạng MLP có đầu vào $x = (${x1}, ${x2})^\\top$. Tầng ẩn gồm 2 nơ-ron sử dụng hàm kích hoạt <strong>ReLU</strong> $\\sigma(v) = \\max(0, v)$, với ma trận trọng số $W = \\begin{pmatrix} ${w11} & ${w12} \\\\ ${w21} & ${w22} \\end{pmatrix}$ (cột 1 ứng với nơ-ron ẩn 1, cột 2 ứng với nơ-ron ẩn 2) và vector bias $b = (${b1}, ${b2})^\\top$. Tầng ra hồi quy (Identity) có $u = (${u1}, ${u2})^\\top$ và bias $c = ${c}$.</p><p>Tính giá trị đầu ra $f(x)$ của mạng.</p>`,
    answer: ans,
    answerDisplay: String(ans),
    tolerance: 0.01,
    hint: 'Tính z_in = W^T x + b (lấy từng cột của W nhân x), qua ReLU rồi tính u^T z_out + c.',
    solution: `<ol><li>$z_{1,\\text{in}} = (${w11})(${x1}) + (${w21})(${x2}) + (${b1}) = ${z1in}$; $z_{2,\\text{in}} = (${w12})(${x1}) + (${w22})(${x2}) + (${b2}) = ${z2in}$.</li><li>ReLU: $z_{\\text{out}} = (${z1out}, ${z2out})^\\top$.</li><li>Đầu ra: $f(x) = (${u1})(${z1out}) + (${u2})(${z2out}) + (${c}) = ${ans}$.</li></ol>`
  };
}

export function generateParametricExam() {
  const stamp = Date.now().toString(36);
  const seedTag = `gen-${stamp}`;
  return {
    id: seedTag,
    code: 'ĐỀ SINH TỰ ĐỘNG',
    category: 'generated',
    title: `Đề thi thử sinh tự động (#${stamp.slice(-4).toUpperCase()})`,
    description:
      '10 câu điền số mới hoàn toàn sinh tự động theo ma trận HUCE LMS (Ch.1–Ch.8) với đáp án và lời giải tính toán chính xác.',
    defaultMinutes: 45,
    questions: [
      genQ1Ch1EncodingOrParams(seedTag),
      genQ2GradientDescent(seedTag),
      genQ3RegressionError(seedTag),
      genQ4Ch3LaplaceOrBayes(seedTag),
      genQ5DiscriminantParams(seedTag),
      genQ6Ch4Metrics(seedTag),
      genQ7AUCOrMWU(seedTag),
      genQ8Gower(seedTag),
      genQ9CartAndRF(seedTag),
      genQ10MLP(seedTag)
    ]
  };
}

import { HARD_MOCK_EXAMS } from './hard-bank.js?v=20261221a';

/**
 * 8 Tiered Mock Exams (100% slide content, scale-10 grading like HUCE LMS):
 * - exam-huce-orig: Verbatim 10 numerical questions from HUCE LMS sample exam (Làm quen)
 * - exam-basic-1: 10 numerical questions covering all 8 chapters (Cơ bản)
 * - exam-mid-1: 15 numerical questions covering core slide calculations (Vận dụng)
 * - exam-hard-1: 15 multi-step numerical questions at real-exam depth (Nâng cao)
 * - exam-full-20: 20 questions (14 multi-step numerical + 6 deep slide MCQs) (Tổng lực)
 * - exam-noformula-1..3: 3 Hardcore Keyword-Only exams (15, 20, 25 questions — ZERO formulas)
 */

const STANDARD_MOCK_EXAMS = [
  {
    id: 'exam-huce-orig',
    code: 'ĐỀ GỐC HUCE',
    level: 'Làm quen',
    levelKey: 'basic',
    category: 'original',
    title: 'Đề thi thử gốc HUCE LMS (10 câu nguyên bản)',
    description:
      'Toàn bộ 10 câu điền số nguyên bản từ LMS để làm quen hình thức nộp bài. Khi thi thật, số câu và độ khó sẽ tăng lên theo thông báo môn học.',
    defaultMinutes: 45,
    questions: [
      {
        id: 'orig-q1',
        chapter: 1,
        difficulty: 'basic',
        tag: 'Ch.1: Dữ liệu & Mã hóa',
        type: 'numerical',
        prompt:
          '<p>Một tập dữ liệu gồm 3 đặc trưng đầu vào: <em>Tuổi</em> (số nguyên), <em>Thu nhập</em> (số thực) và <em>Khu vực</em> (biến phân loại có 5 giá trị rời rạc khác nhau). Để đưa dữ liệu này vào mô hình Hồi quy tuyến tính (có hệ số tự do $\\theta_0$) và đảm bảo ma trận thiết kế không bị suy biến, người ta dùng <strong>Mã hóa Dummy (Dummy encoding)</strong> cho biến <em>Khu vực</em>.</p><p>Hỏi tổng số đặc trưng đầu vào (không tính cột hằng số 1 của hệ số tự do) sau khi mã hóa là bao nhiêu?</p>',
        answer: 6,
        answerDisplay: '6',
        tolerance: 0,
        hint: 'Nhập số nguyên (không tính cột hằng số 1).',
        solution:
          '<p>Biến phân loại có $k = 5$ giá trị khi mã hóa Dummy tạo ra $\\tilde{k} = k - 1 = 4$ biến giả. Cộng thêm 2 đặc trưng số (Tuổi, Thu nhập), tổng số đặc trưng là $2 + 4 = 6$.</p>'
      },
      {
        id: 'orig-q2',
        chapter: 1,
        difficulty: 'basic',
        tag: 'Ch.1: Tối ưu hóa Gradient Descent',
        type: 'numerical',
        prompt:
          '<p>Giả sử hàm rủi ro thực nghiệm phụ thuộc vào một tham số duy nhất $\\theta$ có dạng $\\mathcal{R}_{emp}(\\theta) = 2(\\theta - 3)^2 + 5$. Khởi tạo tại $\\theta^{[0]} = 5$ với tốc độ học $\\alpha = 0.2$.</p><p>Hỏi giá trị tham số $\\theta^{[1]}$ sau 1 bước cập nhật Gradient Descent là bao nhiêu?</p>',
        answer: 3.4,
        answerDisplay: '3.4',
        tolerance: 0.01,
        hint: 'Nhập số thập phân (chấp nhận dấu . hoặc ,).',
        solution:
          '<p>Đạo hàm bậc nhất là $\\frac{d\\mathcal{R}_{emp}}{d\\theta} = 4(\\theta - 3)$. Tại $\\theta^{[0]} = 5$, đạo hàm bằng $4(5 - 3) = 8$. Cập nhật 1 bước: $\\theta^{[1]} = 5 - 0.2 \\times 8 = 3.4$.</p>'
      },
      {
        id: 'orig-q3',
        chapter: 2,
        difficulty: 'basic',
        tag: 'Ch.2: Hồi quy tuyến tính (SSE)',
        type: 'numerical',
        prompt:
          '<p>Xét mô hình hồi quy tuyến tính đơn biến $f(x) = 1.5 + 2x$ trên tập kiểm tra gồm 3 điểm: $(x^{(1)} = 1, y^{(1)} = 4)$, $(x^{(2)} = 2, y^{(2)} = 5)$ và $(x^{(3)} = 3, y^{(3)} = 6.5)$.</p><p>Tính tổng bình phương sai số (SSE) $\\mathcal{R}_{emp} = \\sum_{i=1}^{3} (y^{(i)} - f(x^{(i)}))^2$. (Chính xác đến 2 chữ số thập phân).</p>',
        answer: 1.5,
        answerDisplay: '1.5',
        tolerance: 0.01,
        hint: 'Tính tổng bình phương phần dư (không chia cho 3).',
        solution:
          '<p>Dự đoán của mô hình lần lượt là $\\hat{y}^{(1)} = 3.5$, $\\hat{y}^{(2)} = 5.5$, $\\hat{y}^{(3)} = 7.5$. Các phần dư là $0.5$, $-0.5$ và $-1.0$. Tổng bình phương: $\\text{SSE} = 0.5^2 + (-0.5)^2 + (-1.0)^2 = 1.5$.</p>'
      },
      {
        id: 'orig-q4',
        chapter: 3,
        difficulty: 'basic',
        tag: 'Ch.3: Naive Bayes (Laplace)',
        type: 'numerical',
        prompt:
          '<p>Trong bài toán phân loại Email (Spam và Ham), lớp Spam có tổng cộng $n_{\\text{Spam}} = 8$ email trong tập huấn luyện. Đặc trưng $X_{\\text{link}}$ nhận 3 giá trị rời rạc $\\{0, 1, \\ge 2\\}$ ($M = 3$). Trong 8 email Spam, chưa có email nào có $X_{\\text{link}} = 0$ ($n_{\\text{Spam},0} = 0$).</p><p>Áp dụng làm mượt Laplace với $\\alpha = 1$, tính xác suất có điều kiện $\\hat{p}(X_{\\text{link}} = 0 \\mid y = \\text{Spam})$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.0909,
        answerDisplay: '0.0909',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>Thay vào công thức Laplace: $$\\hat{p}_{kjm} = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j} = \\frac{0 + 1}{8 + 1 \\times 3} = \\frac{1}{11} \\approx 0.0909$$</p>'
      },
      {
        id: 'orig-q5',
        chapter: 3,
        difficulty: 'basic',
        tag: 'Ch.3: Tham số QDA',
        type: 'numerical',
        prompt:
          '<p>Một bài toán phân loại gồm $g = 3$ lớp trên không gian đặc trưng $p = 4$ chiều. Với mô hình Phân tích phân biệt bậc hai (QDA), mỗi lớp ước lượng riêng một ma trận hiệp phương sai $\\hat{\\Sigma}_k$ đối xứng kích thước $4 \\times 4$.</p><p>Hỏi tổng số tham số độc lập cần ước lượng chỉ riêng cho các ma trận hiệp phương sai của cả 3 lớp là bao nhiêu?</p>',
        answer: 30,
        answerDisplay: '30',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Mỗi ma trận hiệp phương sai đối xứng $4 \\times 4$ có $\\frac{4 \\times 5}{2} = 10$ tham số độc lập. Với $3$ lớp trong QDA, tổng cộng cần $10 \\times 3 = 30$ tham số.</p>'
      },
      {
        id: 'orig-q6',
        chapter: 4,
        difficulty: 'basic',
        tag: 'Ch.4: Chi phí bất đối xứng (Costs)',
        type: 'numerical',
        prompt:
          '<p>Một ngân hàng đánh giá mô hình dự đoán vỡ nợ trên $n = 100$ hồ sơ vay vốn: đoán đúng nhóm trả được nợ ($TN = 75$), duyệt nhầm người vỡ nợ ($FP = 5$), từ chối nhầm người tốt ($FN = 10$) và đoán đúng người vỡ nợ ($TP = 10$). Biết chi phí khi duyệt nhầm hồ sơ vỡ nợ ($FP$) là <strong>10.000 EUR</strong>, chi phí từ chối nhầm khách tốt ($FN$) là <strong>200 EUR</strong>, các dự đoán đúng có chi phí bằng <strong>0</strong>.</p><p>Tính chi phí trung bình trên mỗi hồ sơ ($\\text{Costs} = \\frac{1}{n} \\sum C[y^{(i)}, \\hat{y}^{(i)}]$) theo đơn vị EUR.</p>',
        answer: 520,
        answerDisplay: '520',
        tolerance: 0.01,
        hint: 'Chia tổng chi phí cho n = 100.',
        solution:
          '<p>$$\\text{Costs} = \\frac{1}{100}(0 \\times 75 + 10000 \\times 5 + 200 \\times 10 + 0 \\times 10) = \\frac{52000}{100} = 520\\text{ EUR}$$</p><p><em>Ghi chú:</em> Con số lấy đúng theo đề mẫu LMS (5 hồ sơ vỡ nợ duyệt nhầm tốn 10.000 EUR mỗi hồ sơ, 10 hồ sơ từ chối nhầm tốn 200 EUR mỗi hồ sơ).</p>'
      },
      {
        id: 'orig-q7',
        chapter: 4,
        difficulty: 'basic',
        tag: 'Ch.4: Đường cong ROC & AUC',
        type: 'numerical',
        prompt:
          '<p>Một mô hình phân loại nhị phân chấm điểm xác suất $\\hat{\\pi}(x)$ cho 5 mẫu kiểm thử (3 mẫu Dương tính <code>Pos</code> và 2 mẫu Âm tính <code>Neg</code>):</p><ul><li>Mẫu 1 (<code>Pos</code>): <strong>0.90</strong></li><li>Mẫu 2 (<code>Neg</code>): <strong>0.75</strong></li><li>Mẫu 3 (<code>Pos</code>): <strong>0.60</strong></li><li>Mẫu 4 (<code>Pos</code>): <strong>0.45</strong></li><li>Mẫu 5 (<code>Neg</code>): <strong>0.20</strong></li></ul><p>Tính giá trị $\\text{AUC} = \\mathbb{P}(\\hat{\\pi}(x^+) > \\hat{\\pi}(x^-))$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.6667,
        answerDisplay: '0.6667',
        tolerance: 0.001,
        hint: 'Đếm số cặp (Pos, Neg) có điểm Pos > Neg rồi chia cho 6.',
        solution:
          '<p>Tổng có $3 \\times 2 = 6$ cặp (Pos, Neg). Mẫu 1 (0.90) lớn hơn cả 2 mẫu Neg (2 cặp); Mẫu 3 (0.60) chỉ lớn hơn 0.20 (1 cặp); Mẫu 4 (0.45) chỉ lớn hơn 0.20 (1 cặp). Tổng cộng $4/6 \\approx 0.6667$.</p>'
      },
      {
        id: 'orig-q8',
        chapter: 5,
        difficulty: 'basic',
        tag: 'Ch.5: Khoảng cách Gower có NA',
        type: 'numerical',
        prompt:
          '<p>Cho tập dữ liệu gồm 3 quan sát với 2 đặc trưng <em>Giới tính</em> (định danh) và <em>Lương</em> (số thực):</p><ul><li>Quan sát 1: (Nam, 2000)</li><li>Quan sát 2: (Nữ, 2500)</li><li>Quan sát 3: (<code>NA</code>, 3000)</li></ul><p>Tính khoảng cách Gower $d_{\\text{gower}}(x^{(1)}, x^{(3)})$ giữa Quan sát 1 và Quan sát 3. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 1,
        answerDisplay: '1',
        tolerance: 0.001,
        hint: 'Cột Giới tính bị NA nên δ_1 = 0.',
        solution:
          '<p>Vì cột Giới tính bị khuyết ở quan sát 3 nên $\\delta_1 = 0$. Cột Lương hợp lệ ($\\delta_2 = 1$) có khoảng biến thiên $\\text{range} = 3000 - 2000 = 1000$. Suy ra $d_{\\text{gower}}(x^{(1)}, x^{(3)}) = \\frac{1 \\cdot |2000 - 3000| / 1000}{0 + 1} = 1$.</p>'
      },
      {
        id: 'orig-q9',
        chapter: 6,
        difficulty: 'basic',
        tag: 'Ch.6: Hậu cắt tỉa CCP',
        type: 'numerical',
        prompt:
          '<p>Một cây quyết định đầy đủ $\\mathcal{T}_0$ có $|\\mathcal{T}_0| = 6$ nút lá và tổng rủi ro (SSE) là <strong>12.5</strong>. Khi cắt tỉa CCP với hệ số phạt $\\alpha = 1.5$, ta thu được cây con $\\mathcal{T}_1$ còn $|\\mathcal{T}_1| = 4$ nút lá với rủi ro huấn luyện là <strong>15.0</strong>.</p><p>Tính giá trị hàm mục tiêu điều hòa $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) = \\mathcal{R}_{emp}(\\mathcal{T}_1) + \\alpha |\\mathcal{T}_1|$.</p>',
        answer: 21,
        answerDisplay: '21',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>$$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) = 15.0 + 1.5 \\times 4 = 21.0$$</p><p>Cây gốc có $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_0) = 12.5 + 1.5 \\times 6 = 21.5 > 21.0$, nên việc cắt về $\\mathcal{T}_1$ được chọn.</p>'
      },
      {
        id: 'orig-q10',
        chapter: 8,
        difficulty: 'basic',
        tag: 'Ch.8: Mạng nơ-ron MLP (ReLU)',
        type: 'numerical',
        prompt:
          '<p>Xét mạng MLP có đầu vào $x = (2, -1)^\\top$. Tầng ẩn gồm 2 nơ-ron dùng hàm <strong>ReLU</strong> $\\sigma(v) = \\max(0, v)$, với ma trận trọng số $W = \\begin{pmatrix} 3 & -2 \\\\ 4 & 1 \\end{pmatrix}$ (cột 1 ứng với nơ-ron ẩn 1, cột 2 ứng với nơ-ron ẩn 2) và vector bias $b = (-5, 1)^\\top$. Tầng ra có 1 nơ-ron hồi quy (hàm đồng nhất $\\tau(z) = z$) với trọng số $u = (2, -3)^\\top$ và bias $c = 4$.</p><p>Tính giá trị đầu ra $f(x)$ của mạng.</p>',
        answer: 4,
        answerDisplay: '4',
        tolerance: 0.01,
        hint: 'Tính z_in = W^T x + b theo từng cột của W.',
        solution:
          '<ol><li>Tính tổng tầng ẩn theo cột của $W$: $z_{1,\\text{in}} = 3(2) + 4(-1) - 5 = -3$ và $z_{2,\\text{in}} = (-2)(2) + 1(-1) + 1 = -4$.</li><li>Qua ReLU: $z_{\\text{out}} = (0, 0)^\\top$.</li><li>Đầu ra: $f(x) = 2(0) - 3(0) + 4 = 4$.</li></ol>'
      }
    ]
  },

  {
    id: 'exam-basic-1',
    code: 'ĐỀ 01 · CƠ BẢN',
    level: 'Cơ bản',
    levelKey: 'basic',
    category: 'standard',
    title: 'Đề 01 (Cơ bản, 10 câu điền số): Phủ đủ 8 chương slide',
    description:
      '10 câu tính tay mức độ cơ bản giống đề mẫu LMS, bổ sung đầy đủ Chương 7 (Random Forest) để ôn chắc toàn bộ công thức nền tảng.',
    defaultMinutes: 45,
    questions: [
      {
        id: 'b1-q1',
        chapter: 1,
        difficulty: 'basic',
        tag: 'Ch.1: Dummy Encoding nhiều biến',
        type: 'numerical',
        prompt:
          '<p>Một tập dữ liệu nhà đất gồm 4 đặc trưng số và 2 biến phân loại là <em>Quận</em> ($6$ giá trị) và <em>Hướng nhà</em> ($4$ giá trị). Dùng <strong>Dummy encoding</strong> cho cả 2 biến phân loại để đưa vào mô hình hồi quy tuyến tính có $\\theta_0$.</p><p>Tổng số đặc trưng đầu vào sau mã hóa (không tính cột hằng số 1) là bao nhiêu?</p>',
        answer: 12,
        answerDisplay: '12',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Biến Quận sinh $6 - 1 = 5$ cột giả, biến Hướng nhà sinh $4 - 1 = 3$ cột giả. Tổng đặc trưng là $4 + 5 + 3 = 12$.</p>'
      },
      {
        id: 'b1-q2',
        chapter: 1,
        difficulty: 'basic',
        tag: 'Ch.1: Gradient Descent 1 bước',
        type: 'numerical',
        prompt:
          '<p>Cho hàm rủi ro $\\mathcal{R}_{emp}(\\theta) = 3(\\theta + 1)^2 + 4$, điểm khởi tạo $\\theta^{[0]} = 2$ và tốc độ học $\\alpha = 0.1$.</p><p>Tính giá trị $\\theta^{[1]}$ sau 1 bước cập nhật Gradient Descent.</p>',
        answer: 0.2,
        answerDisplay: '0.2',
        tolerance: 0.01,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Đạo hàm là $6(\\theta + 1)$. Tại $\\theta^{[0]} = 2$, đạo hàm bằng $6(3) = 18$. Cập nhật: $\\theta^{[1]} = 2 - 0.1 \\times 18 = 0.2$.</p>'
      },
      {
        id: 'b1-q3',
        chapter: 2,
        difficulty: 'basic',
        tag: 'Ch.2: Hồi quy tuyến tính (MSE)',
        type: 'numerical',
        prompt:
          '<p>Cho mô hình hồi quy $f(x) = 2 + 3x$ trên 4 điểm kiểm thử: $(0, 3)$, $(1, 4)$, $(2, 10)$, $(3, 10)$.</p><p>Tính sai số bình phương trung bình <strong>MSE</strong> $= \\frac{1}{4}\\sum_{i=1}^4 (y^{(i)} - f(x^{(i)}))^2$. (Chính xác đến 2 chữ số thập phân).</p>',
        answer: 1.75,
        answerDisplay: '1.75',
        tolerance: 0.01,
        hint: 'Đề hỏi MSE nên nhớ chia cho m = 4.',
        solution:
          '<p>Dự đoán là $2, 5, 8, 11$, phần dư tương ứng là $1, -1, 2, -1$. Ta có $\\text{SSE} = 1 + 1 + 4 + 1 = 7$, suy ra $\\text{MSE} = 7 / 4 = 1.75$.</p>'
      },
      {
        id: 'b1-q4',
        chapter: 3,
        difficulty: 'basic',
        tag: 'Ch.3: Naive Bayes (Laplace)',
        type: 'numerical',
        prompt:
          '<p>Trong phân loại thời tiết, lớp <em>Có chơi</em> có $n_k = 9$ mẫu. Đặc trưng <em>Nhiệt độ</em> có $M = 3$ mức (Nóng, Ấm, Lạnh), trong đó $n_{k,\\text{Lạnh}} = 2$. Dùng làm mượt Laplace với $\\alpha = 1$.</p><p>Tính $\\hat{p}(\\text{Nhiệt độ} = \\text{Lạnh} \\mid y = \\text{Có chơi})$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.25,
        answerDisplay: '0.25',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>$$\\hat{p} = \\frac{2 + 1}{9 + 1 \\times 3} = \\frac{3}{12} = 0.25$$</p>'
      },
      {
        id: 'b1-q5',
        chapter: 3,
        difficulty: 'basic',
        tag: 'Ch.3: Tham số LDA so với QDA',
        type: 'numerical',
        prompt:
          '<p>Bài toán phân loại gồm $g = 4$ lớp trên không gian $p = 5$ chiều. Nếu đổi từ <strong>LDA</strong> sang <strong>QDA</strong>, số tham số độc lập riêng ở phần ma trận hiệp phương sai tăng thêm bao nhiêu?</p>',
        answer: 45,
        answerDisplay: '45',
        tolerance: 0,
        hint: 'Tính hiệu giữa QDA và LDA.',
        solution:
          '<p>Một ma trận đối xứng $5 \\times 5$ có $\\frac{5 \\times 6}{2} = 15$ tham số. LDA cần $15$ tham số, QDA cần $4 \\times 15 = 60$ tham số, chênh lệch là $60 - 15 = 45$.</p>'
      },
      {
        id: 'b1-q6',
        chapter: 4,
        difficulty: 'basic',
        tag: 'Ch.4: Điểm F1-score',
        type: 'numerical',
        prompt:
          '<p>Một mô hình phát hiện gian lận có kết quả kiểm thử: $TP = 30$, $FP = 10$, $FN = 20$, $TN = 940$.</p><p>Tính điểm $F_1$-score của mô hình. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.6667,
        answerDisplay: '0.6667',
        tolerance: 0.001,
        hint: 'F1 = 2·TP / (2·TP + FP + FN).',
        solution:
          '<p>$$F_1 = \\frac{2 \\times 30}{2 \\times 30 + 10 + 20} = \\frac{60}{90} = \\frac{2}{3} \\approx 0.6667$$</p>'
      },
      {
        id: 'b1-q7',
        chapter: 5,
        difficulty: 'basic',
        tag: 'Ch.5: Khoảng cách Gower hỗn hợp',
        type: 'numerical',
        prompt:
          '<p>Cho 3 quan sát với 2 đặc trưng <em>Hạng vé</em> (định danh) và <em>Tuổi</em> (số nguyên): $x^{(1)} = (A, 20)$, $x^{(2)} = (B, 30)$, $x^{(3)} = (A, 60)$.</p><p>Tính khoảng cách Gower $d_{\\text{gower}}(x^{(1)}, x^{(2)})$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.625,
        answerDisplay: '0.625',
        tolerance: 0.001,
        hint: 'Tính range Tuổi trên cả 3 quan sát.',
        solution:
          '<p>Cả hai đặc trưng đều hợp lệ nên $\\delta_1 = \\delta_2 = 1$. Khoảng biến thiên Tuổi là $60 - 20 = 40$. Hạng vé khác nhau ($d_1 = 1$), Tuổi cho $d_2 = |20 - 30|/40 = 0.25$. Suy ra $d_{\\text{gower}} = (1 + 0.25) / 2 = 0.625$.</p>'
      },
      {
        id: 'b1-q8',
        chapter: 6,
        difficulty: 'basic',
        tag: 'Ch.6: Cắt tỉa CCP',
        type: 'numerical',
        prompt:
          '<p>Sau khi cắt tỉa, cây con $\\mathcal{T}_2$ có $|\\mathcal{T}_2| = 3$ nút lá và rủi ro huấn luyện bằng $18.4$. Với tham số phạt $\\alpha = 2.2$, tính $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_2)$.</p>',
        answer: 25,
        answerDisplay: '25',
        tolerance: 0.01,
        hint: 'R_reg = R_emp + α·|T|.',
        solution:
          '<p>$$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_2) = 18.4 + 2.2 \\times 3 = 25.0$$</p>'
      },
      {
        id: 'b1-q9',
        chapter: 7,
        difficulty: 'basic',
        tag: 'Ch.7: Phương sai Random Forest',
        type: 'numerical',
        prompt:
          '<p>Một Random Forest gồm $M = 20$ cây, mỗi cây có phương sai $\\sigma^2 = 5$ và tương quan từng cặp giữa các cây là $\\rho = 0.2$.</p><p>Tính phương sai dự đoán $\\text{Var}(\\hat{f})$ của cả rừng. (Chính xác đến 2 chữ số thập phân).</p>',
        answer: 1.2,
        answerDisplay: '1.2',
        tolerance: 0.01,
        hint: 'Var(f̂) = ρσ² + ((1 - ρ)/M)σ².',
        solution:
          '<p>$$\\text{Var}(\\hat{f}) = 0.2 \\times 5 + \\frac{0.8}{20} \\times 5 = 1.0 + 0.2 = 1.2$$</p>'
      },
      {
        id: 'b1-q10',
        chapter: 8,
        difficulty: 'basic',
        tag: 'Ch.8: Mạng nơ-ron MLP (ReLU)',
        type: 'numerical',
        prompt:
          '<p>Cho MLP 1 tầng ẩn gồm 2 nơ-ron ReLU, đầu vào $x = (1, 3)^\\top$, ma trận trọng số $W = \\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$ (cột 1 nối vào nơ-ron ẩn 1, cột 2 nối vào nơ-ron ẩn 2), bias $b = (3, -2)^\\top$. Tầng ra hồi quy (Identity) có $u = (4, -1)^\\top$ và $c = 2$.</p><p>Tính giá trị đầu ra $f(x)$.</p>',
        answer: 7,
        answerDisplay: '7',
        tolerance: 0.01,
        hint: 'Tính z_in = W^T x + b, qua ReLU rồi tính u^T z_out + c.',
        solution:
          '<ol><li>$z_{1,\\text{in}} = 2(1) - 1(3) + 3 = 2$ và $z_{2,\\text{in}} = -1(1) + 2(3) - 2 = 3$.</li><li>ReLU giữ nguyên hai số dương: $z_{\\text{out}} = (2, 3)^\\top$.</li><li>Đầu ra: $f(x) = 4(2) - 1(3) + 2 = 7$.</li></ol>'
      }
    ]
  },

  {
    id: 'exam-mid-1',
    code: 'ĐỀ 02 · VẬN DỤNG',
    level: 'Vận dụng',
    levelKey: 'medium',
    category: 'standard',
    title: 'Đề 02 (Vận dụng, 15 câu điền số): Trọng tâm công thức & ví dụ slide',
    description:
      '15 câu điền số (quy đổi thang 10) ở mức thi thật, chuyển hóa trực tiếp các ví dụ và công thức quan trọng trong cả 8 chương slide.',
    defaultMinutes: 60,
    questions: [
      {
        id: 'm1-q1',
        chapter: 1,
        difficulty: 'medium',
        tag: 'Ch.1: Không gian giả thuyết bậc 2 hai biến',
        type: 'numerical',
        prompt:
          '<p>Xét không gian giả thuyết đa thức bậc hai đầy đủ theo hai biến $x_1, x_2$ (slide Ch.1 trang 35), gồm hệ số tự do, các bậc nhất, bậc hai và số hạng tương tác $x_1 x_2$: $f(x) = \\theta_0 + \\theta_1 x_1 + \\theta_2 x_2 + \\theta_3 x_1^2 + \\theta_4 x_2^2 + \\theta_5 x_1 x_2$.</p><p>Vector tham số $\\theta$ có bao nhiêu thành phần?</p>',
        answer: 6,
        answerDisplay: '6',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Vector $\\theta = (\\theta_0, \\theta_1, \\theta_2, \\theta_3, \\theta_4, \\theta_5)^\\top \\in \\mathbb{R}^6$, gồm $6$ tham số.</p>'
      },
      {
        id: 'm1-q2',
        chapter: 1,
        difficulty: 'medium',
        tag: 'Ch.1: Gradient Descent (2 bước)',
        type: 'numerical',
        prompt:
          '<p>Cho hàm rủi ro $\\mathcal{R}_{emp}(\\theta) = (\\theta - 4)^2 + 1$ với điểm khởi tạo $\\theta^{[0]} = 0$ và tốc độ học $\\alpha = 0.25$.</p><p>Tính giá trị $\\theta^{[2]}$ sau <strong>2 bước</strong> cập nhật Gradient Descent liên tiếp.</p>',
        answer: 3,
        answerDisplay: '3',
        tolerance: 0.01,
        hint: 'Cập nhật từ θ[0] sang θ[1], rồi từ θ[1] sang θ[2].',
        solution:
          '<p>Đạo hàm là $2(\\theta - 4)$. Bước 1: $\\theta^{[1]} = 0 - 0.25 \\cdot 2(0 - 4) = 2$. Bước 2: $\\theta^{[2]} = 2 - 0.25 \\cdot 2(2 - 4) = 3$.</p>'
      },
      {
        id: 'm1-q3',
        chapter: 2,
        difficulty: 'medium',
        tag: 'Ch.2: Hàm mất mát L1 trước outlier',
        type: 'numerical',
        prompt:
          '<p>Cho mô hình hồi quy $f(x) = 1 + x$ và 3 điểm dữ liệu $(1, 2)$, $(2, 4)$, $(3, 10)$ (điểm thứ 3 là ngoại lai).</p><p>Tính tổng rủi ro thực nghiệm theo hàm mất mát <strong>L1</strong>: $\\mathcal{R}_{emp}^{L1} = \\sum_{i=1}^3 |y^{(i)} - f(x^{(i)})|$.</p>',
        answer: 7,
        answerDisplay: '7',
        tolerance: 0.01,
        hint: 'Tổng trị tuyệt đối phần dư, không bình phương và không chia 3.',
        solution:
          '<p>Dự đoán lần lượt là $2, 3, 4$. Các sai số tuyệt đối là $|2-2|=0$, $|4-3|=1$, $|10-4|=6$. Tổng mất mát L1 là $0 + 1 + 6 = 7$.</p>'
      },
      {
        id: 'm1-q4',
        chapter: 2,
        difficulty: 'medium',
        tag: 'Ch.2: Điều kiện ổn định Runge',
        type: 'numerical',
        prompt:
          '<p>Khi nội suy $m = 36$ điểm cách đều bằng đa thức đơn biến bậc $d$ (slide Ch.2 trang 30), điều kiện tránh hiện tượng Runge là $d < 2\\sqrt{m}$.</p><p>Hỏi bậc đa thức nguyên lớn nhất thỏa mãn điều kiện này là bao nhiêu?</p>',
        answer: 11,
        answerDisplay: '11',
        tolerance: 0,
        hint: 'Chú ý dấu nhỏ hơn ngặt (<).',
        solution:
          '<p>Ta có $2\\sqrt{36} = 12$. Vì $d < 12$, bậc nguyên lớn nhất là $d = 11$.</p>'
      },
      {
        id: 'm1-q5',
        chapter: 3,
        difficulty: 'medium',
        tag: 'Ch.3: LDA 1D với Prior lệch (Slide p.45, 46)',
        type: 'numerical',
        prompt:
          '<p>Theo ví dụ chiều cao trong slide Ch.3, tại $x = 172\\text{ cm}$, mật độ điều kiện lớp là $p(x \\mid \\text{Nam}) = 0.0135$ và $p(x \\mid \\text{Nữ}) = 0.088$. Biết xác suất tiên nghiệm lệch với $\\pi_{\\text{Nam}} = 1/3$ và $\\pi_{\\text{Nữ}} = 2/3$.</p><p>Tính xác suất hậu nghiệm $P(\\text{Nam} \\mid x = 172)$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.0712,
        answerDisplay: '0.0712',
        tolerance: 0.001,
        hint: 'Nhập dạng số thập phân 0.xxxx, không ghi dấu %.',
        solution:
          '<p>$$P(\\text{Nam} \\mid 172) = \\frac{0.0135 \\cdot (1/3)}{0.0135 \\cdot (1/3) + 0.088 \\cdot (2/3)} = \\frac{0.0135}{0.1895} \\approx 0.0712$$</p>'
      },
      {
        id: 'm1-q6',
        chapter: 3,
        difficulty: 'medium',
        tag: 'Ch.3: Ranh giới Tâm gần nhất',
        type: 'numerical',
        prompt:
          '<p>Bộ phân loại Tâm gần nhất (Nearest Centroid) trên 1 chiều có hai tâm lớp $\\mu_1 = 2$ và $\\mu_2 = 10$. Ranh giới quyết định thỏa mãn $2(\\mu_2 - \\mu_1)x = \\mu_2^2 - \\mu_1^2$.</p><p>Điểm ranh giới $x^*$ bằng bao nhiêu?</p>',
        answer: 6,
        answerDisplay: '6',
        tolerance: 0.01,
        hint: 'Giải phương trình bậc nhất theo x.',
        solution:
          '<p>$2(10 - 2)x^* = 100 - 4 \\iff 16x^* = 96 \\iff x^* = 6$ (trung điểm của 2 và 10).</p>'
      },
      {
        id: 'm1-q7',
        chapter: 3,
        difficulty: 'medium',
        tag: 'Ch.3: Hồi quy Logistic (Odds)',
        type: 'numerical',
        prompt:
          '<p>Một mô hình Hồi quy Logistic ước lượng xác suất khách hàng mua sản phẩm là $\\hat{\\pi}(x) = 0.8$.</p><p>Tính tỷ lệ chênh $\\text{odds} = \\frac{\\hat{\\pi}(x)}{1 - \\hat{\\pi}(x)}$.</p>',
        answer: 4,
        answerDisplay: '4',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>$$\\text{odds} = \\frac{0.8}{1 - 0.8} = \\frac{0.8}{0.2} = 4$$</p>'
      },
      {
        id: 'm1-q8',
        chapter: 4,
        difficulty: 'medium',
        tag: 'Ch.4: Brier Score nhị phân',
        type: 'numerical',
        prompt:
          '<p>Trên 4 mẫu kiểm thử nhị phân có nhãn thực $y = (1, 0, 1, 0)$ và xác suất dự đoán lớp dương tương ứng $\\hat{\\pi} = (0.8, 0.2, 0.6, 0.4)$.</p><p>Tính điểm Brier nhị phân $\\rho_{\\text{BS}} = \\frac{1}{m}\\sum_{i=1}^m (\\hat{\\pi}^{(i)} - y^{(i)})^2$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.1,
        answerDisplay: '0.1',
        tolerance: 0.001,
        hint: 'Trung bình bình phương hiệu (π̂ - y).',
        solution:
          '<p>Các bình phương sai lệch lần lượt là $0.04, 0.04, 0.16, 0.16$. Trung bình: $(0.04 + 0.04 + 0.16 + 0.16) / 4 = 0.1$.</p>'
      },
      {
        id: 'm1-q9',
        chapter: 4,
        difficulty: 'medium',
        tag: 'Ch.4: AUC qua Mann-Whitney U',
        type: 'numerical',
        prompt:
          '<p>Trên tập kiểm thử gồm $n_+ = 4$ mẫu Dương và $n_- = 5$ mẫu Âm, sau khi xếp toàn bộ 9 mẫu theo điểm số <strong>tăng dần</strong> (hạng 1 đến 9), tổng thứ hạng của 4 mẫu Dương là $R_+ = 28$.</p><p>Tính giá trị <strong>AUC</strong> qua $U = R_+ - \\frac{n_+(n_+ + 1)}{2}$ và $\\text{AUC} = \\frac{U}{n_+ n_-}$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.9,
        answerDisplay: '0.9',
        tolerance: 0.001,
        hint: 'Tính U trước, sau đó chia cho 20.',
        solution:
          '<p>$U = 28 - \\frac{4 \\times 5}{2} = 18$, suy ra $\\text{AUC} = \\frac{18}{4 \\times 5} = 0.9$.</p>'
      },
      {
        id: 'm1-q10',
        chapter: 4,
        difficulty: 'medium',
        tag: 'Ch.4: Partial AUC chuẩn hóa',
        type: 'numerical',
        prompt:
          '<p>Trên dải $\\text{FPR} \\in [0, 0.2]$, biết $\\text{pAUC}_{\\max} = 0.20$ và $\\text{pAUC}_{\\min} = 0.02$. Mô hình đạt $\\text{pAUC} = 0.11$.</p><p>Tính $\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{\\text{pAUC} - \\text{pAUC}_{\\min}}{\\text{pAUC}_{\\max} - \\text{pAUC}_{\\min}}\\right)$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.75,
        answerDisplay: '0.75',
        tolerance: 0.001,
        hint: 'Kết quả luôn nằm trong đoạn [0.5, 1].',
        solution:
          '<p>$$\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{0.11 - 0.02}{0.20 - 0.02}\\right) = \\frac{1}{2}(1 + 0.5) = 0.75$$</p>'
      },
      {
        id: 'm1-q11',
        chapter: 5,
        difficulty: 'medium',
        tag: 'Ch.5: Khoảng cách Gower gốc trên slide',
        type: 'numerical',
        prompt:
          '<p>Theo bảng ví dụ slide Ch.5 (trang 10), cho 3 quan sát gồm Giới tính và Thu nhập: $x^{(1)} = (m, 2340)$, $x^{(2)} = (w, 2100)$, $x^{(3)} = (\\text{NA}, 2680)$.</p><p>Tính khoảng cách Gower $d_{\\text{gower}}(x^{(1)}, x^{(3)})$. (Làm tròn đến 3 hoặc 4 chữ số thập phân).</p>',
        answer: 0.5862,
        answerDisplay: '0.5862 (hoặc 0.586)',
        tolerance: 0.001,
        hint: 'range = 2680 - 2100 = 580 và δ_1 = 0.',
        solution:
          '<p>Khoảng biến thiên thu nhập là $580$. Do cột Giới tính khuyết ở quan sát 3 nên $\\delta_1 = 0$. Ta có $d_{\\text{gower}}(x^{(1)}, x^{(3)}) = \\frac{|2340 - 2680|}{580} = \\frac{340}{580} \\approx 0.5862$.</p>'
      },
      {
        id: 'm1-q12',
        chapter: 6,
        difficulty: 'medium',
        tag: 'Ch.6: Bẫy MCE so với Gini (Slide p.35)',
        type: 'numerical',
        prompt:
          '<p>Một nút cha gồm 800 mẫu (400 lớp A, 400 lớp B) được tách thành $\\mathcal{N}_1 = (400\\text{ A}, 200\\text{ B})$ và $\\mathcal{N}_2 = (0\\text{ A}, 200\\text{ B})$.</p><p>Tính độ vẩn đục Gini trung bình có trọng số $\\bar{I}_G = \\frac{600}{800} I_G(\\mathcal{N}_1) + \\frac{200}{800} I_G(\\mathcal{N}_2)$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.3333,
        answerDisplay: '0.3333',
        tolerance: 0.001,
        hint: 'Nút N_2 thuần khiết nên Gini(N_2) = 0.',
        solution:
          '<p>Tại $\\mathcal{N}_1$: tỷ lệ lớp là $2/3$ và $1/3$, nên $I_G(\\mathcal{N}_1) = 2(2/3)(1/3) = 4/9$. Tại $\\mathcal{N}_2$: $I_G = 0$. Trung bình trọng số: $\\frac{3}{4} \\times \\frac{4}{9} = \\frac{1}{3} \\approx 0.3333$.</p>'
      },
      {
        id: 'm1-q13',
        chapter: 7,
        difficulty: 'medium',
        tag: 'Ch.7: Dự đoán Ngoài túi (OOB)',
        type: 'numerical',
        prompt:
          '<p>Một Random Forest hồi quy gồm $M = 5$ cây dự đoán cho quan sát $x^{(i)}$ lần lượt là $(10, 12, 16, 11, 17)$. Biết $x^{(i)}$ thuộc tập In-Bag của cây 1 và cây 4, còn thuộc tập <strong>OOB</strong> của các cây 2, 3 và 5.</p><p>Tính giá trị dự đoán ngoài túi $\\hat{f}_{\\text{OOB}}^{(i)}$.</p>',
        answer: 15,
        answerDisplay: '15',
        tolerance: 0.01,
        hint: 'Chỉ lấy trung bình các cây mà x^(i) thuộc tập OOB.',
        solution:
          '<p>Lấy trung bình trên $3$ cây ngoài túi (cây 2, 3, 5): $\\hat{f}_{\\text{OOB}}^{(i)} = (12 + 16 + 17) / 3 = 15$.</p>'
      },
      {
        id: 'm1-q14',
        chapter: 7,
        difficulty: 'medium',
        tag: 'Ch.7: Siêu tham số mtry',
        type: 'numerical',
        prompt:
          '<p>Một tập dữ liệu bài toán <strong>hồi quy</strong> có $p = 27$ đặc trưng. Theo quy tắc kinh nghiệm trên slide Ch.7 ($\\text{mtry} = \\lfloor p/3 \\rfloor$), mỗi nút chia rút ngẫu nhiên bao nhiêu đặc trưng?</p>',
        answer: 9,
        answerDisplay: '9',
        tolerance: 0,
        hint: 'Hồi quy dùng ⌊p/3⌋, phân loại dùng ⌊√p⌋.',
        solution:
          '<p>Với bài toán hồi quy: $\\text{mtry} = \\lfloor 27/3 \\rfloor = 9$.</p>'
      },
      {
        id: 'm1-q15',
        chapter: 8,
        difficulty: 'medium',
        tag: 'Ch.8: Đếm số tham số MLP',
        type: 'numerical',
        prompt:
          '<p>Một mạng MLP có 1 tầng ẩn dùng cho phân loại 3 lớp: đầu vào có $p = 6$ đặc trưng, tầng ẩn có $m = 5$ nơ-ron, tầng đầu ra có $g = 3$ nơ-ron. Mỗi nơ-ron tầng ẩn và tầng ra đều có 1 hệ số chệch bias.</p><p>Tính tổng số tham số cần học (trọng số và bias) của mạng.</p>',
        answer: 53,
        answerDisplay: '53',
        tolerance: 0,
        hint: '(p·m + m) + (m·g + g).',
        solution:
          '<p>Tầng ẩn cần $6 \\times 5 + 5 = 35$ tham số, tầng ra cần $5 \\times 3 + 3 = 18$ tham số. Tổng cộng là $35 + 18 = 53$.</p>'
      }
    ]
  },

  {
    id: 'exam-hard-1',
    code: 'ĐỀ 03 · NÂNG CAO',
    level: 'Nâng cao',
    levelKey: 'hard',
    category: 'standard',
    title: 'Đề 03 (Nâng cao, 15 câu nhiều bước): Chống bẫy & Tính ngược công thức',
    description:
      '15 câu điền số mức khó hơn đề mẫu: R² test âm, Brier đa lớp bẫy nhân 2, tính ngược số cây M trong RF, QDA 2D, Gower 3 cột có nhị phân bất đối xứng, tìm ngưỡng α CCP, Softmax và đạo hàm Backprop.',
    defaultMinutes: 60,
    questions: [
      {
        id: 'h1-q1',
        chapter: 1,
        difficulty: 'hard',
        tag: 'Ch.1: Kích thước ma trận thiết kế X',
        type: 'numerical',
        prompt:
          '<p>Một tập dữ liệu gồm 3 đặc trưng số và 2 biến phân loại: <em>Học vấn</em> (4 mức) và <em>Vùng miền</em> (5 mức). Sau khi dùng <strong>Dummy encoding</strong> cho cả hai biến phân loại, ta xây dựng <strong>ma trận thiết kế $X$ có chèn thêm cột hằng số 1</strong> để giải OLS $\\hat{\\theta} = (X^\\top X)^{-1} X^\\top y$.</p><p>Hỏi ma trận thiết kế $X$ có tổng cộng bao nhiêu cột?</p>',
        answer: 11,
        answerDisplay: '11',
        tolerance: 0,
        hint: 'Đọc kỹ: đề lần này CÓ tính cột hằng số 1 của ma trận thiết kế X.',
        solution:
          '<p>Hai biến phân loại sinh $(4-1) + (5-1) = 7$ cột giả. Cộng 3 cột số được 10 đặc trưng, cộng thêm 1 cột hằng số của $\\theta_0$ thành $11$ cột.</p>'
      },
      {
        id: 'h1-q2',
        chapter: 1,
        difficulty: 'hard',
        tag: 'Ch.1: Gradient Descent 2 bước qua gốc âm',
        type: 'numerical',
        prompt:
          '<p>Xét hàm rủi ro $\\mathcal{R}_{emp}(\\theta) = 2(\\theta + 2)^2 + 3$. Khởi tạo tại $\\theta^{[0]} = 2$ với tốc độ học $\\alpha = 0.2$.</p><p>Tính giá trị $\\theta^{[2]}$ sau <strong>2 bước</strong> cập nhật Gradient Descent. (Chính xác đến 2 chữ số thập phân).</p>',
        answer: -1.84,
        answerDisplay: '-1.84',
        tolerance: 0.01,
        hint: 'Đạo hàm là 4(θ + 2); tính cẩn thận dấu âm ở bước 2.',
        solution:
          '<p>Đạo hàm là $4(\\theta + 2)$. Bước 1: $\\theta^{[1]} = 2 - 0.2 \\times 4(4) = 2 - 3.2 = -1.2$. Bước 2: tại $-1.2$, đạo hàm bằng $4(0.8) = 3.2$, nên $\\theta^{[2]} = -1.2 - 0.2 \\times 3.2 = -1.84$.</p>'
      },
      {
        id: 'h1-q3',
        chapter: 2,
        difficulty: 'hard',
        tag: 'Ch.2: Đa thức nhiều biến (Slide p.29)',
        type: 'numerical',
        prompt:
          '<p>Xét mô hình hồi quy mở rộng với 2 đặc trưng $x_1, x_2$: $f(x) = \\theta_0 + \\sum_{k=1}^{3} \\theta_{1,k} x_1^k + \\sum_{k=1}^{5} \\theta_{2,k} x_2^k$ (không có số hạng tương tác chéo). Mô hình này được giải bằng OLS trên ma trận $X^\\top X$.</p><p>Ma trận vuông $X^\\top X$ có kích thước $d \\times d$ với $d$ bằng bao nhiêu?</p>',
        answer: 9,
        answerDisplay: '9',
        tolerance: 0,
        hint: 'd bằng tổng số tham số của mô hình (tính cả θ_0).',
        solution:
          '<p>Số tham số gồm $1$ hệ số tự do $\\theta_0$, $3$ lũy thừa của $x_1$ và $5$ lũy thừa của $x_2$: $d = 1 + 3 + 5 = 9$.</p>'
      },
      {
        id: 'h1-q4',
        chapter: 3,
        difficulty: 'hard',
        tag: 'Ch.3: Tổng toàn bộ tham số QDA (gồm π, μ, Σ)',
        type: 'numerical',
        prompt:
          '<p>Một mô hình <strong>QDA</strong> phân loại $g = 3$ lớp trên không gian $p = 3$ chiều. Hãy tính <strong>TỔNG toàn bộ số tham số độc lập</strong> cần ước lượng của cả mô hình, bao gồm các xác suất tiên nghiệm $\\pi_k$ (chú ý $\\sum \\pi_k = 1$), các vector kỳ vọng $\\mu_k$ và các ma trận hiệp phương sai $\\Sigma_k$.</p>',
        answer: 29,
        answerDisplay: '29',
        tolerance: 0,
        hint: 'Tổng = (g - 1) + g·p + g·p(p+1)/2.',
        solution:
          '<p>Tiên nghiệm độc lập: $g - 1 = 2$. Kỳ vọng: $g \\cdot p = 9$. Hiệp phương sai: $3 \\times \\frac{3 \\times 4}{2} = 18$. Tổng cộng: $2 + 9 + 18 = 29$.</p>'
      },
      {
        id: 'h1-q5',
        chapter: 3,
        difficulty: 'hard',
        tag: 'Ch.3: Ước lượng phương sai mẫu QDA 2D (Slide p.55)',
        type: 'numerical',
        prompt:
          '<p>Trong mô hình QDA 2D, lớp $k$ gồm $n_k = 3$ quan sát: $x^{(1)} = (6, 8)^\\top$, $x^{(2)} = (7, 9)^\\top$, $x^{(3)} = (8, 10)^\\top$. Dùng công thức ước lượng không chệch $\\hat{\\Sigma}_k = \\frac{1}{n_k - 1}\\sum_{i=1}^{3} (x^{(i)} - \\hat{\\mu}_k)(x^{(i)} - \\hat{\\mu}_k)^\\top$.</p><p>Tính phần tử phương sai đầu tiên $\\hat{\\Sigma}_{k,11}$ (phương sai của đặc trưng $x_1$ trong lớp $k$).</p>',
        answer: 1,
        answerDisplay: '1',
        tolerance: 0.01,
        hint: 'Chú ý mẫu số là n_k - 1 = 2.',
        solution:
          '<p>Trung bình $\\hat{\\mu}_{k,1} = (6 + 7 + 8) / 3 = 7$. Phương sai mẫu: $\\hat{\\Sigma}_{k,11} = \\frac{(6-7)^2 + (7-7)^2 + (8-7)^2}{3 - 1} = \\frac{1 + 0 + 1}{2} = 1$.</p>'
      },
      {
        id: 'h1-q6',
        chapter: 4,
        difficulty: 'hard',
        tag: 'Ch.4: Hệ số xác định R² âm trên tập Test',
        type: 'numerical',
        prompt:
          '<p>Trên tập kiểm thử gồm 3 điểm có giá trị thực $y = (2, 4, 6)$ (trung bình $\\bar{y} = 4$), một mô hình bị quá khớp dự đoán $\\hat{y} = (5, 4, 3)$.</p><p>Tính hệ số xác định $R^2$ trên tập kiểm thử này.</p>',
        answer: -1.25,
        answerDisplay: '-1.25',
        tolerance: 0.01,
        hint: 'R² = 1 - SSE_model / SSE_hang_so (có thể mang dấu âm).',
        solution:
          '<p>$\\text{SSE}_{\\text{mô hình}} = (2-5)^2 + 0^2 + (6-3)^2 = 18$. $\\text{SSE}_{\\text{hằng số}} = (2-4)^2 + 0^2 + (6-4)^2 = 8$. Suy ra $R^2 = 1 - 18/8 = -1.25$.</p>'
      },
      {
        id: 'h1-q7',
        chapter: 4,
        difficulty: 'hard',
        tag: 'Ch.4: Brier Score đa lớp trên bài toán nhị phân',
        type: 'numerical',
        prompt:
          '<p>Trên một tập kiểm thử nhị phân ($g = 2$), mô hình đạt Brier Score nhị phân $\\rho_{\\text{BS}} = \\frac{1}{m}\\sum (\\hat{\\pi}^{(i)} - y^{(i)})^2 = 0.14$.</p><p>Nếu tính bằng công thức Brier Score đa lớp $\\rho_{\\text{BS,MC}} = \\frac{1}{m}\\sum_{i=1}^m \\sum_{k=1}^2 (\\hat{\\pi}_k^{(i)} - o_k^{(i)})^2$ trên cùng tập dữ liệu đó, kết quả bằng bao nhiêu?</p>',
        answer: 0.28,
        answerDisplay: '0.28',
        tolerance: 0.001,
        hint: 'Nhớ mối liên hệ giữa Brier đa lớp và nhị phân khi g = 2.',
        solution:
          '<p>Với $g = 2$, công thức đa lớp cộng bình phương sai số cho cả hai lớp $0$ và $1$, nên $\\rho_{\\text{BS,MC}} = 2 \\cdot \\rho_{\\text{BS}} = 2 \\times 0.14 = 0.28$.</p>'
      },
      {
        id: 'h1-q8',
        chapter: 4,
        difficulty: 'hard',
        tag: 'Ch.4: Multi-class AUC bất đối xứng (Slide p.118)',
        type: 'numerical',
        prompt:
          '<p>Xét hai lớp $1$ và $3$ (mỗi lớp có 2 mẫu kiểm thử) trong bài toán 3 lớp. Xác suất dự đoán lớp $1$ ($\\hat{\\pi}_1$) của các mẫu thuộc lớp $1$ là $\\{0.7, 0.5\\}$, còn của các mẫu thuộc lớp $3$ là $\\{0.6, 0.1\\}$.</p><p>Tính $\\text{AUC}(1 \\mid 3)$ khi coi lớp 1 là Dương và lớp 3 là Âm theo điểm số $\\hat{\\pi}_1$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.75,
        answerDisplay: '0.75',
        tolerance: 0.001,
        hint: 'Đếm số cặp thắng trên tổng 4 cặp.',
        solution:
          '<p>Trong 4 cặp $(0.7, 0.6)$, $(0.7, 0.1)$, $(0.5, 0.6)$, $(0.5, 0.1)$, có 3 cặp thỏa điểm lớp 1 lớn hơn lớp 3, nên $\\text{AUC}(1 \\mid 3) = 3/4 = 0.75$.</p>'
      },
      {
        id: 'h1-q9',
        chapter: 4,
        difficulty: 'hard',
        tag: 'Ch.4: Baseline F1 khi luôn đoán Dương',
        type: 'numerical',
        prompt:
          '<p>Một tập kiểm thử mất cân bằng gồm $n = 100$ mẫu, trong đó chỉ có $n_+ = 10$ mẫu Dương và $n_- = 90$ mẫu Âm. Một mô hình ngây thơ <strong>luôn dự đoán tất cả là Dương</strong>.</p><p>Tính điểm $F_1$-score của mô hình này. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.1818,
        answerDisplay: '0.1818',
        tolerance: 0.001,
        hint: 'Áp dụng F1 = 2·n+ / (n+ + n) hoặc tính trực tiếp từ TP = 10, FP = 90, FN = 0.',
        solution:
          '<p>Khi luôn đoán Dương: $TP = 10$, $FP = 90$, $FN = 0$. Ta có $F_1 = \\frac{2 \\times 10}{2 \\times 10 + 90 + 0} = \\frac{20}{110} \\approx 0.1818$.</p>'
      },
      {
        id: 'h1-q10',
        chapter: 5,
        difficulty: 'hard',
        tag: 'Ch.5: k-NN hồi quy có trọng số khoảng cách',
        type: 'numerical',
        prompt:
          '<p>Với $k = 2$, điểm $x$ có 2 láng giềng gần nhất: điểm 1 cách $d_1 = 2$ có $y^{(1)} = 10$; điểm 2 cách $d_2 = 4$ có $y^{(2)} = 16$. Dùng k-NN hồi quy với trọng số nghịch đảo khoảng cách $w^{(i)} = 1/d_i$.</p><p>Tính giá trị dự đoán $\\hat{f}(x)$.</p>',
        answer: 12,
        answerDisplay: '12',
        tolerance: 0.01,
        hint: 'f̂(x) = (w1·y1 + w2·y2) / (w1 + w2).',
        solution:
          '<p>$w^{(1)} = 0.5$, $w^{(2)} = 0.25$, tổng trọng số bằng $0.75$. Dự đoán: $\\hat{f}(x) = (0.5 \\times 10 + 0.25 \\times 16) / 0.75 = 9 / 0.75 = 12$.</p>'
      },
      {
        id: 'h1-q11',
        chapter: 5,
        difficulty: 'hard',
        tag: 'Ch.5: Gower 3 đặc trưng (có nhị phân bất đối xứng)',
        type: 'numerical',
        prompt:
          '<p>Cho bảng 3 quan sát với 3 đặc trưng: <em>Nhị phân bất đối xứng</em> (1 là có bệnh hiếm, 0 là không), <em>Nhóm máu</em> (định danh) và <em>Tuổi</em> (số nguyên, nằm từ 20 đến 60 nên $\\text{range} = 40$):</p><ul><li>$x^{(1)} = (0, A, 20)$</li><li>$x^{(2)} = (0, B, 40)$</li></ul><p>Tính khoảng cách Gower $d_{\\text{gower}}(x^{(1)}, x^{(2)})$ giữa hai quan sát trên. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.75,
        answerDisplay: '0.75',
        tolerance: 0.001,
        hint: 'Đặc trưng 1 là nhị phân bất đối xứng và cả hai cùng bằng 0 nên δ_1 = 0.',
        solution:
          '<p>Đặc trưng 1 cùng bằng $0$ ở biến nhị phân bất đối xứng nên $\\delta_1 = 0$. Đặc trưng 2 khác nhau ($\\delta_2 = 1, d_2 = 1$). Đặc trưng 3 có $\\delta_3 = 1, d_3 = |20 - 40|/40 = 0.5$. Suy ra $d_{\\text{gower}} = (1 + 0.5) / (0 + 1 + 1) = 0.75$.</p>'
      },
      {
        id: 'h1-q12',
        chapter: 6,
        difficulty: 'hard',
        tag: 'Ch.6: Tìm ngưỡng phạt α tới hạn trong CCP',
        type: 'numerical',
        prompt:
          '<p>Cây đầy đủ $\\mathcal{T}_0$ có $|\\mathcal{T}_0| = 5$ lá và $\\mathcal{R}_{emp}(\\mathcal{T}_0) = 10$. Cây con $\\mathcal{T}_1$ có $|\\mathcal{T}_1| = 2$ lá và $\\mathcal{R}_{emp}(\\mathcal{T}_1) = 19$.</p><p>Tại giá trị $\\alpha$ bằng bao nhiêu thì hai cây có cùng hàm mục tiêu $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_0) = \\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1)$?</p>',
        answer: 3,
        answerDisplay: '3',
        tolerance: 0.01,
        hint: 'Giải phương trình 10 + 5α = 19 + 2α.',
        solution:
          '<p>$10 + 5\\alpha = 19 + 2\\alpha \\iff 3\\alpha = 9 \\iff \\alpha = 3$. Khi $\\alpha > 3$, cây con $\\mathcal{T}_1$ được ưu tiên.</p>'
      },
      {
        id: 'h1-q13',
        chapter: 7,
        difficulty: 'hard',
        tag: 'Ch.7: Tính ngược số cây M trong Random Forest',
        type: 'numerical',
        prompt:
          '<p>Trong một Random Forest, mỗi cây có phương sai $\\sigma^2 = 10$ và tương quan từng cặp giữa các cây là $\\rho = 0.2$. Ta muốn phương sai của cả rừng giảm xuống còn đúng $\\text{Var}(\\hat{f}) = 2.5$.</p><p>Hỏi cần tối thiểu bao nhiêu cây $M$?</p>',
        answer: 16,
        answerDisplay: '16',
        tolerance: 0,
        hint: 'Giải phương trình ρσ² + ((1 - ρ)/M)σ² = 2.5 theo M.',
        solution:
          '<p>Thay số: $0.2(10) + \\frac{0.8}{M}(10) = 2.5 \\iff 2 + \\frac{8}{M} = 2.5 \\iff \\frac{8}{M} = 0.5 \\iff M = 16$ cây.</p>'
      },
      {
        id: 'h1-q14',
        chapter: 8,
        difficulty: 'hard',
        tag: 'Ch.8: Tính xác suất Softmax',
        type: 'numerical',
        prompt:
          '<p>Tầng đầu ra của mạng MLP phân loại 3 lớp cho vector điểm số trước Softmax là $v = (0, 0, \\ln 6)^\\top$.</p><p>Tính xác suất đầu ra $\\text{Softmax}_3(v)$ của lớp thứ 3. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.75,
        answerDisplay: '0.75',
        tolerance: 0.001,
        hint: 'e^0 = 1 và e^(ln 6) = 6.',
        solution:
          '<p>Ta có $e^0 = 1$, $e^0 = 1$, $e^{\\ln 6} = 6$, tổng mẫu số là $1 + 1 + 6 = 8$. Xác suất lớp 3 là $6 / 8 = 0.75$.</p>'
      },
      {
        id: 'h1-q15',
        chapter: 8,
        difficulty: 'hard',
        tag: 'Ch.8: Đạo hàm Lan truyền ngược 1 bước',
        type: 'numerical',
        prompt:
          '<p>Xét mạng MLP hồi quy dùng hàm mất mát $L = \\frac{1}{2}(y - f(x))^2$ (tầng ra Identity). Tại một mẫu có nhãn thực $y = 10$ và đầu vào $x_1 = 2$, mạng dự đoán $f(x) = 13$. Biết nơ-ron ẩn 1 (dùng ReLU) có $z_{1,\\text{in}} = 4 > 0$ và nối ra đầu ra bằng trọng số $u_1 = -2$.</p><p>Tính đạo hàm riêng $\\frac{\\partial L}{\\partial W_{11}} = (f(x) - y)\\,u_1\\,\\sigma\'(z_{1,\\text{in}})\\,x_1$.</p>',
        answer: -12,
        answerDisplay: '-12',
        tolerance: 0.01,
        hint: 'Vì z_{1,in} = 4 > 0 nên đạo hàm ReLU bằng 1.',
        solution:
          '<p>Ta có $f(x) - y = 13 - 10 = 3$, $u_1 = -2$, $\\sigma\'(4) = 1$ và $x_1 = 2$. Nhân lại được $3 \\times (-2) \\times 1 \\times 2 = -12$.</p>'
      }
    ]
  },

  {
    id: 'exam-full-20',
    code: 'ĐỀ 04 · TỔNG LỰC 20 CÂU',
    level: 'Tổng lực',
    levelKey: 'hard',
    category: 'standard',
    title: 'Đề 04 (Tổng lực, 20 câu): 14 Điền số nhiều bước + 6 Bẫy lý thuyết slide',
    description:
      'Đề thi tổng duyệt dài 20 câu (quy đổi thang 10, mặc định 60 phút), rèn tốc độ tính tay và khả năng phát hiện bẫy lý thuyết trên toàn bộ 8 chương slide.',
    defaultMinutes: 60,
    questions: [
      {
        id: 'f20-q1',
        chapter: 1,
        difficulty: 'basic',
        tag: 'Ch.1: Dummy Encoding',
        type: 'numerical',
        prompt:
          '<p>Tập dữ liệu khách hàng có 5 đặc trưng số và 2 đặc trưng phân loại: <em>Nghề nghiệp</em> (7 nhóm) và <em>Hôn nhân</em> (3 nhóm). Dùng Dummy encoding cho cả hai biến phân loại.</p><p>Tổng số đặc trưng đầu vào (không tính cột hằng số 1) sau mã hóa là bao nhiêu?</p>',
        answer: 13,
        answerDisplay: '13',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Hai biến phân loại sinh $6 + 2 = 8$ cột giả. Cộng 5 đặc trưng số thành $13$.</p>'
      },
      {
        id: 'f20-q2',
        chapter: 1,
        difficulty: 'medium',
        tag: 'Ch.1: Bẫy lý thuyết (Siêu tham số RBF)',
        type: 'mcq',
        prompt:
          '<p>Trong mạng RBF Gauss $f(x) = \\sum_{i=1}^k a_i \\exp(-\\beta\\|x - c_i\\|^2)$ (slide Ch.1 trang 36), cặp đại lượng nào là <strong>siêu tham số</strong>?</p>',
        options: [
          'Trọng số $a_i$ và các tâm $c_i$.',
          'Số lượng hàm cơ sở $k$ và băng thông $\\beta$.',
          'Đầu ra $f(x)$ và nhãn $y$.',
          'Ma trận Hessian và gradient.'
        ],
        answerIndex: 1,
        solution:
          '<p>Trọng số $a_i$ và tâm $c_i$ được học từ dữ liệu (tham số); số tâm $k$ và băng thông $\\beta$ phải cấu hình trước (siêu tham số).</p>'
      },
      {
        id: 'f20-q3',
        chapter: 1,
        difficulty: 'medium',
        tag: 'Ch.1: Gradient Descent',
        type: 'numerical',
        prompt:
          '<p>Cho $\\mathcal{R}_{emp}(\\theta) = 3\\theta^2 - 12\\theta + 15$, điểm khởi tạo $\\theta^{[0]} = 4$ và tốc độ học $\\alpha = 0.25$.</p><p>Tính $\\theta^{[1]}$ sau 1 bước Gradient Descent.</p>',
        answer: 1,
        answerDisplay: '1',
        tolerance: 0.01,
        hint: 'Đạo hàm là 6θ - 12.',
        solution:
          '<p>Tại $\\theta^{[0]} = 4$, đạo hàm bằng $6(4) - 12 = 12$. Cập nhật: $\\theta^{[1]} = 4 - 0.25 \\times 12 = 1$.</p>'
      },
      {
        id: 'f20-q4',
        chapter: 2,
        difficulty: 'medium',
        tag: 'Ch.2: Bẫy lý thuyết (Hồi quy đa thức)',
        type: 'mcq',
        prompt:
          '<p>Phát biểu nào <strong>ĐÚNG</strong> về mô hình hồi quy đa thức $f(x) = \\theta_0 + \\theta_1 x + \\theta_2 x^2$?</p>',
        options: [
          'Không giải được bằng OLS vì phi tuyến theo $x$.',
          'Phi tuyến theo biến đầu vào $x$ nhưng vẫn tuyến tính theo tham số $\\theta$, nên giải được bằng phương trình chuẩn OLS.',
          'Tuyến tính theo $x$ nhưng phi tuyến theo tham số $\\theta$.',
          'Tăng bậc đa thức $d$ luôn làm giảm sai số kiểm thử.'
        ],
        answerIndex: 1,
        solution:
          '<p>Hồi quy đa thức tuyến tính theo $\\theta$, chỉ cần thêm các cột $x^2, \\dots, x^d$ vào ma trận thiết kế $X$ rồi áp dụng nghiệm đóng OLS.</p>'
      },
      {
        id: 'f20-q5',
        chapter: 2,
        difficulty: 'medium',
        tag: 'Ch.2: Tính SSE và RMSE',
        type: 'numerical',
        prompt:
          '<p>Cho mô hình $f(x) = 1 + 2x$ trên 4 điểm $(0, 3)$, $(1, 5)$, $(2, 3)$, $(3, 9)$.</p><p>Tính chỉ số <strong>RMSE</strong> $= \\sqrt{\\frac{1}{4}\\sum_{i=1}^4 (y^{(i)} - f(x^{(i)}))^2}$.</p>',
        answer: 2,
        answerDisplay: '2',
        tolerance: 0.01,
        hint: 'Tính MSE rồi lấy căn bậc hai.',
        solution:
          '<p>Dự đoán là $1, 3, 5, 7$. Phần dư lần lượt là $2, 2, -2, 2$. Ta có $\\text{SSE} = 16$, $\\text{MSE} = 16 / 4 = 4$, suy ra $\\text{RMSE} = \\sqrt{4} = 2$.</p>'
      },
      {
        id: 'f20-q6',
        chapter: 3,
        difficulty: 'medium',
        tag: 'Ch.3: Bẫy lý thuyết (Sinh so với Phân biệt)',
        type: 'mcq',
        prompt:
          '<p>Cách phân nhóm nào sau đây <strong>ĐÚNG</strong> theo slide Ch.3?</p>',
        options: [
          'LDA và QDA thuộc nhóm Phân biệt vì tên có chữ Discriminant.',
          'Hồi quy Logistic thuộc nhóm Sinh vì trả về xác suất hậu nghiệm.',
          'LDA, QDA và Naive Bayes thuộc nhóm Sinh; Hồi quy Logistic thuộc nhóm Phân biệt.',
          'Naive Bayes thuộc nhóm Phân biệt vì tối ưu trực tiếp Log-loss.'
        ],
        answerIndex: 2,
        solution:
          '<p>LDA, QDA và Naive Bayes đều ước lượng $p(x \\mid y = k)$ và $\\pi_k$ rồi áp dụng Bayes nên là mô hình Sinh. Hồi quy Logistic học trực tiếp $\\pi(x)$ nên là mô hình Phân biệt.</p>'
      },
      {
        id: 'f20-q7',
        chapter: 3,
        difficulty: 'medium',
        tag: 'Ch.3: Naive Bayes (Laplace α = 1)',
        type: 'numerical',
        prompt:
          '<p>Lớp Ham có $n_{\\text{Ham}} = 14$ email. Đặc trưng $X_{\\text{attach}}$ có $M = 4$ mức, trong đó $n_{\\text{Ham}, 2} = 3$. Dùng làm mượt Laplace với $\\alpha = 1$.</p><p>Tính $\\hat{p}(X_{\\text{attach}} = 2 \\mid y = \\text{Ham})$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.2222,
        answerDisplay: '0.2222',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>$$\\hat{p} = \\frac{3 + 1}{14 + 1 \\times 4} = \\frac{4}{18} \\approx 0.2222$$</p>'
      },
      {
        id: 'f20-q8',
        chapter: 3,
        difficulty: 'medium',
        tag: 'Ch.3: Tham số hiệp phương sai QDA',
        type: 'numerical',
        prompt:
          '<p>Bài toán phân loại gồm $g = 4$ lớp trên không gian $p = 3$ chiều. Mô hình QDA cần ước lượng bao nhiêu tham số độc lập chỉ riêng cho các ma trận hiệp phương sai?</p>',
        answer: 24,
        answerDisplay: '24',
        tolerance: 0,
        hint: 'g · p(p + 1) / 2.',
        solution:
          '<p>Mỗi ma trận $3 \\times 3$ đối xứng có $6$ tham số độc lập. Nhân $4$ lớp được $24$.</p>'
      },
      {
        id: 'f20-q9',
        chapter: 4,
        difficulty: 'medium',
        tag: 'Ch.4: Chi phí bất đối xứng (Y khoa)',
        type: 'numerical',
        prompt:
          '<p>Hệ thống sàng lọc trên $n = 200$ bệnh nhân thu được $TP = 18$, $FN = 2$, $FP = 10$, $TN = 170$. Chi phí bỏ sót bệnh ($FN$) là $5.000$ USD, chi phí báo nhầm ($FP$) là $100$ USD, đoán đúng là $0$ USD.</p><p>Tính chi phí trung bình trên mỗi bệnh nhân (USD).</p>',
        answer: 55,
        answerDisplay: '55',
        tolerance: 0.01,
        hint: 'Chia tổng chi phí cho 200.',
        solution:
          '<p>Tổng chi phí là $2 \\times 5000 + 10 \\times 100 = 11000$ USD. Chia cho $200$ bệnh nhân được $55$ USD.</p>'
      },
      {
        id: 'f20-q10',
        chapter: 4,
        difficulty: 'medium',
        tag: 'Ch.4: Đường cong ROC & AUC',
        type: 'numerical',
        prompt:
          '<p>Một mô hình chấm xác suất cho 5 mẫu kiểm thử (2 <code>Pos</code>: $0.85, 0.55$ và 3 <code>Neg</code>: $0.70, 0.40, 0.15$).</p><p>Tính giá trị AUC. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.8333,
        answerDisplay: '0.8333',
        tolerance: 0.001,
        hint: 'Tổng có 2 × 3 = 6 cặp.',
        solution:
          '<p>Điểm $0.85$ thắng cả 3 mẫu Neg (3 cặp), điểm $0.55$ thắng $0.40$ và $0.15$ (2 cặp). Suy ra $\\text{AUC} = 5/6 \\approx 0.8333$.</p>'
      },
      {
        id: 'f20-q11',
        chapter: 4,
        difficulty: 'medium',
        tag: 'Ch.4: Số cặp Multi-class AUC',
        type: 'numerical',
        prompt:
          '<p>Theo công thức Multi-class AUC của Hand và Till (2001): $\\text{AUC}_{\\text{MC}} = \\frac{1}{g(g-1)}\\sum_{k \\neq \\ell} \\text{AUC}(k \\mid \\ell)$. Với $g = 5$ lớp, cần tính bao nhiêu giá trị $\\text{AUC}(k \\mid \\ell)$ có thứ tự?</p>',
        answer: 20,
        answerDisplay: '20',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Số cặp có thứ tự là $g(g - 1) = 5 \\times 4 = 20$.</p>'
      },
      {
        id: 'f20-q12',
        chapter: 4,
        difficulty: 'hard',
        tag: 'Ch.4: Bẫy lý thuyết (ROC so với PR)',
        type: 'mcq',
        prompt:
          '<p>Trên tập kiểm thử mất cân bằng rất nặng ($n_+ = 110$ với $TP=100, FN=10$; $n_- = 10.000$), vì sao slide Ch.4 khuyến nghị xem thêm đường cong <strong>Precision-Recall (PR)</strong> thay vì chỉ nhìn ROC?</p>',
        options: [
          'Vì đường cong ROC bị thay đổi khi tỷ lệ lớp trên tập test đổi.',
          'Vì đường cong PR tính cả True Negative (TN).',
          'Vì mẫu số của FPR rất lớn ($n_- = 10.000$) nên FP tăng gấp 10 lần chỉ làm FPR nhích rất ít, trong khi Precision (PPV) giảm mạnh và lộ rõ sai số.',
          'Vì AUC của ROC không định nghĩa được khi $n_+ < 5\\%$.'
        ],
        answerIndex: 2,
        solution:
          '<p>Khi FP tăng từ $10$ lên $100$, FPR chỉ đổi từ $0.001$ sang $0.01$ rất khó thấy trên ROC, nhưng Precision tụt thẳng từ $91\\%$ xuống $50\\%$.</p>'
      },
      {
        id: 'f20-q13',
        chapter: 5,
        difficulty: 'medium',
        tag: 'Ch.5: Khoảng cách Manhattan',
        type: 'numerical',
        prompt:
          '<p>Cho hai vector đặc trưng $x = (2, -3, 5)^\\top$ và $\\tilde{x} = (-1, 1, 2)^\\top$.</p><p>Tính khoảng cách <strong>Manhattan</strong> ($L_1$) giữa hai điểm này.</p>',
        answer: 10,
        answerDisplay: '10',
        tolerance: 0,
        hint: 'Cộng trị tuyệt đối hiệu từng tọa độ.',
        solution:
          '<p>$d_{\\text{Manhattan}} = |2 - (-1)| + |-3 - 1| + |5 - 2| = 3 + 4 + 3 = 10$.</p>'
      },
      {
        id: 'f20-q14',
        chapter: 5,
        difficulty: 'medium',
        tag: 'Ch.5: Khoảng cách Gower có NA',
        type: 'numerical',
        prompt:
          '<p>Cho 3 quan sát với 2 đặc trưng Khu vực (định danh) và Diện tích (số): $x^{(1)} = (\\text{Bắc}, 50)$, $x^{(2)} = (\\text{Nam}, 150)$, $x^{(3)} = (\\text{NA}, 90)$.</p><p>Tính $d_{\\text{gower}}(x^{(1)}, x^{(3)})$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.4,
        answerDisplay: '0.4',
        tolerance: 0.001,
        hint: 'range = 150 - 50 = 100 và δ_1 = 0.',
        solution:
          '<p>Cột Khu vực bị NA nên $\\delta_1 = 0$. Diện tích có $\\text{range} = 100$, suy ra $d_{\\text{gower}} = |50 - 90| / 100 = 0.4$.</p>'
      },
      {
        id: 'f20-q15',
        chapter: 6,
        difficulty: 'medium',
        tag: 'Ch.6: Số phép chia biến phân loại trong CART',
        type: 'numerical',
        prompt:
          '<p>Một biến phân loại có $m = 5$ mức giá trị. Nếu duyệt vét cạn mọi cách tách thành 2 nhóm khác rỗng (không dùng lối tắt sắp xếp), CART cần kiểm tra bao nhiêu phép chia?</p>',
        answer: 15,
        answerDisplay: '15',
        tolerance: 0,
        hint: 'Công thức 2^(m - 1) - 1.',
        solution:
          '<p>Số phép phân hoạch nhị phân là $2^{5 - 1} - 1 = 15$.</p>'
      },
      {
        id: 'f20-q16',
        chapter: 6,
        difficulty: 'hard',
        tag: 'Ch.6: Độ vẩn đục Gini sau phép chia',
        type: 'numerical',
        prompt:
          '<p>Nút cha có 10 mẫu nhị phân, được tách thành $\\mathcal{N}_1$ gồm 4 mẫu (3 Dương, 1 Âm) và $\\mathcal{N}_2$ gồm 6 mẫu (3 Dương, 3 Âm).</p><p>Tính độ vẩn đục Gini trung bình có trọng số $\\bar{I}_G$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.45,
        answerDisplay: '0.45',
        tolerance: 0.001,
        hint: 'Gini nhị phân = 2p(1 - p).',
        solution:
          '<p>$I_G(\\mathcal{N}_1) = 2(0.75)(0.25) = 0.375$, $I_G(\\mathcal{N}_2) = 2(0.5)(0.5) = 0.5$. Trung bình trọng số: $0.4(0.375) + 0.6(0.5) = 0.45$.</p>'
      },
      {
        id: 'f20-q17',
        chapter: 7,
        difficulty: 'hard',
        tag: 'Ch.7: Bẫy lý thuyết (Random Forest)',
        type: 'mcq',
        prompt:
          '<p>Phát biểu nào sau đây là <strong>SAI</strong> về Random Forest theo slide Ch.7?</p>',
        options: [
          'Tăng số lượng cây $M$ giúp giảm phương sai dự đoán mà không làm tăng nguy cơ quá khớp.',
          'Sai số OOB không bị thiên lệch lạc quan vì mỗi mẫu chỉ được dự đoán bởi các cây không huấn luyện trên nó.',
          'Cả PFI và Impurity FI đều thiên vị các đặc trưng có nhiều giá trị phân biệt hơn.',
          'Nhờ lấy trung bình hàng trăm cây quyết định, Random Forest ngoại suy tốt ra ngoài miền dữ liệu huấn luyện.'
        ],
        answerIndex: 3,
        solution:
          '<p>Trung bình của các cây bậc thang vẫn bị chặn trong $[\\min y_{\\text{train}}, \\max y_{\\text{train}}]$, nên Random Forest không thể ngoại suy.</p>'
      },
      {
        id: 'f20-q18',
        chapter: 7,
        difficulty: 'medium',
        tag: 'Ch.7: Permutation Feature Importance',
        type: 'numerical',
        prompt:
          '<p>Một Random Forest có sai số OOB ban đầu $\\widehat{\\text{GE}}_{\\text{OOB}} = 2.45$. Khi xáo trộn ngẫu nhiên cột $x_3$ trên tập OOB (không huấn luyện lại), sai số OOB tăng lên $6.10$.</p><p>Tính độ quan trọng hoán vị $\\widehat{\\text{FI}}_3$.</p>',
        answer: 3.65,
        answerDisplay: '3.65',
        tolerance: 0.01,
        hint: 'FI_3 = GE_OOB,3 - GE_OOB.',
        solution:
          '<p>$\\widehat{\\text{FI}}_3 = 6.10 - 2.45 = 3.65$.</p>'
      },
      {
        id: 'f20-q19',
        chapter: 8,
        difficulty: 'medium',
        tag: 'Ch.8: Mạng nơ-ron MLP (ReLU)',
        type: 'numerical',
        prompt:
          '<p>Mạng MLP nhận đầu vào $x = (-1, 2)^\\top$. Tầng ẩn 2 nơ-ron ReLU có $W = \\begin{pmatrix} -2 & 1 \\\\ 3 & -2 \\end{pmatrix}$ (cột 1 nối nơ-ron 1, cột 2 nối nơ-ron 2) và $b = (-3, 4)^\\top$. Tầng ra hồi quy (Identity) có $u = (1.5, 2)^\\top$ và $c = -1$.</p><p>Tính đầu ra $f(x)$.</p>',
        answer: 6.5,
        answerDisplay: '6.5',
        tolerance: 0.01,
        hint: 'Tính z_in = W^T x + b theo cột của W.',
        solution:
          '<ol><li>$z_{1,\\text{in}} = (-2)(-1) + 3(2) - 3 = 5$ và $z_{2,\\text{in}} = 1(-1) - 2(2) + 4 = -1$.</li><li>Qua ReLU: $z_{\\text{out}} = (5, 0)^\\top$.</li><li>Đầu ra: $f(x) = 1.5(5) + 2(0) - 1 = 6.5$.</li></ol>'
      },
      {
        id: 'f20-q20',
        chapter: 8,
        difficulty: 'hard',
        tag: 'Ch.8: Bẫy lý thuyết (Hàm kích hoạt tầng ẩn)',
        type: 'mcq',
        prompt:
          '<p>Điều gì xảy ra nếu tất cả các tầng ẩn trong một mạng MLP sâu chỉ dùng <strong>hàm kích hoạt tuyến tính</strong> $\\sigma(v) = v$?</p>',
        options: [
          'Toàn bộ mạng nhiều tầng suy biến thành một phép biến đổi tuyến tính duy nhất nên không học được bài toán phi tuyến như XOR.',
          'Mạng vẫn học được mọi hàm phi tuyến miễn là có từ 3 tầng ẩn trở lên.',
          'Hàm mất mát tự động chuyển sang tối ưu bậc hai Newton-Raphson.',
          'Tổng số tham số của mạng giảm xuống bằng 0.'
        ],
        answerIndex: 0,
        solution:
          '<p>Hợp thành của nhiều phép biến đổi tuyến tính vẫn chỉ là một hàm tuyến tính, nên tầng ẩn bắt buộc cần hàm kích hoạt phi tuyến như ReLU, Sigmoid hay Tanh.</p>'
      }
    ]
  }
];

export const MOCK_EXAMS = [...STANDARD_MOCK_EXAMS, ...HARD_MOCK_EXAMS];

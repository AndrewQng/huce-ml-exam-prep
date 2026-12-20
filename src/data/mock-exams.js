/**
 * 5 Fixed Mock Exams modeled after HUCE LMS (10 questions, 10 points total):
 * - exam-huce-orig: Verbatim 10 numerical questions from HUCE LMS mock exam screenshots
 * - exam-std-1: Full 8-chapter numerical exam (including Ch.7 Random Forest)
 * - exam-std-2: Applied hand-calculation exam across all 8 chapters
 * - exam-std-3: Mixed exam (7 numerical + 3 conceptual traps)
 * - exam-std-4: High-yield rapid review numerical exam across all 8 chapters
 */

export const MOCK_EXAMS = [
  {
    id: 'exam-huce-orig',
    code: 'ĐỀ GỐC HUCE',
    category: 'original',
    title: 'Đề thi thử gốc HUCE LMS (Nguyên bản 10 câu)',
    description:
      'Toàn bộ 10 câu hỏi điền số nguyên bản từ hệ thống HUCE LMS kèm lời giải chuẩn slide để đối chiếu định dạng và mức độ đề thi thật.',
    defaultMinutes: 45,
    questions: [
      {
        id: 'orig-q1',
        chapter: 1,
        tag: 'Chương 1 — Dữ liệu & Mã hóa',
        type: 'numerical',
        prompt:
          '<p>Một tập dữ liệu gồm 3 đặc trưng đầu vào: <em>Tuổi</em> (số nguyên), <em>Thu nhập</em> (số thực), và <em>Khu vực</em> (biến phân loại có 5 giá trị rời rạc khác nhau). Để đưa dữ liệu này vào mô hình Hồi quy tuyến tính (có hệ số tự do $\\theta_0$) và đảm bảo ma trận thiết kế không bị suy biến (đa cộng tuyến hoàn hảo), người ta sử dụng phương pháp <strong>Mã hóa Dummy (Dummy encoding)</strong> cho biến <em>Khu vực</em>.</p><p>Hỏi tổng số đặc trưng đầu vào (không tính cột hằng số 1 của hệ số tự do) sau khi mã hóa là bao nhiêu?</p>',
        answer: 6,
        answerDisplay: '6',
        tolerance: 0,
        hint: 'Nhập số nguyên (không tính cột hằng số 1).',
        solution:
          '<p>Theo slide Chương 1 (Mã hóa cho biến phân loại): Một biến phân loại có $k = 5$ giá trị khi dùng Dummy encoding tạo ra $\\tilde{k} = k - 1 = 4$ biến giả.</p><p>Cộng với 2 đặc trưng số ban đầu (<em>Tuổi</em>, <em>Thu nhập</em>), tổng số đặc trưng là: $2 + 4 = 6$.</p>'
      },
      {
        id: 'orig-q2',
        chapter: 2,
        tag: 'Chương 2 — Tối ưu hóa',
        type: 'numerical',
        prompt:
          '<p>Giả sử hàm rủi ro thực nghiệm phụ thuộc vào một tham số duy nhất $\\theta$ có dạng $\\mathcal{R}_{emp}(\\theta) = 2(\\theta - 3)^2 + 5$. Khởi tạo tại $\\theta^{[0]} = 5$ và sử dụng tốc độ học (learning rate) $\\alpha = 0.2$.</p><p>Hỏi giá trị tham số $\\theta^{[1]}$ sau 1 bước cập nhật Gradient Descent là bao nhiêu?</p>',
        answer: 3.4,
        answerDisplay: '3.4',
        tolerance: 0.01,
        hint: 'Nhập số thập phân (chấp nhận dấu . hoặc ,).',
        solution:
          '<p>Đạo hàm bậc nhất: $\\frac{d\\mathcal{R}_{emp}}{d\\theta} = 4(\\theta - 3)$.</p><p>Tại $\\theta^{[0]} = 5$, gradient bằng $4(5 - 3) = 8$.</p><p>Cập nhật 1 bước: $\\theta^{[1]} = \\theta^{[0]} - \\alpha \\cdot \\nabla \\mathcal{R}_{emp}(\\theta^{[0]}) = 5 - 0.2 \\times 8 = 3.4$.</p>'
      },
      {
        id: 'orig-q3',
        chapter: 2,
        tag: 'Chương 2 — Hồi quy tuyến tính',
        type: 'numerical',
        prompt:
          '<p>Xét mô hình hồi quy tuyến tính đơn biến $f(x) = 1.5 + 2x$. Cho tập dữ liệu kiểm tra gồm 3 điểm: $(x^{(1)} = 1, y^{(1)} = 4)$, $(x^{(2)} = 2, y^{(2)} = 5)$, và $(x^{(3)} = 3, y^{(3)} = 6.5)$.</p><p>Hãy tính Tổng bình phương sai số (SSE) $\\mathcal{R}_{emp} = \\sum_{i=1}^{3} (y^{(i)} - f(x^{(i)}))^2$ của mô hình trên tập dữ liệu này. (Nhập kết quả chính xác đến 2 chữ số thập phân).</p>',
        answer: 1.5,
        answerDisplay: '1.5',
        tolerance: 0.01,
        hint: 'Tính SSE (tổng bình phương, KHÔNG chia cho n).',
        solution:
          '<p>Dự đoán của mô hình: $\\hat{y}^{(1)} = 3.5$, $\\hat{y}^{(2)} = 5.5$, $\\hat{y}^{(3)} = 7.5$.</p><p>Các phần dư: $r_1 = 4 - 3.5 = 0.5$; $r_2 = 5 - 5.5 = -0.5$; $r_3 = 6.5 - 7.5 = -1.0$.</p><p>Tổng bình phương sai số: $\\text{SSE} = 0.5^2 + (-0.5)^2 + (-1.0)^2 = 0.25 + 0.25 + 1.0 = 1.5$.</p>'
      },
      {
        id: 'orig-q4',
        chapter: 3,
        tag: 'Chương 3 — Naive Bayes',
        type: 'numerical',
        prompt:
          '<p>Trong bài toán phân loại Email (<em>Spam vs. Ham</em>), lớp <em>Spam</em> có tổng cộng $n_{\\text{Spam}} = 8$ email trong tập huấn luyện. Đặc trưng $X_{\\text{link}}$ biểu diễn số lượng liên kết trong email nhận 3 giá trị rời rạc $\\{0, 1, \\ge 2\\}$ (tức $M = 3$). Trong 8 email <em>Spam</em>, chưa có email nào có $X_{\\text{link}} = 0$ ($n_{\\text{Spam},0} = 0$).</p><p>Nếu áp dụng kỹ thuật <strong>làm mượt Laplace (Laplace smoothing)</strong> với $\\alpha = 1$, xác suất có điều kiện $\\hat{p}(X_{\\text{link}} = 0 \\mid y = \\text{Spam})$ bằng bao nhiêu? (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.0909,
        answerDisplay: '0.0909',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân (vd: 0.1234).',
        solution:
          '<p>Theo công thức làm mượt Laplace (Chương 3, slide Naive Bayes 6/7):</p><p>$$\\hat{p}_{kjm} = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j} = \\frac{0 + 1}{8 + 1 \\times 3} = \\frac{1}{11} \\approx 0.0909$$</p>'
      },
      {
        id: 'orig-q5',
        chapter: 3,
        tag: 'Chương 3 — Phân tích phân biệt QDA',
        type: 'numerical',
        prompt:
          '<p>Một bài toán phân loại gồm $g = 3$ lớp trên không gian đặc trưng $p = 4$ chiều. Khi xây dựng mô hình Phân tích phân biệt bậc hai (QDA), mỗi lớp cần ước lượng riêng một ma trận hiệp phương sai $\\hat{\\Sigma}_k$ đối xứng kích thước $4 \\times 4$.</p><p>Hỏi tổng số tham số độc lập cần ước lượng chỉ riêng cho các ma trận hiệp phương sai của cả 3 lớp là bao nhiêu?</p>',
        answer: 30,
        answerDisplay: '30',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Theo slide Chương 3 (Phân tích phân biệt 11/14): Mỗi ma trận hiệp phương sai đối xứng $p \\times p$ có $\\frac{p(p+1)}{2} = \\frac{4 \\times 5}{2} = 10$ tham số độc lập.</p><p>Với $g = 3$ lớp trong QDA, tổng số tham số hiệp phương sai là $10 \\times 3 = 30$.</p>'
      },
      {
        id: 'orig-q6',
        chapter: 4,
        tag: 'Chương 4 — Đánh giá mô hình',
        type: 'numerical',
        prompt:
          '<p>Một ngân hàng đánh giá mô hình dự đoán vỡ nợ trên $n = 100$ hồ sơ vay vốn với kết quả ma trận nhầm lẫn như sau: Dự đoán đúng nhóm có khả năng trả nợ ($TN = 75$), Dự đoán nhầm người vỡ nợ thành có khả năng trả nợ ($FP = 5$), Dự đoán nhầm người tốt thành vỡ nợ ($FN = 10$), và Dự đoán đúng người vỡ nợ ($TP = 10$). Biết chi phí tổn thất khi duyệt nhầm hồ sơ vỡ nợ ($FP$) là <strong>10.000 EUR</strong>, chi phí cơ hội khi từ chối nhầm khách hàng tốt ($FN$) là <strong>200 EUR</strong>, các dự đoán đúng có chi phí bằng <strong>0</strong>.</p><p>Tính <strong>chi phí trung bình trên mỗi hồ sơ</strong> ($\\text{Costs} = \\frac{1}{n} \\sum C[y^{(i)}, \\hat{y}^{(i)}]$) theo đơn vị EUR.</p>',
        answer: 520,
        answerDisplay: '520',
        tolerance: 0.01,
        hint: 'Nhập giá trị số (đơn vị EUR, nhớ chia cho n = 100).',
        solution:
          '<p>Theo slide Chương 4 (Các độ đo đơn giản cho phân loại 6/9):</p><p>$$\\text{Costs} = \\frac{1}{100}(0 \\times 75 + 10000 \\times 5 + 200 \\times 10 + 0 \\times 10) = \\frac{52000}{100} = 520\\text{ EUR}$$</p><p><em>Ghi chú đối chiếu slide:</em> Đề gốc HUCE giữ đúng số lượng từng ô chi phí ($5$ hồ sơ duyệt nhầm vỡ nợ tốn $10.000$ EUR, $10$ hồ sơ từ chối nhầm khách tốt tốn $200$ EUR) dù cách gọi tên nhãn Pos/Neg có đảo nhẹ so với slide p.74.</p>'
      },
      {
        id: 'orig-q7',
        chapter: 4,
        tag: 'Chương 4 — Đường cong ROC & AUC',
        type: 'numerical',
        prompt:
          '<p>Một mô hình phân loại nhị phân chấm điểm xác suất $\\hat{\\pi}(x)$ cho 5 mẫu kiểm thử (3 mẫu Dương tính <code>Pos</code> và 2 mẫu Âm tính <code>Neg</code>) như sau:</p><ul><li>Mẫu 1 (<code>Pos</code>): <strong>0.90</strong></li><li>Mẫu 2 (<code>Neg</code>): <strong>0.75</strong></li><li>Mẫu 3 (<code>Pos</code>): <strong>0.60</strong></li><li>Mẫu 4 (<code>Pos</code>): <strong>0.45</strong></li><li>Mẫu 5 (<code>Neg</code>): <strong>0.20</strong></li></ul><p>Dựa vào bản chất xếp hạng của AUC: $\\text{AUC} = \\mathbb{P}(\\hat{\\pi}(x^+) > \\hat{\\pi}(x^-))$, hãy tính giá trị AUC của mô hình này. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.6667,
        answerDisplay: '0.6667',
        tolerance: 0.001,
        hint: 'Làm tròn đến 4 chữ số thập phân.',
        solution:
          '<p>Có $n_+ = 3$ mẫu Dương và $n_- = 2$ mẫu Âm $\\Rightarrow 3 \\times 2 = 6$ cặp (Pos, Neg).</p><ol><li>Mẫu 1 (0.90) thắng cả 2 mẫu Neg (0.75, 0.20) $\\to 2$ cặp.</li><li>Mẫu 3 (0.60) chỉ thắng Mẫu 5 (0.20) $\\to 1$ cặp.</li><li>Mẫu 4 (0.45) chỉ thắng Mẫu 5 (0.20) $\\to 1$ cặp.</li></ol><p>Tổng cộng $4/6 \\approx 0.6667$.</p>'
      },
      {
        id: 'orig-q8',
        chapter: 5,
        tag: 'Chương 5 — k-Láng giềng gần nhất',
        type: 'numerical',
        prompt:
          '<p>Cho tập dữ liệu gồm 3 quan sát với 2 đặc trưng: <em>Giới tính</em> (định danh) và <em>Lương</em> (số thực):</p><ul><li>Quan sát 1: (Nam, 2000)</li><li>Quan sát 2: (Nữ, 2500)</li><li>Quan sát 3: (<code>NA</code> - khuyết thiếu, 3000)</li></ul><p>Hãy tính <strong>khoảng cách Gower</strong> $d_{\\text{gower}}(x^{(1)}, x^{(3)})$ giữa Quan sát 1 và Quan sát 3. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 1,
        answerDisplay: '1',
        tolerance: 0.001,
        hint: 'Chú ý hệ số hợp lệ δ = 0 khi có NA.',
        solution:
          '<p>Đặc trưng <em>Giới tính</em> bị khuyết ở quan sát 3 nên $\\delta_1 = 0$. Đặc trưng <em>Lương</em> hợp lệ ($\\delta_2 = 1$) có khoảng biến thiên $\\text{range} = 3000 - 2000 = 1000$.</p><p>$$d_{\\text{gower}}(x^{(1)}, x^{(3)}) = \\frac{0 \\cdot d_1 + 1 \\cdot \\frac{|2000 - 3000|}{1000}}{0 + 1} = \\frac{1000}{1000} = 1$$</p>'
      },
      {
        id: 'orig-q9',
        chapter: 6,
        tag: 'Chương 6 — Cây quyết định CART',
        type: 'numerical',
        prompt:
          '<p>Một cây quyết định đầy đủ $\\mathcal{T}_0$ có $|\\mathcal{T}_0| = 6$ nút lá và tổng rủi ro (SSE) trên tập huấn luyện là <strong>12.5</strong>. Khi thực hiện hậu cắt tỉa chi phí – độ phức tạp (Cost-Complexity Pruning – CCP) với tham số phạt $\\alpha = 1.5$, ta thu được một cây con $\\mathcal{T}_1$ chỉ còn $|\\mathcal{T}_1| = 4$ nút lá và tổng rủi ro huấn luyện tăng lên thành <strong>15.0</strong>.</p><p>Hãy tính giá trị hàm mục tiêu điều hòa $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) = \\mathcal{R}_{emp}(\\mathcal{T}_1) + \\alpha |\\mathcal{T}_1|$ của cây con $\\mathcal{T}_1$.</p>',
        answer: 21,
        answerDisplay: '21',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>Theo công thức CCP trong slide Chương 6:</p><p>$$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) = 15.0 + 1.5 \\times 4 = 21.0$$</p><p>(Lưu ý: Cây gốc có $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_0) = 12.5 + 1.5 \\times 6 = 21.5 > 21.0$, nên việc cắt tỉa thành $\\mathcal{T}_1$ được ưu tiên chọn).</p>'
      },
      {
        id: 'orig-q10',
        chapter: 8,
        tag: 'Chương 8 — Mạng nơ-ron MLP',
        type: 'numerical',
        prompt:
          '<p>Xét một mạng nơ-ron truyền thẳng có đầu vào $x = (2, -1)^\\top$. Tầng ẩn gồm 2 nơ-ron sử dụng hàm kích hoạt <strong>ReLU</strong> $\\sigma(v) = \\max(0, v)$, với ma trận trọng số $W = \\begin{pmatrix} 3 & -2 \\\\ 4 & 1 \\end{pmatrix}$ (cột 1 ứng với nơ-ron ẩn 1, cột 2 ứng với nơ-ron ẩn 2) và vector hệ số chệch $b = (-5, 1)^\\top$. Tầng đầu ra gồm 1 nơ-ron hồi quy (hàm kích hoạt đồng nhất $\\tau(z) = z$) với trọng số $u = (2, -3)^\\top$ và hệ số chệch $c = 4$.</p><p>Hãy tính giá trị đầu ra $f(x)$ của mạng.</p>',
        answer: 4,
        answerDisplay: '4',
        tolerance: 0.01,
        hint: 'Cẩn thận: z_in = W^T x + b (lấy từng cột của W nhân với x).',
        solution:
          '<ol><li>Tổng có trọng số tầng ẩn $z_{\\text{in}} = W^\\top x + b$: $z_{1,\\text{in}} = 3(2) + 4(-1) + (-5) = -3$; $z_{2,\\text{in}} = -2(2) + 1(-1) + 1 = -4$.</li><li>Kích hoạt ReLU: $z_{\\text{out}} = (\\max(0,-3), \\max(0,-4))^\\top = (0, 0)^\\top$.</li><li>Đầu ra: $f(x) = u^\\top z_{\\text{out}} + c = 2(0) + (-3)(0) + 4 = 4$.</li></ol>'
      }
    ]
  },
  {
    id: 'exam-std-1',
    code: 'ĐỀ CHUẨN 01',
    category: 'standard',
    title: 'Đề chuẩn hóa 01 — Toàn diện 8 chương (10 câu điền số)',
    description:
      'Phủ trọn cả 8 chương theo đúng ma trận độ khó HUCE LMS, bổ sung bài toán phương sai Random Forest (Ch.7), Gini CART và Forward Pass MLP.',
    defaultMinutes: 45,
    questions: [
      {
        id: 'std1-q1',
        chapter: 1,
        tag: 'Chương 1 — Mã hóa biến phân loại',
        type: 'numerical',
        prompt:
          '<p>Một bảng dữ liệu bất động sản có 4 đặc trưng số (<em>Diện tích</em>, <em>Số tầng</em>, <em>Mặt tiền</em>, <em>Tuổi nhà</em>) và 2 biến phân loại: <em>Quận</em> (6 giá trị) và <em>Hướng nhà</em> (4 giá trị). Dùng <strong>Dummy encoding</strong> cho cả 2 biến phân loại để huấn luyện Hồi quy tuyến tính có $\\theta_0$.</p><p>Hỏi tổng số đặc trưng đầu vào sau khi mã hóa (không tính cột hằng số 1) là bao nhiêu?</p>',
        answer: 12,
        answerDisplay: '12',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p><em>Quận</em> ($k_1 = 6$) sinh $6 - 1 = 5$ biến giả; <em>Hướng nhà</em> ($k_2 = 4$) sinh $4 - 1 = 3$ biến giả.</p><p>Tổng số đặc trưng $= 4 + 5 + 3 = 12$.</p>'
      },
      {
        id: 'std1-q2',
        chapter: 2,
        tag: 'Chương 2 — Gradient Descent',
        type: 'numerical',
        prompt:
          '<p>Cho hàm rủi ro $\\mathcal{R}_{emp}(\\theta) = 3(\\theta + 1)^2 + 4$. Khởi tạo $\\theta^{[0]} = 2$ và tốc độ học $\\alpha = 0.1$.</p><p>Tính giá trị $\\theta^{[1]}$ sau 1 bước cập nhật Gradient Descent.</p>',
        answer: 0.2,
        answerDisplay: '0.2',
        tolerance: 0.01,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Đạo hàm: $\\frac{d\\mathcal{R}_{emp}}{d\\theta} = 6(\\theta + 1)$. Tại $\\theta^{[0]} = 2$, gradient $= 6(2 + 1) = 18$.</p><p>Cập nhật: $\\theta^{[1]} = 2 - 0.1 \\times 18 = 0.2$.</p>'
      },
      {
        id: 'std1-q3',
        chapter: 2,
        tag: 'Chương 2 — Hồi quy tuyến tính (MSE)',
        type: 'numerical',
        prompt:
          '<p>Cho mô hình hồi quy $f(x) = 2 + 3x$ và 4 điểm kiểm thử: $(0, 3)$, $(1, 4)$, $(2, 10)$, $(3, 10)$.</p><p>Tính sai số bình phương trung bình <strong>MSE</strong> $= \\frac{1}{4}\\sum_{i=1}^4 (y^{(i)} - f(x^{(i)}))^2$. (Chính xác đến 2 chữ số thập phân).</p>',
        answer: 1.75,
        answerDisplay: '1.75',
        tolerance: 0.01,
        hint: 'Chú ý đề hỏi MSE (chia cho m = 4), không phải SSE.',
        solution:
          '<p>Dự đoán $\\hat{y}$: $2, 5, 8, 11$. Phần dư $r_i = y^{(i)} - \\hat{y}^{(i)}$: $1, -1, 2, -1$.</p><p>$\\text{SSE} = 1^2 + (-1)^2 + 2^2 + (-1)^2 = 1 + 1 + 4 + 1 = 7$.</p><p>$\\text{MSE} = \\frac{7}{4} = 1.75$.</p>'
      },
      {
        id: 'std1-q4',
        chapter: 3,
        tag: 'Chương 3 — Naive Bayes (Laplace)',
        type: 'numerical',
        prompt:
          '<p>Trong bài toán phân loại thời tiết, lớp <em>Có chơi</em> có $n_{\\text{Yes}} = 9$ mẫu. Đặc trưng <em>Nhiệt độ</em> có $M = 3$ mức $\\{\\text{Nóng}, \\text{Ấm}, \\text{Lạnh}\\}$, trong đó có $n_{\\text{Yes}, \\text{Lạnh}} = 2$ mẫu thuộc lớp <em>Có chơi</em>. Áp dụng làm mượt Laplace với $\\alpha = 1$.</p><p>Tính $\\hat{p}(\\text{Nhiệt độ} = \\text{Lạnh} \\mid y = \\text{Có chơi})$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.25,
        answerDisplay: '0.25',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>$$\\hat{p} = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j} = \\frac{2 + 1}{9 + 1 \\times 3} = \\frac{3}{12} = 0.25$$</p>'
      },
      {
        id: 'std1-q5',
        chapter: 3,
        tag: 'Chương 3 — LDA vs QDA',
        type: 'numerical',
        prompt:
          '<p>Một bài toán phân loại $g = 4$ lớp trên không gian $p = 5$ chiều. Nếu chuyển từ mô hình <strong>LDA</strong> sang mô hình <strong>QDA</strong>, số lượng tham số độc lập cần ước lượng <em>riêng cho các ma trận hiệp phương sai</em> tăng thêm bao nhiêu tham số?</p>',
        answer: 45,
        answerDisplay: '45',
        tolerance: 0,
        hint: 'Hiệu số giữa tham số hiệp phương sai của QDA và LDA.',
        solution:
          '<p>Một ma trận đối xứng $5 \\times 5$ có $\\frac{5 \\times 6}{2} = 15$ tham số độc lập.</p><p>LDA dùng chung 1 ma trận $\\to 15$ tham số; QDA dùng $g = 4$ ma trận riêng $\\to 4 \\times 15 = 60$ tham số.</p><p>Số tham số tăng thêm: $60 - 15 = 45$.</p>'
      },
      {
        id: 'std1-q6',
        chapter: 4,
        tag: 'Chương 4 — Điểm F1',
        type: 'numerical',
        prompt:
          '<p>Một mô hình phát hiện gian lận giao dịch cho kết quả trên tập kiểm thử: $TP = 30$, $FP = 10$, $FN = 20$, $TN = 940$.</p><p>Hãy tính điểm <strong>$F_1$-score</strong> của mô hình. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.6667,
        answerDisplay: '0.6667',
        tolerance: 0.001,
        hint: 'F1 = 2·PPV·TPR / (PPV + TPR) = 2·TP / (2·TP + FP + FN).',
        solution:
          '<p>$\\text{PPV} = \\frac{30}{30+10} = 0.75$; $\\text{TPR} = \\frac{30}{30+20} = 0.60$.</p><p>$$F_1 = \\frac{2 \\times 0.75 \\times 0.60}{0.75 + 0.60} = \\frac{0.90}{1.35} = \\frac{2}{3} \\approx 0.6667$$</p>'
      },
      {
        id: 'std1-q7',
        chapter: 4,
        tag: 'Chương 4 — Đường cong ROC & AUC',
        type: 'numerical',
        prompt:
          '<p>Cho 6 mẫu kiểm thử (3 <code>Pos</code>, 3 <code>Neg</code>) với xác suất dự đoán $\\hat{\\pi}(x)$: <code>Pos</code>: $0.95, 0.70, 0.40$; <code>Neg</code>: $0.80, 0.50, 0.20$.</p><p>Tính giá trị <strong>AUC</strong> của mô hình. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.6667,
        answerDisplay: '0.6667',
        tolerance: 0.001,
        hint: 'Tổng số cặp là n+ × n- = 9.',
        solution:
          '<p>Tổng $3 \\times 3 = 9$ cặp (Pos, Neg):</p><ol><li>$0.95$ thắng cả 3 mẫu Neg ($0.80, 0.50, 0.20$) $\\to 3$.</li><li>$0.70$ thắng 2 mẫu Neg ($0.50, 0.20$) $\\to 2$.</li><li>$0.40$ thắng 1 mẫu Neg ($0.20$) $\\to 1$.</li></ol><p>Tổng $6/9 = 0.6667$.</p>'
      },
      {
        id: 'std1-q8',
        chapter: 5,
        tag: 'Chương 5 — Khoảng cách Gower',
        type: 'numerical',
        prompt:
          '<p>Cho 3 quan sát với 2 đặc trưng <em>Hạng vé</em> (định danh) và <em>Tuổi</em> (số nguyên):</p><ul><li>$x^{(1)} = (A, 20)$</li><li>$x^{(2)} = (B, 30)$</li><li>$x^{(3)} = (A, 60)$</li></ul><p>Tính khoảng cách Gower $d_{\\text{gower}}(x^{(1)}, x^{(2)})$ giữa $x^{(1)}$ và $x^{(2)}$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.625,
        answerDisplay: '0.625',
        tolerance: 0.001,
        hint: 'Tính range của Tuổi trên cả 3 quan sát (60 - 20 = 40).',
        solution:
          '<p>Không có giá trị khuyết nên $\\delta_1 = \\delta_2 = 1$. Miền biến thiên Tuổi trên toàn tập: $\\text{range} = 60 - 20 = 40$.</p><p>Hạng vé khác nhau ($A \\neq B$) $\\Rightarrow d_1 = 1$. Tuổi: $d_2 = \\frac{|20 - 30|}{40} = 0.25$.</p><p>$$d_{\\text{gower}}(x^{(1)}, x^{(2)}) = \\frac{1 \\cdot 1 + 1 \\cdot 0.25}{1 + 1} = 0.625$$</p>'
      },
      {
        id: 'std1-q9',
        chapter: 7,
        tag: 'Chương 7 — Phương sai Random Forest',
        type: 'numerical',
        prompt:
          '<p>Một mô hình Random Forest gồm $M = 20$ cây quyết định, mỗi cây có phương sai dự đoán $\\sigma^2 = 5$ và hệ số tương quan từng cặp giữa các cây là $\\rho = 0.2$.</p><p>Tính phương sai dự đoán $\\text{Var}(\\hat{f})$ của cả rừng. (Chính xác đến 2 chữ số thập phân).</p>',
        answer: 1.2,
        answerDisplay: '1.2',
        tolerance: 0.01,
        hint: 'Var(f̂) = ρσ² + ((1 - ρ)/M)σ².',
        solution:
          '<p>Áp dụng công thức phương sai Ensemble (Slide Chương 7, trang 11):</p><p>$$\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1 - \\rho}{M}\\sigma^2 = 0.2 \\times 5 + \\frac{0.8}{20} \\times 5 = 1.0 + 0.2 = 1.2$$</p>'
      },
      {
        id: 'std1-q10',
        chapter: 8,
        tag: 'Chương 8 — Mạng nơ-ron MLP',
        type: 'numerical',
        prompt:
          '<p>Cho mạng MLP 1 tầng ẩn gồm 2 nơ-ron ReLU, đầu vào $x = (1, 3)^\\top$, ma trận trọng số $W = \\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$ (cột 1 ứng nơ-ron ẩn 1, cột 2 ứng nơ-ron ẩn 2), bias $b = (3, -2)^\\top$. Tầng ra hồi quy (Identity) có $u = (4, -1)^\\top$, $c = 2$.</p><p>Tính giá trị đầu ra $f(x)$ của mạng.</p>',
        answer: 7,
        answerDisplay: '7',
        tolerance: 0.01,
        hint: 'Tính z_in = W^T x + b, áp dụng ReLU rồi tính u^T z_out + c.',
        solution:
          '<ol><li>$z_{1,\\text{in}} = 2(1) + (-1)(3) + 3 = 2$; $z_{2,\\text{in}} = (-1)(1) + 2(3) - 2 = 3$.</li><li>ReLU: $z_{\\text{out}} = (2, 3)^\\top$.</li><li>Đầu ra: $f(x) = 4(2) + (-1)(3) + 2 = 8 - 3 + 2 = 7$.</li></ol>'
      }
    ]
  },
  {
    id: 'exam-std-2',
    code: 'ĐỀ CHUẨN 02',
    category: 'standard',
    title: 'Đề chuẩn hóa 02 — Chuyên sâu Công thức & Trường hợp biên',
    description:
      'Tập trung các công thức hay bị nhầm: R² kiểm thử âm, Odds/Logit, Brier Score đa lớp vs nhị phân, Gini CART, k-NN trọng số khoảng cách và đếm tham số MLP.',
    defaultMinutes: 45,
    questions: [
      {
        id: 'std2-q1',
        chapter: 1,
        tag: 'Chương 1 — One-hot vs Dummy',
        type: 'numerical',
        prompt:
          '<p>Một tập dữ liệu gồm 3 biến số và 1 biến phân loại <em>Mùa</em> có 4 giá trị. Nếu dùng <strong>One-hot encoding</strong> cho biến <em>Mùa</em> (ví dụ cho mô hình Cây quyết định hoặc mạng nơ-ron không cần loại đa cộng tuyến), tổng số đặc trưng đầu vào sau mã hóa là bao nhiêu?</p>',
        answer: 7,
        answerDisplay: '7',
        tolerance: 0,
        hint: 'One-hot sinh đủ k biến (không trừ 1).',
        solution:
          '<p>One-hot encoding cho biến phân loại $k = 4$ mức sinh đúng $\\tilde{k} = 4$ biến nhị phân. Cộng với 3 biến số: $3 + 4 = 7$.</p>'
      },
      {
        id: 'std2-q2',
        chapter: 2,
        tag: 'Chương 2 — Hồi quy đa thức & Hiện tượng Runge',
        type: 'numerical',
        prompt:
          '<p>Theo điều kiện ổn định tránh hiện tượng Runge trong slide Chương 2, khi nội suy $m = 36$ điểm cách đều bằng hồi quy đa thức đơn biến bậc $d$, điều kiện ổn định là $d < 2\\sqrt{m}$. Hỏi bậc đa thức nguyên lớn nhất $d$ thỏa mãn điều kiện ổn định này là bao nhiêu?</p>',
        answer: 11,
        answerDisplay: '11',
        tolerance: 0,
        hint: 'Chú ý dấu nhỏ hơn ngặt (<).',
        solution:
          '<p>Ta có $2\\sqrt{36} = 2 \\times 6 = 12$. Vì điều kiện là $d < 12$ (nhỏ hơn ngặt), bậc nguyên lớn nhất thỏa mãn là $d = 11$.</p>'
      },
      {
        id: 'std2-q3',
        chapter: 3,
        tag: 'Chương 3 — Hồi quy Logistic (Odds)',
        type: 'numerical',
        prompt:
          '<p>Một mô hình Hồi quy Logistic dự đoán xác suất vỡ nợ cho một khách hàng là $\\hat{\\pi}(x) = 0.8$.</p><p>Hỏi tỷ lệ chênh (<strong>odds</strong> $= \\frac{\\hat{\\pi}(x)}{1 - \\hat{\\pi}(x)}$) của khách hàng này bằng bao nhiêu?</p>',
        answer: 4,
        answerDisplay: '4',
        tolerance: 0.01,
        hint: 'Tính tỷ số π / (1 - π).',
        solution:
          '<p>$$\\text{odds} = \\frac{0.8}{1 - 0.8} = \\frac{0.8}{0.2} = 4$$</p>'
      },
      {
        id: 'std2-q4',
        chapter: 4,
        tag: 'Chương 4 — Hệ số xác định R² trên tập Test',
        type: 'numerical',
        prompt:
          '<p>Trên tập kiểm thử gồm 3 điểm có giá trị thực $y = (2, 4, 6)$ (trung bình $\\bar{y} = 4$), một mô hình bị overfitting dự đoán $\\hat{y} = (5, 4, 3)$.</p><p>Tính hệ số xác định <strong>$R^2$</strong> trên tập kiểm thử này. (Nhập kết quả số thực, lưu ý $R^2$ có thể âm).</p>',
        answer: -1.25,
        answerDisplay: '-1.25',
        tolerance: 0.01,
        hint: 'R² = 1 - SSE_model / SSE_baseline.',
        solution:
          '<p>$\\text{SSE}_{\\text{mô hình}} = (2-5)^2 + (4-4)^2 + (6-3)^2 = 9 + 0 + 9 = 18$.</p><p>$\\text{SSE}_{\\text{hằng số}} = (2-4)^2 + (4-4)^2 + (6-4)^2 = 4 + 0 + 4 = 8$.</p><p>$R^2 = 1 - \\frac{18}{8} = 1 - 2.25 = -1.25$.</p>'
      },
      {
        id: 'std2-q5',
        chapter: 4,
        tag: 'Chương 4 — Điểm Brier (Nhị phân)',
        type: 'numerical',
        prompt:
          '<p>Xét 4 mẫu kiểm thử phân loại nhị phân với nhãn thực $y = (1, 0, 1, 0)$ và xác suất dự đoán lớp dương tương ứng $\\hat{\\pi} = (0.8, 0.2, 0.6, 0.4)$.</p><p>Tính điểm Brier nhị phân $\\rho_{\\text{BS}} = \\frac{1}{m}\\sum_{i=1}^m (\\hat{\\pi}^{(i)} - y^{(i)})^2$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.1,
        answerDisplay: '0.1',
        tolerance: 0.001,
        hint: 'Tính trung bình bình phương hiệu (π̂ - y).',
        solution:
          '<p>Các sai số bình phương: $(0.8-1)^2 = 0.04$, $(0.2-0)^2 = 0.04$, $(0.6-1)^2 = 0.16$, $(0.4-0)^2 = 0.16$.</p><p>$\\rho_{\\text{BS}} = \\frac{0.04 + 0.04 + 0.16 + 0.16}{4} = \\frac{0.40}{4} = 0.1$.</p>'
      },
      {
        id: 'std2-q6',
        chapter: 5,
        tag: 'Chương 5 — k-NN Hồi quy có trọng số',
        type: 'numerical',
        prompt:
          '<p>Với $k = 2$, điểm cần dự đoán $x$ có 2 láng giềng gần nhất: điểm 1 có khoảng cách $d_1 = 2$ và nhãn $y^{(1)} = 10$; điểm 2 có khoảng cách $d_2 = 4$ và nhãn $y^{(2)} = 16$. Sử dụng hồi quy k-NN có trọng số nghịch đảo khoảng cách $w^{(i)} = \\frac{1}{d_i}$.</p><p>Tính giá trị dự đoán $\\hat{f}(x)$.</p>',
        answer: 12,
        answerDisplay: '12',
        tolerance: 0.01,
        hint: 'f̂(x) = (w1·y1 + w2·y2) / (w1 + w2).',
        solution:
          '<p>$w^{(1)} = 1/2 = 0.5$; $w^{(2)} = 1/4 = 0.25$; tổng trọng số $= 0.75$.</p><p>$$\\hat{f}(x) = \\frac{0.5 \\times 10 + 0.25 \\times 16}{0.75} = \\frac{5 + 4}{0.75} = 12$$</p>'
      },
      {
        id: 'std2-q7',
        chapter: 6,
        tag: 'Chương 6 — Độ vẩn đục Gini sau phép chia',
        type: 'numerical',
        prompt:
          '<p>Tại nút cha $\\mathcal{N}$ gồm 10 mẫu nhị phân, một phép chia tách thành nút trái $\\mathcal{N}_1$ gồm 4 mẫu (3 Dương, 1 Âm) và nút phải $\\mathcal{N}_2$ gồm 6 mẫu (3 Dương, 3 Âm).</p><p>Tính độ vẩn đục Gini trung bình có trọng số $\\bar{I}_G = \\frac{|\\mathcal{N}_1|}{|\\mathcal{N}|} I_G(\\mathcal{N}_1) + \\frac{|\\mathcal{N}_2|}{|\\mathcal{N}|} I_G(\\mathcal{N}_2)$ của phép chia này. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.45,
        answerDisplay: '0.45',
        tolerance: 0.001,
        hint: 'Nhị phân: Gini = 1 - p² - (1-p)² = 2p(1-p).',
        solution:
          '<p>Nút trái $\\mathcal{N}_1$: $\\hat{\\pi}_1 = 3/4 = 0.75 \\Rightarrow I_G(\\mathcal{N}_1) = 2(0.75)(0.25) = 0.375$.</p><p>Nút phải $\\mathcal{N}_2$: $\\hat{\\pi}_1 = 3/6 = 0.5 \\Rightarrow I_G(\\mathcal{N}_2) = 2(0.5)(0.5) = 0.5$.</p><p>Trung bình trọng số: $\\bar{I}_G = \\frac{4}{10}(0.375) + \\frac{6}{10}(0.5) = 0.15 + 0.30 = 0.45$.</p>'
      },
      {
        id: 'std2-q8',
        chapter: 6,
        tag: 'Chương 6 — Biến phân loại trong CART',
        type: 'numerical',
        prompt:
          '<p>Một đặc trưng phân loại có $m = 5$ mức giá trị rời rạc. Nếu không dùng lối tắt sắp xếp mà duyệt vét cạn tất cả các cách phân hoạch nhị phân thành 2 nhóm khác rỗng (không phân biệt thứ tự trái/phải), CART cần kiểm tra bao nhiêu phép phân chia?</p>',
        answer: 15,
        answerDisplay: '15',
        tolerance: 0,
        hint: 'Công thức slide Ch.6: 2^(m-1) - 1.',
        solution:
          '<p>Theo slide Chương 6 (Khía cạnh tính toán khi tìm điểm phân chia): Số cách chia một biến phân loại $m$ mức là $2^{m-1} - 1 = 2^4 - 1 = 15$ phép chia.</p>'
      },
      {
        id: 'std2-q9',
        chapter: 7,
        tag: 'Chương 7 — Permutation Feature Importance',
        type: 'numerical',
        prompt:
          '<p>Một mô hình Random Forest có sai số OOB ban đầu (MSE) là $\\widehat{\\text{GE}}_{\\text{OOB}} = 2.45$. Khi hoán vị ngẫu nhiên đặc trưng $x_3$ trên dữ liệu OOB (không huấn luyện lại rừng), sai số OOB tăng lên thành $\\widehat{\\text{GE}}_{\\text{OOB}, 3} = 6.10$.</p><p>Tính giá trị độ quan trọng hoán vị $\\widehat{\\text{FI}}_3$ của đặc trưng $x_3$. (Chính xác đến 2 chữ số thập phân).</p>',
        answer: 3.65,
        answerDisplay: '3.65',
        tolerance: 0.01,
        hint: 'FI_j = GE_OOB,j - GE_OOB.',
        solution:
          '<p>Theo slide Chương 7 (Tầm quan trọng của đặc trưng): $\\widehat{\\text{FI}}_3 = \\widehat{\\text{GE}}_{\\text{OOB}, 3} - \\widehat{\\text{GE}}_{\\text{OOB}} = 6.10 - 2.45 = 3.65$.</p>'
      },
      {
        id: 'std2-q10',
        chapter: 8,
        tag: 'Chương 8 — Đếm số tham số MLP',
        type: 'numerical',
        prompt:
          '<p>Một mạng nơ-ron MLP có 1 tầng ẩn dùng cho bài toán phân loại 3 lớp: đầu vào có $p = 6$ đặc trưng, tầng ẩn gồm $m = 5$ nơ-ron, tầng đầu ra gồm $g = 3$ nơ-ron (Softmax). Mỗi nơ-ron ở tầng ẩn và tầng đầu ra đều có 1 hệ số chệch (bias).</p><p>Hỏi tổng số tham số cần học (trọng số + bias) của mạng MLP này là bao nhiêu?</p>',
        answer: 53,
        answerDisplay: '53',
        tolerance: 0,
        hint: '(p·m + m) + (m·g + g).',
        solution:
          '<p>Tầng ẩn ($6 \\to 5$): $6 \\times 5 + 5 = 35$ tham số.</p><p>Tầng đầu ra ($5 \\to 3$): $5 \\times 3 + 3 = 18$ tham số.</p><p>Tổng cộng: $35 + 18 = 53$ tham số.</p>'
      }
    ]
  },
  {
    id: 'exam-std-3',
    code: 'ĐỀ CHUẨN 03',
    category: 'standard',
    title: 'Đề chuẩn hóa 03 — Hỗn hợp (7 câu Điền số + 3 câu Bẫy Lý thuyết)',
    description:
      'Kết hợp 7 câu tính tay cốt lõi cùng 3 câu trắc nghiệm đánh thẳng vào các bẫy lý thuyết kinh điển trong slide HUCE.',
    defaultMinutes: 45,
    questions: [
      {
        id: 'std3-q1',
        chapter: 2,
        tag: 'Chương 2 — Hàm mất mát L1 vs L2',
        type: 'numerical',
        prompt:
          '<p>Cho mô hình hồi quy $f(x) = 1 + x$ và 3 điểm dữ liệu $(1, 2)$, $(2, 4)$, $(3, 10)$. Điểm thứ 3 là một outlier nặng.</p><p>Tính tổng rủi ro thực nghiệm theo <strong>hàm mất mát L1</strong> $\\mathcal{R}_{emp}^{L1} = \\sum_{i=1}^3 |y^{(i)} - f(x^{(i)})|$.</p>',
        answer: 7,
        answerDisplay: '7',
        tolerance: 0.01,
        hint: 'Tính tổng trị tuyệt đối các phần dư (KHÔNG bình phương, KHÔNG chia 3).',
        solution:
          '<p>Dự đoán $\\hat{y}$: $2, 3, 4$. Các sai số tuyệt đối: $|2-2|=0$, $|4-3|=1$, $|10-4|=6$.</p><p>Tổng mất mát L1 $= 0 + 1 + 6 = 7$ (so với L2 là $0 + 1 + 36 = 37$, minh họa L1 bền vững hơn trước outlier).</p>'
      },
      {
        id: 'std3-q2',
        chapter: 3,
        tag: 'Chương 3 — Bẫy Lý thuyết (Tiếp cận Sinh vs Phân biệt)',
        type: 'mcq',
        prompt:
          '<p>Nhận định nào sau đây là <strong>ĐÚNG</strong> theo slide Chương 3 về phân loại nhóm phương pháp Sinh (Generative) và Phân biệt (Discriminant)?</p>',
        options: [
          'LDA và QDA thuộc tiếp cận Phân biệt vì tên gọi có chữ Discriminant Analysis.',
          'LDA, QDA và Naive Bayes đều thuộc tiếp cận Sinh; Hồi quy Logistic thuộc tiếp cận Phân biệt.',
          'Hồi quy Logistic thuộc tiếp cận Sinh vì đầu ra của nó là xác suất hậu nghiệm π(x).',
          'Naive Bayes thuộc tiếp cận Phân biệt vì tối ưu trực tiếp Log-loss bằng Gradient Descent.'
        ],
        answerIndex: 1,
        solution:
          '<p>Theo slide Chương 3: Dù tên gọi có chữ "Discriminant", cả <strong>LDA</strong> và <strong>QDA</strong> đều mô hình hóa $p(x \\mid y=k)$ và $\\pi_k$ rồi dùng định lý Bayes nên là <strong>mô hình Sinh</strong> (cùng với Naive Bayes). Hồi quy Logistic học trực tiếp $\\pi(x)$ qua ERM nên là mô hình Phân biệt.</p>'
      },
      {
        id: 'std3-q3',
        chapter: 3,
        tag: 'Chương 3 — Naive Bayes (Laplace α = 2)',
        type: 'numerical',
        prompt:
          '<p>Trong phân loại văn bản, lớp <em>Thể thao</em> có $n_k = 12$ tài liệu. Đặc trưng nhị phân $X_{\\text{bóng}}$ nhận $M = 2$ giá trị $\\{0, 1\\}$, có $n_{k,1} = 6$ tài liệu chứa từ "bóng". Áp dụng làm mượt Laplace với <strong>$\\alpha = 2$</strong>.</p><p>Tính $\\hat{p}(X_{\\text{bóng}} = 1 \\mid y = \\text{Thể thao})$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.5,
        answerDisplay: '0.5',
        tolerance: 0.001,
        hint: 'Chú ý α = 2 chứ không phải 1.',
        solution:
          '<p>$$\\hat{p} = \\frac{6 + 2}{12 + 2 \\times 2} = \\frac{8}{16} = 0.5$$</p>'
      },
      {
        id: 'std3-q4',
        chapter: 4,
        tag: 'Chương 4 — Chi phí bất đối xứng (Costs)',
        type: 'numerical',
        prompt:
          '<p>Một hệ thống sàng lọc bệnh trên $n = 200$ bệnh nhân thu được: $TP = 18$, $FN = 2$, $FP = 10$, $TN = 170$. Biết chi phí bỏ sót ca bệnh ($FN$) là <strong>5.000 USD</strong>, chi phí xét nghiệm lại do báo nhầm ($FP$) là <strong>100 USD</strong>, đoán đúng tốn <strong>0 USD</strong>.</p><p>Tính chi phí trung bình trên mỗi bệnh nhân (USD).</p>',
        answer: 55,
        answerDisplay: '55',
        tolerance: 0.01,
        hint: 'Tổng chi phí chia cho n = 200.',
        solution:
          '<p>Tổng chi phí $= 2 \\times 5000 + 10 \\times 100 = 10000 + 1000 = 11000$ USD.</p><p>Chi phí trung bình: $\\text{Costs} = \\frac{11000}{200} = 55$ USD.</p>'
      },
      {
        id: 'std3-q5',
        chapter: 4,
        tag: 'Chương 4 — Bẫy Lý thuyết (ROC vs Precision-Recall)',
        type: 'mcq',
        prompt:
          '<p>Khi đánh giá mô hình trên tập kiểm thử <strong>mất cân bằng rất nặng</strong> ($n_+ = 110$ Dương với $TP = 100, FN = 10$; $n_- = 10.000$ Âm), tại sao slide Chương 4 khuyến nghị theo dõi thêm đường cong <strong>Precision-Recall (PR)</strong> thay vì chỉ nhìn ROC?</p>',
        options: [
          'Vì đường cong ROC bị thay đổi khi tỷ lệ lớp trên tập test thay đổi.',
          'Vì FPR chia cho tổng số mẫu Âm rất lớn nên ít biến động khi FP tăng mạnh, trong khi Precision (PPV) phản ánh ngay sự sụt giảm chất lượng dự đoán.',
          'Vì AUC của đường cong ROC không tính được nếu số lượng mẫu Dương nhỏ hơn 5% tổng mẫu.',
          'Vì đường cong PR tính cả True Negative (TN) nên toàn diện hơn ROC.'
        ],
        answerIndex: 1,
        solution:
          '<p>Slide Chương 4 (trang 123): Khi $n_- = 10.000$, tăng FP từ $10$ lên $100$ chỉ đổi FPR từ $0.001$ lên $0.01$ (nhìn trên ROC gần như không đổi), nhưng Precision sụt từ $91\\%$ xuống $50\\%$. Lưu ý: ROC bất biến theo tỷ lệ lớp test, còn PR KHÔNG tính TN.</p>'
      },
      {
        id: 'std3-q6',
        chapter: 5,
        tag: 'Chương 5 — Khoảng cách Minkowski (Manhattan)',
        type: 'numerical',
        prompt:
          '<p>Cho hai vector đặc trưng $x = (2, -3, 5)^\\top$ và $\\tilde{x} = (-1, 1, 2)^\\top$.</p><p>Tính khoảng cách <strong>Manhattan</strong> ($L_1$, Minkowski với $q = 1$) giữa $x$ và $\\tilde{x}$.</p>',
        answer: 10,
        answerDisplay: '10',
        tolerance: 0,
        hint: 'Tổng các trị tuyệt đối hiệu từng tọa độ.',
        solution:
          '<p>$$d_{\\text{Manhattan}} = |2 - (-1)| + |-3 - 1| + |5 - 2| = 3 + 4 + 3 = 10$$</p>'
      },
      {
        id: 'std3-q7',
        chapter: 6,
        tag: 'Chương 6 — Cắt tỉa CCP (Ngưỡng α tới hạn)',
        type: 'numerical',
        prompt:
          '<p>Cây đầy đủ $\\mathcal{T}_0$ có $|\\mathcal{T}_0| = 5$ lá và $\\mathcal{R}_{emp}(\\mathcal{T}_0) = 10$. Cây con $\\mathcal{T}_1$ có $|\\mathcal{T}_1| = 2$ lá và $\\mathcal{R}_{emp}(\\mathcal{T}_1) = 19$.</p><p>Hỏi giá trị ngưỡng phạt $\\alpha$ bằng bao nhiêu thì hai cây có cùng giá trị hàm mục tiêu điều hòa $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_0) = \\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1)$?</p>',
        answer: 3,
        answerDisplay: '3',
        tolerance: 0.01,
        hint: 'Giải phương trình 10 + 5α = 19 + 2α.',
        solution:
          '<p>$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_0) = \\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) \\iff 10 + 5\\alpha = 19 + 2\\alpha \\iff 3\\alpha = 9 \\iff \\alpha = 3$.</p>'
      },
      {
        id: 'std3-q8',
        chapter: 7,
        tag: 'Chương 7 — Bẫy Lý thuyết (Random Forest)',
        type: 'mcq',
        prompt:
          '<p>Phát biểu nào sau đây là <strong>SAI</strong> về thuật toán Random Forest (theo slide Chương 7)?</p>',
        options: [
          'Tăng số lượng cây M (ntrees) nói chung giúp giảm phương sai dự đoán mà không làm tăng nguy cơ quá khớp.',
          'Ước lượng sai số ngoài túi (OOB error) không bị thiên lệch lạc quan vì mỗi quan sát chỉ được dự đoán bởi các cây không huấn luyện trên nó.',
          'Vì kết hợp trung bình hàng trăm cây quyết định nên Random Forest có khả năng ngoại suy tốt hơn hẳn CART ngoài miền dữ liệu huấn luyện.',
          'Cả Permutation Feature Importance và Impurity Feature Importance đều có xu hướng thiên vị các đặc trưng có nhiều mức giá trị hơn.'
        ],
        answerIndex: 2,
        solution:
          '<p>Random Forest vẫn <strong>KHÔNG ngoại suy được</strong> ngoài miền giá trị của tập huấn luyện vì trung bình của các hàm bậc thang hằng từng đoạn luôn nằm trong đoạn $[\\min y_{\\text{train}}, \\max y_{\\text{train}}]$.</p>'
      },
      {
        id: 'std3-q9',
        chapter: 7,
        tag: 'Chương 7 — Độ gần gũi (Proximity)',
        type: 'numerical',
        prompt:
          '<p>Trong một Random Forest gồm $M = 8$ cây, khi truyền toàn bộ dữ liệu qua rừng, hai quan sát $x^{(1)}$ và $x^{(4)}$ cùng rơi vào một nút lá ở đúng 5 cây.</p><p>Tính giá trị độ gần gũi $\\text{prox}(x^{(1)}, x^{(4)})$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.625,
        answerDisplay: '0.625',
        tolerance: 0.001,
        hint: 'Tỷ lệ số cây mà hai quan sát rơi vào cùng nút lá.',
        solution:
          '<p>$$\\text{prox}(x^{(1)}, x^{(4)}) = \\frac{5}{8} = 0.625$$</p>'
      },
      {
        id: 'std3-q10',
        chapter: 8,
        tag: 'Chương 8 — Mạng nơ-ron MLP (ReLU)',
        type: 'numerical',
        prompt:
          '<p>Mạng MLP nhận $x = (-1, 2)^\\top$. Tầng ẩn 2 nơ-ron ReLU có $W = \\begin{pmatrix} -2 & 1 \\\\ 3 & -2 \\end{pmatrix}$ (cột 1 ứng nơ-ron 1, cột 2 ứng nơ-ron 2), $b = (-3, 4)^\\top$. Tầng ra hồi quy (Identity) có $u = (1.5, 2)^\\top$, $c = -1$.</p><p>Tính giá trị đầu ra $f(x)$.</p>',
        answer: 6.5,
        answerDisplay: '6.5',
        tolerance: 0.01,
        hint: 'Tính z_in = W^T x + b trước khi qua ReLU.',
        solution:
          '<ol><li>$z_{1,\\text{in}} = (-2)(-1) + 3(2) - 3 = 2 + 6 - 3 = 5$; $z_{2,\\text{in}} = 1(-1) + (-2)(2) + 4 = -1 - 4 + 4 = -1$.</li><li>ReLU: $z_{\\text{out}} = (\\max(0,5), \\max(0,-1))^\\top = (5, 0)^\\top$.</li><li>Đầu ra: $f(x) = 1.5(5) + 2(0) - 1 = 7.5 - 1 = 6.5$.</li></ol>'
      }
    ]
  },
  {
    id: 'exam-std-4',
    code: 'ĐỀ CHUẨN 04',
    category: 'standard',
    title: 'Đề chuẩn hóa 04 — Tổng duyệt tốc độ cao (10 câu điền số)',
    description:
      'Đề thực chiến trước giờ thi: 10 câu điền số mới hoàn toàn phủ đủ 8 chương, rèn phản xạ tính nhanh & tránh mọi lỗi làm tròn.',
    defaultMinutes: 45,
    questions: [
      {
        id: 'std4-q1',
        chapter: 1,
        tag: 'Chương 1 — Dummy Encoding',
        type: 'numerical',
        prompt:
          '<p>Một tập dữ liệu khách hàng có 5 đặc trưng số và 2 đặc trưng phân loại: <em>Nghề nghiệp</em> (7 nhóm) và <em>Tình trạng hôn nhân</em> (3 nhóm). Dùng <strong>Dummy encoding</strong> cho cả hai đặc trưng phân loại.</p><p>Tổng số đặc trưng đầu vào (không tính cột hằng số 1) sau khi mã hóa là bao nhiêu?</p>',
        answer: 13,
        answerDisplay: '13',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p><em>Nghề nghiệp</em>: $7 - 1 = 6$; <em>Hôn nhân</em>: $3 - 1 = 2$. Tổng đặc trưng $= 5 + 6 + 2 = 13$.</p>'
      },
      {
        id: 'std4-q2',
        chapter: 2,
        tag: 'Chương 2 — Gradient Descent (2 bước)',
        type: 'numerical',
        prompt:
          '<p>Xét $\\mathcal{R}_{emp}(\\theta) = (\\theta - 4)^2 + 1$ với $\\theta^{[0]} = 0$ và tốc độ học $\\alpha = 0.25$.</p><p>Tính giá trị $\\theta^{[2]}$ sau <strong>2 bước</strong> cập nhật Gradient Descent.</p>',
        answer: 3,
        answerDisplay: '3',
        tolerance: 0.01,
        hint: 'Thực hiện cập nhật θ[0] → θ[1] → θ[2].',
        solution:
          '<p>Đạo hàm $\\mathcal{R}\'(\\theta) = 2(\\theta - 4)$.</p><p>Bước 1: $\\theta^{[1]} = 0 - 0.25 \\cdot 2(0 - 4) = 0 + 2 = 2$.</p><p>Bước 2: $\\theta^{[2]} = 2 - 0.25 \\cdot 2(2 - 4) = 2 + 1 = 3$.</p>'
      },
      {
        id: 'std4-q3',
        chapter: 3,
        tag: 'Chương 3 — Naive Bayes (Laplace)',
        type: 'numerical',
        prompt:
          '<p>Lớp <em>Ham</em> có $n_{\\text{Ham}} = 14$ email. Đặc trưng $X_{\\text{attach}}$ có $M = 4$ mức giá trị, trong đó có $n_{\\text{Ham}, 2} = 3$ email ở mức 2. Áp dụng làm mượt Laplace với $\\alpha = 1$.</p><p>Tính $\\hat{p}(X_{\\text{attach}} = 2 \\mid y = \\text{Ham})$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.2222,
        answerDisplay: '0.2222',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>$$\\hat{p} = \\frac{3 + 1}{14 + 1 \\times 4} = \\frac{4}{18} = \\frac{2}{9} \\approx 0.2222$$</p>'
      },
      {
        id: 'std4-q4',
        chapter: 3,
        tag: 'Chương 3 — Tham số QDA',
        type: 'numerical',
        prompt:
          '<p>Bài toán phân loại gồm $g = 4$ lớp trên không gian $p = 3$ chiều. Với mô hình <strong>QDA</strong>, hỏi tổng số tham số độc lập chỉ riêng cho các ma trận hiệp phương sai $\\hat{\\Sigma}_k$ của cả 4 lớp là bao nhiêu?</p>',
        answer: 24,
        answerDisplay: '24',
        tolerance: 0,
        hint: 'g · p(p+1)/2.',
        solution:
          '<p>Mỗi ma trận $3 \\times 3$ đối xứng có $\\frac{3 \\times 4}{2} = 6$ tham số độc lập $\\Rightarrow 4 \\times 6 = 24$ tham số.</p>'
      },
      {
        id: 'std4-q5',
        chapter: 4,
        tag: 'Chương 4 — Đường cong ROC & AUC',
        type: 'numerical',
        prompt:
          '<p>Một bộ phân loại gán xác suất cho 5 mẫu kiểm thử (2 <code>Pos</code>, 3 <code>Neg</code>): <code>Pos</code>: $0.85, 0.55$; <code>Neg</code>: $0.70, 0.40, 0.15$.</p><p>Tính giá trị <strong>AUC</strong>. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.8333,
        answerDisplay: '0.8333',
        tolerance: 0.001,
        hint: 'Tổng số cặp là 2 × 3 = 6.',
        solution:
          '<p>Tổng $2 \\times 3 = 6$ cặp: $0.85$ thắng cả 3 mẫu Neg ($3$ cặp); $0.55$ thắng $0.40$ và $0.15$ ($2$ cặp).</p><p>$\\text{AUC} = \\frac{5}{6} \\approx 0.8333$.</p>'
      },
      {
        id: 'std4-q6',
        chapter: 4,
        tag: 'Chương 4 — Multi-class AUC (Số cặp)',
        type: 'numerical',
        prompt:
          '<p>Theo định nghĩa Multi-class AUC của Hand &amp; Till (2001) trong slide Chương 4: $\\text{AUC}_{\\text{MC}} = \\frac{1}{g(g-1)} \\sum_{k \\neq \\ell} \\text{AUC}(k \\mid \\ell)$. Với bài toán phân loại $g = 5$ lớp, cần tính bao nhiêu giá trị $\\text{AUC}(k \\mid \\ell)$ có thứ tự?</p>',
        answer: 20,
        answerDisplay: '20',
        tolerance: 0,
        hint: 'Vì AUC(k|l) ≠ AUC(l|k) nên tính g(g-1) cặp có thứ tự.',
        solution:
          '<p>Với $g = 5$ lớp, số cặp có thứ tự $(k, \\ell)$ với $k \\neq \\ell$ là $g(g - 1) = 5 \\times 4 = 20$.</p>'
      },
      {
        id: 'std4-q7',
        chapter: 5,
        tag: 'Chương 5 — Khoảng cách Gower có NA',
        type: 'numerical',
        prompt:
          '<p>Cho 3 quan sát với 2 đặc trưng <em>Khu vực</em> (định danh) và <em>Diện tích</em> (số thực):</p><ul><li>$x^{(1)} = (\\text{Bắc}, 50)$</li><li>$x^{(2)} = (\\text{Nam}, 150)$</li><li>$x^{(3)} = (\\text{NA}, 90)$</li></ul><p>Tính khoảng cách Gower $d_{\\text{gower}}(x^{(1)}, x^{(3)})$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.4,
        answerDisplay: '0.4',
        tolerance: 0.001,
        hint: 'range(Diện tích) = 150 - 50 = 100; δ_1 = 0 vì có NA.',
        solution:
          '<p><em>Khu vực</em> bị khuyết ở $x^{(3)}$ nên $\\delta_1 = 0$. <em>Diện tích</em> hợp lệ ($\\delta_2 = 1$), $\\text{range} = 150 - 50 = 100$.</p><p>$$d_{\\text{gower}}(x^{(1)}, x^{(3)}) = \\frac{1 \\cdot \\frac{|50 - 90|}{100}}{1} = \\frac{40}{100} = 0.4$$</p>'
      },
      {
        id: 'std4-q8',
        chapter: 6,
        tag: 'Chương 6 — Cắt tỉa CCP',
        type: 'numerical',
        prompt:
          '<p>Cây con $\\mathcal{T}_2$ sau cắt tỉa có $|\\mathcal{T}_2| = 3$ nút lá và rủi ro huấn luyện (SSE) bằng $18.4$. Với tham số phạt $\\alpha = 2.2$, tính giá trị $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_2)$.</p>',
        answer: 25,
        answerDisplay: '25',
        tolerance: 0.01,
        hint: 'R_reg = R_emp + α|T|.',
        solution:
          '<p>$$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_2) = 18.4 + 2.2 \\times 3 = 18.4 + 6.6 = 25.0$$</p>'
      },
      {
        id: 'std4-q9',
        chapter: 7,
        tag: 'Chương 7 — Siêu tham số mtry của Random Forest',
        type: 'numerical',
        prompt:
          '<p>Một tập dữ liệu bài toán <strong>hồi quy</strong> có $p = 27$ đặc trưng đầu vào. Theo quy tắc kinh nghiệm mặc định trong slide Chương 7 ($\\text{mtry} = \\lfloor p/3 \\rfloor$), mỗi nút phân chia trong Random Forest sẽ rút ngẫu nhiên bao nhiêu đặc trưng?</p>',
        answer: 9,
        answerDisplay: '9',
        tolerance: 0,
        hint: 'Hồi quy dùng ⌊p/3⌋; Phân loại dùng ⌊√p⌋.',
        solution:
          '<p>Đối với bài toán hồi quy: $\\text{mtry} = \\lfloor 27/3 \\rfloor = 9$.</p>'
      },
      {
        id: 'std4-q10',
        chapter: 8,
        tag: 'Chương 8 — Mạng nơ-ron MLP (ReLU)',
        type: 'numerical',
        prompt:
          '<p>Cho MLP đầu vào $x = (3, 1)^\\top$, tầng ẩn 2 nơ-ron ReLU với $W = \\begin{pmatrix} 1 & -2 \\\\ -2 & 5 \\end{pmatrix}$ (cột 1 ứng nơ-ron 1, cột 2 ứng nơ-ron 2), $b = (1, 2)^\\top$. Tầng ra hồi quy (Identity) có $u = (3, -2)^\\top$, $c = 5$.</p><p>Tính giá trị đầu ra $f(x)$.</p>',
        answer: 9,
        answerDisplay: '9',
        tolerance: 0.01,
        hint: 'Tính z_in = W^T x + b, áp dụng ReLU rồi tính u^T z_out + c.',
        solution:
          '<ol><li>$z_{1,\\text{in}} = 1(3) + (-2)(1) + 1 = 2$; $z_{2,\\text{in}} = (-2)(3) + 5(1) + 2 = 1$.</li><li>ReLU: $z_{\\text{out}} = (2, 1)^\\top$.</li><li>Đầu ra: $f(x) = 3(2) + (-2)(1) + 5 = 6 - 2 + 5 = 9$.</li></ol>'
      }
    ]
  },
  {
    id: 'exam-std-5',
    code: 'ĐỀ CHUẨN 05',
    category: 'standard',
    title: 'Đề chuẩn hóa 05 — Chuyên sâu Ví dụ & Công thức gốc từ Slide (10 câu)',
    description:
      'Chuyển hóa trực tiếp các ví dụ số kinh điển trong 7 bộ slide HUCE thành 10 câu điền số: Bậc 2 hai biến, GD, LDA Prior-shift 172cm, Nearest Centroid, Mann-Whitney U, pAUC, Multi-class AUC bất đối xứng, Gower slide, Gini bẫy MCE và OOB.',
    defaultMinutes: 45,
    questions: [
      {
        id: 'std5-q1',
        chapter: 1,
        tag: 'Chương 1 — Không gian giả thuyết bậc 2 hai biến',
        type: 'numerical',
        prompt:
          '<p>Theo slide Chương 1 (trang 35), xét không gian giả thuyết của mô hình đa thức bậc hai đầy đủ theo hai đặc trưng $x_1, x_2$ (bao gồm hệ số tự do $\\theta_0$, các số hạng bậc nhất, bậc hai và số hạng tương tác $x_1 x_2$): $$f(x) = \\theta_0 + \\theta_1 x_1 + \\theta_2 x_2 + \\theta_3 x_1^2 + \\theta_4 x_2^2 + \\theta_5 x_1 x_2$$</p><p>Hỏi vector tham số $\\theta$ của không gian giả thuyết này có bao nhiêu chiều (tổng số tham số cần học)?</p>',
        answer: 6,
        answerDisplay: '6',
        tolerance: 0,
        hint: 'Đếm đủ cả hệ số tự do và số hạng tương tác x_1 x_2.',
        solution:
          '<p>Vector $\\theta = (\\theta_0, \\theta_1, \\theta_2, \\theta_3, \\theta_4, \\theta_5)^\\top \\in \\mathbb{R}^6$, gồm đúng <strong>6</strong> tham số.</p>'
      },
      {
        id: 'std5-q2',
        chapter: 1,
        tag: 'Chương 1 — Tối ưu hóa Gradient Descent',
        type: 'numerical',
        prompt:
          '<p>Theo slide Chương 1 (Tối ưu hóa), xét hàm rủi ro thực nghiệm $\\mathcal{R}_{emp}(\\theta) = 3\\theta^2 - 12\\theta + 15$. Khởi tạo tại $\\theta^{[0]} = 4$ với tốc độ học $\\alpha = 0.25$.</p><p>Tính giá trị $\\theta^{[1]}$ sau 1 bước cập nhật Gradient Descent.</p>',
        answer: 1,
        answerDisplay: '1',
        tolerance: 0.01,
        hint: 'θ[1] = θ[0] - α · R\'(θ[0]).',
        solution:
          '<p>Đạo hàm: $\\frac{d\\mathcal{R}_{emp}}{d\\theta} = 6\\theta - 12$. Tại $\\theta^{[0]} = 4$: gradient $= 6(4) - 12 = 12$.</p><p>Cập nhật: $\\theta^{[1]} = 4 - 0.25 \\times 12 = 4 - 3 = 1$.</p>'
      },
      {
        id: 'std5-q3',
        chapter: 3,
        tag: 'Chương 3 — LDA 1D & Ảnh hưởng của Prior (Slide p.45–46)',
        type: 'numerical',
        prompt:
          '<p>Theo ví dụ chiều cao trong slide Chương 3 (trang 45–46), tại $x = 172\\text{ cm}$, mật độ điều kiện lớp là $p(x \\mid \\text{Nam}) = 0.0135$ và $p(x \\mid \\text{Nữ}) = 0.088$. Giả sử xác suất tiên nghiệm lệch với $\\pi_{\\text{Nữ}} = 2\\pi_{\\text{Nam}}$ (tức $\\pi_{\\text{Nam}} = 1/3$, $\\pi_{\\text{Nữ}} = 2/3$).</p><p>Áp dụng định lý Bayes, tính xác suất hậu nghiệm $P(\\text{Nam} \\mid x = 172)$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.0712,
        answerDisplay: '0.0712',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân (dạng số thập phân 0.xxxx, không ghi %).',
        solution:
          '<p>$$P(\\text{Nam} \\mid x=172) = \\frac{0.0135 \\cdot \\frac{1}{3}}{0.0135 \\cdot \\frac{1}{3} + 0.088 \\cdot \\frac{2}{3}} = \\frac{0.0135}{0.0135 + 0.176} = \\frac{0.0135}{0.1895} \\approx 0.0712$$</p>'
      },
      {
        id: 'std5-q4',
        chapter: 3,
        tag: 'Chương 3 — Bộ phân loại Tâm gần nhất (Nearest Centroid)',
        type: 'numerical',
        prompt:
          '<p>Theo slide Chương 3 (trang 26–27), bộ phân loại Tâm gần nhất trong không gian 1D có tâm lớp 1 tại $\\mu_1 = 2$ và tâm lớp 2 tại $\\mu_2 = 10$. Ranh giới quyết định thỏa mãn $2(\\mu_2 - \\mu_1)x = \\mu_2^2 - \\mu_1^2$.</p><p>Hỏi điểm ranh giới quyết định $x^*$ bằng bao nhiêu?</p>',
        answer: 6,
        answerDisplay: '6',
        tolerance: 0.01,
        hint: 'Trung điểm của hai tâm lớp.',
        solution:
          '<p>$2(10 - 2)x^* = 10^2 - 2^2 \\iff 16 x^* = 96 \\iff x^* = 6$ (chính là trung điểm $\\frac{2 + 10}{2} = 6$).</p>'
      },
      {
        id: 'std5-q5',
        chapter: 4,
        tag: 'Chương 4 — AUC qua Kiểm định Mann-Whitney U',
        type: 'numerical',
        prompt:
          '<p>Trên một tập kiểm thử gồm $n_+ = 4$ mẫu Dương và $n_- = 5$ mẫu Âm, sau khi sắp xếp toàn bộ 9 mẫu theo điểm số dự đoán <strong>tăng dần</strong> (từ hạng 1 đến hạng 9), tổng thứ hạng của 4 mẫu Dương là $R_+ = 28$.</p><p>Sử dụng công thức Mann-Whitney U: $U = R_+ - \\frac{n_+(n_+ + 1)}{2}$ và $\\text{AUC} = \\frac{U}{n_+ n_-}$, hãy tính giá trị <strong>AUC</strong>. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.9,
        answerDisplay: '0.9',
        tolerance: 0.001,
        hint: 'Tính U rồi chia cho n+ × n- = 20.',
        solution:
          '<p>$U = 28 - \\frac{4 \\times 5}{2} = 28 - 10 = 18$.</p><p>$$\\text{AUC} = \\frac{18}{4 \\times 5} = \\frac{18}{20} = 0.9$$</p>'
      },
      {
        id: 'std5-q6',
        chapter: 4,
        tag: 'Chương 4 — Partial AUC chuẩn hóa (pAUC)',
        type: 'numerical',
        prompt:
          '<p>Xét vùng quan tâm $\\text{FPR} \\in [0, 0.2]$ trên đường cong ROC, biết diện tích tối đa $\\text{pAUC}_{\\max} = 0.20$ và diện tích dưới đường chéo ngẫu nhiên $\\text{pAUC}_{\\min} = \\frac{1}{2}(0.2)^2 = 0.02$. Một mô hình đạt $\\text{pAUC} = 0.11$ trên vùng này.</p><p>Tính giá trị chuẩn hóa $\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{\\text{pAUC} - \\text{pAUC}_{\\min}}{\\text{pAUC}_{\\max} - \\text{pAUC}_{\\min}}\\right)$. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.75,
        answerDisplay: '0.75',
        tolerance: 0.001,
        hint: 'Giá trị chuẩn hóa luôn nằm trong [0.5, 1.0].',
        solution:
          '<p>$$\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{0.11 - 0.02}{0.20 - 0.02}\\right) = \\frac{1}{2}\\left(1 + \\frac{0.09}{0.18}\\right) = \\frac{1}{2}(1.5) = 0.75$$</p>'
      },
      {
        id: 'std5-q7',
        chapter: 4,
        tag: 'Chương 4 — Multi-class AUC bất đối xứng (Slide p.118)',
        type: 'numerical',
        prompt:
          '<p>Theo ví dụ Multi-class AUC trong slide Chương 4 (trang 117–118), xét hai lớp $1$ và $3$ (mỗi lớp 2 mẫu kiểm thử) với xác suất dự đoán lớp 1 ($\\hat{\\pi}_1$) như sau: Lớp 1 có $\\hat{\\pi}_1 \\in \\{0.7, 0.5\\}$; Lớp 3 có $\\hat{\\pi}_1 \\in \\{0.6, 0.1\\}$.</p><p>Tính giá trị $\\text{AUC}(1 \\mid 3)$ (coi lớp 1 là Dương, lớp 3 là Âm, xếp hạng theo điểm số $\\hat{\\pi}_1$). (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.75,
        answerDisplay: '0.75',
        tolerance: 0.001,
        hint: 'Đếm số cặp (lớp 1, lớp 3) có π̂_1(lớp 1) > π̂_1(lớp 3) trên tổng 4 cặp.',
        solution:
          '<p>Tổng $2 \\times 2 = 4$ cặp: $0.7 > 0.6$ (thắng), $0.7 > 0.1$ (thắng), $0.5 < 0.6$ (thua), $0.5 > 0.1$ (thắng) $\\Rightarrow 3/4 = 0.75$ (trong khi $\\text{AUC}(3 \\mid 1) = 1.0$, minh họa tính bất đối xứng của Multi-class AUC).</p>'
      },
      {
        id: 'std5-q8',
        chapter: 5,
        tag: 'Chương 5 — Khoảng cách Gower gốc trên Slide (p.10)',
        type: 'numerical',
        prompt:
          '<p>Theo đúng bảng ví dụ slide Chương 5 (<code>slides-knn</code> trang 10), cho 3 quan sát với 2 đặc trưng <em>Giới tính</em> và <em>Thu nhập</em>:</p><ul><li>Quan sát 1: $(m, 2340)$</li><li>Quan sát 2: $(w, 2100)$</li><li>Quan sát 3: $(\\text{NA}, 2680)$</li></ul><p>Tính khoảng cách Gower $d_{\\text{gower}}(x^{(1)}, x^{(3)})$ giữa Quan sát 1 và Quan sát 3. (Làm tròn đến 3 hoặc 4 chữ số thập phân).</p>',
        answer: 0.5862,
        answerDisplay: '0.5862 (hoặc 0.586)',
        tolerance: 0.001,
        hint: 'range = 2680 - 2100 = 580; δ_1 = 0 vì có NA.',
        solution:
          '<p>Miền biến thiên thu nhập: $\\text{range} = 2680 - 2100 = 580$. Giới tính khuyết ở quan sát 3 nên $\\delta_1 = 0$.</p><p>$$d_{\\text{gower}}(x^{(1)}, x^{(3)}) = \\frac{1 \\cdot \\frac{|2340 - 2680|}{580}}{0 + 1} = \\frac{340}{580} \\approx 0.5862$$</p>'
      },
      {
        id: 'std5-q9',
        chapter: 6,
        tag: 'Chương 6 — Bẫy MCE vs Gini trên Slide (p.35)',
        type: 'numerical',
        prompt:
          '<p>Theo ví dụ kinh điển slide Chương 6 (trang 35), một nút cha gồm 800 mẫu (400 lớp A, 400 lớp B) được tách theo Split 2 thành $\\mathcal{N}_1 = (400\\text{ A}, 200\\text{ B})$ và $\\mathcal{N}_2 = (0\\text{ A}, 200\\text{ B})$ (có cùng $\\text{MCE} = 0.25$ với Split 1).</p><p>Tính độ vẩn đục <strong>Gini trung bình có trọng số</strong> $\\bar{I}_G = \\frac{600}{800} I_G(\\mathcal{N}_1) + \\frac{200}{800} I_G(\\mathcal{N}_2)$ của Split 2. (Làm tròn đến 4 chữ số thập phân).</p>',
        answer: 0.3333,
        answerDisplay: '0.3333',
        tolerance: 0.001,
        hint: 'Nút N_2 thuần khiết nên Gini(N_2) = 0.',
        solution:
          '<p>Tại $\\mathcal{N}_1$: $\\hat{\\pi}_A = \\frac{2}{3}, \\hat{\\pi}_B = \\frac{1}{3} \\Rightarrow I_G(\\mathcal{N}_1) = 2 \\cdot \\frac{2}{3} \\cdot \\frac{1}{3} = \\frac{4}{9}$. Tại $\\mathcal{N}_2$: thuần khiết $\\Rightarrow I_G(\\mathcal{N}_2) = 0$.</p><p>$$\\bar{I}_G = \\frac{600}{800} \\cdot \\frac{4}{9} + \\frac{200}{800} \\cdot 0 = \\frac{3}{4} \\cdot \\frac{4}{9} = \\frac{1}{3} \\approx 0.3333$$</p>'
      },
      {
        id: 'std5-q10',
        chapter: 7,
        tag: 'Chương 7 — Dự đoán Ngoài túi (OOB Prediction)',
        type: 'numerical',
        prompt:
          '<p>Một mô hình Random Forest hồi quy gồm $M = 5$ cây đưa ra dự đoán cho quan sát $x^{(i)}$ lần lượt là $(10, 12, 16, 11, 17)$. Biết rằng quan sát $x^{(i)}$ nằm trong tập <strong>In-Bag</strong> của cây 1 và cây 4, và nằm trong tập <strong>Out-of-Bag (OOB)</strong> của các cây 2, 3 và 5.</p><p>Tính giá trị dự đoán ngoài túi $\\hat{f}_{\\text{OOB}}^{(i)}$ của quan sát $x^{(i)}$.</p>',
        answer: 15,
        answerDisplay: '15',
        tolerance: 0.01,
        hint: 'Chỉ lấy trung bình các cây mà x^(i) nằm trong tập OOB.',
        solution:
          '<p>Chỉ tổng hợp trên $S_{\\text{OOB}}^{(i)} = 3$ cây ngoài túi (cây 2, 3, 5):</p><p>$$\\hat{f}_{\\text{OOB}}^{(i)} = \\frac{12 + 16 + 17}{3} = \\frac{45}{3} = 15$$</p>'
      }
    ]
  }
];

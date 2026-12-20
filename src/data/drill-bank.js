import { MOCK_EXAMS } from './mock-exams.js';

/**
 * 32 Conceptual MCQ questions (4 per chapter across all 8 chapters)
 * covering slide traps, proofs, and Scikit-learn practice lab rules.
 * answerIndex is evenly balanced across options A (0), B (1), C (2), D (3).
 */
export const CONCEPTUAL_QUESTIONS = [
  // Chương 1 (indices: 2, 0, 1, 3)
  {
    id: 'mcq-c1-1',
    chapter: 1,
    tag: 'Chương 1 — Mã hóa Dummy & Đa cộng tuyến',
    type: 'mcq',
    prompt:
      '<p>Vì sao trong mô hình Hồi quy tuyến tính có hệ số tự do $\\theta_0$, ta ưu tiên <strong>Dummy encoding ($k-1$ biến)</strong> thay vì <strong>One-hot encoding ($k$ biến)</strong> cho một đặc trưng phân loại có $k$ mức?</p>',
    options: [
      'Để tổng của $k$ cột biến giả bằng $1$ trùng tuyến tính với cột hằng số $1$, giúp ma trận thiết kế giàu thông tin hơn.',
      'Vì Dummy encoding luôn tạo nhiều đặc trưng hơn One-hot encoding.',
      'Để tránh đa cộng tuyến hoàn hảo giữa tổng $k$ cột biến giả và cột hằng số $1$, đảm bảo $X^\\top X$ khả nghịch.',
      'Vì hồi quy tuyến tính không thể nhận các giá trị $0$ và $1$.'
    ],
    answerIndex: 2,
    solution:
      '<p>Nếu dùng One-hot ($k$ cột) cùng cột hằng số $1$ của $\\theta_0$, ta có tổng $k$ cột luôn bằng $1$ (phụ thuộc tuyến tính hoàn hảo) làm $X^\\top X$ bị suy biến. Dummy encoding bỏ 1 mức làm baseline ($k-1$ cột) để khử suy biến.</p>'
  },
  {
    id: 'mcq-c1-2',
    chapter: 1,
    tag: 'Chương 1 — Quá trình sinh dữ liệu (i.i.d.)',
    type: 'mcq',
    prompt:
      '<p>Loại dữ liệu nào sau đây là ví dụ điển hình <strong>vi phạm giả định i.i.d.</strong> (độc lập và cùng phân phối) được nêu trong slide Chương 1?</p>',
    options: [
      'Dữ liệu chuỗi thời gian (Time series) như giá cổ phiếu hoặc lưu lượng xe theo từng ngày liên tiếp.',
      'Tập dữ liệu hoa diên vĩ Iris ($150$ mẫu đo độc lập).',
      'Tập dữ liệu đo chiều cao và cân nặng của $500$ sinh viên chọn ngẫu nhiên.',
      'Dữ liệu ảnh phân loại chó và mèo rút mẫu ngẫu nhiên.'
    ],
    answerIndex: 0,
    solution:
      '<p>Trong chuỗi thời gian (time series), quan sát ở thời điểm $t$ phụ thuộc vào các thời điểm trước và phân phối có thể đổi theo xu hướng/mùa vụ, vi phạm giả định i.i.d.</p>'
  },
  {
    id: 'mcq-c1-3',
    chapter: 1,
    tag: 'Chương 1 — Tham số vs Siêu tham số (Mạng RBF)',
    type: 'mcq',
    prompt:
      '<p>Trong mạng hàm cơ sở xuyên tâm (RBF) $f(x) = \\sum_{i=1}^k a_i \\exp(-\\beta\\|x - c_i\\|^2)$ (slide Chương 1), cặp đại lượng nào sau đây là <strong>siêu tham số (hyperparameters)</strong>?</p>',
    options: [
      'Trọng số $a_i$ và các tâm $c_i$.',
      'Số lượng hàm cơ sở $k$ và băng thông $\\beta$.',
      'Giá trị dự đoán $f(x)$ và nhãn $y$.',
      'Ma trận Hessian và đạo hàm bậc nhất.'
    ],
    answerIndex: 1,
    solution:
      '<p>Theo slide Chương 1 (trang 36): $a_i$ và $c_i$ là tham số học từ dữ liệu; số lượng tâm $k$ và băng thông $\\beta$ là <strong>siêu tham số</strong> cấu hình trước khi huấn luyện.</p>'
  },
  {
    id: 'mcq-c1-4',
    chapter: 1,
    tag: 'Chương 1 — Điều kiện cực tiểu & Phương pháp tối ưu',
    type: 'mcq',
    prompt:
      '<p>Theo slide Chương 1 (trang 57 &amp; 63), phát biểu nào là <strong>ĐÚNG</strong> về điều kiện tối ưu và thuật toán tối ưu hóa?</p>',
    options: [
      'Chỉ cần đạo hàm bậc nhất bằng $0$ là chắc chắn điểm đó là cực tiểu toàn cục.',
      'Gradient Descent là phương pháp tối ưu bậc 2 sử dụng ma trận Hessian.',
      'Tốc độ học $\\alpha$ càng lớn thì Gradient Descent càng hội tụ nhanh và chính xác hơn.',
      'Với hàm khả vi liên tục, điểm dừng có ma trận Hessian xác định dương là cực tiểu địa phương; Newton-Raphson là phương pháp bậc 2 dùng Hessian.'
    ],
    answerIndex: 3,
    solution:
      '<p>Slide Chương 1: Điểm dừng ($\\nabla \\mathcal{R}_{emp} = 0$) kèm Hessian xác định dương là điều kiện đủ cực tiểu địa phương; GD là bậc 1, Newton-Raphson là bậc 2; $\\alpha$ quá lớn có thể gây phân kỳ.</p>'
  },

  // Chương 2 (indices: 1, 3, 0, 2)
  {
    id: 'mcq-c2-1',
    chapter: 2,
    tag: 'Chương 2 — Bản chất Hồi quy đa thức',
    type: 'mcq',
    prompt:
      '<p>Phát biểu nào sau đây mô tả <strong>ĐÚNG</strong> về mô hình hồi quy đa thức $f(x) = \\theta_0 + \\theta_1 x + \\theta_2 x^2 + \\theta_3 x^3$?</p>',
    options: [
      'Không tuyến tính theo cả biến đầu vào $x$ lẫn tham số $\\theta$ nên không thể giải bằng OLS.',
      'Phi tuyến theo biến đầu vào $x$ nhưng vẫn tuyến tính theo tham số $\\theta$, do đó vẫn giải được trực tiếp bằng phương trình chuẩn OLS.',
      'Tuyến tính theo biến đầu vào $x$ nhưng phi tuyến theo tham số $\\theta$.',
      'Luôn cải thiện sai số kiểm thử khi tăng bậc đa thức $d$ càng cao.'
    ],
    answerIndex: 1,
    solution:
      '<p>Mô hình đa thức thỏa $a f(x,\\theta) + b f(x,\\theta^*) = f(x, a\\theta + b\\theta^*)$, tức <strong>tuyến tính theo $\\theta$</strong>. Chỉ cần đặt các lũy thừa $x, x^2, \\dots, x^d$ vào ma trận thiết kế $X$ là giải được bằng $\\hat{\\theta} = (X^\\top X)^{-1} X^\\top y$.</p>'
  },
  {
    id: 'mcq-c2-2',
    chapter: 2,
    tag: 'Chương 2 — Mất mát L1 vs L2',
    type: 'mcq',
    prompt:
      '<p>So sánh giữa hồi quy tuyến tính dùng hàm mất mát <strong>L1 (LAD)</strong> và <strong>L2 (OLS)</strong> theo slide Chương 2, phát biểu nào là <strong>ĐÚNG</strong>?</p>',
    options: [
      'L1 không lồi nên không thể tìm cực tiểu toàn cục.',
      'L2 bền vững trước outliers hơn L1 vì bình phương giúp thu nhỏ các phần dư lớn.',
      'L1 có tốc độ tính toán nhanh hơn L2 trên mọi kích thước dữ liệu.',
      'L1 lồi, bền vững hơn nhiều trước điểm dị biệt (outliers), nhưng không khả vi tại $0$, không có nghiệm giải tích và tối ưu chậm hơn L2.'
    ],
    answerIndex: 3,
    solution:
      '<p>Mất mát L1 $L(y, f(x)) = |y - f(x)|$ vẫn <strong>lồi</strong> và bền vững trước outlier hơn L2 (L2 làm phần dư tăng $3\\times$ thành mất mát tăng $9\\times$), nhưng không khả vi tại $0$, không có nghiệm đóng và chạy chậm hơn L2 (thực nghiệm trên tập <code>weather</code>).</p>'
  },
  {
    id: 'mcq-c2-3',
    chapter: 2,
    tag: 'Chương 2 — Điều quy hóa Ridge vs Lasso',
    type: 'mcq',
    prompt:
      '<p>Sự khác biệt quan trọng nhất giữa <strong>Lasso (L1 regularization)</strong> và <strong>Ridge (L2 regularization)</strong> trong hồi quy tuyến tính là gì?</p>',
    options: [
      'Lasso có thể ép nhiều hệ số $\\theta_j$ về đúng $0$ (nghiệm thưa — chọn đặc trưng), còn Ridge chỉ co các hệ số về gần $0$.',
      'Ridge có thể ép chính xác nhiều hệ số $\\theta_j$ về đúng $0$ để chọn đặc trưng, còn Lasso thì không.',
      'Cả Ridge và Lasso đều phải phạt mạnh hệ số tự do $\\theta_0$.',
      'Ridge và Lasso không cần chuẩn hóa thang đo đặc trưng trước khi huấn luyện.'
    ],
    answerIndex: 0,
    solution:
      '<p>Phạt L1 ($\\lambda \\sum |\\theta_j|$) tạo nghiệm thưa (ép nhiều $\\theta_j = 0$, giúp chọn đặc trưng). Phạt L2 ($\\lambda \\sum \\theta_j^2$) co đồng đều các hệ số gần $0$ và xử lý đa cộng tuyến. Cả hai đều không phạt $\\theta_0$ và bắt buộc chuẩn hóa thang đo trước.</p>'
  },
  {
    id: 'mcq-c2-4',
    chapter: 2,
    tag: 'Chương 2 — Phân tích phần dư (TH Buổi 3)',
    type: 'mcq',
    prompt:
      '<p>Khi chẩn đoán mô hình hồi quy tuyến tính qua biểu đồ <strong>Residuals vs. Fitted Values</strong> (TH Buổi 3), dấu hiệu nào cho thấy mô hình <strong>VI PHẠM</strong> giả định phương sai không đổi (Homoscedasticity)?</p>',
    options: [
      'Các điểm phần dư phân bố ngẫu nhiên, đều quanh đường ngang $e = 0$.',
      'Trung bình cộng các phần dư xấp xỉ $0$.',
      'Các điểm phần dư loe rộng ra thành hình phễu (funnel shape) theo chiều tăng của giá trị dự báo $\\hat{y}$.',
      'Biểu đồ tần suất phần dư có dạng hình chuông đối xứng quanh $0$.'
    ],
    answerIndex: 2,
    solution:
      '<p>Theo TH Buổi 3: Giả định Homoscedasticity đòi hỏi phương sai sai số $\\sigma^2$ không đổi theo $\\hat{y}$. Hiện tượng loe hình phễu cho thấy phương sai thay đổi (Heteroscedasticity).</p>'
  },

  // Chương 3 (indices: 3, 2, 0, 1)
  {
    id: 'mcq-c3-1',
    chapter: 3,
    tag: 'Chương 3 — Hồi quy Logistic & Phân tách hoàn hảo',
    type: 'mcq',
    prompt:
      '<p>Điều gì xảy ra khi huấn luyện <strong>Hồi quy Logistic không có điều quy hóa (regularization)</strong> trên một tập dữ liệu <em>phân tách tuyến tính hoàn hảo</em>?</p>',
    options: [
      'Nghiệm hội tụ nhanh hơn về vector trọng số có chuẩn nhỏ nhất.',
      'Hàm mất mát Log-loss trở thành hàm không lồi với vô số cực tiểu địa phương.',
      'Hồi quy Logistic tự động chuyển thành LDA.',
      'Vector tham số $\\|\\theta\\|$ tiến tới vô cùng và thuật toán tối ưu không hội tụ.'
    ],
    answerIndex: 3,
    solution:
      '<p>Slide Chương 3 (trang 40): Khi dữ liệu phân tách tuyến tính hoàn hảo, ta có thể nhân $\\theta$ lớn mãi để đẩy xác suất sát $0$ và $1$ làm Log-loss tiến tới $0$, nên $\\|\\theta\\| \\to \\infty$ và thuật toán không hội tụ nếu thiếu regularization.</p>'
  },
  {
    id: 'mcq-c3-2',
    chapter: 3,
    tag: 'Chương 3 — LDA vs QDA trong không gian chiều cao',
    type: 'mcq',
    prompt:
      '<p>Giả sử dữ liệu thực sự có ma trận hiệp phương sai khác nhau ở từng lớp (đúng giả định QDA), nhưng số chiều đặc trưng $p$ rất lớn còn cỡ mẫu $n$ vừa phải. Điều gì thường xảy ra?</p>',
    options: [
      'QDA luôn tổng quát hóa tốt hơn LDA vì khớp đúng phân phối thật.',
      'LDA và QDA cho cùng một ranh giới quyết định bậc hai.',
      'LDA thường tổng quát hóa tốt hơn QDA vì QDA phải ước lượng quá nhiều tham số hiệp phương sai dẫn tới phương sai cao (overfitting).',
      'QDA không ước lượng được kỳ vọng $\\mu_k$.'
    ],
    answerIndex: 2,
    solution:
      '<p>Slide Chương 3 (trang 56): QDA cần ước lượng $g \\cdot \\frac{p(p+1)}{2}$ tham số hiệp phương sai (tăng bậc hai theo $p$). Khi $p$ lớn, phương sai ước lượng quá cao gây overfitting, nên mô hình đơn giản hơn là LDA thường thắng trên tập test.</p>'
  },
  {
    id: 'mcq-c3-3',
    chapter: 3,
    tag: 'Chương 3 — Gaussian Naive Bayes & QDA',
    type: 'mcq',
    prompt:
      '<p>Mối liên hệ toán học giữa <strong>Gaussian Naive Bayes</strong> và <strong>QDA</strong> là gì?</p>',
    options: [
      'Gaussian Naive Bayes là trường hợp riêng của QDA khi mọi ma trận hiệp phương sai $\\Sigma_k$ đều là ma trận đường chéo.',
      'Gaussian Naive Bayes là trường hợp riêng của LDA khi các lớp có xác suất tiên nghiệm bằng nhau.',
      'Gaussian Naive Bayes thuộc tiếp cận Phân biệt nên không có liên hệ với QDA.',
      'Gaussian Naive Bayes ước lượng nhiều tham số hơn QDA.'
    ],
    answerIndex: 0,
    solution:
      '<p>Giả định độc lập có điều kiện giữa các đặc trưng $x_1,\\dots,x_p$ khi biết $y=k$ trong phân phối Chuẩn đa biến tương đương mọi hiệp phương sai chéo bằng $0$, tức $\\Sigma_k = \\text{diag}(\\sigma_{k1}^2,\\dots,\\sigma_{kp}^2)$.</p>'
  },
  {
    id: 'mcq-c3-4',
    chapter: 3,
    tag: 'Chương 3 — Ảnh hưởng của Prior trong LDA & Biến đổi đặc trưng',
    type: 'mcq',
    prompt:
      '<p>Trong LDA 1D với hai lớp có cùng phương sai, khi xác suất tiên nghiệm $\\pi_k$ của lớp đa số lớn hơn hẳn lớp thiểu số (ví dụ $\\pi_{\\text{Nữ}} = 2\\pi_{\\text{Nam}}$), ranh giới quyết định sẽ thay đổi như thế nào?</p>',
    options: [
      'Ranh giới dịch chuyển về phía lớp đa số để mở rộng vùng dự đoán cho lớp thiểu số.',
      'Ranh giới dịch chuyển về phía lớp thiểu số (thu hẹp vùng dự đoán của lớp thiểu số).',
      'Ranh giới không đổi vì LDA chỉ phụ thuộc vào mật độ $p(x \\mid y=k)$.',
      'Ranh giới biến thành hai khoảng rời xen kẽ như QDA.'
    ],
    answerIndex: 1,
    solution:
      '<p>Slide Chương 3 (trang 45–46): Số hạng $\\log \\pi_k$ cộng thêm vào hàm phân biệt ưu ái lớp có prior lớn hơn, nên ranh giới dịch về phía lớp thiểu số (tại $172\\text{ cm}$, $P(\\text{Nam}|x)$ giảm từ $13.3\\%$ xuống $7.1\\%$).</p>'
  },

  // Chương 4 (indices: 1, 2, 0, 3)
  {
    id: 'mcq-c4-1',
    chapter: 4,
    tag: 'Chương 4 — Thiên lệch của Train Error & CV',
    type: 'mcq',
    prompt:
      '<p>Nhận định nào sau đây là <strong>ĐÚNG</strong> về thiên lệch (bias) của sai số huấn luyện và ước lượng tái lấy mẫu (như $k$-fold CV)?</p>',
    options: [
      'Sai số huấn luyện bị thiên lệch bi quan; $k$-fold CV bị thiên lệch lạc quan.',
      'Sai số huấn luyện bị thiên lệch lạc quan; $k$-fold CV bị thiên lệch bi quan nhẹ (vì tập train mỗi fold nhỏ hơn $n$).',
      'Cả sai số huấn luyện lẫn $k$-fold CV đều không chệch.',
      'LOO-CV ($k = n$) luôn có phương sai thấp nhất trong mọi phương pháp tái lấy mẫu.'
    ],
    answerIndex: 1,
    solution:
      '<p>Sai số huấn luyện luôn đánh giá quá lạc quan (đặc biệt $1$-NN cho train error $= 0$). Ngược lại, $k$-fold CV chỉ huấn luyện trên $\\frac{k-1}{k}n < n$ mẫu nên có <strong>thiên lệch bi quan</strong>. LOO-CV hầu như không chệch nhưng lại có phương sai cao.</p>'
  },
  {
    id: 'mcq-c4-2',
    chapter: 4,
    tag: 'Chương 4 — Điểm Brier nhị phân vs đa lớp',
    type: 'mcq',
    prompt:
      '<p>Khi áp dụng công thức Brier Score đa lớp $\\rho_{\\text{BS,MC}} = \\frac{1}{m}\\sum_i \\sum_{k=1}^g (\\hat{\\pi}_k^{(i)} - o_k^{(i)})^2$ cho bài toán <strong>nhị phân ($g = 2$)</strong>, nó quan hệ thế nào với Brier Score nhị phân $\\rho_{\\text{BS}} = \\frac{1}{m}\\sum_i (\\hat{\\pi}^{(i)} - y^{(i)})^2$?</p>',
    options: [
      'Bằng nhau: $\\rho_{\\text{BS,MC}} = \\rho_{\\text{BS}}$.',
      'Bằng một nửa: $\\rho_{\\text{BS,MC}} = 0.5 \\cdot \\rho_{\\text{BS}}$.',
      'Gấp đôi: $\\rho_{\\text{BS,MC}} = 2 \\cdot \\rho_{\\text{BS}}$.',
      'Bằng bình phương: $\\rho_{\\text{BS,MC}} = (\\rho_{\\text{BS}})^2$.'
    ],
    answerIndex: 2,
    solution:
      '<p>Với $g=2$, $o_0 = 1 - y$ và $\\hat{\\pi}_0 = 1 - \\hat{\\pi}_1$, nên $(\\hat{\\pi}_0 - o_0)^2 = (\\hat{\\pi}_1 - y)^2$. Cộng cả 2 lớp lại cho $\\rho_{\\text{BS,MC}} = 2\\,\\rho_{\\text{BS}}$.</p>'
  },
  {
    id: 'mcq-c4-3',
    chapter: 4,
    tag: 'Chương 4 — Tái lấy mẫu theo nhóm (Grouped CV)',
    type: 'mcq',
    prompt:
      '<p>Một tập dữ liệu y tế gồm $500$ ảnh X-quang chụp từ $100$ bệnh nhân (mỗi bệnh nhân có $5$ ảnh). Để đánh giá trung thực sai số tổng quát hóa trên bệnh nhân mới, ta phải dùng chiến lược nào?</p>',
    options: [
      'Leave-One-Object-Out / Grouped CV: toàn bộ $5$ ảnh của cùng một bệnh nhân phải nằm trọn trong tập train hoặc trọn trong tập test.',
      'Chia ngẫu nhiên $500$ ảnh theo $5$-fold CV thông thường.',
      'Bootstrap có hoàn lại trên $500$ ảnh.',
      'Dùng $1$-NN và đánh giá bằng sai số huấn luyện.'
    ],
    answerIndex: 0,
    solution:
      '<p>Slide Chương 4 (Leave-One-Object-Out): Nhiều quan sát từ cùng 1 đối tượng vi phạm i.i.d. Nếu tách ngẫu nhiên theo ảnh, mô hình sẽ "nhớ mặt" bệnh nhân từ tập train gây rò rỉ dữ liệu.</p>'
  },
  {
    id: 'mcq-c4-4',
    chapter: 4,
    tag: 'Chương 4 — Bẫy Kiểm định trên CV & Định lý Davis–Goadrich',
    type: 'mcq',
    prompt:
      '<p>Theo slide Chương 4 (trang 66–67 &amp; 124), phát biểu nào sau đây là <strong>ĐÚNG</strong>?</p>',
    options: [
      'Phương sai thực nghiệm giữa $k$ fold của CV là ước lượng không chệch của phương sai sai số tổng quát hóa $\\mathbb{V}[\\widehat{\\text{GE}}]$.',
      'Thay đổi tỷ lệ lớp $n_+ / n_-$ trên tập kiểm thử sẽ làm thay đổi đường cong ROC nhưng giữ nguyên MCE.',
      'Một đường cong thống trị hoàn toàn trong không gian ROC nhưng có thể không thống trị trong không gian Precision-Recall.',
      'Không tồn tại bộ ước lượng không chệch cho phương sai của CV (Bengio, 2004), và một đường cong thống trị trong ROC khi và chỉ khi nó thống trị trong không gian PR.'
    ],
    answerIndex: 3,
    solution:
      '<p>Slide Chương 4: Do các tập train giữa các fold chồng chéo nhau (không độc lập), không có bộ ước lượng không chệch cho $\\mathbb{V}[\\widehat{\\text{GE}}]$ (chạy t-test chuẩn gây phóng đại $p$-value). Định lý Davis &amp; Goadrich (2006) khẳng định thống trị trong ROC $\\iff$ thống trị trong PR.</p>'
  },

  // Chương 5 (indices: 2, 0, 3, 1)
  {
    id: 'mcq-c5-1',
    chapter: 5,
    tag: 'Chương 5 — Ảnh hưởng của k trong k-NN',
    type: 'mcq',
    prompt:
      '<p>Khi giảm siêu tham số $k$ của thuật toán k-NN xuống rất nhỏ (ví dụ $k = 1$), hiện tượng nào xảy ra?</p>',
    options: [
      'Ranh giới quyết định trở nên rất mượt, độ chệch (bias) tăng mạnh, dễ underfitting.',
      'Chi phí bộ nhớ lưu trữ tập huấn luyện giảm xuống còn $1/k$.',
      'Sai số huấn luyện tiến về $0$, ranh giới quyết định gấp khúc (wiggly), phương sai cao và dễ overfitting.',
      'Thuật toán trở nên hoàn toàn miễn nhiễm với đặc trưng nhiễu.'
    ],
    answerIndex: 2,
    solution:
      '<p>Với $k=1$, mỗi điểm huấn luyện tự là láng giềng gần nhất của chính nó (train error $= 0$). Ranh giới quyết định rất nhạy nhiễu cục bộ, kém ổn định và dễ quá khớp.</p>'
  },
  {
    id: 'mcq-c5-2',
    chapter: 5,
    tag: 'Chương 5 — Chuẩn hóa dữ liệu & Data Leakage',
    type: 'mcq',
    prompt:
      '<p>Cách chuẩn hóa dữ liệu <strong>ĐÚNG</strong> khi xây dựng quy trình huấn luyện k-NN với <code>StandardScaler</code> là gì?</p>',
    options: [
      'Chia train/test trước, sau đó gọi fit_transform() trên X_train và chỉ gọi transform() trên X_test.',
      'Fit StandardScaler trên toàn bộ $X$ trước khi chia train/test để trung bình và độ lệch chuẩn chính xác nhất.',
      'Gọi fit_transform() riêng trên X_train và gọi lại fit_transform() riêng trên X_test.',
      'k-NN bất biến với thang đo nên không cần chuẩn hóa.'
    ],
    answerIndex: 0,
    solution:
      '<p>Quy tắc chống Data Leakage (TH Buổi 1 &amp; 2): Mọi tham số tiền xử lý (mean, std) chỉ được học trên tập Train (<code>fit_transform</code>), rồi áp nguyên tham số đó lên tập Test bằng <code>transform</code>.</p>'
  },
  {
    id: 'mcq-c5-3',
    chapter: 5,
    tag: 'Chương 5 — Trọng số δ trong Khoảng cách Gower',
    type: 'mcq',
    prompt:
      '<p>Trong công thức khoảng cách Gower $d_{\\text{gower}}(x, \\tilde{x}) = \\frac{\\sum_{j=1}^p \\delta_j d_j}{\\sum_{j=1}^p \\delta_j}$, khi nào trọng số $\\delta_j$ nhận giá trị bằng <strong>$0$</strong>?</p>',
    options: [
      'Khi hai quan sát có cùng giá trị ở đặc trưng phân loại thứ $j$.',
      'Khi đặc trưng thứ $j$ là biến số thực liên tục.',
      'Khi khoảng biến thiên $\\text{range}_j$ lớn hơn $1000$.',
      'Khi đặc trưng thứ $j$ bị khuyết thiếu (NA) ở ít nhất 1 trong 2 quan sát, hoặc là biến nhị phân bất đối xứng mà cả 2 đều bằng $0$.'
    ],
    answerIndex: 3,
    solution:
      '<p>Slide <code>slides-knn</code> (trang 9): $\\delta_j = 0$ khi ít nhất 1 trong 2 quan sát bị <code>NA</code> ở đặc trưng $j$, hoặc biến nhị phân bất đối xứng mà cả hai cùng bằng $0$. Khi hai quan sát giống nhau ở biến định danh hợp lệ thì $\\delta_j = 1$ còn $d_j = 0$.</p>'
  },
  {
    id: 'mcq-c5-4',
    chapter: 5,
    tag: 'Chương 5 — Đặc trưng nhiễu & Bản chất Lazy Learner',
    type: 'mcq',
    prompt:
      '<p>Vì sao k-NN được gọi là bộ phân loại <strong>"lười biếng" (lazy learner)</strong> và nhược điểm lớn nhất của nó với tập đặc trưng là gì?</p>',
    options: [
      'Vì nó không chạy được trên bài toán hồi quy và chỉ dùng cho phân loại nhị phân.',
      'Vì nó không có pha huấn luyện nén thông tin (chỉ lưu toàn bộ tập train), và độ chính xác suy giảm nghiêm trọng khi có các đặc trưng nhiễu / không liên quan.',
      'Vì nó bắt buộc giả định dữ liệu tuân theo phân phối Chuẩn đa biến.',
      'Vì nó luôn cho ranh giới quyết định là một siêu phẳng tuyến tính.'
    ],
    answerIndex: 1,
    solution:
      '<p>Slide <code>slides-knn</code> (trang 7): k-NN không nén dữ liệu lúc huấn luyện (phi tham số, cục bộ) và mọi khoảng cách đều bị phá hỏng mạnh bởi các đặc trưng nhiễu/không liên quan.</p>'
  },

  // Chương 6 (indices: 0, 3, 1, 2)
  {
    id: 'mcq-c6-1',
    chapter: 6,
    tag: 'Chương 6 — Biến đổi đơn điệu trong CART',
    type: 'mcq',
    prompt:
      '<p>Nếu ta áp dụng một phép biến đổi tăng ngặt (đơn điệu) như $x_j \\mapsto \\log(x_j)$ lên một đặc trưng số trước khi huấn luyện cây quyết định CART, điều gì xảy ra?</p>',
    options: [
      'Cấu trúc cây và giá trị tiêu chí phân chia (SSE/Gini/Entropy) không thay đổi; chỉ con số tại ngưỡng phân chia thay đổi tương ứng.',
      'Độ vẩn đục Gini giảm mạnh và cây sâu hơn.',
      'Dự đoán tại các nút lá thay đổi hoàn toàn.',
      'CART không chạy được với đặc trưng đã lấy logarit.'
    ],
    answerIndex: 0,
    solution:
      '<p>Slide Chương 6 (trang 37): Vì CART chỉ dựa vào thứ tự xếp hạng của giá trị đặc trưng để đặt ngưỡng $x_j < t$, mọi phép biến đổi đơn điệu bảo toàn thứ tự đều giữ nguyên hoàn toàn cấu trúc cây và rủi ro.</p>'
  },
  {
    id: 'mcq-c6-2',
    chapter: 6,
    tag: 'Chương 6 — MCE vs Gini/Entropy',
    type: 'mcq',
    prompt:
      '<p>Vì sao trong CART phân loại, ta dùng <strong>Gini (Brier)</strong> hoặc <strong>Entropy (Log-loss)</strong> thay vì <strong>Tỷ lệ phân loại sai (MCE / 0-1 loss)</strong> để chọn phép phân chia?</p>',
    options: [
      'Vì MCE không khả vi nên vòng lặp tìm kiếm vét cạn của CART không thể tính được MCE.',
      'Vì MCE chỉ dùng được cho bài toán hồi quy.',
      'Vì Gini có độ phức tạp tính toán $O(1)$ không phụ thuộc số mẫu.',
      'Vì Gini và Entropy nhạy hơn với thay đổi xác suất lớp, ưu tiên tạo nút con thuần khiết hơn ngay cả khi hai phép chia có cùng MCE.'
    ],
    answerIndex: 3,
    solution:
      '<p>Slide Chương 6 (trang 34–35): MCE không khả vi KHÔNG phải rào cản của CART (vì CART tìm kiếm rời rạc), nhưng MCE đánh giá ngang nhau Split 1 $(300,100)|(100,300)$ và Split 2 $(400,200)|(0,200)$ (cùng $\\text{MCE} = 0.25$), trong khi Gini ($0.3333 < 0.375$) và Entropy ($0.4774 < 0.5623$) chọn ngay Split 2 có nút thuần khiết.</p>'
  },
  {
    id: 'mcq-c6-3',
    chapter: 6,
    tag: 'Chương 6 — Hiệu ứng chân trời & Cắt tỉa',
    type: 'mcq',
    prompt:
      '<p><strong>Hiệu ứng chân trời (Horizon effect)</strong> trong cây quyết định đề cập đến nhược điểm của kỹ thuật nào và được khắc phục bằng cách nào?</p>',
    options: [
      'Nhược điểm của hậu cắt tỉa (post-pruning); khắc phục bằng cách dừng sớm.',
      'Nhược điểm của dừng sớm (pre-pruning) khi có thể bỏ lỡ phép chia tốt ở tầng sâu hơn; khắc phục bằng phát triển cây đầy đủ rồi hậu cắt tỉa (CCP).',
      'Nhược điểm của Surrogate splits khi có quá nhiều giá trị NA.',
      'Nhược điểm của lối tắt sắp xếp cho biến phân loại đa lớp.'
    ],
    answerIndex: 1,
    solution:
      '<p>Slide Chương 6 (Tiêu chí dừng &amp; Cắt tỉa): Tiền cắt tỉa (pre-pruning) quá thiển cận nên dễ dừng ngay trước một nhánh tách rất tốt ở tầng dưới (horizon effect). Hậu cắt tỉa CCP nuôi cây đầy đủ $\\mathcal{T}_0$ rồi cắt ngược từ dưới lên.</p>'
  },
  {
    id: 'mcq-c6-4',
    chapter: 6,
    tag: 'Chương 6 — Surrogate Splits & Lối tắt biến phân loại',
    type: 'mcq',
    prompt:
      '<p>Theo slide Chương 6 (trang 42–47), cơ chế <strong>Surrogate splits (phép chia đại diện)</strong> hoạt động như thế nào để xử lý giá trị khuyết thiếu khi dự đoán?</p>',
    options: [
      'Thay thế giá trị khuyết bằng trung bình toàn tập dữ liệu trước khi đưa vào cây.',
      'Bỏ qua nút hiện tại và trả về luôn dự đoán của nút gốc.',
      'Khớp sẵn một cây quyết định cụt độ sâu 1 (decision stump) từ các đặc trưng còn lại để dự đoán lại chính điều kiện chia ban đầu (nhị phân trái/phải).',
      'Tạo thêm một nhánh thứ ba dành riêng cho giá trị NA (cây tam phân).'
    ],
    answerIndex: 2,
    solution:
      '<p>Slide Chương 6 (trang 46–47): Surrogate splits học sẵn decision stump độ sâu $1$ dùng các đặc trưng khác để bắt chước điều kiện chia chính (vd <code>Sepal.Length &lt; 5.8</code>), giúp định tuyến mẫu khuyết sang trái/phải lúc dự đoán.</p>'
  },

  // Chương 7 (indices: 1, 0, 3, 2)
  {
    id: 'mcq-c7-1',
    chapter: 7,
    tag: 'Chương 7 — Vai trò của mtry trong Random Forest',
    type: 'mcq',
    prompt:
      '<p>Mục đích chính của việc chỉ rút ngẫu nhiên <code>mtry</code> ($< p$) đặc trưng tại <em>mỗi nút phân chia</em> trong Random Forest (so với Bagging thuần túy) là gì?</p>',
    options: [
      'Tăng tương quan $\\rho$ giữa các cây để chúng đồng thuận cao hơn.',
      'Giảm tương quan $\\rho$ giữa các cây trong rừng, từ đó hạ thấp sàn phương sai $\\rho\\sigma^2$ của ensemble.',
      'Đảm bảo mọi cây đều có đúng 1 nút lá để tránh overfitting.',
      'Giúp Random Forest ngoại suy tuyến tính ra ngoài miền dữ liệu huấn luyện.'
    ],
    answerIndex: 1,
    solution:
      '<p>Từ công thức $\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1-\\rho}{M}\\sigma^2$, khi $M$ lớn phương sai tiến về $\\rho\\sigma^2$. Chọn ngẫu nhiên <code>mtry</code> đặc trưng tại mỗi nút ngăn các đặc trưng quá mạnh chi phối mọi cây, làm giảm $\\rho$ rõ rệt.</p>'
  },
  {
    id: 'mcq-c7-2',
    chapter: 7,
    tag: 'Chương 7 — Xác suất Ngoài túi (OOB)',
    type: 'mcq',
    prompt:
      '<p>Khi lấy mẫu bootstrap cỡ $n$ có hoàn lại từ tập dữ liệu cỡ $n$ ($n$ đủ lớn), tỷ lệ quan sát trung bình <strong>KHÔNG được chọn (Out-of-Bag — OOB)</strong> trong mỗi cây xấp xỉ bao nhiêu?</p>',
    options: [
      'Khoảng $36.8\\%$ ($1/e$).',
      'Khoảng $63.2\\%$ ($1 - 1/e$).',
      'Đúng $50\\%$.',
      'Khoảng $10\\%$.'
    ],
    answerIndex: 0,
    solution:
      '<p>Xác suất một quan sát không được chọn trong $n$ lần rút có hoàn lại là $(1 - 1/n)^n \\xrightarrow{n\\to\\infty} e^{-1} \\approx 0.368$ ($36.8\\%$). Phần trong túi (In-Bag) chiếm khoảng $63.2\\%$.</p>'
  },
  {
    id: 'mcq-c7-3',
    chapter: 7,
    tag: 'Chương 7 — Cơ chế Permutation Feature Importance',
    type: 'mcq',
    prompt:
      '<p>Khi tính <strong>Permutation Feature Importance (PFI)</strong> cho đặc trưng $x_j$ trên dữ liệu OOB của Random Forest, bước nào sau đây là <strong>ĐÚNG</strong>?</p>',
    options: [
      'Xóa hẳn cột $x_j$ khỏi tập huấn luyện và huấn luyện lại toàn bộ $M$ cây từ đầu.',
      'Thay toàn bộ cột $x_j$ bằng số $0$ rồi tính độ giảm Gini.',
      'PFI hoàn toàn không bị thiên lệch bởi đặc trưng có nhiều mức giá trị.',
      'Hoán vị ngẫu nhiên cột $x_j$ (bảo toàn phân phối biên, phá quan hệ với $y$) rồi đánh giá lại sai số OOB trên rừng đã huấn luyện mà không cần train lại.'
    ],
    answerIndex: 3,
    solution:
      '<p>Slide Chương 7: PFI hoán vị cột $x_j$ trên tập OOB (giữ nguyên phân phối biên, KHÔNG cần train lại rừng) rồi tính $\\widehat{\\text{FI}}_j = \\widehat{\\text{GE}}_{\\text{OOB}, j} - \\widehat{\\text{GE}}_{\\text{OOB}}$. Lưu ý cả PFI và MDI đều bị thiên lệch ưu ái đặc trưng có nhiều mức giá trị (Strobl et al., 2007).</p>'
  },
  {
    id: 'mcq-c7-4',
    chapter: 7,
    tag: 'Chương 7 — Điền khuyết dữ liệu lặp bằng Proximity',
    type: 'mcq',
    prompt:
      '<p>Trong quy trình 3 bước <strong>điền khuyết dữ liệu lặp bằng ma trận Độ gần gũi (Proximities)</strong> của Random Forest (slide Chương 7 trang 38–40), bước khởi tạo ban đầu và bước cập nhật giá trị khuyết diễn ra như thế nào?</p>',
    options: [
      'Khởi tạo bằng $0$, sau đó thay giá trị khuyết bằng dự đoán hồi quy tuyến tính.',
      'Xóa toàn bộ hàng có giá trị khuyết rồi huấn luyện cây quyết định.',
      'Khởi tạo giá trị khuyết bằng trung vị (median), sau đó lặp lại việc tính ma trận độ gần gũi và cập nhật giá trị khuyết bằng trung bình có trọng số theo độ gần gũi.',
      'Khởi tạo bằng giá trị lớn nhất của cột, rồi thay bằng giá trị của láng giềng xa nhất.'
    ],
    answerIndex: 2,
    solution:
      '<p>Slide Chương 7 (trang 38–40): (B1) Thay tạm NA bằng trung vị $\\to$ (B2) Tính ma trận độ gần gũi $n\\times n$ $\\to$ (B3) Thay NA ở $x^{(i)}$ bằng trung bình có trọng số tỷ lệ thuận với độ gần gũi $\\text{prox}(x^{(i)}, x^{(j)})$ của các mẫu không khuyết $\\to$ lặp B2–B3.</p>'
  },

  // Chương 8 (indices: 0, 2, 3, 1)
  {
    id: 'mcq-c8-1',
    chapter: 8,
    tag: 'Chương 8 — Vai trò hàm kích hoạt phi tuyến',
    type: 'mcq',
    prompt:
      '<p>Điều gì xảy ra nếu tất cả các tầng ẩn trong một mạng nơ-ron đa tầng (MLP) chỉ sử dụng <strong>hàm kích hoạt tuyến tính</strong> $\\sigma(v) = v$?</p>',
    options: [
      'Toàn bộ mạng nhiều tầng suy biến về mặt toán học thành một phép biến đổi tuyến tính duy nhất (không biểu diễn được bài toán phi tuyến như XOR).',
      'Mạng vẫn học được mọi hàm phi tuyến nhờ có nhiều tầng ẩn xếp chồng.',
      'Mạng sẽ tự động kích hoạt cơ chế lan truyền ngược bậc hai.',
      'Hàm rủi ro thực nghiệm sẽ có đúng $0$ tham số.'
    ],
    answerIndex: 0,
    solution:
      '<p>Hợp thành của nhiều phép biến đổi affine ($W_2^\\top(W_1^\\top x + b_1) + b_2 = W_{\\text{eff}}^\\top x + b_{\\text{eff}}$) vẫn chỉ là một hàm tuyến tính. Do đó bắt buộc phải có hàm kích hoạt phi tuyến ở tầng ẩn.</p>'
  },
  {
    id: 'mcq-c8-2',
    chapter: 8,
    tag: 'Chương 8 — Hàm kích hoạt tầng đầu ra',
    type: 'mcq',
    prompt:
      '<p>Cặp lựa chọn <strong>hàm kích hoạt tầng đầu ra $\\tau$</strong> tương ứng với 3 bài toán (1) Hồi quy, (2) Phân loại nhị phân, (3) Phân loại đa lớp ($g \\ge 3$) chuẩn nhất là gì?</p>',
    options: [
      '(1) ReLU — (2) Identity — (3) Sigmoid.',
      '(1) Softmax — (2) ReLU — (3) Tanh.',
      '(1) Identity — (2) Sigmoid — (3) Softmax.',
      '(1) Tanh — (2) Softmax — (3) Identity.'
    ],
    answerIndex: 2,
    solution:
      '<p>Hồi quy cần đầu ra thực không bị chặn $\\Rightarrow$ Identity $\\tau(v) = v$; Phân loại nhị phân cần 1 xác suất $\\in (0,1) \\Rightarrow$ Sigmoid; Đa lớp cần vector xác suất có tổng bằng $1 \\Rightarrow$ Softmax.</p>'
  },
  {
    id: 'mcq-c8-3',
    chapter: 8,
    tag: 'Chương 8 — ReLU vs Sigmoid & Vanishing Gradient',
    type: 'mcq',
    prompt:
      '<p>Vì sao hàm kích hoạt <strong>ReLU</strong> thường được ưa chuộng hơn <strong>Sigmoid</strong> ở các tầng ẩn của mạng nơ-ron sâu?</p>',
    options: [
      'Vì ReLU biến hàm mất mát của MLP thành hàm lồi ngặt có nghiệm giải tích.',
      'Vì ReLU luôn tạo đầu ra nằm trong khoảng $(0, 1)$ có tổng bằng $1$.',
      'Vì ReLU không cần khởi tạo trọng số ngẫu nhiên.',
      'Vì đạo hàm của Sigmoid có cực đại chỉ bằng $0.25$ nên nhân dồn qua nhiều tầng dễ gây triệt tiêu gradient (vanishing gradient), còn ReLU có đạo hàm bằng $1$ khi $v > 0$.'
    ],
    answerIndex: 3,
    solution:
      '<p>Với Sigmoid, $\\sigma\'(v) = \\sigma(v)(1-\\sigma(v)) \\le 0.25$, khi lan truyền ngược qua nhiều tầng tích các đạo hàm nhỏ tiến nhanh về $0$ (vanishing gradient). ReLU có đạo hàm bằng $1$ trên vùng $v > 0$, giảm hẳn hiện tượng này.</p>'
  },
  {
    id: 'mcq-c8-4',
    chapter: 8,
    tag: 'Chương 8 — Khởi tạo trọng số & Tính không lồi của MLP',
    type: 'mcq',
    prompt:
      '<p>Vì sao khi huấn luyện mạng MLP bằng Backpropagation + SGD, người ta <strong>KHÔNG</strong> khởi tạo toàn bộ ma trận trọng số $W$ bằng $0$?</p>',
    options: [
      'Vì khởi tạo bằng $0$ làm đạo hàm hàm mất mát tiến ra vô cùng ngay ở bước đầu tiên.',
      'Vì mọi nơ-ron trong cùng tầng ẩn sẽ nhận cùng đầu vào, cùng gradient và cập nhật giống hệt nhau (không phá vỡ được tính đối xứng).',
      'Vì hàm rủi ro thực nghiệm của MLP là hàm lồi ngặt nên phải khởi tạo bằng số dương.',
      'Vì ma trận trọng số $W$ bắt buộc phải là ma trận đối xứng khả nghịch.'
    ],
    answerIndex: 1,
    solution:
      '<p>Nếu tất cả trọng số đều bằng $0$, mọi nơ-ron ẩn cùng tầng hoàn toàn đối xứng (cùng đầu ra và cùng gradient) nên học hệt như nhau thành 1 nơ-ron duy nhất. Phải khởi tạo ngẫu nhiên nhỏ để phá vỡ đối xứng.</p>'
  }
];

/**
 * Returns full Chapter Drill bank combining all conceptual MCQs and all numerical questions from fixed exams.
 */
export function getAllDrillQuestions() {
  const numericals = [];
  for (const exam of MOCK_EXAMS) {
    for (const q of exam.questions) {
      if (q.type === 'numerical') {
        numericals.push({
          ...q,
          sourceLabel: exam.code
        });
      }
    }
  }
  const conceptuals = CONCEPTUAL_QUESTIONS.map((q) => ({
    ...q,
    sourceLabel: 'Lý thuyết'
  }));
  return [...numericals, ...conceptuals];
}

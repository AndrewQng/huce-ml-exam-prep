import { MOCK_EXAMS } from './mock-exams.js';

/**
 * 24 Conceptual MCQ questions (3 per chapter across all 8 chapters)
 * targeting real exam misconceptions and slide traps.
 */
export const CONCEPTUAL_QUESTIONS = [
  // Chương 1
  {
    id: 'mcq-c1-1',
    chapter: 1,
    tag: 'Chương 1 — Mã hóa Dummy & Đa cộng tuyến',
    type: 'mcq',
    prompt:
      '<p>Vì sao trong mô hình Hồi quy tuyến tính có hệ số tự do $\\theta_0$, ta ưu tiên <strong>Dummy encoding ($k-1$ biến)</strong> thay vì <strong>One-hot encoding ($k$ biến)</strong> cho một đặc trưng phân loại có $k$ mức?</p>',
    options: [
      'Để tổng của k cột biến giả bằng 1 trùng tuyến tính với cột hằng số 1, giúp ma trận thiết kế giàu thông tin hơn.',
      'Để tránh đa cộng tuyến hoàn hảo giữa tổng $k$ cột biến giả và cột hằng số $1$, đảm bảo $X^\\top X$ khả nghịch.',
      'Vì Dummy encoding luôn tạo nhiều đặc trưng hơn One-hot encoding.',
      'Vì hồi quy tuyến tính không thể nhận các giá trị 0 và 1.'
    ],
    answerIndex: 1,
    solution:
      '<p>Nếu dùng One-hot ($k$ cột) cùng cột hằng số $1$ của $\\theta_0$, ta có $x_{a} + x_{b} + \\dots = 1$ (phụ thuộc tuyến tính hoàn hảo) làm $X^\\top X$ bị suy biến (không khả nghịch). Dummy encoding bỏ 1 mức làm baseline ($k-1$ cột) để khử suy biến.</p>'
  },
  {
    id: 'mcq-c1-2',
    chapter: 1,
    tag: 'Chương 1 — Quá trình sinh dữ liệu (i.i.d.)',
    type: 'mcq',
    prompt:
      '<p>Loại dữ liệu nào sau đây là ví dụ điển hình <strong>vi phạm giả định i.i.d.</strong> (độc lập và cùng phân phối) được nêu trong slide Chương 1?</p>',
    options: [
      'Tập dữ liệu hoa diên vĩ Iris (150 mẫu đo độc lập).',
      'Dữ liệu chuỗi thời gian (Time series) như giá cổ phiếu theo từng ngày liên tiếp.',
      'Tập dữ liệu đo chiều cao và cân nặng của 500 sinh viên chọn ngẫu nhiên.',
      'Dữ liệu ảnh phân loại chó và mèo rút mẫu ngẫu nhiên.'
    ],
    answerIndex: 1,
    solution:
      '<p>Trong chuỗi thời gian (time series), quan sát ở thời điểm $t$ phụ thuộc vào các thời điểm trước $t-1, t-2,\\dots$ và phân phối có thể biến đổi theo thời gian (xu hướng/mùa vụ), vi phạm giả định i.i.d.</p>'
  },
  {
    id: 'mcq-c1-3',
    chapter: 1,
    tag: 'Chương 1 — Tham số vs Siêu tham số & Tối ưu',
    type: 'mcq',
    prompt:
      '<p>Trong mạng hàm cơ sở xuyên tâm (RBF) $f(x) = \\sum_{i=1}^k a_i \\exp(-\\beta\\|x - c_i\\|^2)$ (slide Chương 1), cặp đại lượng nào sau đây là <strong>siêu tham số (hyperparameters)</strong>?</p>',
    options: [
      'Trọng số $a_i$ và các tâm $c_i$.',
      'Số lượng hàm cơ sở $k$ và băng thông $\\beta$.',
      'Giá trị dự đoán f(x) và nhãn y.',
      'Ma trận Hessian và đạo hàm bậc nhất.'
    ],
    answerIndex: 1,
    solution:
      '<p>Theo slide Chương 1 (trang 36): $a_i$ và $c_i$ là tham số học từ dữ liệu; số lượng tâm $k$ và băng thông $\\beta$ là <strong>siêu tham số</strong> cấu hình trước khi huấn luyện.</p>'
  },

  // Chương 2
  {
    id: 'mcq-c2-1',
    chapter: 2,
    tag: 'Chương 2 — Bản chất Hồi quy đa thức',
    type: 'mcq',
    prompt:
      '<p>Phát biểu nào sau đây mô tả <strong>ĐÚNG</strong> về mô hình hồi quy đa thức $f(x) = \\theta_0 + \\theta_1 x + \\theta_2 x^2 + \\theta_3 x^3$?</p>',
    options: [
      'Không tuyến tính theo cả biến đầu vào x lẫn tham số θ nên không thể giải bằng OLS.',
      'Phi tuyến theo biến đầu vào x nhưng vẫn tuyến tính theo tham số θ, do đó vẫn giải được trực tiếp bằng phương trình chuẩn OLS.',
      'Tuyến tính theo biến đầu vào x nhưng phi tuyến theo tham số θ.',
      'Luôn cải thiện sai số kiểm thử khi tăng bậc đa thức d càng cao.'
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
      '<p>So sánh giữa hồi quy tuyến tính dùng hàm mất mát <strong>L1 (LAD)</strong> và <strong>L2 (OLS)</strong>, phát biểu nào là <strong>ĐÚNG</strong>?</p>',
    options: [
      'L1 không lồi nên không thể tìm cực tiểu toàn cục.',
      'L1 lồi, bền vững hơn nhiều trước điểm dị biệt (outliers), nhưng không khả vi tại 0 và không có nghiệm giải tích.',
      'L2 bền vững trước outliers hơn L1 vì bình phương giúp thu nhỏ các phần dư lớn.',
      'L1 có tốc độ tính toán nhanh hơn L2 trên mọi kích thước dữ liệu.'
    ],
    answerIndex: 1,
    solution:
      '<p>Mất mát L1 $L(y, f(x)) = |y - f(x)|$ vẫn <strong>lồi</strong> và bền vững trước outlier hơn L2 (L2 làm phần dư tăng 3 lần thành mất mát tăng 9 lần), nhưng không khả vi tại $y - f(x)=0$, không có nghiệm đóng và tối ưu chậm hơn L2.</p>'
  },
  {
    id: 'mcq-c2-3',
    chapter: 2,
    tag: 'Chương 2 — Điều quy hóa Ridge vs Lasso',
    type: 'mcq',
    prompt:
      '<p>Sự khác biệt quan trọng nhất giữa <strong>Lasso (L1 regularization)</strong> và <strong>Ridge (L2 regularization)</strong> trong hồi quy tuyến tính là gì?</p>',
    options: [
      'Ridge có thể ép chính xác nhiều hệ số $\\theta_j$ về đúng $0$ để chọn đặc trưng, còn Lasso thì không.',
      'Lasso có thể ép nhiều hệ số $\\theta_j$ về đúng $0$ (nghiệm thưa — chọn đặc trưng), còn Ridge chỉ co các hệ số về gần $0$.',
      'Cả Ridge và Lasso đều phải phạt mạnh hệ số tự do $\\theta_0$.',
      'Ridge và Lasso không cần chuẩn hóa thang đo đặc trưng trước khi huấn luyện.'
    ],
    answerIndex: 1,
    solution:
      '<p>Phạt L1 ($\\lambda \\sum |\\theta_j|$) tạo nghiệm thưa (ép nhiều $\\theta_j = 0$, giúp chọn đặc trưng). Phạt L2 ($\\lambda \\sum \\theta_j^2$) co đồng đều các hệ số gần 0 và xử lý đa cộng tuyến. Cả hai đều không phạt $\\theta_0$ và cần chuẩn hóa thang đo trước.</p>'
  },

  // Chương 3
  {
    id: 'mcq-c3-1',
    chapter: 3,
    tag: 'Chương 3 — Hồi quy Logistic & Tối ưu',
    type: 'mcq',
    prompt:
      '<p>Điều gì xảy ra khi huấn luyện <strong>Hồi quy Logistic không có điều quy hóa (regularization)</strong> trên một tập dữ liệu <em>phân tách tuyến tính hoàn hảo</em>?</p>',
    options: [
      'Nghiệm hội tụ nhanh hơn về vector trọng số có chuẩn nhỏ nhất.',
      'Vector tham số $\\|\\theta\\|$ tiến tới vô cùng và thuật toán tối ưu không hội tụ.',
      'Hàm mất mát Log-loss trở thành hàm không lồi với vô số cực tiểu địa phương.',
      'Hồi quy Logistic tự động chuyển thành LDA.'
    ],
    answerIndex: 1,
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
      'LDA thường tổng quát hóa tốt hơn QDA vì QDA phải ước lượng quá nhiều tham số hiệp phương sai dẫn tới phương sai cao (overfitting).',
      'LDA và QDA cho cùng một ranh giới quyết định bậc hai.',
      'QDA không ước lượng được kỳ vọng μ_k.'
    ],
    answerIndex: 1,
    solution:
      '<p>Slide Chương 3 (trang 56): QDA cần ước lượng $g \\cdot \\frac{p(p+1)}{2}$ tham số hiệp phương sai (tăng bậc hai theo $p$). Khi $p$ lớn, phương sai ước lượng quá cao gây overfitting, nên mô hình đơn giản hơn là LDA thường thắng trên tập test.</p>'
  },
  {
    id: 'mcq-c3-3',
    chapter: 3,
    tag: 'Chương 3 — Gaussian Naive Bayes',
    type: 'mcq',
    prompt:
      '<p>Mối liên hệ toán học giữa <strong>Gaussian Naive Bayes</strong> và <strong>QDA</strong> là gì?</p>',
    options: [
      'Gaussian Naive Bayes là trường hợp riêng của QDA khi mọi ma trận hiệp phương sai Σ_k đều là ma trận đường chéo.',
      'Gaussian Naive Bayes là trường hợp riêng của LDA khi các lớp có xác suất tiên nghiệm bằng nhau.',
      'Gaussian Naive Bayes thuộc tiếp cận Phân biệt nên không có liên hệ với QDA.',
      'Gaussian Naive Bayes ước lượng nhiều tham số hơn QDA.'
    ],
    answerIndex: 0,
    solution:
      '<p>Giả định độc lập có điều kiện giữa các đặc trưng $x_1,\\dots,x_p$ khi biết $y=k$ trong phân phối Chuẩn đa biến tương đương mọi hiệp phương sai chéo bằng $0$, tức $\\Sigma_k = \\text{diag}(\\sigma_{k1}^2,\\dots,\\sigma_{kp}^2)$.</p>'
  },

  // Chương 4
  {
    id: 'mcq-c4-1',
    chapter: 4,
    tag: 'Chương 4 — Thiên lệch của Train Error & CV',
    type: 'mcq',
    prompt:
      '<p>Nhận định nào sau đây là <strong>ĐÚNG</strong> về thiên lệch (bias) của sai số huấn luyện và ước lượng tái lấy mẫu (như $k$-fold CV)?</p>',
    options: [
      'Sai số huấn luyện bị thiên lệch bi quan; k-fold CV bị thiên lệch lạc quan.',
      'Sai số huấn luyện bị thiên lệch lạc quan; k-fold CV bị thiên lệch bi quan nhẹ (vì tập train mỗi fold nhỏ hơn n).',
      'Cả sai số huấn luyện lẫn k-fold CV đều không chệch.',
      'LOO-CV (k = n) luôn có phương sai thấp nhất trong mọi phương pháp tái lấy mẫu.'
    ],
    answerIndex: 1,
    solution:
      '<p>Sai số huấn luyện luôn đánh giá quá lạc quan (đặc biệt 1-NN cho train error = 0). Ngược lại, $k$-fold CV chỉ huấn luyện trên $\\frac{k-1}{k}n < n$ mẫu nên có <strong>thiên lệch bi quan</strong>. LOO-CV hầu như không chệch nhưng lại có phương sai cao.</p>'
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
      'Gấp đôi: $\\rho_{\\text{BS,MC}} = 2 \\cdot \\rho_{\\text{BS}}$.',
      'Bằng một nửa: $\\rho_{\\text{BS,MC}} = 0.5 \\cdot \\rho_{\\text{BS}}$.',
      'Bằng bình phương: $\\rho_{\\text{BS,MC}} = (\\rho_{\\text{BS}})^2$.'
    ],
    answerIndex: 1,
    solution:
      '<p>Với $g=2$, $o_0 = 1 - y$ và $\\hat{\\pi}_0 = 1 - \\hat{\\pi}_1$, nên $(\\hat{\\pi}_0 - o_0)^2 = (\\hat{\\pi}_1 - y)^2$. Cộng cả 2 lớp lại cho $\\rho_{\\text{BS,MC}} = 2\\,\\rho_{\\text{BS}}$.</p>'
  },
  {
    id: 'mcq-c4-3',
    chapter: 4,
    tag: 'Chương 4 — Tái lấy mẫu theo nhóm (Grouped CV)',
    type: 'mcq',
    prompt:
      '<p>Một tập dữ liệu y tế gồm 500 ảnh X-quang chụp từ 100 bệnh nhân (mỗi bệnh nhân có 5 ảnh). Để đánh giá trung thực sai số tổng quát hóa trên bệnh nhân mới, ta phải dùng chiến lược nào?</p>',
    options: [
      'Chia ngẫu nhiên 500 ảnh theo 5-fold CV thông thường.',
      'Leave-One-Object-Out / Grouped CV: toàn bộ 5 ảnh của cùng một bệnh nhân phải nằm trọn trong tập train hoặc trọn trong tập test.',
      'Bootstrap có hoàn lại trên 500 ảnh.',
      'Dùng 1-NN và đánh giá bằng sai số huấn luyện.'
    ],
    answerIndex: 1,
    solution:
      '<p>Slide Chương 4 (Leave-One-Object-Out): Nhiều quan sát từ cùng 1 đối tượng vi phạm i.i.d. Nếu tách ngẫu nhiên theo ảnh, mô hình sẽ "nhớ mặt" bệnh nhân từ tập train gây rò rỉ dữ liệu và đánh giá lạc quan giả tạo.</p>'
  },

  // Chương 5
  {
    id: 'mcq-c5-1',
    chapter: 5,
    tag: 'Chương 5 — Ảnh hưởng của k trong k-NN',
    type: 'mcq',
    prompt:
      '<p>Khi giảm siêu tham số $k$ của thuật toán k-NN xuống rất nhỏ (ví dụ $k = 1$), hiện tượng nào xảy ra?</p>',
    options: [
      'Ranh giới quyết định trở nên rất mượt, độ chệch (bias) tăng mạnh, dễ underfitting.',
      'Sai số huấn luyện tiến về 0, ranh giới quyết định gấp khúc (wiggly), phương sai cao và dễ overfitting.',
      'Chi phí bộ nhớ lưu trữ tập huấn luyện giảm xuống còn 1/k.',
      'Thuật toán trở nên hoàn toàn miễn nhiễm với đặc trưng nhiễu.'
    ],
    answerIndex: 1,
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
      'Fit StandardScaler trên toàn bộ X trước khi chia train/test để trung bình và độ lệch chuẩn chính xác nhất.',
      'Chia train/test trước, sau đó gọi fit_transform() trên X_train và chỉ gọi transform() trên X_test.',
      'Gọi fit_transform() riêng trên X_train và gọi lại fit_transform() riêng trên X_test.',
      'k-NN bất biến với thang đo nên không cần chuẩn hóa.'
    ],
    answerIndex: 1,
    solution:
      '<p>Quy tắc chống Data Leakage (TH Buổi 1 & 2): Mọi tham số tiền xử lý (mean, std) chỉ được học trên tập Train (<code>fit_transform</code>), rồi áp nguyên tham số đó lên tập Test bằng <code>transform</code>.</p>'
  },
  {
    id: 'mcq-c5-3',
    chapter: 5,
    tag: 'Chương 5 — Khoảng cách Gower',
    type: 'mcq',
    prompt:
      '<p>Trong công thức khoảng cách Gower $d_{\\text{gower}}(x, \\tilde{x}) = \\frac{\\sum_{j=1}^p \\delta_j d_j}{\\sum_{j=1}^p \\delta_j}$, khi nào trọng số $\\delta_j$ nhận giá trị bằng <strong>$0$</strong>?</p>',
    options: [
      'Khi hai quan sát có cùng giá trị ở đặc trưng phân loại thứ j.',
      'Khi đặc trưng thứ j bị khuyết thiếu (NA) ở ít nhất 1 trong 2 quan sát, hoặc là biến nhị phân bất đối xứng mà cả 2 đều bằng 0.',
      'Khi đặc trưng thứ j là biến số thực liên tục.',
      'Khi khoảng biến thiên range_j lớn hơn 1000.'
    ],
    answerIndex: 1,
    solution:
      '<p>Slide slides-knn (trang 9): $\\delta_j = 0$ khi ít nhất 1 trong 2 quan sát bị <code>NA</code> ở đặc trưng $j$, hoặc biến nhị phân bất đối xứng mà cả hai cùng bằng $0$ (đều không có thuộc tính hiếm). Khi hai quan sát giống nhau ở biến định danh hợp lệ thì $\\delta_j = 1$ còn $d_j = 0$.</p>'
  },

  // Chương 6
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
      'Vì Gini và Entropy nhạy hơn với thay đổi xác suất lớp, ưu tiên tạo nút con thuần khiết hơn ngay cả khi hai phép chia có cùng MCE.',
      'Vì MCE chỉ dùng được cho bài toán hồi quy.',
      'Vì Gini có độ phức tạp tính toán O(1) không phụ thuộc số mẫu.'
    ],
    answerIndex: 1,
    solution:
      '<p>Slide Chương 6 (trang 34–35): MCE không khả vi KHÔNG phải rào cản của CART (vì CART tối ưu bằng tìm kiếm rời rạc), nhưng MCE có thể đánh giá ngang nhau hai phép chia khác hẳn độ thuần khiết (vd $(300,100)|(100,300)$ vs $(400,200)|(0,200)$ đều có MCE $= 0.25$), trong khi Gini và Entropy chọn ngay nút thuần khiết.</p>'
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
      '<p>Slide Chương 6 (Tiêu chí dừng & Cắt tỉa): Tiền cắt tỉa (pre-pruning) quá thiển cận nên dễ dừng ngay trước một nhánh tách rất tốt ở tầng dưới (horizon effect). Hậu cắt tỉa CCP khắc phục bằng cách nuôi cây đầy đủ $\\mathcal{T}_0$ rồi cắt ngược từ dưới lên.</p>'
  },

  // Chương 7
  {
    id: 'mcq-c7-1',
    chapter: 7,
    tag: 'Chương 7 — Vai trò của mtry trong Random Forest',
    type: 'mcq',
    prompt:
      '<p>Mục đích chính của việc chỉ rút ngẫu nhiên <code>mtry</code> ($< p$) đặc trưng tại <em>mỗi nút phân chia</em> trong Random Forest (so với Bagging thuần túy) là gì?</p>',
    options: [
      'Tăng tương quan ρ giữa các cây để chúng đồng thuận cao hơn.',
      'Giảm tương quan ρ giữa các cây trong rừng, từ đó hạ thấp sàn phương sai ρσ² của ensemble.',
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
      'Khoảng 63.2% (1 - 1/e).',
      'Khoảng 36.8% (1/e).',
      'Đúng 50%.',
      'Khoảng 10%.'
    ],
    answerIndex: 1,
    solution:
      '<p>Xác suất một quan sát không được chọn trong $n$ lần rút có hoàn lại là $(1 - 1/n)^n \\xrightarrow{n\\to\\infty} e^{-1} \\approx 0.368$ (36.8%). Phần trong túi (In-Bag) chiếm khoảng $63.2\\%$.</p>'
  },
  {
    id: 'mcq-c7-3',
    chapter: 7,
    tag: 'Chương 7 — Cơ chế Permutation Feature Importance',
    type: 'mcq',
    prompt:
      '<p>Khi tính <strong>Permutation Feature Importance (PFI)</strong> cho đặc trưng $x_j$ trên dữ liệu OOB của Random Forest, bước nào sau đây là <strong>ĐÚNG</strong>?</p>',
    options: [
      'Xóa hẳn cột x_j khỏi tập huấn luyện và huấn luyện lại toàn bộ M cây từ đầu.',
      'Hoán vị ngẫu nhiên các giá trị của cột x_j (bảo toàn phân phối biên, phá quan hệ với y) rồi đánh giá lại sai số OOB trên rừng đã huấn luyện mà không cần train lại.',
      'Thay toàn bộ cột x_j bằng số 0 rồi tính độ giảm Gini.',
      'PFI hoàn toàn không bị thiên lệch bởi đặc trưng có nhiều mức giá trị.'
    ],
    answerIndex: 1,
    solution:
      '<p>Slide Chương 7: PFI hoán vị cột $x_j$ trên tập OOB (giữ nguyên phân phối biên, KHÔNG cần train lại rừng) rồi tính $\\widehat{\\text{FI}}_j = \\widehat{\\text{GE}}_{\\text{OOB}, j} - \\widehat{\\text{GE}}_{\\text{OOB}}$. Lưu ý cả PFI và MDI đều bị thiên lệch ưu ái đặc trưng có nhiều mức giá trị.</p>'
  },

  // Chương 8
  {
    id: 'mcq-c8-1',
    chapter: 8,
    tag: 'Chương 8 — Vai trò hàm kích hoạt phi tuyến',
    type: 'mcq',
    prompt:
      '<p>Điều gì xảy ra nếu tất cả các tầng ẩn trong một mạng nơ-ron đa tầng (MLP) chỉ sử dụng <strong>hàm kích hoạt tuyến tính</strong> $\\sigma(v) = v$?</p>',
    options: [
      'Mạng vẫn học được mọi hàm phi tuyến nhờ có nhiều tầng ẩn xếp chồng.',
      'Toàn bộ mạng nhiều tầng suy biến về mặt toán học thành một phép biến đổi tuyến tính duy nhất (không biểu diễn được bài toán phi tuyến như XOR).',
      'Mạng sẽ tự động kích hoạt cơ chế lan truyền ngược bậc hai.',
      'Hàm rủi ro thực nghiệm sẽ có đúng 0 tham số.'
    ],
    answerIndex: 1,
    solution:
      '<p>Hợp thành của nhiều phép biến đổi affine ($W_2^\\top(W_1^\\top x + b_1) + b_2 = W_{\\text{eff}}^\\top x + b_{\\text{eff}}$) vẫn chỉ là một hàm tuyến tính. Do đó bắt buộc phải có hàm kích hoạt phi tuyến (như ReLU, Sigmoid, Tanh) ở tầng ẩn.</p>'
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
      '(1) Identity — (2) Sigmoid — (3) Softmax.',
      '(1) Softmax — (2) ReLU — (3) Tanh.',
      '(1) Tanh — (2) Softmax — (3) Identity.'
    ],
    answerIndex: 1,
    solution:
      '<p>Hồi quy cần đầu ra thực không bị chặn $\\Rightarrow$ Identity $\\tau(v) = v$; Phân loại nhị phân cần 1 xác suất $\\in (0,1) \\Rightarrow$ Sigmoid; Đa lớp cần vector xác suất có tổng bằng $1 \\Rightarrow$ Softmax.</p>'
  },
  {
    id: 'mcq-c8-3',
    chapter: 8,
    tag: 'Chương 8 — Tối ưu hóa MLP & Vanishing Gradient',
    type: 'mcq',
    prompt:
      '<p>Vì sao hàm kích hoạt <strong>ReLU</strong> thường được ưa chuộng hơn <strong>Sigmoid</strong> ở các tầng ẩn của mạng nơ-ron sâu?</p>',
    options: [
      'Vì ReLU biến hàm mất mát của MLP thành hàm lồi ngặt có nghiệm giải tích.',
      'Vì đạo hàm của Sigmoid có cực đại chỉ bằng 0.25 nên nhân dồn qua nhiều tầng dễ gây triệt tiêu gradient (vanishing gradient), còn ReLU có đạo hàm bằng 1 khi v > 0.',
      'Vì ReLU luôn tạo đầu ra nằm trong khoảng (0, 1) có tổng bằng 1.',
      'Vì ReLU không cần khởi tạo trọng số ngẫu nhiên.'
    ],
    answerIndex: 1,
    solution:
      '<p>Với Sigmoid, $\\sigma\'(v) = \\sigma(v)(1-\\sigma(v)) \\le 0.25$, khi lan truyền ngược qua nhiều tầng tích các đạo hàm nhỏ tiến nhanh về $0$ (vanishing gradient). ReLU có đạo hàm bằng $1$ trên vùng $v > 0$, giảm hẳn hiện tượng này.</p>'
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

import { MOCK_EXAMS } from './mock-exams.js?v=20261221a';
import { EXTRA_CHAPTER_QUESTIONS } from './drill-extra.js?v=20261220e';
import { HARD_EXTRA_QUESTIONS, HARD_MOCK_EXAMS } from './hard-bank.js?v=20261221a';

/**
 * 32 Conceptual MCQ questions (4 per chapter across all 8 chapters).
 * 100% pure lecture slide content (Ch.1-Ch.8), natural plain Vietnamese,
 * and evenly balanced answerIndex distribution: 8 each for A(0), B(1), C(2), D(3).
 */
export const CONCEPTUAL_QUESTIONS = [
  // Chương 1 (indices: 2, 0, 1, 3)
  {
    id: 'mcq-c1-1',
    chapter: 1,
    tag: 'Ch.1: Mã hóa Dummy và đa cộng tuyến',
    type: 'mcq',
    prompt:
      '<p>Vì sao trong hồi quy tuyến tính có hệ số tự do $\\theta_0$, ta nên dùng <strong>Dummy encoding ($k-1$ cột)</strong> thay cho <strong>One-hot encoding ($k$ cột)</strong> với biến phân loại có $k$ mức?</p>',
    options: [
      'Để tổng của $k$ cột giả bằng $1$ trùng với cột hằng số $1$, giúp ma trận thiết kế có thêm thông tin.',
      'Vì Dummy encoding luôn tạo ra nhiều đặc trưng hơn One-hot encoding.',
      'Để tránh đa cộng tuyến hoàn hảo giữa tổng $k$ cột giả và cột hằng số $1$, giúp $X^\\top X$ khả nghịch.',
      'Vì hồi quy tuyến tính không xử lý được giá trị $0$ và $1$.'
    ],
    answerIndex: 2,
    solution:
      '<p>Nếu dùng One-hot ($k$ cột) cùng cột hằng số $1$ của $\\theta_0$, tổng $k$ cột giả luôn bằng $1$ nên ma trận $X^\\top X$ bị suy biến. Dummy encoding bỏ một mức làm mốc ($k-1$ cột) để khử phụ thuộc tuyến tính này.</p>'
  },
  {
    id: 'mcq-c1-2',
    chapter: 1,
    tag: 'Ch.1: Giả định dữ liệu i.i.d.',
    type: 'mcq',
    prompt:
      '<p>Loại dữ liệu nào sau đây <strong>vi phạm giả định i.i.d.</strong> (các mẫu độc lập và cùng phân phối) trong slide Ch.1?</p>',
    options: [
      'Dữ liệu chuỗi thời gian (Time series) như giá cổ phiếu hoặc lưu lượng xe theo từng ngày liên tiếp.',
      'Tập dữ liệu hoa diên vĩ Iris ($150$ mẫu đo độc lập).',
      'Tập dữ liệu đo chiều cao và cân nặng của $500$ sinh viên chọn ngẫu nhiên.',
      'Dữ liệu ảnh phân loại chó và mèo rút mẫu ngẫu nhiên.'
    ],
    answerIndex: 0,
    solution:
      '<p>Trong chuỗi thời gian, quan sát ở thời điểm sau phụ thuộc vào các thời điểm trước và phân phối có thể đổi theo xu hướng hay mùa vụ, nên vi phạm giả định i.i.d.</p>'
  },
  {
    id: 'mcq-c1-3',
    chapter: 1,
    tag: 'Ch.1: Tham số và siêu tham số (Mạng RBF)',
    type: 'mcq',
    prompt:
      '<p>Trong mạng RBF Gauss $f(x) = \\sum_{i=1}^k a_i \\exp(-\\beta\\|x - c_i\\|^2)$ (slide Ch.1 trang 36), cặp đại lượng nào là <strong>siêu tham số</strong>?</p>',
    options: [
      'Trọng số $a_i$ và các tâm $c_i$.',
      'Số lượng hàm cơ sở $k$ và băng thông $\\beta$.',
      'Giá trị dự đoán $f(x)$ và nhãn $y$.',
      'Ma trận Hessian và đạo hàm bậc nhất.'
    ],
    answerIndex: 1,
    solution:
      '<p>Trọng số $a_i$ và tâm $c_i$ là tham số học từ dữ liệu. Số tâm $k$ và băng thông $\\beta$ là siêu tham số phải chọn trước khi huấn luyện.</p>'
  },
  {
    id: 'mcq-c1-4',
    chapter: 1,
    tag: 'Ch.1: Điều kiện cực tiểu và phương pháp tối ưu',
    type: 'mcq',
    prompt:
      '<p>Theo slide Ch.1 (trang 57 và 63), phát biểu nào sau đây <strong>ĐÚNG</strong> về điều kiện tối ưu và thuật toán tối ưu?</p>',
    options: [
      'Chỉ cần đạo hàm bậc nhất bằng $0$ là đủ kết luận điểm đó là cực tiểu toàn cục.',
      'Gradient Descent là phương pháp tối ưu bậc 2 sử dụng ma trận Hessian.',
      'Tốc độ học $\\alpha$ càng lớn thì Gradient Descent càng hội tụ nhanh và chính xác.',
      'Với hàm khả vi liên tục, điểm dừng có Hessian xác định dương là cực tiểu địa phương; Newton-Raphson là phương pháp bậc 2 dùng Hessian.'
    ],
    answerIndex: 3,
    solution:
      '<p>Điểm dừng kèm Hessian xác định dương là điều kiện đủ cực tiểu địa phương. Gradient Descent là bậc 1, Newton-Raphson là bậc 2, còn chọn $\\alpha$ quá lớn dễ gây phân kỳ.</p>'
  },

  // Chương 2 (indices: 1, 3, 0, 2)
  {
    id: 'mcq-c2-1',
    chapter: 2,
    tag: 'Ch.2: Bản chất hồi quy đa thức',
    type: 'mcq',
    prompt:
      '<p>Phát biểu nào sau đây <strong>ĐÚNG</strong> về mô hình hồi quy đa thức $f(x) = \\theta_0 + \\theta_1 x + \\theta_2 x^2 + \\theta_3 x^3$?</p>',
    options: [
      'Phi tuyến theo cả $x$ lẫn tham số $\\theta$ nên không giải được bằng OLS.',
      'Phi tuyến theo biến đầu vào $x$ nhưng vẫn tuyến tính theo tham số $\\theta$, nên giải được bằng phương trình chuẩn OLS.',
      'Tuyến tính theo biến đầu vào $x$ nhưng phi tuyến theo tham số $\\theta$.',
      'Cứ tăng bậc đa thức $d$ lên cao hơn thì sai số kiểm thử sẽ giảm.'
    ],
    answerIndex: 1,
    solution:
      '<p>Mô hình thỏa $a f(x,\\theta) + b f(x,\\theta^*) = f(x, a\\theta + b\\theta^*)$ nên vẫn tuyến tính theo $\\theta$. Ta chỉ cần đưa các cột $x, x^2, x^3$ vào ma trận thiết kế $X$ rồi giải bằng OLS.</p>'
  },
  {
    id: 'mcq-c2-2',
    chapter: 2,
    tag: 'Ch.2: So sánh mất mát L1 và L2',
    type: 'mcq',
    prompt:
      '<p>Khi so sánh hồi quy tuyến tính dùng hàm mất mát <strong>L1 (LAD)</strong> và <strong>L2 (OLS)</strong> theo slide Ch.2, nhận định nào <strong>ĐÚNG</strong>?</p>',
    options: [
      'L1 không lồi nên không tìm được cực tiểu toàn cục.',
      'L2 ít bị ảnh hưởng bởi ngoại lai hơn L1 vì bình phương làm nhỏ phần dư.',
      'L1 chạy nhanh hơn L2 trên mọi kích thước dữ liệu.',
      'L1 lồi và bền vững hơn trước ngoại lai, nhưng không có đạo hàm tại $0$, không có nghiệm đóng và chạy chậm hơn L2.'
    ],
    answerIndex: 3,
    solution:
      '<p>L1 vẫn lồi và chịu ngoại lai tốt hơn L2 (L2 làm sai số lớn gấp 3 bị phạt gấp 9), nhưng gãy góc tại $0$, không có công thức nghiệm đóng và tối ưu chậm hơn L2.</p>'
  },
  {
    id: 'mcq-c2-3',
    chapter: 2,
    tag: 'Ch.2: Ba giả định cổ điển của OLS',
    type: 'mcq',
    prompt:
      '<p>Theo slide Ch.2 (trang 14), bộ <strong>3 giả định thống kê cổ điển của hồi quy OLS</strong> gồm những điều kiện nào?</p>',
    options: [
      'Dữ liệu $x^{(i)}$ i.i.d.; nhiễu chuẩn có phương sai không đổi $\\epsilon \\sim \\mathcal{N}(0, \\sigma^2 I)$; và không có đa cộng tuyến hoàn hảo giữa các đặc trưng.',
      'Mọi đặc trưng phải là biến phân loại; không được dùng hệ số tự do $\\theta_0$; và $n < p$.',
      'Dữ liệu phải là chuỗi thời gian; nhiễu tuân theo phân phối đều; và $X^\\top X$ phải suy biến.',
      'Hàm mất mát phải là L1; không cần giả định về phương sai nhiễu; và cho phép đa cộng tuyến hoàn hảo.'
    ],
    answerIndex: 0,
    solution:
      '<p>Slide Ch.2 trang 14 nêu rõ 3 giả định OLS: $x^{(i)}$ i.i.d., nhiễu chuẩn phương sai không đổi (homoskedastic) $\\epsilon \\sim \\mathcal{N}(0, \\sigma^2 I)$, và các cột đặc trưng không phụ thuộc tuyến tính lẫn nhau.</p>'
  },
  {
    id: 'mcq-c2-4',
    chapter: 2,
    tag: 'Ch.2: Diễn giải hệ số và hàm cơ sở',
    type: 'mcq',
    prompt:
      '<p>Khi diễn giải hệ số $\\theta_j$ trong mô hình tuyến tính $f(x) = \\theta_0 + \\theta_1 x_1 + \\dots + \\theta_p x_p$ (slide Ch.2 trang 5), giả định <strong>ceteris paribus</strong> có nghĩa là gì?</p>',
    options: [
      'Tất cả các đặc trưng khác đều phải tăng đồng thời cùng $x_j$.',
      'Hệ số tự do $\\theta_0$ bắt buộc phải bằng $0$.',
      'Khi $x_j$ tăng $1$ đơn vị thì dự đoán tăng $\\theta_j$ đơn vị với điều kiện giữ cố định tất cả các đặc trưng còn lại.',
      'Chỉ áp dụng được khi mọi đặc trưng đã biến đổi bằng hàm $\\sin(x)$.'
    ],
    answerIndex: 2,
    solution:
      '<p>Ceteris paribus nghĩa là giữ nguyên các yếu tố khác không đổi để tách riêng tác động biên của một đặc trưng $x_j$ lên đầu ra $\\hat{y}$.</p>'
  },

  // Chương 3 (indices: 3, 2, 0, 1)
  {
    id: 'mcq-c3-1',
    chapter: 3,
    tag: 'Ch.3: Hồi quy Logistic trên dữ liệu phân tách hoàn hảo',
    type: 'mcq',
    prompt:
      '<p>Chuyện gì xảy ra nếu huấn luyện <strong>Hồi quy Logistic không có điều quy hóa</strong> trên tập dữ liệu phân tách tuyến tính hoàn hảo?</p>',
    options: [
      'Thuật toán hội tụ ngay sau 1 bước về nghiệm có chuẩn nhỏ nhất.',
      'Hàm Log-loss mất tính lồi và sinh ra nhiều cực tiểu cục bộ.',
      'Hồi quy Logistic tự động biến thành mô hình LDA.',
      'Chuẩn của vector tham số $\\|\\theta\\|$ tăng tiến ra vô cùng và thuật toán không hội tụ.'
    ],
    answerIndex: 3,
    solution:
      '<p>Khi hai lớp tách hoàn toàn bằng siêu phẳng, ta có thể phóng đại $\\theta$ mãi để đẩy xác suất tiến sát $0$ và $1$ làm Log-loss tiến về $0$, khiến $\\|\\theta\\| \\to \\infty$.</p>'
  },
  {
    id: 'mcq-c3-2',
    chapter: 3,
    tag: 'Ch.3: LDA so với QDA khi số chiều p lớn',
    type: 'mcq',
    prompt:
      '<p>Giả sử dữ liệu thực có ma trận hiệp phương sai khác nhau ở mỗi lớp (đúng giả định QDA), nhưng số chiều $p$ rất lớn còn cỡ mẫu $n$ vừa phải. Mô hình nào thường tổng quát hóa tốt hơn?</p>',
    options: [
      'QDA luôn thắng tuyệt đối vì đúng giả định sinh dữ liệu.',
      'LDA và QDA cho ra cùng một ranh giới quyết định bậc hai.',
      'LDA thường thắng trên tập kiểm thử vì QDA phải ước lượng quá nhiều tham số hiệp phương sai nên phương sai cao và dễ quá khớp.',
      'QDA không ước lượng được kỳ vọng $\\mu_k$ khi $p$ lớn.'
    ],
    answerIndex: 2,
    solution:
      '<p>Số tham số hiệp phương sai của QDA là $g \\cdot \\frac{p(p+1)}{2}$, tăng theo bình phương $p$. Khi $p$ lớn, phương sai ước lượng quá cao gây quá khớp, nên LDA ổn định hơn.</p>'
  },
  {
    id: 'mcq-c3-3',
    chapter: 3,
    tag: 'Ch.3: Liên hệ giữa Gaussian Naive Bayes và QDA',
    type: 'mcq',
    prompt:
      '<p><strong>Gaussian Naive Bayes</strong> có quan hệ toán học như thế nào với <strong>QDA</strong>?</p>',
    options: [
      'Gaussian Naive Bayes là trường hợp riêng của QDA khi mọi ma trận hiệp phương sai $\\Sigma_k$ đều là ma trận đường chéo.',
      'Gaussian Naive Bayes là trường hợp riêng của LDA khi các lớp có xác suất tiên nghiệm bằng nhau.',
      'Gaussian Naive Bayes là mô hình Phân biệt nên không liên hệ gì với QDA.',
      'Gaussian Naive Bayes cần ước lượng nhiều tham số hiệp phương sai hơn QDA.'
    ],
    answerIndex: 0,
    solution:
      '<p>Giả định các đặc trưng độc lập có điều kiện theo lớp trong phân phối Chuẩn đa biến tương đương đặt toàn bộ phần tử ngoài đường chéo của $\\Sigma_k$ bằng $0$.</p>'
  },
  {
    id: 'mcq-c3-4',
    chapter: 3,
    tag: 'Ch.3: Tác động của xác suất tiên nghiệm trong LDA',
    type: 'mcq',
    prompt:
      '<p>Trong LDA 1D gồm hai lớp cùng phương sai, khi xác suất tiên nghiệm của lớp đa số lớn gấp đôi lớp thiểu số ($\\pi_{\\text{Nữ}} = 2\\pi_{\\text{Nam}}$), ranh giới quyết định dịch chuyển ra sao?</p>',
    options: [
      'Dịch về phía lớp đa số để mở rộng vùng cho lớp thiểu số.',
      'Dịch về phía lớp thiểu số, làm thu hẹp vùng dự đoán của lớp thiểu số.',
      'Đứng yên vì LDA chỉ phụ thuộc mật độ $p(x \\mid y = k)$.',
      'Tách thành nhiều khoảng rời xen kẽ như QDA.'
    ],
    answerIndex: 1,
    solution:
      '<p>Số hạng $\\log \\pi_k$ ưu ái lớp có prior lớn hơn, đẩy ranh giới về phía lớp thiểu số (tại $172\\text{ cm}$, $P(\\text{Nam}|x)$ giảm từ $13.3\\%$ xuống $7.1\\%$).</p>'
  },

  // Chương 4 (indices: 1, 2, 0, 3)
  {
    id: 'mcq-c4-1',
    chapter: 4,
    tag: 'Ch.4: Thiên lệch của sai số train và CV',
    type: 'mcq',
    prompt:
      '<p>Nhận định nào <strong>ĐÚNG</strong> về độ chệch (bias) của sai số huấn luyện và ước lượng $k$-fold Cross-validation?</p>',
    options: [
      'Sai số huấn luyện bị chệch bi quan; $k$-fold CV bị chệch lạc quan.',
      'Sai số huấn luyện bị chệch lạc quan; $k$-fold CV bị chệch bi quan nhẹ vì mỗi fold huấn luyện trên ít hơn $n$ mẫu.',
      'Cả hai đều không chệch.',
      'LOO-CV ($k = n$) luôn có phương sai thấp nhất.'
    ],
    answerIndex: 1,
    solution:
      '<p>Sai số huấn luyện đánh giá quá lạc quan (1-NN luôn đạt train error bằng 0). Ngược lại, $k$-fold CV chỉ huấn luyện trên $\\frac{k-1}{k}n < n$ mẫu nên hơi bi quan. LOO-CV ít chệch nhưng phương sai cao.</p>'
  },
  {
    id: 'mcq-c4-2',
    chapter: 4,
    tag: 'Ch.4: Brier Score nhị phân và đa lớp',
    type: 'mcq',
    prompt:
      '<p>Khi dùng công thức Brier Score đa lớp $\\rho_{\\text{BS,MC}}$ cho bài toán <strong>nhị phân ($g = 2$)</strong>, nó quan hệ thế nào với Brier Score nhị phân $\\rho_{\\text{BS}}$?</p>',
    options: [
      'Bằng nhau: $\\rho_{\\text{BS,MC}} = \\rho_{\\text{BS}}$.',
      'Bằng một nửa: $\\rho_{\\text{BS,MC}} = 0.5 \\cdot \\rho_{\\text{BS}}$.',
      'Gấp đôi: $\\rho_{\\text{BS,MC}} = 2 \\cdot \\rho_{\\text{BS}}$.',
      'Bằng bình phương: $\\rho_{\\text{BS,MC}} = (\\rho_{\\text{BS}})^2$.'
    ],
    answerIndex: 2,
    solution:
      '<p>Với $g = 2$, sai số bình phương của lớp $0$ bằng đúng lớp $1$, nên cộng cả hai lớp cho kết quả gấp đôi bản nhị phân.</p>'
  },
  {
    id: 'mcq-c4-3',
    chapter: 4,
    tag: 'Ch.4: Tái lấy mẫu theo nhóm (Grouped CV)',
    type: 'mcq',
    prompt:
      '<p>Tập dữ liệu y tế gồm $500$ ảnh chụp từ $100$ bệnh nhân (mỗi người $5$ ảnh). Để đo sai số tổng quát hóa trên bệnh nhân mới, cần dùng chiến lược chia nào?</p>',
    options: [
      'Leave-One-Object-Out (Grouped CV): toàn bộ $5$ ảnh của cùng một bệnh nhân phải nằm trọn trong tập train hoặc trọn trong tập test.',
      'Chia ngẫu nhiên $500$ ảnh bằng $5$-fold CV thông thường.',
      'Bootstrap rút có hoàn lại trên $500$ ảnh.',
      'Dùng $1$-NN và báo cáo sai số huấn luyện.'
    ],
    answerIndex: 0,
    solution:
      '<p>Nhiều ảnh từ cùng một bệnh nhân vi phạm tính độc lập. Tách ngẫu nhiên theo ảnh làm mô hình nhận diện đặc điểm riêng của bệnh nhân từ tập train và cho điểm kiểm thử lạc quan giả tạo.</p>'
  },
  {
    id: 'mcq-c4-4',
    chapter: 4,
    tag: 'Ch.4: Phương sai CV (Bengio 2004) và định lý Davis-Goadrich',
    type: 'mcq',
    prompt:
      '<p>Theo slide Ch.4 (trang 66, 67 và 124), phát biểu nào sau đây <strong>ĐÚNG</strong>?</p>',
    options: [
      'Phương sai thực nghiệm giữa $k$ fold CV là bộ ước lượng không chệch của $\\mathbb{V}[\\widehat{\\text{GE}}]$.',
      'Đổi tỷ lệ lớp $n_+ / n_-$ trên tập kiểm thử làm đổi đường cong ROC nhưng giữ nguyên MCE.',
      'Một đường cong thống trị hoàn toàn trong không gian ROC nhưng có thể không thống trị trong không gian Precision-Recall.',
      'Không tồn tại bộ ước lượng không chệch cho phương sai CV (Bengio, 2004), và một đường cong thống trị trong ROC khi và chỉ khi nó thống trị trong PR.'
    ],
    answerIndex: 3,
    solution:
      '<p>Do tập train giữa các fold chồng lấn nên không tồn tại bộ ước lượng không chệch cho phương sai CV. Định lý Davis và Goadrich (2006) chứng minh sự thống trị trên ROC tương đương với sự thống trị trên PR.</p>'
  },

  // Chương 5 (indices: 2, 0, 3, 1)
  {
    id: 'mcq-c5-1',
    chapter: 5,
    tag: 'Ch.5: Ảnh hưởng của siêu tham số k',
    type: 'mcq',
    prompt:
      '<p>Khi giảm $k$ của k-NN xuống rất nhỏ (ví dụ $k = 1$), hiện tượng nào xảy ra?</p>',
    options: [
      'Ranh giới quyết định rất mượt, độ chệch cao và dễ chưa đủ khớp.',
      'Bộ nhớ lưu tập huấn luyện giảm xuống còn $1/k$.',
      'Sai số huấn luyện bằng $0$, ranh giới gấp khúc (wiggly), phương sai cao và dễ quá khớp.',
      'Thuật toán miễn nhiễm hoàn toàn với đặc trưng nhiễu.'
    ],
    answerIndex: 2,
    solution:
      '<p>Với $k = 1$, mỗi điểm huấn luyện tự là láng giềng gần nhất của chính nó (train error bằng 0), khiến ranh giới uốn theo từng điểm nhiễu và dễ quá khớp.</p>'
  },
  {
    id: 'mcq-c5-2',
    chapter: 5,
    tag: 'Ch.5: Chuẩn hóa thang đo và trọng số đặc trưng',
    type: 'mcq',
    prompt:
      '<p>Vì sao slide Ch.5 (<code>slides-knn</code> trang 8) yêu cầu chuẩn hóa các đặc trưng số trước khi dùng khoảng cách Euclid hoặc Manhattan trong k-NN?</p>',
    options: [
      'Vì đặc trưng có miền giá trị lớn hơn sẽ tự động chi phối toàn bộ giá trị khoảng cách, làm lu mờ các đặc trưng có đơn vị nhỏ.',
      'Vì công thức khoảng cách Euclid không tính được nếu đặc trưng lớn hơn $100$.',
      'Vì chuẩn hóa giúp k-NN trở thành bộ phân loại tuyến tính có nghiệm đóng.',
      'Vì chuẩn hóa loại bỏ hoàn toàn các giá trị khuyết thiếu NA.'
    ],
    answerIndex: 0,
    solution:
      '<p>Nếu không chuẩn hóa về cùng thang đo, hiệu số của cột có đơn vị lớn (như thu nhập hàng triệu) sẽ áp đảo hoàn toàn hiệu số của cột nhỏ (như số năm kinh nghiệm).</p>'
  },
  {
    id: 'mcq-c5-3',
    chapter: 5,
    tag: 'Ch.5: Hệ số hợp lệ δ trong khoảng cách Gower',
    type: 'mcq',
    prompt:
      '<p>Trong công thức khoảng cách Gower $d_{\\text{gower}}(x, \\tilde{x}) = \\frac{\\sum_{j=1}^p \\delta_j d_j}{\\sum_{j=1}^p \\delta_j}$, khi nào $\\delta_j = 0$?</p>',
    options: [
      'Khi hai quan sát có cùng giá trị ở một đặc trưng định danh hợp lệ.',
      'Khi đặc trưng thứ $j$ là biến số thực liên tục.',
      'Khi $\\text{range}_j$ lớn hơn $1000$.',
      'Khi đặc trưng thứ $j$ bị khuyết (NA) ở ít nhất 1 trong 2 quan sát, hoặc là biến nhị phân bất đối xứng mà cả hai cùng bằng $0$.'
    ],
    answerIndex: 3,
    solution:
      '<p>Slide Ch.5 trang 9 quy định $\\delta_j = 0$ khi có NA ở ít nhất 1 quan sát hoặc hai quan sát cùng bằng $0$ ở biến nhị phân bất đối xứng. Khi giống nhau ở biến định danh hợp lệ thì $\\delta_j = 1$ và $d_j = 0$.</p>'
  },
  {
    id: 'mcq-c5-4',
    chapter: 5,
    tag: 'Ch.5: Bản chất Lazy Learner và đặc trưng nhiễu',
    type: 'mcq',
    prompt:
      '<p>Nhận định nào mô tả đúng bản chất "lười biếng" (lazy learner) và điểm yếu lớn nhất của k-NN?</p>',
    options: [
      'k-NN chỉ chạy được cho bài toán phân loại nhị phân, không dùng được cho hồi quy.',
      'k-NN không nén dữ liệu lúc huấn luyện mà lưu toàn bộ tập train, và độ chính xác giảm mạnh khi có các đặc trưng nhiễu không liên quan.',
      'k-NN giả định dữ liệu phân phối Chuẩn đa biến.',
      'k-NN luôn tạo ranh giới là một siêu phẳng thẳng.'
    ],
    answerIndex: 1,
    solution:
      '<p>k-NN lưu toàn bộ tập train nên tốn bộ nhớ và tính chậm lúc dự đoán, đồng thời các đặc trưng nhiễu làm sai lệch khoảng cách giữa các điểm.</p>'
  },

  // Chương 6 (indices: 0, 3, 1, 2)
  {
    id: 'mcq-c6-1',
    chapter: 6,
    tag: 'Ch.6: Bất biến với biến đổi đơn điệu',
    type: 'mcq',
    prompt:
      '<p>Nếu áp dụng phép biến đổi tăng ngặt $x_j \\mapsto \\log(x_j)$ cho một đặc trưng số trước khi huấn luyện cây CART, kết quả thay đổi như thế nào?</p>',
    options: [
      'Cấu trúc cây, dự đoán ở các nút lá và giá trị tiêu chí chia không đổi; chỉ con số tại ngưỡng cắt đổi tương ứng.',
      'Độ vẩn đục Gini giảm mạnh và cây sâu hơn.',
      'Dự đoán tại các nút lá thay đổi hoàn toàn.',
      'CART không chấp nhận đặc trưng đã lấy logarit.'
    ],
    answerIndex: 0,
    solution:
      '<p>CART chỉ dựa vào thứ tự sắp xếp của giá trị đặc trưng để đặt ngưỡng cắt, nên mọi phép biến đổi đơn điệu đều giữ nguyên cấu trúc cây.</p>'
  },
  {
    id: 'mcq-c6-2',
    chapter: 6,
    tag: 'Ch.6: Tại sao dùng Gini/Entropy thay cho MCE',
    type: 'mcq',
    prompt:
      '<p>Vì sao trong CART phân loại, ta ưu tiên <strong>Gini</strong> hoặc <strong>Entropy</strong> hơn là <strong>tỷ lệ phân loại sai (MCE)</strong> để chọn phép chia?</p>',
    options: [
      'Vì MCE không khả vi nên vòng lặp tìm kiếm của CART không tính được MCE.',
      'Vì MCE chỉ dùng cho hồi quy.',
      'Vì Gini tính trong thời gian $O(1)$ không phụ thuộc số mẫu.',
      'Vì Gini và Entropy nhạy hơn với xác suất lớp và ưu tiên tạo nút con thuần khiết hơn ngay cả khi hai phép chia có cùng MCE.'
    ],
    answerIndex: 3,
    solution:
      '<p>Trên slide Ch.6 trang 35, hai phép chia $(300,100)|(100,300)$ và $(400,200)|(0,200)$ có cùng MCE $= 0.25$, nhưng Gini ($0.3333 < 0.375$) và Entropy đều nhận ra phép chia thứ hai tạo được nút thuần khiết.</p>'
  },
  {
    id: 'mcq-c6-3',
    chapter: 6,
    tag: 'Ch.6: Hiệu ứng chân trời và hậu cắt tỉa',
    type: 'mcq',
    prompt:
      '<p><strong>Hiệu ứng chân trời (Horizon effect)</strong> là nhược điểm của cách nào và được giải quyết ra sao?</p>',
    options: [
      'Nhược điểm của hậu cắt tỉa; khắc phục bằng dừng sớm.',
      'Nhược điểm của dừng sớm (pre-pruning) khi bỏ lỡ phép chia tốt ở tầng sâu hơn; khắc phục bằng nuôi cây đầy đủ rồi hậu cắt tỉa (CCP).',
      'Nhược điểm của Surrogate splits khi có quá nhiều NA.',
      'Nhược điểm của lối tắt biến phân loại đa lớp.'
    ],
    answerIndex: 1,
    solution:
      '<p>Dừng sớm chỉ nhìn trước một bước nên dễ dừng ngay trước nhánh chia hiệu quả ở tầng dưới. Hậu cắt tỉa CCP nuôi cây đầy đủ rồi cắt lùi từ dưới lên.</p>'
  },
  {
    id: 'mcq-c6-4',
    chapter: 6,
    tag: 'Ch.6: Phép chia đại diện (Surrogate splits)',
    type: 'mcq',
    prompt:
      '<p>Cơ chế <strong>Surrogate splits</strong> trong CART xử lý giá trị khuyết thiếu lúc dự đoán như thế nào (slide Ch.6 trang 46, 47)?</p>',
    options: [
      'Điền giá trị khuyết bằng trung bình cả cột rồi mới duyệt cây.',
      'Dừng ngay tại nút đó và trả về dự đoán của nút gốc.',
      'Khớp sẵn một cây cụt độ sâu 1 (decision stump) từ các đặc trưng còn lại để dự đoán lại kết quả chia trái/phải của nút chính.',
      'Tạo thêm nhánh thứ ba dành riêng cho giá trị NA.'
    ],
    answerIndex: 2,
    solution:
      '<p>Surrogate splits học sẵn cây cụt độ sâu 1 từ các đặc trưng khác để bắt chước điều kiện chia chính, dùng làm phương án thay thế khi đặc trưng chính bị NA lúc dự đoán.</p>'
  },

  // Chương 7 (indices: 1, 0, 3, 2)
  {
    id: 'mcq-c7-1',
    chapter: 7,
    tag: 'Ch.7: Vai trò của mtry trong Random Forest',
    type: 'mcq',
    prompt:
      '<p>Mục đích chính của việc rút ngẫu nhiên <code>mtry</code> ($< p$) đặc trưng tại mỗi nút chia trong Random Forest (so với Bagging thuần túy) là gì?</p>',
    options: [
      'Tăng tương quan $\\rho$ giữa các cây để chúng đồng thuận hơn.',
      'Giảm tương quan $\\rho$ giữa các cây trong rừng, từ đó hạ thấp ngưỡng sàn phương sai $\\rho\\sigma^2$.',
      'Giới hạn mỗi cây chỉ có đúng $1$ nút lá.',
      'Giúp Random Forest ngoại suy tuyến tính ra ngoài miền dữ liệu train.'
    ],
    answerIndex: 1,
    solution:
      '<p>Theo công thức $\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1-\\rho}{M}\\sigma^2$, khi $M$ lớn phương sai tiến về $\\rho\\sigma^2$. Rút ngẫu nhiên <code>mtry</code> đặc trưng ở mỗi nút làm các cây đa dạng hơn và giảm $\\rho$.</p>'
  },
  {
    id: 'mcq-c7-2',
    chapter: 7,
    tag: 'Ch.7: Tỷ lệ mẫu Ngoài túi (OOB)',
    type: 'mcq',
    prompt:
      '<p>Khi lấy mẫu bootstrap cỡ $n$ có hoàn lại từ tập $n$ quan sát ($n$ đủ lớn), tỷ lệ mẫu trung bình <strong>không được chọn (OOB)</strong> ở mỗi cây xấp xỉ bao nhiêu?</p>',
    options: [
      'Khoảng $36.8\\%$ ($1/e$).',
      'Khoảng $63.2\\%$ ($1 - 1/e$).',
      'Đúng $50\\%$.',
      'Khoảng $10\\%$.'
    ],
    answerIndex: 0,
    solution:
      '<p>Xác suất một quan sát không rơi vào mẫu bootstrap là $(1 - 1/n)^n \\to e^{-1} \\approx 0.368$ ($36.8\\%$). Khoảng $63.2\\%$ còn lại nằm trong túi (In-Bag).</p>'
  },
  {
    id: 'mcq-c7-3',
    chapter: 7,
    tag: 'Ch.7: Cơ chế Permutation Feature Importance',
    type: 'mcq',
    prompt:
      '<p>Cách tính <strong>Permutation Feature Importance (PFI)</strong> cho đặc trưng $x_j$ trên dữ liệu OOB của Random Forest diễn ra như thế nào?</p>',
    options: [
      'Xóa hẳn cột $x_j$ khỏi dữ liệu và huấn luyện lại toàn bộ $M$ cây từ đầu.',
      'Thay cả cột $x_j$ bằng số $0$ rồi tính tổng độ giảm Gini.',
      'PFI không bao giờ bị thiên vị bởi đặc trưng có nhiều mức giá trị.',
      'Xáo trộn ngẫu nhiên cột $x_j$ trên tập OOB (giữ nguyên phân phối biên, phá quan hệ với $y$) rồi tính mức tăng sai số trên rừng đã huấn luyện mà không cần train lại.'
    ],
    answerIndex: 3,
    solution:
      '<p>PFI chỉ xáo trộn cột $x_j$ trên tập OOB và chạy suy luận lại trên rừng có sẵn để đo $\\widehat{\\text{GE}}_{\\text{OOB}, j} - \\widehat{\\text{GE}}_{\\text{OOB}}$. Cả PFI và MDI đều bị thiên vị đặc trưng nhiều mức giá trị.</p>'
  },
  {
    id: 'mcq-c7-4',
    chapter: 7,
    tag: 'Ch.7: Điền khuyết dữ liệu bằng Proximity',
    type: 'mcq',
    prompt:
      '<p>Trong quy trình 3 bước điền khuyết dữ liệu lặp bằng ma trận <strong>Độ gần gũi (Proximities)</strong> của Random Forest (slide Ch.7 trang 38 đến 40), các bước diễn ra theo thứ tự nào?</p>',
    options: [
      'Điền tạm bằng $0$, sau đó thay bằng dự đoán hồi quy tuyến tính.',
      'Xóa hết các hàng bị khuyết rồi huấn luyện cây quyết định.',
      'Điền tạm bằng trung vị (median), tính ma trận độ gần gũi, rồi cập nhật giá trị khuyết bằng trung bình có trọng số theo độ gần gũi và lặp lại vài vòng.',
      'Điền bằng giá trị lớn nhất cột, rồi cập nhật theo láng giềng xa nhất.'
    ],
    answerIndex: 2,
    solution:
      '<p>Quy trình 3 bước: khởi tạo ô khuyết bằng trung vị, chạy RF tính ma trận độ gần gũi, thay ô khuyết bằng trung bình trọng số theo độ gần gũi của các mẫu không khuyết và lặp lại bước 2, 3.</p>'
  },

  // Chương 8 (indices: 0, 2, 3, 1)
  {
    id: 'mcq-c8-1',
    chapter: 8,
    tag: 'Ch.8: Vai trò hàm kích hoạt phi tuyến',
    type: 'mcq',
    prompt:
      '<p>Điều gì xảy ra nếu mọi tầng ẩn trong một mạng MLP sâu chỉ dùng <strong>hàm kích hoạt tuyến tính</strong> $\\sigma(v) = v$?</p>',
    options: [
      'Cả mạng nhiều tầng suy biến thành một phép biến đổi tuyến tính duy nhất và không học được bài toán phi tuyến như XOR.',
      'Mạng vẫn học được mọi hàm phi tuyến nhờ xếp nhiều tầng.',
      'Mạng tự chuyển sang tối ưu bậc hai Newton-Raphson.',
      'Số tham số học được giảm về $0$.'
    ],
    answerIndex: 0,
    solution:
      '<p>Hợp thành của nhiều phép biến đổi tuyến tính vẫn là một hàm tuyến tính, nên tầng ẩn bắt buộc cần hàm phi tuyến như ReLU, Sigmoid hoặc Tanh.</p>'
  },
  {
    id: 'mcq-c8-2',
    chapter: 8,
    tag: 'Ch.8: Chọn hàm kích hoạt tầng đầu ra',
    type: 'mcq',
    prompt:
      '<p>Bộ hàm kích hoạt tầng đầu ra $\\tau$ phù hợp cho 3 bài toán (1) Hồi quy, (2) Phân loại nhị phân, (3) Phân loại đa lớp ($g \\ge 3$) là bộ nào?</p>',
    options: [
      '(1) ReLU, (2) Identity, (3) Sigmoid.',
      '(1) Softmax, (2) ReLU, (3) Tanh.',
      '(1) Identity, (2) Sigmoid, (3) Softmax.',
      '(1) Tanh, (2) Softmax, (3) Identity.'
    ],
    answerIndex: 2,
    solution:
      '<p>Hồi quy dùng Identity ($\\tau(v) = v$), nhị phân dùng Sigmoid cho xác suất trong $(0, 1)$, còn đa lớp dùng Softmax cho vector xác suất có tổng bằng $1$.</p>'
  },
  {
    id: 'mcq-c8-3',
    chapter: 8,
    tag: 'Ch.8: ReLU so với Sigmoid và triệt tiêu gradient',
    type: 'mcq',
    prompt:
      '<p>Vì sao <strong>ReLU</strong> thường được chọn thay cho <strong>Sigmoid</strong> ở các tầng ẩn mạng sâu?</p>',
    options: [
      'Vì ReLU biến hàm mất mát MLP thành hàm lồi ngặt có nghiệm đóng.',
      'Vì ReLU luôn trả về xác suất nằm trong $(0, 1)$ có tổng bằng $1$.',
      'Vì ReLU không cần khởi tạo trọng số ngẫu nhiên.',
      'Vì đạo hàm Sigmoid tối đa chỉ bằng $0.25$ nên nhân dồn qua nhiều tầng dễ làm triệt tiêu gradient, còn ReLU có đạo hàm bằng $1$ khi $v > 0$.'
    ],
    answerIndex: 3,
    solution:
      '<p>Tích nhiều giá trị nhỏ hơn $0.25$ của đạo hàm Sigmoid khiến gradient tiến nhanh về $0$ ở các tầng đầu, trong khi ReLU giữ nguyên đạo hàm bằng $1$ trên miền dương.</p>'
  },
  {
    id: 'mcq-c8-4',
    chapter: 8,
    tag: 'Ch.8: Khởi tạo trọng số trong MLP',
    type: 'mcq',
    prompt:
      '<p>Vì sao khi huấn luyện MLP bằng lan truyền ngược, ta <strong>không khởi tạo toàn bộ ma trận trọng số $W$ bằng $0$</strong>?</p>',
    options: [
      'Vì đặt bằng $0$ khiến đạo hàm nhảy ra vô cùng ở bước đầu.',
      'Vì mọi nơ-ron trong cùng tầng ẩn sẽ nhận cùng đầu vào, cùng gradient và cập nhật giống hệt nhau (không phá vỡ tính đối xứng).',
      'Vì hàm rủi ro của MLP lồi ngặt nên bắt buộc khởi tạo dương.',
      'Vì ma trận trọng số $W$ bắt buộc phải là ma trận đối xứng.'
    ],
    answerIndex: 1,
    solution:
      '<p>Khởi tạo toàn bộ bằng $0$ làm tất cả nơ-ron trong cùng một tầng học giống hệt nhau thành như 1 nơ-ron duy nhất. Cần khởi tạo ngẫu nhiên nhỏ để phá vỡ đối xứng.</p>'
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
  const hardcoreExamMcqs = HARD_MOCK_EXAMS.flatMap((exam) =>
    exam.questions
      .filter((q) => q.type === 'mcq')
      .map((q) => ({
        ...q,
        sourceLabel: exam.code
      }))
  );
  const conceptuals = CONCEPTUAL_QUESTIONS.map((q) => ({
    ...q,
    sourceLabel: 'Lý thuyết slide'
  }));
  return [...HARD_EXTRA_QUESTIONS, ...hardcoreExamMcqs, ...numericals, ...EXTRA_CHAPTER_QUESTIONS, ...conceptuals];
}

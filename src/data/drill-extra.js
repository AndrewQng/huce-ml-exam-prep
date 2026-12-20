/**
 * 64 additional Chapter Review questions (8 per chapter: 4 numerical + 4 conceptual MCQ).
 * 100% pure lecture slide content (Ch.1-Ch.8), natural Vietnamese prose (0 em/en dashes),
 * plain text + KaTeX inside MCQ options (no HTML tags), and balanced A/B/C/D ([8, 8, 8, 8]).
 */
export const EXTRA_CHAPTER_QUESTIONS = [
  // ======================== CHƯƠNG 1 (4 MCQ + 4 NUM) ========================
  {
    id: 'rev-c1-mcq-1',
    chapter: 1,
    tag: 'Ch.1: Bộ ba Tom Mitchell & Học máy vs Thống kê',
    sourceLabel: 'Ôn tập Ch.1',
    type: 'mcq',
    prompt:
      '<p>Theo định nghĩa của Tom Mitchell (1998) và phần so sánh Học máy với Thống kê cổ điển trong slide Ch.1, phát biểu nào sau đây <strong>ĐÚNG</strong>?</p>',
    options: [
      'Học máy ưu tiên hiệu năng dự đoán trên dữ liệu mới theo bộ ba $(T, P, E)$, còn Thống kê cổ điển chú trọng suy luận, kiểm định giả thuyết và giải thích quan hệ giữa các biến.',
      'Học máy luôn yêu cầu biết trước dạng phân phối chính xác $\\mathbb{P}_{xy}$ giống như Thống kê cổ điển.',
      'Trong bộ ba $(T, P, E)$, chữ $E$ đại diện cho sai số kiểm thử (Error) cần tối thiểu hóa.',
      'Học sâu (Deep Learning) là lĩnh vực rộng hơn bao trùm cả Trí tuệ nhân tạo (AI).'
    ],
    answerIndex: 0,
    solution:
      '<p>Theo Tom Mitchell (1998), $T$ là tác vụ (Task), $P$ là thước đo hiệu năng (Performance) và $E$ là kinh nghiệm (Experience). Quan hệ bao hàm đúng là $\\text{AI} \\supset \\text{ML} \\supset \\text{DL}$, và Học máy đặt trọng tâm vào độ chính xác dự đoán trên dữ liệu mới.</p>'
  },
  {
    id: 'rev-c1-mcq-2',
    chapter: 1,
    tag: 'Ch.1: Mô hình không định danh (Non-identifiable)',
    sourceLabel: 'Ôn tập Ch.1',
    type: 'mcq',
    prompt:
      '<p>Trong slide Ch.1, khi nào một không gian giả thuyết tham số hóa được gọi là <strong>không định danh (non-identifiable)</strong>?</p>',
    options: [
      'Khi bài toán không có nhãn đầu ra $y$.',
      'Khi tồn tại ít nhất hai bộ tham số khác nhau $\\theta_1 \\neq \\theta_2$ nhưng tạo ra cùng một hàm dự đoán $f(x \\mid \\theta_1) = f(x \\mid \\theta_2)$ với mọi $x$.',
      'Khi hàm mất mát nhận giá trị âm trên một số điểm dữ liệu.',
      'Khi tập dữ liệu có nhiều hơn $100$ quan sát.'
    ],
    answerIndex: 1,
    solution:
      '<p>Tính không định danh xảy ra khi nhiều bộ tham số khác nhau cùng biểu diễn một ánh xạ dự đoán giống hệt nhau (ví dụ hoán vị hai nơ-ron ẩn trong MLP hoặc có cột phụ thuộc tuyến tính trong hồi quy).</p>'
  },
  {
    id: 'rev-c1-mcq-3',
    chapter: 1,
    tag: 'Ch.1: Khung thống nhất H-R-O và ngoại lệ',
    sourceLabel: 'Ôn tập Ch.1',
    type: 'mcq',
    prompt:
      '<p>Trong khung tư duy thống nhất <strong>H-R-O</strong> (Không gian giả thuyết, Rủi ro, Tối ưu hóa) ở cuối slide Ch.1, thuật toán nào là <strong>ngoại lệ</strong> không khớp trực tiếp vào quy trình tối ưu tham số?</p>',
    options: [
      'Hồi quy tuyến tính OLS (Ch.2).',
      'Hồi quy Logistic với mất mát Log-loss (Ch.3).',
      'Thuật toán $k$ Láng giềng gần nhất ($k$-NN, Ch.5) vì là mô hình học lười phi tham số.',
      'Cây quyết định CART (Ch.6).'
    ],
    answerIndex: 2,
    solution:
      '<p>$k$-NN không có bước tối ưu hóa tham số $\\theta$ hay cực tiểu hóa hàm rủi ro thực nghiệm lúc huấn luyện; nó chỉ lưu toàn bộ dữ liệu và tính khoảng cách khi dự đoán.</p>'
  },
  {
    id: 'rev-c1-mcq-4',
    chapter: 1,
    tag: 'Ch.1: Rủi ro thực nghiệm trung bình và tổng',
    sourceLabel: 'Ôn tập Ch.1',
    type: 'mcq',
    prompt:
      '<p>Vì sao trong tối thiểu hóa rủi ro thực nghiệm (ERM), việc dùng rủi ro trung bình $\\bar{\\mathcal{R}}_{\\text{emp}}(\\theta) = \\frac{1}{n}\\sum_{i=1}^n L(y^{(i)}, f(x^{(i)} \\mid \\theta))$ cho cùng mô hình tối ưu với dùng tổng $\\mathcal{R}_{\\text{emp}}(\\theta)$?</p>',
    options: [
      'Vì giá trị hàm mất mát luôn bằng $0$ tại mọi điểm dữ liệu.',
      'Vì số lượng mẫu $n$ luôn bằng $1$.',
      'Vì đạo hàm của hằng số $1/n$ bằng $1$.',
      'Vì nhân hàm mục tiêu với hằng số dương cố định $1/n > 0$ không làm thay đổi vị trí điểm đạt cực tiểu $\\hat{\\theta}$.'
    ],
    answerIndex: 3,
    solution:
      '<p>Với mọi hằng số dương $c = 1/n > 0$, ta luôn có $\\arg\\min_\\theta c \\cdot \\mathcal{R}_{\\text{emp}}(\\theta) = \\arg\\min_\\theta \\mathcal{R}_{\\text{emp}}(\\theta)$.</p>'
  },
  {
    id: 'rev-c1-num-1',
    chapter: 1,
    tag: 'Ch.1: Đếm tham số đa thức bậc 2 trên 3 biến',
    sourceLabel: 'Ôn tập Ch.1',
    type: 'numerical',
    prompt:
      '<p>Xét không gian giả thuyết đa thức bậc 2 đầy đủ trên $p = 3$ đặc trưng số thực $(x_1, x_2, x_3)$, gồm hệ số chặn $\\theta_0$, các số hạng bậc 1 ($x_j$), bậc 2 ($x_j^2$) và các số hạng tương tác đôi ($x_j x_k$ với $j < k$). Hỏi mô hình có tổng cộng bao nhiêu <strong>tham số</strong>?</p>',
    answer: 10,
    tolerance: 0.01,
    hint: 'Nhập số nguyên',
    solution:
      '<p>Đếm từng nhóm số hạng: $1$ hệ số chặn + $3$ số hạng bậc nhất ($x_1, x_2, x_3$) + $3$ số hạng bình phương ($x_1^2, x_2^2, x_3^2$) + $\\binom{3}{2} = 3$ số hạng tương tác ($x_1 x_2, x_1 x_3, x_2 x_3$). Tổng cộng là $1 + 3 + 3 + 3 = \\mathbf{10}$ tham số.</p>'
  },
  {
    id: 'rev-c1-num-2',
    chapter: 1,
    tag: 'Ch.1: Gradient Descent hai biến cập nhật đồng thời',
    sourceLabel: 'Ôn tập Ch.1',
    type: 'numerical',
    prompt:
      '<p>Cho hàm rủi ro hai biến $\\mathcal{R}_{\\text{emp}}(\\theta_1, \\theta_2) = (\\theta_1 - 2)^2 + 2(\\theta_2 + 1)^2$. Xuất phát từ $\\theta^{[0]} = (5, 3)^\\top$ với tốc độ học $\\alpha = 0.25$. Sau đúng $1$ bước Hạ gradient đồng thời thu được $\\theta^{[1]} = (\\theta_1^{[1]}, \\theta_2^{[1]})^\\top$. Tính tổng $\\theta_1^{[1]} + \\theta_2^{[1]}$.</p>',
    answer: 2.5,
    tolerance: 0.01,
    hint: 'Làm tròn 2 chữ số thập phân',
    solution:
      '<p>Vector gradient $\\nabla \\mathcal{R}_{\\text{emp}} = (2(\\theta_1 - 2), 4(\\theta_2 + 1))^\\top$. Tại $(5, 3)$ ta có $\\nabla = (6, 16)^\\top$. Cập nhật: $\\theta_1^{[1]} = 5 - 0.25 \\times 6 = 3.5$ và $\\theta_2^{[1]} = 3 - 0.25 \\times 16 = -1.0$. Tổng $\\theta_1^{[1]} + \\theta_2^{[1]} = 3.5 + (-1.0) = \\mathbf{2.5}$.</p>'
  },
  {
    id: 'rev-c1-num-3',
    chapter: 1,
    tag: 'Ch.1: Tính rủi ro thực nghiệm trung bình (ERM)',
    sourceLabel: 'Ôn tập Ch.1',
    type: 'numerical',
    prompt:
      '<p>Trên $n = 4$ quan sát, mô hình $f(x) = 2x + 1$ được đánh giá với hàm mất mát bình phương $L(y, \\hat{y}) = (y - \\hat{y})^2$ trên các cặp $(x, y)$: $(0, 2), (1, 3), (2, 4), (3, 9)$. Tính <strong>rủi ro thực nghiệm trung bình</strong> $\\bar{\\mathcal{R}}_{\\text{emp}}$.</p>',
    answer: 1.5,
    tolerance: 0.01,
    hint: 'Nhập số thập phân',
    solution:
      '<p>Giá trị dự đoán lần lượt: $\\hat{y} = (1, 3, 5, 7)$. Phần dư $y - \\hat{y} = (1, 0, -1, 2)$. Tổng mất mát $\\mathcal{R}_{\\text{emp}} = 1^2 + 0^2 + (-1)^2 + 2^2 = 6$. Chia cho $n = 4$: $\\bar{\\mathcal{R}}_{\\text{emp}} = 6 / 4 = \\mathbf{1.5}$.</p>'
  },
  {
    id: 'rev-c1-num-4',
    chapter: 1,
    tag: 'Ch.1: Tìm cực tiểu giải tích & kiểm tra đạo hàm bậc 2',
    sourceLabel: 'Ôn tập Ch.1',
    type: 'numerical',
    prompt:
      '<p>Cho hàm rủi ro lồi $\\mathcal{R}_{\\text{emp}}(\\theta) = 2\\theta^2 - 12\\theta + 23$. Tính giá trị rủi ro nhỏ nhất $\\mathcal{R}_{\\text{emp}}(\\hat{\\theta})$ tại điểm cực tiểu toàn cục $\\hat{\\theta}$.</p>',
    answer: 5,
    tolerance: 0.01,
    hint: 'Nhập số nguyên',
    solution:
      '<p>Đặt đạo hàm bậc nhất bằng $0$: $4\\theta - 12 = 0 \\Rightarrow \\hat{\\theta} = 3$. Vì đạo hàm bậc hai $\\mathcal{R}^{\'\'} = 4 > 0$, đây là cực tiểu toàn cục. Giá trị nhỏ nhất là $2(3)^2 - 12(3) + 23 = 18 - 36 + 23 = \\mathbf{5}$.</p>'
  },

  // ======================== CHƯƠNG 2 (4 MCQ + 4 NUM) ========================
  {
    id: 'rev-c2-mcq-1',
    chapter: 2,
    tag: 'Ch.2: Hằng số dự đoán tối ưu của L1 vs L2',
    sourceLabel: 'Ôn tập Ch.2',
    type: 'mcq',
    prompt:
      '<p>Khi dự đoán đầu ra $y$ chỉ bằng một hằng số duy nhất $f(x) = c$ (không dùng đặc trưng $x$), hằng số tối ưu $c^*$ ứng với mất mát <strong>L2</strong> và mất mát <strong>L1</strong> lần lượt là gì?</p>',
    options: [
      'L2 cho trung bình mẫu $\\bar{y}$; L1 cho trung vị mẫu $\\text{median}(y)$.',
      'Cả L1 và L2 đều luôn cho trung bình mẫu $\\bar{y}$.',
      'L2 cho giá trị lớn nhất $\\max(y)$; L1 cho trung bình mẫu $\\bar{y}$.',
      'L2 cho trung vị mẫu $\\text{median}(y)$; L1 cho trung bình mẫu $\\bar{y}$.'
    ],
    answerIndex: 0,
    solution:
      '<p>Đạo hàm $\\sum (y^{(i)} - c)^2$ bằng $0$ cho $c^* = \\bar{y}$, còn cực tiểu hóa tổng trị tuyệt đối $\\sum |y^{(i)} - c|$ đạt được tại trung vị mẫu $\\text{median}(y)$ nên rất bền với ngoại lai.</p>'
  },
  {
    id: 'rev-c2-mcq-2',
    chapter: 2,
    tag: 'Ch.2: Hiện tượng Runge trong hồi quy đa thức',
    sourceLabel: 'Ôn tập Ch.2',
    type: 'mcq',
    prompt:
      '<p>Trong hồi quy đa thức (slide Ch.2), <strong>hiện tượng Runge</strong> mô tả rủi ro gì khi ta chọn bậc đa thức $d$ quá cao?</p>',
    options: [
      'Đường hồi quy luôn trở thành đường nằm ngang song song trục hoành.',
      'Đường cong đa thức dao động rất mạnh ở gần hai đầu biên của miền dữ liệu, làm sai số dự đoán tăng vọt.',
      'Ma trận thiết kế $X$ giảm số cột xuống còn $1$.',
      'Hàm mất mát L2 tự động chuyển sang mất mát L1.'
    ],
    answerIndex: 1,
    solution:
      '<p>Đa thức bậc cao không chỉ khớp cả nhiễu mà còn dao động dữ dội ở hai biên miền dữ liệu (hiện tượng Runge). Slide khuyến nghị giữ bậc $d < 2\\sqrt{m}$ với $m$ điểm dữ liệu.</p>'
  },
  {
    id: 'rev-c2-mcq-3',
    chapter: 2,
    tag: 'Ch.2: Khi nào nghiệm đóng OLS không tồn tại duy nhất',
    sourceLabel: 'Ôn tập Ch.2',
    type: 'mcq',
    prompt:
      '<p>Trong trường hợp nào sau đây, ma trận $X^\\top X$ <strong>không khả nghịch</strong> nên không áp dụng trực tiếp được công thức nghiệm đóng $\\hat{\\theta} = (X^\\top X)^{-1} X^\\top y$?</p>',
    options: [
      'Khi số mẫu $n$ lớn hơn nhiều so với số đặc trưng $p$.',
      'Khi dữ liệu có chứa điểm ngoại lai ở biến mục tiêu $y$.',
      'Khi có hai cột đặc trưng tỉ lệ tuyến tính hoàn hảo với nhau hoặc số tham số $\\tilde{p}$ vượt quá số mẫu $n$.',
      'Khi hồi quy tuyến tính có thêm cột $x^2$ (hồi quy đa thức bậc 2).'
    ],
    answerIndex: 2,
    solution:
      '<p>Để $X^\\top X$ khả nghịch, ma trận $X$ phải đủ hạng cột ($\\text{rank}(X) = \\tilde{p} \\le n$). Đa cộng tuyến hoàn hảo hoặc $\\tilde{p} > n$ đều làm $\\det(X^\\top X) = 0$.</p>'
  },
  {
    id: 'rev-c2-mcq-4',
    chapter: 2,
    tag: 'Ch.2: Điểm trọng tâm của đường OLS đơn biến',
    sourceLabel: 'Ôn tập Ch.2',
    type: 'mcq',
    prompt:
      '<p>Với mô hình hồi quy tuyến tính đơn biến có hệ số chặn $f(x) = \\theta_0 + \\theta_1 x$ ước lượng bằng OLS, điểm nào sau đây <strong>luôn nằm trên đường hồi quy</strong>?</p>',
    options: [
      'Gốc tọa độ $(0, 0)$.',
      'Điểm có giá trị $y$ lớn nhất trong tập huấn luyện.',
      'Điểm trung vị $(\\text{median}(x), \\text{median}(y))$.',
      'Điểm trọng tâm dữ liệu $(\\bar{x}, \\bar{y})$.'
    ],
    answerIndex: 3,
    solution:
      '<p>Từ công thức $\\hat{\\theta}_0 = \\bar{y} - \\hat{\\theta}_1 \\bar{x}$, thay $x = \\bar{x}$ vào ta luôn có $\\hat{f}(\\bar{x}) = \\hat{\\theta}_0 + \\hat{\\theta}_1 \\bar{x} = \\bar{y}$.</p>'
  },
  {
    id: 'rev-c2-num-1',
    chapter: 2,
    tag: 'Ch.2: Tính hệ số góc OLS đơn biến',
    sourceLabel: 'Ôn tập Ch.2',
    type: 'numerical',
    prompt:
      '<p>Cho $4$ điểm dữ liệu $(x, y)$: $(1, 2), (2, 3), (3, 5), (4, 6)$. Hãy tính hệ số góc ước lượng OLS $\\hat{\\theta}_1$ cho mô hình $f(x) = \\theta_0 + \\theta_1 x$.</p>',
    answer: 1.4,
    tolerance: 0.01,
    hint: 'Nhập số thập phân (ví dụ 1.4)',
    solution:
      '<p>Ta có $\\bar{x} = 2.5$, $\\bar{y} = 4$. Độ lệch $x - \\bar{x} = (-1.5, -0.5, 0.5, 1.5)$ và $y - \\bar{y} = (-2, -1, 1, 2)$. Tử số $\\sum (x_i - \\bar{x})(y_i - \\bar{y}) = 3 + 0.5 + 0.5 + 3 = 7$. Mẫu số $\\sum (x_i - \\bar{x})^2 = 2.25 + 0.25 + 0.25 + 2.25 = 5$. Suy ra $\\hat{\\theta}_1 = 7 / 5 = \\mathbf{1.4}$.</p>'
  },
  {
    id: 'rev-c2-num-2',
    chapter: 2,
    tag: 'Ch.2: Tính hệ số chặn OLS từ trọng tâm',
    sourceLabel: 'Ôn tập Ch.2',
    type: 'numerical',
    prompt:
      '<p>Một tập dữ liệu hồi quy đơn biến có $\\bar{x} = 4.5$, $\\bar{y} = 11.2$ và hệ số góc OLS đã tính được là $\\hat{\\theta}_1 = 1.8$. Tính hệ số chặn $\\hat{\\theta}_0$.</p>',
    answer: 3.1,
    tolerance: 0.01,
    hint: 'Làm tròn 2 chữ số thập phân',
    solution:
      '<p>Đường hồi quy OLS luôn đi qua $(\\bar{x}, \\bar{y})$ nên $\\hat{\\theta}_0 = \\bar{y} - \\hat{\\theta}_1 \\bar{x} = 11.2 - 1.8 \\times 4.5 = 11.2 - 8.1 = \\mathbf{3.1}$.</p>'
  },
  {
    id: 'rev-c2-num-3',
    chapter: 2,
    tag: 'Ch.2: Tỷ lệ đóng góp ngoại lai vào mất mát L2',
    sourceLabel: 'Ôn tập Ch.2',
    type: 'numerical',
    prompt:
      '<p>Một mô hình hồi quy có $4$ phần dư là $r = (1, -1, 2, 6)$. Hỏi riêng điểm ngoại lai $r_4 = 6$ chiếm bao nhiêu <strong>phần trăm (%)</strong> trong tổng bình phương sai số (SSE)? (Nhập số phần trăm, ví dụ 85.7)</p>',
    answer: 85.71,
    tolerance: 0.1,
    hint: 'Nhập giá trị % làm tròn 1-2 chữ số thập phân',
    solution:
      '<p>Tổng $\\text{SSE} = 1^2 + (-1)^2 + 2^2 + 6^2 = 1 + 1 + 4 + 36 = 42$. Tỷ lệ đóng góp của $r_4$ là $\\frac{36}{42} \\times 100\\% \\approx \\mathbf{85.71\\%}$.</p>'
  },
  {
    id: 'rev-c2-num-4',
    chapter: 2,
    tag: 'Ch.2: Kích thước ma trận X^T X của đa thức đa biến',
    sourceLabel: 'Ôn tập Ch.2',
    type: 'numerical',
    prompt:
      '<p>Xét mô hình hồi quy đa thức có hệ số chặn $f(x_1, x_2) = \\theta_0 + \\sum_{k=1}^{4} \\theta_{1,k} x_1^k + \\sum_{k=1}^{3} \\theta_{2,k} x_2^k + \\theta_{12} x_1 x_2$ trên $n = 100$ quan sát. Ma trận vuông $X^\\top X$ có tổng cộng bao nhiêu <strong>phần tử</strong> (hàng nhân cột)?</p>',
    answer: 81,
    tolerance: 0.01,
    hint: 'Nhập số nguyên',
    solution:
      '<p>Tổng số tham số (số cột của $X$) là $\\tilde{p} = 1 + 4 + 3 + 1 = 9$. Do đó ma trận $X^\\top X$ có kích thước $9 \\times 9$, chứa $9 \\times 9 = \\mathbf{81}$ phần tử.</p>'
  },

  // ======================== CHƯƠNG 3 (4 MCQ + 4 NUM) ========================
  {
    id: 'rev-c3-mcq-1',
    chapter: 3,
    tag: 'Ch.3: Ba dạng đầu ra của bộ phân loại',
    sourceLabel: 'Ôn tập Ch.3',
    type: 'mcq',
    prompt:
      '<p>Trong 3 dạng đầu ra của bài toán phân loại ở slide Ch.3 (nhãn cứng $h(x)$, điểm số $f(x)$, xác suất hậu nghiệm $\\pi(x)$), vì sao dự đoán <strong>xác suất hậu nghiệm</strong> được coi là giàu thông tin nhất?</p>',
    options: [
      'Vì nó cho biết mức độ tin cậy của dự đoán và cho phép điều chỉnh ngưỡng quyết định $c$ tùy theo chi phí sai sót mà không phải huấn luyện lại mô hình.',
      'Vì xác suất hậu nghiệm luôn chỉ nhận hai giá trị $0$ hoặc $1$.',
      'Vì xác suất hậu nghiệm luôn giải được bằng nghiệm đóng OLS.',
      'Vì nó loại bỏ hoàn toàn nhu cầu đánh giá mô hình trên tập kiểm thử.'
    ],
    answerIndex: 0,
    solution:
      '<p>Từ xác suất $\\pi(x) \\in [0, 1]$, ta có thể thu được nhãn cứng với bất kỳ ngưỡng cắt $c$ nào tùy vào ma trận chi phí bất đối xứng của bài toán thực tế.</p>'
  },
  {
    id: 'rev-c3-mcq-2',
    chapter: 3,
    tag: 'Ch.3: Vì sao không dùng mất mát L2 cho Hồi quy Logistic',
    sourceLabel: 'Ôn tập Ch.3',
    type: 'mcq',
    prompt:
      '<p>Theo slide Ch.3 (phần tối ưu hóa Hồi quy Logistic), lý do chính khiến ta dùng <strong>Log-loss (Bernoulli âm)</strong> thay vì mất mát bình phương L2 $(y - s(\\theta^\\top x))^2$ là gì?</p>',
    options: [
      'Vì Log-loss luôn có công thức nghiệm đóng giải tích không cần lặp.',
      'Vì mất mát L2 kết hợp với hàm phi tuyến Sigmoid tạo ra hàm rủi ro không lồi (dễ kẹt cực tiểu cục bộ), trong khi Log-loss là hàm lồi theo $\\theta$.',
      'Vì mất mát L2 không tính được đạo hàm với hàm Sigmoid.',
      'Vì Log-loss không phụ thuộc vào nhãn thật $y$.'
    ],
    answerIndex: 1,
    solution:
      '<p>L2 ghép với Sigmoid mất tính lồi, còn Log-loss $-yf + \\ln(1 + e^f)$ là hàm lồi theo $\\theta$ và cho gradient rất gọn là $(\\pi(x) - y)x$.</p>'
  },
  {
    id: 'rev-c3-mcq-3',
    chapter: 3,
    tag: 'Ch.3: Mẫu số ước lượng hiệp phương sai của LDA và QDA',
    sourceLabel: 'Ôn tập Ch.3',
    type: 'mcq',
    prompt:
      '<p>Theo slide Ch.3 (trang 53), khi ước lượng ma trận hiệp phương sai mẫu từ $n$ quan sát thuộc $g$ lớp (mỗi lớp có $n_k$ mẫu), mẫu số chuẩn của <strong>QDA ($\\hat{\\Sigma}_k$)</strong> và <strong>LDA ($\\hat{\\Sigma}$ gộp chung)</strong> lần lượt là gì?</p>',
    options: [
      'Đều chia cho $n$.',
      'QDA chia cho $n - g$; LDA chia cho $n_k - 1$.',
      'QDA chia cho $n_k - 1$ cho từng lớp; LDA gộp chung chia cho $n - g$.',
      'QDA chia cho $p - 1$; LDA chia cho $g - 1$.'
    ],
    answerIndex: 2,
    solution:
      '<p>Mỗi lớp $k$ trong QDA ước lượng 1 vector trung bình riêng nên mất $1$ bậc tự do (chia $n_k - 1$). LDA gộp cả $g$ lớp ước lượng $g$ vector trung bình nên chia cho $n - g$.</p>'
  },
  {
    id: 'rev-c3-mcq-4',
    chapter: 3,
    tag: 'Ch.3: Vì sao Naive Bayes vẫn lọc Spam hiệu quả',
    sourceLabel: 'Ôn tập Ch.3',
    type: 'mcq',
    prompt:
      '<p>Trong bài toán lọc thư rác (Bag of Words, slide Ch.3 trang 64), dù giả định độc lập giữa các từ rõ ràng bị vi phạm, vì sao <strong>Naive Bayes</strong> vẫn đạt độ chính xác phân loại rất tốt?</p>',
    options: [
      'Vì Naive Bayes tự động học đầy đủ ma trận hiệp phương sai giữa mọi cặp từ.',
      'Vì các từ trong email tiếng Việt và tiếng Anh hoàn toàn độc lập thống kê.',
      'Vì Naive Bayes biến đổi mọi đặc trưng thành đa thức bậc cao.',
      'Vì dù các xác suất đầu ra bị đẩy lệch về sát $0$ hoặc $1$, thứ tự xếp hạng giữa các lớp ($\\arg\\max_k$) thường vẫn chính xác.'
    ],
    answerIndex: 3,
    solution:
      '<p>Để phân loại nhãn cứng đúng, ta chỉ cần lớp đúng có xác suất hậu nghiệm cao nhất chứ không cần con số xác suất hiệu chỉnh tuyệt đối; do đó Naive Bayes vẫn hoạt động rất tốt trong lọc Spam.</p>'
  },
  {
    id: 'rev-c3-num-1',
    chapter: 3,
    tag: 'Ch.3: Tính xác suất Sigmoid của Hồi quy Logistic',
    sourceLabel: 'Ôn tập Ch.3',
    type: 'numerical',
    prompt:
      '<p>Cho mô hình Hồi quy Logistic có $\\theta_0 = -1.2$, $\\theta_1 = 0.5$, $\\theta_2 = 0.8$. Tính xác suất dự đoán $\\pi(x)$ tại quan sát $x = (2, 1)^\\top$. (Làm tròn 4 chữ số thập phân)</p>',
    answer: 0.6457,
    tolerance: 0.002,
    hint: 'Ví dụ 0.6457',
    solution:
      '<p>Tính điểm số tuyến tính $f(x) = -1.2 + 0.5(2) + 0.8(1) = -1.2 + 1.0 + 0.8 = 0.6$. Đưa qua Sigmoid: $\\pi(x) = \\frac{1}{1 + e^{-0.6}} \\approx \\frac{1}{1 + 0.5488} \\approx \\mathbf{0.6457}$.</p>'
  },
  {
    id: 'rev-c3-num-2',
    chapter: 3,
    tag: 'Ch.3: Gradient Log-loss theo điểm số f',
    sourceLabel: 'Ôn tập Ch.3',
    type: 'numerical',
    prompt:
      '<p>Tại một quan sát có nhãn thật $y = 1$ và đặc trưng $x_1 = 3$, mô hình Hồi quy Logistic dự đoán xác suất $\\pi(x) = 0.25$. Tính thành phần đạo hàm riêng $\\frac{\\partial L}{\\partial \\theta_1}$ của hàm mất mát Log-loss tại điểm này.</p>',
    answer: -2.25,
    tolerance: 0.01,
    hint: 'Lưu ý dấu âm/dương',
    solution:
      '<p>Đạo hàm của Log-loss theo $\\theta_1$ tại một điểm là $(\\pi(x) - y) \\cdot x_1 = (0.25 - 1) \\times 3 = -0.75 \\times 3 = \\mathbf{-2.25}$.</p>'
  },
  {
    id: 'rev-c3-num-3',
    chapter: 3,
    tag: 'Ch.3: Xác suất hậu nghiệm Bayes 2 lớp',
    sourceLabel: 'Ôn tập Ch.3',
    type: 'numerical',
    prompt:
      '<p>Trong một mô hình sinh $2$ lớp, xác suất tiên nghiệm là $\\pi_1 = 0.3$ và $\\pi_2 = 0.7$. Tại điểm $x$, mật độ có điều kiện là $p(x \\mid y = 1) = 0.4$ và $p(x \\mid y = 2) = 0.1$. Tính xác suất hậu nghiệm $P(y = 1 \\mid x)$ (làm tròn 4 chữ số thập phân).</p>',
    answer: 0.6316,
    tolerance: 0.002,
    hint: 'Ví dụ 0.6316',
    solution:
      '<p>Tử số lớp 1: $0.3 \\times 0.4 = 0.12$. Tử số lớp 2: $0.7 \\times 0.1 = 0.07$. Chuẩn hóa theo định lý Bayes: $P(y = 1 \\mid x) = \\frac{0.12}{0.12 + 0.07} = \\frac{0.12}{0.19} \\approx \\mathbf{0.6316}$.</p>'
  },
  {
    id: 'rev-c3-num-4',
    chapter: 3,
    tag: 'Ch.3: Làm mượt Laplace với α = 2',
    sourceLabel: 'Ôn tập Ch.3',
    type: 'numerical',
    prompt:
      '<p>Trong bộ phân loại Naive Bayes, lớp $k$ có $n_k = 12$ quan sát. Đặc trưng định danh $x_j$ có $M_j = 4$ giá trị phân biệt, trong đó giá trị $m$ xuất hiện $n_{kjm} = 2$ lần ở lớp $k$. Tính xác suất có điều kiện $\\hat{p}_{kjm}$ khi dùng làm mượt Laplace với $\\alpha = 2$.</p>',
    answer: 0.2,
    tolerance: 0.005,
    hint: 'Nhập số thập phân',
    solution:
      '<p>Áp dụng công thức $\\hat{p}_{kjm} = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j} = \\frac{2 + 2}{12 + 2 \\times 4} = \\frac{4}{20} = \\mathbf{0.2}$.</p>'
  },

  // ======================== CHƯƠNG 4 (4 MCQ + 4 NUM) ========================
  {
    id: 'rev-c4-mcq-1',
    chapter: 4,
    tag: 'Ch.4: Hạn chế của MAPE và Bẫy so sánh R²',
    sourceLabel: 'Ôn tập Ch.4',
    type: 'mcq',
    prompt:
      '<p>Theo slide Ch.4 về các độ đo hồi quy, nhận định nào sau đây <strong>ĐÚNG</strong> về MAPE và $R^2$?</p>',
    options: [
      'MAPE bị vô định (chia cho $0$) nếu tồn tại mẫu $y^{(i)} = 0$; còn $R^2$ có thể nhận giá trị âm trên tập kiểm thử và chỉ nên dùng để so sánh các mô hình trên cùng một tập dữ liệu.',
      'MAPE là thước đo tốt nhất khi dữ liệu có nhiều giá trị $y^{(i)} = 0$.',
      'Hệ số $R^2$ luôn nằm trong đoạn $[0, 1]$ trên mọi tập kiểm thử.',
      'Mô hình có $R^2$ cao hơn trên tập dữ liệu B chắc chắn có MSE nhỏ hơn mô hình trên tập dữ liệu A.'
    ],
    answerIndex: 0,
    solution:
      '<p>MAPE chia cho $|y^{(i)}|$ nên sụp đổ tại $y^{(i)} = 0$. Trên tập test, nếu mô hình tệ hơn đoán hằng số $\\bar{y}$ thì $R^2 < 0$, và vì $R^2$ phụ thuộc phương sai $\\text{Var}(y)$ nên không so sánh chéo giữa hai tập dữ liệu khác nhau.</p>'
  },
  {
    id: 'rev-c4-mcq-2',
    chapter: 4,
    tag: 'Ch.4: Lưu đồ chọn phương pháp lấy mẫu lại (Slide 68)',
    sourceLabel: 'Ôn tập Ch.4',
    type: 'mcq',
    prompt:
      '<p>Theo lưu đồ chọn kỹ thuật lấy mẫu lại ở Slide 68 (Ch.4), với một tập dữ liệu phân loại <strong>kích thước nhỏ ($n < 500$) và mất cân bằng lớp</strong>, chiến lược nào phù hợp nhất?</p>',
    options: [
      'Holdout chia $1$ lần ngẫu nhiên $50/50$.',
      'Kiểm định chéo phân tầng lặp lại (Repeated Stratified $k$-fold CV) để vừa giữ tỷ lệ lớp trong mọi fold vừa giảm phương sai do cách chia.',
      'Đánh giá trực tiếp trên tập huấn luyện bằng sai số thực nghiệm.',
      'Chỉ dùng $1$ mẫu duy nhất làm tập huấn luyện.'
    ],
    answerIndex: 1,
    solution:
      '<p>Khi tập nhỏ, $k$-fold CV đơn lẻ vẫn còn dao động theo cách chia ngẫu nhiên nên slide khuyến nghị lặp lại nhiều lần (Repeated CV), kết hợp phân tầng (Stratified) để giữ nguyên tỷ lệ lớp.</p>'
  },
  {
    id: 'rev-c4-mcq-3',
    chapter: 4,
    tag: 'Ch.4: Tính bất biến tỷ lệ lớp của ROC và đối xứng qua đường chéo',
    sourceLabel: 'Ôn tập Ch.4',
    type: 'mcq',
    prompt:
      '<p>Khi tỷ lệ mẫu lớp Dương so với lớp Âm ($n_+ / n_-$) ở tập kiểm thử thay đổi gấp đôi nhưng cơ chế sinh dữ liệu mỗi lớp giữ nguyên, độ đo nào sau đây <strong>GIỮ NGUYÊN KHÔNG ĐỔI</strong>?</p>',
    options: [
      'Tỷ lệ lỗi phân loại MCE và độ chính xác Accuracy.',
      'Độ chuẩn xác Precision (PPV) và điểm $F_1$.',
      'Độ nhạy TPR, tỷ lệ báo động giả FPR và đường cong ROC / chỉ số AUC.',
      'Đường cơ sở (baseline) của đường cong Precision-Recall.'
    ],
    answerIndex: 2,
    solution:
      '<p>Như ví dụ Slide 96 ($50/50 \\to 100/50$), $\\text{TPR} = TP/n_+$ và $\\text{FPR} = FP/n_-$ tính độc lập trên từng cột lớp thực tế nên hoàn toàn bất biến với tỷ lệ $n_+/n_-$, kéo theo ROC và AUC cũng bất biến.</p>'
  },
  {
    id: 'rev-c4-mcq-4',
    chapter: 4,
    tag: 'Ch.4: Đường cong PR trên dữ liệu mất cân bằng cực nặng',
    sourceLabel: 'Ôn tập Ch.4',
    type: 'mcq',
    prompt:
      '<p>Vì sao với bài toán cực kỳ mất cân bằng lớp (ví dụ $n_+ = 110, n_- = 10\\,000$), đường cong <strong>Precision-Recall (PR)</strong> phản ánh sự gia tăng báo động giả tốt hơn đường cong ROC?</p>',
    options: [
      'Vì đường cong PR luôn bất biến với tỷ lệ lớp.',
      'Vì trên đường cong PR ta luôn có thể nội suy tuyến tính giữa hai điểm cách xa nhau.',
      'Vì đường cong PR không dùng số ca Dương tính thật $TP$.',
      'Vì khi $n_-$ rất lớn, số $FP$ tăng gấp $10$ lần chỉ làm $\\text{FPR} = FP/n_-$ nhích rất nhỏ trên ROC, nhưng làm $\\text{PPV} = TP/(TP+FP)$ giảm mạnh ngay lập tức trên PR.'
    ],
    answerIndex: 3,
    solution:
      '<p>Trong ví dụ slide 124 ($TP=100$), khi $FP$ tăng từ $10$ lên $100$, $\\text{FPR}$ chỉ tăng từ $0.001$ lên $0.01$, nhưng Precision rơi tự do từ $90.9\\%$ xuống còn $50\\%$.</p>'
  },
  {
    id: 'rev-c4-num-1',
    chapter: 4,
    tag: 'Ch.4: Tính MCE từ ma trận nhầm lẫn chuẩn slide',
    sourceLabel: 'Ôn tập Ch.4',
    type: 'numerical',
    prompt:
      '<p>Một ma trận nhầm lẫn theo quy ước slide (Cột = Thực tế, Hàng = Dự đoán) trên $n = 200$ mẫu có $TP = 70$, $FP = 12$, $FN = 18$, $TN = 100$. Tính <strong>tỷ lệ phân loại sai (MCE)</strong>.</p>',
    answer: 0.15,
    tolerance: 0.005,
    hint: 'Nhập số thập phân (ví dụ 0.15)',
    solution:
      '<p>Tổng số mẫu đoán sai là $FP + FN = 12 + 18 = 30$. Do đó $\\text{MCE} = \\frac{30}{200} = \\mathbf{0.15}$ (tương ứng $\\text{ACC} = 1 - 0.15 = 0.85$).</p>'
  },
  {
    id: 'rev-c4-num-2',
    chapter: 4,
    tag: 'Ch.4: Ước lượng Bootstrap .632 (B632)',
    sourceLabel: 'Ôn tập Ch.4',
    type: 'numerical',
    prompt:
      '<p>Khi đánh giá một bộ học bằng Bootstrap, sai số huấn luyện trung bình là $\\bar{\\mathcal{R}}_{\\text{emp}} = 0.10$ và sai số trên các mẫu ngoài túi là $\\widehat{\\text{GE}}_{\\text{OOB}} = 0.25$. Tính ước lượng hiệu chỉnh <strong>Bootstrap .632</strong> ($\\widehat{\\text{GE}}_{\\text{B632}}$).</p>',
    answer: 0.1948,
    tolerance: 0.002,
    hint: 'Làm tròn 4 chữ số thập phân',
    solution:
      '<p>Áp dụng công thức $\\widehat{\\text{GE}}_{\\text{B632}} = 0.368 \\cdot \\bar{\\mathcal{R}}_{\\text{emp}} + 0.632 \\cdot \\widehat{\\text{GE}}_{\\text{OOB}} = 0.368(0.10) + 0.632(0.25) = 0.0368 + 0.1580 = \\mathbf{0.1948}$.</p>'
  },
  {
    id: 'rev-c4-num-3',
    chapter: 4,
    tag: 'Ch.4: Đảo nhãn mô hình nằm dưới đường chéo ROC',
    sourceLabel: 'Ôn tập Ch.4',
    type: 'numerical',
    prompt:
      '<p>Một bộ phân loại nhị phân có $\\text{AUC} = 0.22 < 0.5$. Nếu ta giữ nguyên mô hình nhưng <strong>đảo ngược toàn bộ nhãn dự đoán</strong> ($0 \\leftrightarrow 1$), chỉ số $\\text{AUC}_{\\text{mới}}$ thu được bằng bao nhiêu?</p>',
    answer: 0.78,
    tolerance: 0.005,
    hint: 'Nhập số thập phân',
    solution:
      '<p>Đảo ngược nhãn dự đoán lật đối xứng đường cong ROC qua đường chéo chính, nên $\\text{AUC}_{\\text{mới}} = 1 - \\text{AUC} = 1 - 0.22 = \\mathbf{0.78}$.</p>'
  },
  {
    id: 'rev-c4-num-4',
    chapter: 4,
    tag: 'Ch.4: Tính AUC qua Mann-Whitney U có đồng điểm',
    sourceLabel: 'Ôn tập Ch.4',
    type: 'numerical',
    prompt:
      '<p>Cho $6$ mẫu kiểm thử gồm $3$ Dương ($+$) và $3$ Âm ($-$) với điểm số $\\hat{f}$: $(+, 0.9), (+, 0.6), (-, 0.6), (+, 0.5), (-, 0.3), (-, 0.1)$. Tính chỉ số <strong>AUC</strong> bằng kiểm định Mann-Whitney U (nhớ xếp tăng dần và chia trung bình khi đồng điểm).</p>',
    answer: 0.8333,
    tolerance: 0.005,
    hint: 'Làm tròn 4 chữ số thập phân',
    solution:
      '<p>Xếp điểm số <strong>tăng dần</strong> và gán hạng $1 \\dots 6$: $0.1(-)$ hạng $1$; $0.3(-)$ hạng $2$; $0.5(+)$ hạng $3$; $0.6(-)$ và $0.6(+)$ đồng điểm vị trí $4, 5$ nhận hạng $4.5$; $0.9(+)$ hạng $6$. Tổng hạng lớp Dương $R_+ = 3 + 4.5 + 6 = 13.5$. Do đó $U = 13.5 - \\frac{3(4)}{2} = 7.5$, và $\\text{AUC} = \\frac{7.5}{3 \\times 3} = \\frac{7.5}{9} \\approx \\mathbf{0.8333}$.</p>'
  },

  // ======================== CHƯƠNG 5 (4 MCQ + 4 NUM) ========================
  {
    id: 'rev-c5-mcq-1',
    chapter: 5,
    tag: 'Ch.5: Sai số huấn luyện của 1-NN',
    sourceLabel: 'Ôn tập Ch.5',
    type: 'mcq',
    prompt:
      '<p>Giả sử mọi quan sát huấn luyện đều có vector đặc trưng $x^{(i)}$ đôi một khác nhau. Khi đánh giá mô hình <strong>1-NN</strong> trên chính tập huấn luyện, sai số huấn luyện nhận giá trị nào?</p>',
    options: [
      'Luôn bằng $0$ vì điểm gần nhất với mỗi mẫu huấn luyện chính là bản thân nó, nên dễ gây quá khớp nặng.',
      'Luôn bằng $0.5$ giống như đoán ngẫu nhiên.',
      'Luôn lớn hơn sai số trên tập kiểm thử độc lập.',
      'Luôn bằng sai số của mô hình hồi quy tuyến tính OLS.'
    ],
    answerIndex: 0,
    solution:
      '<p>Với $k = 1$, khoảng cách từ $x^{(i)}$ đến chính nó bằng $0$ nên $1$-NN luôn trả về đúng nhãn $y^{(i)}$, cho train error $= 0$ nhưng phương sai rất cao trên dữ liệu mới.</p>'
  },
  {
    id: 'rev-c5-mcq-2',
    chapter: 5,
    tag: 'Ch.5: Bất đẳng thức khoảng cách Minkowski',
    sourceLabel: 'Ôn tập Ch.5',
    type: 'mcq',
    prompt:
      '<p>Giữa hai điểm bất kỳ $x, \\tilde{x} \\in \\mathbb{R}^p$, mối quan hệ đúng giữa khoảng cách <strong>Chebyshev ($d_\\infty$)</strong>, <strong>Euclid ($d_2$)</strong> và <strong>Manhattan ($d_1$)</strong> là gì?</p>',
    options: [
      '$d_1 \\le d_2 \\le d_\\infty$.',
      '$d_\\infty \\le d_2 \\le d_1$.',
      '$d_2 \\le d_\\infty \\le d_1$.',
      'Cả ba khoảng cách luôn bằng nhau với mọi $p \\ge 2$.'
    ],
    answerIndex: 1,
    solution:
      '<p>Khoảng cách Minkowski giảm đơn điệu theo bậc $q \\ge 1$, nên luôn có $d_\\infty(x, \\tilde{x}) \\le d_2(x, \\tilde{x}) \\le d_1(x, \\tilde{x})$ (ví dụ slide: $4 \\le 5 \\le 7$).</p>'
  },
  {
    id: 'rev-c5-mcq-3',
    chapter: 5,
    tag: 'Ch.5: Khoảng biến thiên R_j trong khoảng cách Gower',
    sourceLabel: 'Ôn tập Ch.5',
    type: 'mcq',
    prompt:
      '<p>Khi tính thành phần $d_j(x_j, \\tilde{x}_j) = \\frac{|x_j - \\tilde{x}_j|}{R_j}$ cho một đặc trưng số thực trong <strong>khoảng cách Gower</strong>, mẫu số $R_j$ được xác định như thế nào?</p>',
    options: [
      'Lấy bằng chính giá trị $|x_j - \\tilde{x}_j|$ của cặp đang xét.',
      'Lấy bằng số lượng quan sát $n$ của tập dữ liệu.',
      'Lấy bằng khoảng biến thiên $\\max_i x_j^{(i)} - \\min_i x_j^{(i)}$ tính trên toàn bộ tập dữ liệu của cột đặc trưng $x_j$.',
      'Lấy bằng trung bình cộng của hai giá trị $x_j$ và $\\tilde{x}_j$.'
    ],
    answerIndex: 2,
    solution:
      '<p>$R_j$ phải là toàn bộ biên độ $\\max - \\min$ trên cả cột đặc trưng $x_j$ để đảm bảo $d_j \\in [0, 1]$ nhất quán cho mọi cặp điểm.</p>'
  },
  {
    id: 'rev-c5-mcq-4',
    chapter: 5,
    tag: 'Ch.5: Chọn k lẻ và trọng số khoảng cách trong k-NN',
    sourceLabel: 'Ôn tập Ch.5',
    type: 'mcq',
    prompt:
      '<p>Trong phân loại nhị phân bằng $k$-NN, vì sao người ta thường chọn $k$ là <strong>số lẻ</strong> và đôi khi dùng thêm <strong>trọng số nghịch đảo khoảng cách</strong> $w_i = 1 / d(x, x^{(i)})$?</p>',
    options: [
      'Để mô hình $k$-NN có công thức nghiệm đóng giống OLS.',
      'Để giảm độ phức tạp tính toán từ $O(np)$ xuống $O(1)$.',
      'Để tự động loại bỏ các đặc trưng bị khuyết thiếu NA.',
      'Chọn $k$ lẻ giúp tránh hòa phiếu giữa $2$ lớp, còn trọng số $w_i = 1/d_i$ giúp các láng giềng nằm gần điểm truy vấn hơn có ảnh hưởng lớn hơn.'
    ],
    answerIndex: 3,
    solution:
      '<p>Với 2 lớp, $k$ chẵn dễ dẫn tới hòa tỷ số $k/2$ vs $k/2$. Gán $w_i = 1/d_i$ giảm ảnh hưởng của những láng giềng ở rìa xa vùng $N_k(x)$.</p>'
  },
  {
    id: 'rev-c5-num-1',
    chapter: 5,
    tag: 'Ch.5: Khoảng cách Euclid trong không gian 3 chiều',
    sourceLabel: 'Ôn tập Ch.5',
    type: 'numerical',
    prompt:
      '<p>Tính khoảng cách <strong>Euclid ($L_2$)</strong> giữa hai điểm $x = (1, 2, 3)$ và $\\tilde{x} = (3, 5, 9)$.</p>',
    answer: 7,
    tolerance: 0.01,
    hint: 'Nhập số nguyên',
    solution:
      '<p>$d_2(x, \\tilde{x}) = \\sqrt{(1 - 3)^2 + (2 - 5)^2 + (3 - 9)^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = \\mathbf{7}$.</p>'
  },
  {
    id: 'rev-c5-num-2',
    chapter: 5,
    tag: 'Ch.5: Khoảng cách Chebyshev (L_inf)',
    sourceLabel: 'Ôn tập Ch.5',
    type: 'numerical',
    prompt:
      '<p>Tính khoảng cách <strong>Chebyshev ($L_\\infty$)</strong> giữa hai vector $x = (2, -3, 5, 1)$ và $\\tilde{x} = (6, 4, 2, -1)$.</p>',
    answer: 7,
    tolerance: 0.01,
    hint: 'Nhập số nguyên',
    solution:
      '<p>Chênh lệch tuyệt đối từng chiều lần lượt là $|2-6|=4$, $|-3-4|=7$, $|5-2|=3$, $|1-(-1)|=2$. Do đó $d_\\infty = \\max(4, 7, 3, 2) = \\mathbf{7}$.</p>'
  },
  {
    id: 'rev-c5-num-3',
    chapter: 5,
    tag: 'Ch.5: Xác suất phân loại k-NN có trọng số khoảng cách',
    sourceLabel: 'Ôn tập Ch.5',
    type: 'numerical',
    prompt:
      '<p>Với $k = 3$, điểm truy vấn $x$ có $3$ láng giềng gần nhất lần lượt mang nhãn $(+, -, -)$ với khoảng cách tương ứng là $d = (1, 2, 4)$. Dùng trọng số nghịch đảo khoảng cách $w_i = 1 / d_i$, tính xác suất ước lượng $\\hat{\\pi}_+(x)$ (làm tròn 4 chữ số thập phân).</p>',
    answer: 0.5714,
    tolerance: 0.002,
    hint: 'Ví dụ 0.5714',
    solution:
      '<p>Trọng số từng láng giềng: $w_1 = 1/1 = 1$ (lớp $+$), $w_2 = 1/2 = 0.5$ (lớp $-$), $w_3 = 1/4 = 0.25$ (lớp $-$). Tổng trọng số $= 1.75$. Xác suất lớp Dương là $\\hat{\\pi}_+(x) = \\frac{1}{1.75} = \\frac{4}{7} \\approx \\mathbf{0.5714}$ (nhờ trọng số, lớp $+$ thắng dù chỉ có $1/3$ láng giềng!).</p>'
  },
  {
    id: 'rev-c5-num-4',
    chapter: 5,
    tag: 'Ch.5: Khoảng cách Gower 3 đặc trưng có NA',
    sourceLabel: 'Ôn tập Ch.5',
    type: 'numerical',
    prompt:
      '<p>Cho tập $3$ mẫu gồm $3$ đặc trưng (Hạng phòng định danh, Tuổi, Thu nhập): $x^{(1)} = (A, 20, 10)$, $x^{(2)} = (B, 40, 30)$, $x^{(3)} = (\\text{NA}, 30, 20)$. Tính khoảng cách Gower giữa $x^{(1)}$ và $x^{(3)}$ với trọng số đều.</p>',
    answer: 0.5,
    tolerance: 0.005,
    hint: 'Nhập số thập phân',
    solution:
      '<p>Khoảng biến thiên toàn tập: $R_{\\text{tuổi}} = 40 - 20 = 20$; $R_{\\text{thu nhập}} = 30 - 10 = 20$. Giữa $x^{(1)}$ và $x^{(3)}$: Hạng phòng có NA nên $\\delta_1 = 0$; Tuổi có $d_2 = |20 - 30|/20 = 0.5, \\delta_2 = 1$; Thu nhập có $d_3 = |10 - 20|/20 = 0.5, \\delta_3 = 1$. Chia cho $\\sum \\delta_j = 2$: $d_{\\text{Gower}} = \\frac{0.5 + 0.5}{2} = \\mathbf{0.5}$.</p>'
  },

  // ======================== CHƯƠNG 6 (4 MCQ + 4 NUM) ========================
  {
    id: 'rev-c6-mcq-1',
    chapter: 6,
    tag: 'Ch.6: Lối tắt m - 1 cho đặc trưng phân loại',
    sourceLabel: 'Ôn tập Ch.6',
    type: 'mcq',
    prompt:
      '<p>Theo slide Ch.6 (trang 39 đến 44), lối tắt sắp xếp $m$ danh mục để chỉ phải kiểm tra $m - 1$ phép phân chia (thay vì $2^{m-1} - 1$) <strong>đảm bảo tìm ra phép chia tối ưu toàn cục</strong> trong trường hợp nào?</p>',
    options: [
      'Cây hồi quy với mất mát L2 (sắp theo trung bình $y$) và cây phân loại nhị phân 0-1 (sắp theo tỷ lệ lớp 1); còn bài toán đa lớp chỉ có heuristic.',
      'Mọi bài toán phân loại đa lớp với số lớp $g$ bất kỳ.',
      'Chỉ áp dụng cho đặc trưng số liên tục sau khi lấy $\\log(x)$.',
      'Chỉ áp dụng khi cây chỉ có đúng $1$ nút lá.'
    ],
    answerIndex: 0,
    solution:
      '<p>Định lý tối ưu đã được chứng minh cho hồi quy L2 (Fisher 1958) và phân loại nhị phân (Breiman et al. 1984, Ripley 1996); với đa lớp hiện chỉ có các phương pháp phỏng đoán (Wright & König 2019).</p>'
  },
  {
    id: 'rev-c6-mcq-2',
    chapter: 6,
    tag: 'Ch.6: Khả năng ngoại suy và tính bất ổn của CART',
    sourceLabel: 'Ôn tập Ch.6',
    type: 'mcq',
    prompt:
      '<p>Trong thí nghiệm trên tập Ung thư vú Wisconsin ($n = 699$, slide Ch.6 trang 65 và 66), hai nhược điểm nổi bật nhất của cây CART đơn lẻ là gì?</p>',
    options: [
      'Bắt buộc chuẩn hóa thang đo trước khi huấn luyện và không xử lý được biến phân loại.',
      'Hàm dự đoán bậc thang không thể ngoại suy ngoài miền huấn luyện, và tính bất ổn rất cao (chỉ bỏ $1$ mẫu đã làm đảo nhãn $17$ mẫu khác).',
      'Cây luôn cho ranh giới quyết định hình tròn mượt mà.',
      'Độ chệch luôn cực cao dù cây mọc sâu tới mức mỗi lá chỉ có $1$ mẫu.'
    ],
    answerIndex: 1,
    solution:
      '<p>Vì mỗi lá gán một hằng số $c_m$, cây không mượt và không ngoại suy được ngoài miền $y$ huấn luyện; đồng thời thay đổi rất nhỏ ở dữ liệu cũng có thể làm đổi hẳn cấu trúc phân chia từ gốc.</p>'
  },
  {
    id: 'rev-c6-mcq-3',
    chapter: 6,
    tag: 'Ch.6: Tương đương giữa ERM và độ vẩn đục trong CART',
    sourceLabel: 'Ôn tập Ch.6',
    type: 'mcq',
    prompt:
      '<p>Theo slide Ch.6 (trang 34), dưới góc nhìn tối thiểu hóa rủi ro thực nghiệm (ERM), cặp tương đương toán học nào sau đây là <strong>ĐÚNG</strong>?</p>',
    options: [
      'Độ vẩn đục Gini tương đương Log-loss; Entropy tương đương mất mát L1.',
      'Độ vẩn đục Gini tương đương MCE; Entropy tương đương phương sai của $y$.',
      'Phương sai của $y$ tương đương mất mát L2; Gini tương đương điểm số Brier; Entropy tương đương mất mát Log-loss.',
      'Cây quyết định không thể biểu diễn dưới góc nhìn ERM.'
    ],
    answerIndex: 2,
    solution:
      '<p>Slide 34 chỉ rõ: trong hồi quy, phương sai nút chính là mất mát L2; trong phân loại, Gini chính là Brier score và Entropy chính là Log-loss.</p>'
  },
  {
    id: 'rev-c6-mcq-4',
    chapter: 6,
    tag: 'Ch.6: Các phương pháp phát triển cây khác ngoài CART',
    sourceLabel: 'Ôn tập Ch.6',
    type: 'mcq',
    prompt:
      '<p>Theo slide Ch.6 (trang 69), đặc điểm nổi bật phân biệt thuật toán <strong>C4.5 (Quinlan 1993)</strong> với CART là gì?</p>',
    options: [
      'C4.5 chỉ giải được bài toán hồi quy tuyến tính.',
      'C4.5 không sử dụng bất kỳ hàm tiêu chí phân chia nào.',
      'C4.5 bắt buộc phải cắt tỉa bằng quy hoạch tuyến tính.',
      'C4.5 không bị giới hạn chỉ phân chia nhị phân (có thể tạo phân chia đa nhánh tại một nút).'
    ],
    answerIndex: 3,
    solution:
      '<p>CART luôn tạo nhát cắt nhị phân (2 nhánh con), trong khi C4.5 cho phép tách đa nhánh; ngoài ra slide còn nêu AID/CHAID (bảng chéo Chi-bình phương) và URP (chọn biến không chệch).</p>'
  },
  {
    id: 'rev-c6-num-1',
    chapter: 6,
    tag: 'Ch.6: Tính độ vẩn đục Entropy (logarit tự nhiên ln)',
    sourceLabel: 'Ôn tập Ch.6',
    type: 'numerical',
    prompt:
      '<p>Một nút $\\mathcal{N}$ trong cây phân loại nhị phân có $8$ mẫu gồm $6$ lớp A và $2$ lớp B. Tính độ vẩn đục <strong>Entropy theo logarit tự nhiên ($\\ln$)</strong>: $I_{\\text{Entropy}} = -\\sum_{k} \\hat{\\pi}_k \\ln \\hat{\\pi}_k$ (làm tròn 4 chữ số thập phân).</p>',
    answer: 0.5623,
    tolerance: 0.002,
    hint: 'Dùng ln (log cơ số e), ví dụ 0.5623',
    solution:
      '<p>Tỷ lệ lớp $\\hat{\\pi}_A = 0.75$ và $\\hat{\\pi}_B = 0.25$. Do đó $I = -(0.75 \\ln 0.75 + 0.25 \\ln 0.25) = -(0.75(-0.28768) + 0.25(-1.38629)) = 0.21576 + 0.34657 \\approx \\mathbf{0.5623}$.</p>'
  },
  {
    id: 'rev-c6-num-2',
    chapter: 6,
    tag: 'Ch.6: Tính mức giảm Gini ΔI có trọng số kích thước',
    sourceLabel: 'Ôn tập Ch.6',
    type: 'numerical',
    prompt:
      '<p>Nút cha $\\mathcal{N}$ gồm $10$ mẫu ($5$ lớp 0, $5$ lớp 1). Một phép chia tách thành nút trái $\\mathcal{N}_1$ gồm $4$ mẫu ($4$ lớp 0, $0$ lớp 1) và nút phải $\\mathcal{N}_2$ gồm $6$ mẫu ($1$ lớp 0, $5$ lớp 1). Tính <strong>mức giảm độ vẩn đục Gini</strong> $\\Delta I$ (làm tròn 4 chữ số thập phân).</p>',
    answer: 0.3333,
    tolerance: 0.002,
    hint: 'Ví dụ 0.3333',
    solution:
      '<p>Gini cha $I(\\mathcal{N}) = 1 - (0.5^2 + 0.5^2) = 0.5$. Nút trái thuần khiết nên $I(\\mathcal{N}_1) = 0$. Nút phải $I(\\mathcal{N}_2) = 1 - ((1/6)^2 + (5/6)^2) = 1 - 26/36 = 10/36$. Gini có trọng số sau chia $= \\frac{4}{10}(0) + \\frac{6}{10}(10/36) = \\frac{1}{6} \\approx 0.1667$. Suy ra $\\Delta I = 0.5 - 0.1667 = \\frac{1}{3} \\approx \\mathbf{0.3333}$.</p>'
  },
  {
    id: 'rev-c6-num-3',
    chapter: 6,
    tag: 'Ch.6: Tính tổng SSE sau phép chia cây hồi quy',
    sourceLabel: 'Ôn tập Ch.6',
    type: 'numerical',
    prompt:
      '<p>Một phép chia cây hồi quy tách tập $y$ thành nhánh trái gồm $\\{2, 4, 6\\}$ và nhánh phải gồm $\\{10, 14\\}$. Tính <strong>tổng rủi ro SSE</strong> $\\mathcal{R}(\\mathcal{N}_1) + \\mathcal{R}(\\mathcal{N}_2)$ sau phép chia.</p>',
    answer: 16,
    tolerance: 0.01,
    hint: 'Nhập số nguyên',
    solution:
      '<p>Nhánh trái có trung bình $\\bar{y}_1 = 4 \\Rightarrow \\text{SSE}_1 = (2-4)^2 + (4-4)^2 + (6-4)^2 = 8$. Nhánh phải có trung bình $\\bar{y}_2 = 12 \\Rightarrow \\text{SSE}_2 = (10-12)^2 + (14-12)^2 = 8$. Tổng rủi ro sau chia $= 8 + 8 = \\mathbf{16}$.</p>'
  },
  {
    id: 'rev-c6-num-4',
    chapter: 6,
    tag: 'Ch.6: So sánh vét cạn và lối tắt biến phân loại',
    sourceLabel: 'Ôn tập Ch.6',
    type: 'numerical',
    prompt:
      '<p>Với một đặc trưng phân loại có $m = 6$ mức giá trị trong bài toán hồi quy L2, cách duyệt vét cạn ($2^{m-1} - 1$) phải kiểm tra nhiều hơn lối tắt sắp xếp ($m - 1$) đúng bao nhiêu phép phân chia?</p>',
    answer: 26,
    tolerance: 0.01,
    hint: 'Nhập số nguyên',
    solution:
      '<p>Duyệt vét cạn cần $2^{6-1} - 1 = 32 - 1 = 31$ phép chia; lối tắt sắp xếp chỉ cần $6 - 1 = 5$ phép chia. Chênh lệch là $31 - 5 = \\mathbf{26}$ phép chia.</p>'
  },

  // ======================== CHƯƠNG 7 (4 MCQ + 4 NUM) ========================
  {
    id: 'rev-c7-mcq-1',
    chapter: 7,
    tag: 'Ch.7: Tăng số lượng cây M có làm Random Forest quá khớp?',
    sourceLabel: 'Ôn tập Ch.7',
    type: 'mcq',
    prompt:
      '<p>Dựa vào công thức phương sai $\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1-\\rho}{M}\\sigma^2$ trong slide Ch.7, điều gì xảy ra khi ta tăng số lượng cây $M$ (<code>ntrees</code>) lên rất lớn?</p>',
    options: [
      'Random Forest không bị quá khớp; phương sai giảm đơn điệu và tiệm cận về mức sàn $\\rho\\sigma^2$, chỉ tốn thêm thời gian tính toán.',
      'Phương sai luôn giảm về đúng $0$ bất kể các cây tương quan mạnh tới đâu.',
      'Random Forest bị quá khớp ngày càng nặng giống như tăng bậc đa thức $d$.',
      'Tỷ lệ mẫu Out-of-Bag tăng vọt từ $36.8\\%$ lên $90\\%$.'
    ],
    answerIndex: 0,
    solution:
      '<p>Khi $M \\to \\infty$, số hạng $\\frac{1-\\rho}{M}\\sigma^2 \\to 0$ và phương sai hội tụ êm về ngưỡng $\\rho\\sigma^2$, do đó tăng số lượng cây không làm Random Forest bị quá khớp.</p>'
  },
  {
    id: 'rev-c7-mcq-2',
    chapter: 7,
    tag: 'Ch.7: Thiên lệch của MDI so với PFI (Strobl et al. 2007)',
    sourceLabel: 'Ôn tập Ch.7',
    type: 'mcq',
    prompt:
      '<p>Theo nghiên cứu của Strobl và cộng sự (2007) được trích dẫn trong slide Ch.7, thước đo độ quan trọng <strong>MDI (Mean Decrease in Impurity)</strong> mắc phải nhược điểm thiên lệch nào so với PFI?</p>',
    options: [
      'MDI luôn trả về giá trị âm cho đặc trưng quan trọng nhất.',
      'MDI có xu hướng đánh giá quá cao các đặc trưng liên tục hoặc đặc trưng phân loại có nhiều mức giá trị (high cardinality) vì chúng cung cấp nhiều điểm cắt hơn.',
      'MDI bắt buộc phải huấn luyện lại toàn bộ rừng cây cho từng đặc trưng.',
      'MDI chỉ tính được trên dữ liệu Out-of-Bag.'
    ],
    answerIndex: 1,
    solution:
      '<p>MDI cộng dồn mức giảm độ vẩn đục trong lúc xây cây trên tập train nên ưu ái biến có nhiều điểm cắt khả dĩ. PFI đo độ tăng sai số trên tập OOB sau khi hoán vị cột (không train lại cây) nên khách quan hơn.</p>'
  },
  {
    id: 'rev-c7-mcq-3',
    chapter: 7,
    tag: 'Ch.7: Khả năng ngoại suy của Random Forest',
    sourceLabel: 'Ôn tập Ch.7',
    type: 'mcq',
    prompt:
      '<p>Khi dùng <strong>Random Forest hồi quy</strong> để dự đoán giá trị $y$ tại một điểm đầu vào $x_{\\text{new}}$ nằm xa ngoài phạm vi dữ liệu huấn luyện (có xu hướng tăng tuyến tính), nhận định nào sau đây <strong>ĐÚNG</strong>?</p>',
    options: [
      'Random Forest ngoại suy tuyến tính chính xác hơn OLS nhờ kết hợp nhiều cây.',
      'Chỉ cần đặt mtry nhỏ đi thì Random Forest sẽ ngoại suy được vượt ngoài miền huấn luyện.',
      'Random Forest vẫn không thể ngoại suy vượt ngoài khoảng $[\\min y_{\\text{train}}, \\max y_{\\text{train}}]$ vì dự đoán là trung bình của các hằng số nút lá.',
      'Dự đoán sẽ tiến ra vô cùng khi số cây $M$ tăng lên.'
    ],
    answerIndex: 2,
    solution:
      '<p>Mỗi cây con chỉ dự đoán trung bình $y$ tại nút lá nên luôn nằm trong $[\\min y_{\\text{train}}, \\max y_{\\text{train}}]$; trung bình cộng của $M$ cây cũng vẫn bị chặn trong đúng khoảng đó.</p>'
  },
  {
    id: 'rev-c7-mcq-4',
    chapter: 7,
    tag: 'Ch.7: So sánh RF với mô hình khác bằng OOB hay CV',
    sourceLabel: 'Ôn tập Ch.7',
    type: 'mcq',
    prompt:
      '<p>Theo slide Ch.7 (trang 27 và 28), khi muốn so sánh hiệu năng công bằng giữa <strong>Random Forest</strong> với <strong>Hồi quy Logistic</strong> và <strong>$k$-NN</strong>, ta nên đánh giá bằng cách nào?</p>',
    options: [
      'Lấy sai số OOB của Random Forest đem so trực tiếp với sai số huấn luyện của Logistic.',
      'Tính sai số OOB cho cả Hồi quy Logistic và $k$-NN.',
      'Chỉ cần so sánh độ quan trọng PFI giữa ba mô hình.',
      'Đánh giá cả ba mô hình trên cùng một quy trình kiểm định chéo (CV) với chung các fold chia dữ liệu.'
    ],
    answerIndex: 3,
    solution:
      '<p>OOB rất tiện để theo dõi đường cong sai số theo số cây nội bộ của RF, nhưng để so sánh công bằng với các bộ học khác không dùng bootstrap thì phải chạy chung một quy trình CV.</p>'
  },
  {
    id: 'rev-c7-num-1',
    chapter: 7,
    tag: 'Ch.7: Ngưỡng sàn phương sai RF khi M → ∞',
    sourceLabel: 'Ôn tập Ch.7',
    type: 'numerical',
    prompt:
      '<p>Mỗi cây đơn lẻ trong một Rừng ngẫu nhiên có phương sai $\\sigma^2 = 25$ và hệ số tương quan cặp đôi giữa hai cây bất kỳ là $\\rho = 0.2$. Hỏi khi tăng số lượng cây $M \\to \\infty$, phương sai của rừng hội tụ về <strong>ngưỡng sàn</strong> bằng bao nhiêu?</p>',
    answer: 5,
    tolerance: 0.01,
    hint: 'Nhập số nguyên',
    solution:
      '<p>Khi $M \\to \\infty$, $\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1-\\rho}{M}\\sigma^2 \\to \\rho\\sigma^2 = 0.2 \\times 25 = \\mathbf{5}$.</p>'
  },
  {
    id: 'rev-c7-num-2',
    chapter: 7,
    tag: 'Ch.7: Tính mtry mặc định cho bài toán hồi quy',
    sourceLabel: 'Ôn tập Ch.7',
    type: 'numerical',
    prompt:
      '<p>Một tập dữ liệu hồi quy có $p = 29$ đặc trưng đầu vào. Theo quy tắc mặc định trong slide Ch.7, giá trị siêu tham số <code>mtry</code> ($\\lfloor p / 3 \\rfloor$) bằng bao nhiêu?</p>',
    answer: 9,
    tolerance: 0.01,
    hint: 'Nhập số nguyên',
    solution:
      '<p>Với bài toán hồi quy, quy tắc mặc định là $\\lfloor p / 3 \\rfloor = \\lfloor 29 / 3 \\rfloor = \\lfloor 9.67 \\rfloor = \\mathbf{9}$ đặc trưng.</p>'
  },
  {
    id: 'rev-c7-num-3',
    chapter: 7,
    tag: 'Ch.7: Tính khoảng cách từ ma trận Proximities',
    sourceLabel: 'Ôn tập Ch.7',
    type: 'numerical',
    prompt:
      '<p>Trong một Rừng ngẫu nhiên gồm $M = 20$ cây, hai quan sát $x^{(i)}$ và $x^{(j)}$ rơi vào cùng một nút lá ở đúng $13$ cây. Tính <strong>khoảng cách độ gần</strong> $d(i, j) = 1 - \\text{prox}(i, j)$ giữa hai quan sát này.</p>',
    answer: 0.35,
    tolerance: 0.005,
    hint: 'Nhập số thập phân',
    solution:
      '<p>Độ gần $\\text{prox}(i, j) = 13 / 20 = 0.65$. Khoảng cách tương ứng là $d(i, j) = 1 - 0.65 = \\mathbf{0.35}$.</p>'
  },
  {
    id: 'rev-c7-num-4',
    chapter: 7,
    tag: 'Ch.7: Điền khuyết lặp có trọng số Proximity',
    sourceLabel: 'Ôn tập Ch.7',
    type: 'numerical',
    prompt:
      '<p>Quan sát $x^{(1)}$ bị khuyết đặc trưng cân nặng. Ba quan sát đầy đủ có độ gần với $x^{(1)}$ lần lượt là $(0.5, 0.3, 0.2)$ và có cân nặng tương ứng là $(60, 70, 80)$. Tính giá trị cân nặng được cập nhật cho $x^{(1)}$ ở bước điền khuyết bằng trung bình trọng số độ gần.</p>',
    answer: 67,
    tolerance: 0.05,
    hint: 'Nhập số nguyên',
    solution:
      '<p>Tổng trọng số $= 0.5 + 0.3 + 0.2 = 1.0$. Giá trị cập nhật $= \\frac{0.5(60) + 0.3(70) + 0.2(80)}{1.0} = 30 + 21 + 16 = \\mathbf{67}$.</p>'
  },

  // ======================== CHƯƠNG 8 (4 MCQ + 4 NUM) ========================
  {
    id: 'rev-c8-mcq-1',
    chapter: 8,
    tag: 'Ch.8: Vì sao Perceptron đơn tầng trượt bài toán XOR',
    sourceLabel: 'Ôn tập Ch.8',
    type: 'mcq',
    prompt:
      '<p>Vì sao một <strong>Perceptron đơn tầng</strong> (không có tầng ẩn) không thể giải quyết chính xác bài toán cổng logic <strong>XOR</strong>?</p>',
    options: [
      'Vì Perceptron đơn tầng chỉ tạo được đúng một siêu phẳng tuyến tính, trong khi hai lớp của XOR không tách tuyến tính được trong không gian gốc.',
      'Vì cổng XOR có tới $10$ chiều đặc trưng đầu vào.',
      'Vì hàm kích hoạt của Perceptron không nhận được giá trị $0$ và $1$.',
      'Vì Perceptron đơn tầng chỉ chạy được trên dữ liệu hồi quy.'
    ],
    answerIndex: 0,
    solution:
      '<p>Bốn điểm của XOR có $(0, 0), (1, 1)$ thuộc lớp $0$ và $(0, 1), (1, 0)$ thuộc lớp $1$ nằm chéo nhau nên không tồn tại một đường thẳng duy nhất tách sạch hai lớp; cần ít nhất $1$ tầng ẩn phi tuyến (MLP).</p>'
  },
  {
    id: 'rev-c8-mcq-2',
    chapter: 8,
    tag: 'Ch.8: Quy ước ma trận trọng số cột HUCE',
    sourceLabel: 'Ôn tập Ch.8',
    type: 'mcq',
    prompt:
      '<p>Trong quy ước chuẩn I2ML và đề thi HUCE LMS cho mạng MLP ($p$ đầu vào, $m$ nơ-ron tầng ẩn), ma trận trọng số $W \\in \\mathbb{R}^{p \\times m}$ và tiền kích hoạt $z_{\\text{in}}$ tuân theo quy tắc nào?</p>',
    options: [
      'Mỗi hàng của $W$ là trọng số đi vào một nơ-ron ẩn và $z_{\\text{in}} = W x + b$.',
      'Mỗi cột thứ $j$ của $W$ chứa các trọng số đi vào nơ-ron ẩn thứ $j$ và $z_{\\text{in}} = W^\\top x + b$.',
      'Ma trận $W$ luôn là ma trận vuông kích thước $p \\times p$.',
      'Vector bias $b$ luôn có kích thước bằng số đặc trưng đầu vào $p$.'
    ],
    answerIndex: 1,
    solution:
      '<p>Với $W \\in \\mathbb{R}^{p \\times m}$, $W^\\top \\in \\mathbb{R}^{m \\times p}$ nhân $x \\in \\mathbb{R}^{p \\times 1}$ cộng $b \\in \\mathbb{R}^{m \\times 1}$ cho vector tiền kích hoạt $z_{\\text{in}} \\in \\mathbb{R}^{m \\times 1}$, trong đó phần tử $j$ là tích vô hướng của cột $j$ của $W$ với $x$ cộng $b_j$.</p>'
  },
  {
    id: 'rev-c8-mcq-3',
    chapter: 8,
    tag: 'Ch.8: Tính phi lồi và hiện tượng Dying ReLU',
    sourceLabel: 'Ôn tập Ch.8',
    type: 'mcq',
    prompt:
      '<p>Phát biểu nào sau đây <strong>ĐÚNG</strong> về hàm kích hoạt ReLU và tính chất bề mặt rủi ro của mạng MLP nhiều tầng?</p>',
    options: [
      'Dùng ReLU làm bề mặt rủi ro của MLP trở thành hàm lồi toàn cục.',
      'ReLU có đạo hàm bằng $1$ tại mọi số thực âm $z < 0$.',
      'Bề mặt rủi ro của MLP là phi lồi; còn ReLU có thể gặp hiện tượng Dying ReLU khi $z_{\\text{in}} < 0$ làm đạo hàm bằng $0$ (khắc phục bằng Leaky ReLU).',
      'Leaky ReLU luôn trả về đúng $0$ khi $z < 0$.'
    ],
    answerIndex: 2,
    solution:
      '<p>MLP nhiều tầng luôn có hàm rủi ro phi lồi (nhiều cực tiểu cục bộ). Khi một nơ-ron ReLU rơi hẳn vào miền âm, đạo hàm bằng $0$ nên trọng số ngừng cập nhật (Dying ReLU); Leaky ReLU giữ độ dốc nhỏ $\\alpha > 0$ ở miền âm.</p>'
  },
  {
    id: 'rev-c8-mcq-4',
    chapter: 8,
    tag: 'Ch.8: Chống quá khớp trong MLP (Dropout)',
    sourceLabel: 'Ôn tập Ch.8',
    type: 'mcq',
    prompt:
      '<p>Cơ chế hoạt động của kỹ thuật <strong>Dropout</strong> khi huấn luyện mạng nơ-ron MLP là gì?</p>',
    options: [
      'Xóa vĩnh viễn một nửa tập dữ liệu huấn luyện trước khi chạy.',
      'Đặt tốc độ học $\\alpha = 0$ sau vòng lặp đầu tiên.',
      'Chuyển toàn bộ hàm kích hoạt ReLU thành hàm tuyến tính Identity.',
      'Tắt ngẫu nhiên một tỷ lệ nơ-ron trong mỗi bước huấn luyện để ngăn các nơ-ron phụ thuộc quá chặt vào nhau, giúp giảm quá khớp.'
    ],
    answerIndex: 3,
    solution:
      '<p>Dropout vô hiệu hóa ngẫu nhiên một phần nơ-ron ở từng bước huấn luyện, buộc mạng học các biểu diễn dự phòng bền vững hơn (tương tự hiệu ứng tổ hợp nhiều mạng con).</p>'
  },
  {
    id: 'rev-c8-num-1',
    chapter: 8,
    tag: 'Ch.8: Đếm tổng tham số mạng MLP 2 tầng ẩn',
    sourceLabel: 'Ôn tập Ch.8',
    type: 'numerical',
    prompt:
      '<p>Một mạng MLP kết nối đầy đủ có kiến trúc $3$ đặc trưng đầu vào $\\to$ tầng ẩn 1 gồm $4$ nơ-ron $\\to$ tầng ẩn 2 gồm $3$ nơ-ron $\\to$ tầng ra gồm $2$ nơ-ron (mọi tầng đều có hệ số bias). Tính <strong>tổng số tham số</strong> của toàn mạng.</p>',
    answer: 39,
    tolerance: 0.01,
    hint: 'Nhập số nguyên',
    solution:
      '<p>Áp dụng $(d_{\\text{in}} + 1) \\times d_{\\text{out}}$ cho từng tầng: Tầng ẩn 1 có $(3 + 1) \\times 4 = 16$; Tầng ẩn 2 có $(4 + 1) \\times 3 = 15$; Tầng ra có $(3 + 1) \\times 2 = 8$. Tổng số tham số $= 16 + 15 + 8 = \\mathbf{39}$.</p>'
  },
  {
    id: 'rev-c8-num-2',
    chapter: 8,
    tag: 'Ch.8: Lan truyền thuận MLP dùng Leaky ReLU',
    sourceLabel: 'Ôn tập Ch.8',
    type: 'numerical',
    prompt:
      '<p>Cho mạng 1 tầng ẩn gồm $2$ nơ-ron dùng kích hoạt <strong>Leaky ReLU</strong> $\\sigma(z) = \\max(0.1 z, z)$, đầu vào $x = (1, 2)^\\top$, ma trận trọng số cột $W = \\begin{pmatrix} 1 & 2 \\\\ -2 & 0 \\end{pmatrix}$, bias $b = (0, -1)^\\top$, trọng số tầng ra $u = (2, 3)^\\top$, bias $c = 0.5$ (tầng ra tuyến tính). Tính đầu ra $\\hat{y}$.</p>',
    answer: 2.9,
    tolerance: 0.01,
    hint: 'Nhập số thập phân',
    solution:
      '<p>Tiền kích hoạt: $z_{\\text{in}, 1} = 1(1) + (-2)(2) + 0 = -3 \\Rightarrow z_1 = 0.1(-3) = -0.3$; $z_{\\text{in}, 2} = 2(1) + 0(2) - 1 = 1 \\Rightarrow z_2 = 1$. Đầu ra: $\\hat{y} = 2(-0.3) + 3(1) + 0.5 = -0.6 + 3 + 0.5 = \\mathbf{2.9}$.</p>'
  },
  {
    id: 'rev-c8-num-3',
    chapter: 8,
    tag: 'Ch.8: Tính đạo hàm hàm Sigmoid',
    sourceLabel: 'Ôn tập Ch.8',
    type: 'numerical',
    prompt:
      '<p>Biết giá trị đầu ra của hàm Sigmoid tại một điểm $z$ là $\\sigma(z) = 0.8$. Tính giá trị đạo hàm $\\sigma\'(z)$ tại đúng điểm $z$ đó.</p>',
    answer: 0.16,
    tolerance: 0.005,
    hint: 'Nhập số thập phân',
    solution:
      '<p>Sử dụng tính chất đặc biệt của Sigmoid: $\\sigma\'(z) = \\sigma(z)(1 - \\sigma(z)) = 0.8 \\times (1 - 0.8) = 0.8 \\times 0.2 = \\mathbf{0.16}$.</p>'
  },
  {
    id: 'rev-c8-num-4',
    chapter: 8,
    tag: 'Ch.8: Cập nhật trọng số sau 1 bước Backprop + GD',
    sourceLabel: 'Ôn tập Ch.8',
    type: 'numerical',
    prompt:
      '<p>Xét mạng nhỏ $x = 2$, $1$ nơ-ron ẩn ReLU với $w = 1.5, b = 0$, tầng ra tuyến tính $u = 2, c = 0$, nhãn thật $y = 4$, mất mát $L = \\frac{1}{2}(\\hat{y} - y)^2$ và tốc độ học $\\alpha = 0.1$. Tính giá trị trọng số tầng ẩn <strong>$w_{\\text{mới}}$</strong> sau $1$ bước Lan truyền ngược và Hạ gradient.</p>',
    answer: 0.7,
    tolerance: 0.01,
    hint: 'Nhập số thập phân',
    solution:
      '<p>Forward: $z_{\\text{in}} = 1.5(2) = 3 > 0 \\Rightarrow z = 3$; $\\hat{y} = 2(3) = 6$. Backward: $\\delta_{\\text{out}} = \\hat{y} - y = 6 - 4 = 2$; vì $z_{\\text{in}} > 0$ nên $\\text{ReLU}\'(3) = 1$, suy ra $\\delta_1 = \\delta_{\\text{out}} \\cdot u \\cdot 1 = 2(2)(1) = 4$ và $\\frac{\\partial L}{\\partial w} = \\delta_1 \\cdot x = 4(2) = 8$. Cập nhật: $w_{\\text{mới}} = 1.5 - 0.1(8) = \\mathbf{0.7}$.</p>'
  }
];

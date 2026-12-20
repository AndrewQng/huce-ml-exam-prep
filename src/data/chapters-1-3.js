export const CHAPTERS_1_3 = [
  {
    id: 1,
    code: 'Ch.1',
    title: 'Cơ sở Học máy (ML-Basics)',
    shortTitle: 'Cơ sở ML, Mã hóa & GD',
    source: 'Slide Chuong1.pdf (72 trang — I2ML) + TH_Buoi_01, TH_Buoi_02',
    summary:
      'Phân biệt AI/ML/DL, các kiểu dữ liệu & mã hóa Dummy/One-hot, không gian giả thuyết (bậc 2, RBF), quá trình sinh dữ liệu i.i.d., khung H-R-O, rủi ro thực nghiệm, tối ưu hóa Gradient Descent và quy tắc chống Data Leakage.',
    sections: [
      {
        heading: '1. Tổng quan, Phân loại Học máy & Khung H–R–O',
        bullets: [
          '<strong>Quan hệ bao hàm:</strong> $\\text{AI} \\supset \\text{ML} \\supset \\text{DL}$. Học máy (Tom Mitchell, CMU 1998): chương trình học từ kinh nghiệm $E$ trên tác vụ $T$ với độ đo hiệu năng $P$, nếu hiệu năng trên $T$ đo bởi $P$ tự cải thiện nhờ $E$.',
          '<strong>ML vs Thống kê & Mục tiêu học:</strong> ML ưu tiên <em>học để dự đoán</em> (thống kê phi tham số kết hợp tối ưu hóa số hiệu quả); Thống kê ưu tiên <em>học để giải thích / suy luận tham số</em>.',
          '<strong>3 nhánh chính:</strong> Học có giám sát (Hồi quy $\\mathcal{Y} \\subseteq \\mathbb{R}$, Phân loại $\\mathcal{Y} = \\{C_1,\\dots,C_g\\}$), Học không giám sát (không có nhãn $y$: phân cụm, giảm chiều PCA/autoencoders, phát hiện dị biệt, luật kết hợp), Học tăng cường (tác tử tương tác môi trường, phần thưởng thưa thớt/có độ trễ).',
          '<strong>Quá trình sinh dữ liệu (DGP):</strong> Giả định $\\mathcal{D} = ((x^{(1)}, y^{(1)}), \\dots, (x^{(n)}, y^{(n)}))$ rút ra <strong>i.i.d.</strong> (độc lập và cùng phân phối) từ $P_{xy}$. Ngoại lệ không i.i.d.: <em>chuỗi thời gian (time series)</em>.'
        ],
        formulas: [
          {
            label: 'Khung H – R – O (Học có giám sát)',
            math: '$$\\text{Học máy} = \\underbrace{\\mathcal{H}}_{\\text{Không gian giả thuyết}} + \\underbrace{\\mathcal{R}}_{\\text{Rủi ro / Mất mát (+ Điều hòa)}} + \\underbrace{\\mathcal{O}}_{\\text{Tối ưu hóa}}$$',
            note: 'Thuật toán học (Learner/Inducer): $\\mathcal{I}: \\mathbb{D} \\times \\Lambda \\to \\mathcal{H}$, nhận dữ liệu $\\mathcal{D}$ và siêu tham số $\\lambda \\in \\Lambda$, trả về $\\hat{f}$ (hoặc $\\hat{\\theta}$). <em>Lưu ý:</em> H–R–O không bao quát 100% ML (có thuật toán không dựa trên ERM hoặc không định nghĩa rõ $\\mathcal{H}$).'
          }
        ]
      },
      {
        heading: '2. Dữ liệu, Mã hóa biến phân loại & Không gian giả thuyết',
        bullets: [
          '4 kiểu dữ liệu cơ bản: Số thực ($\\in \\mathbb{R}$), Số nguyên ($\\in \\mathbb{Z}$), Phân loại ($\\in \\{C_1,\\dots,C_g\\}$), Nhị phân ($\\in \\{0,1\\}$). Tập mẫu Iris gồm $150$ quan sát ($50$ mỗi loài: setosa, versicolor, virginica) và $4$ đặc trưng kích thước hoa. Ngoại lệ xử lý trực tiếp phi số: <strong>Cây quyết định</strong>.',
          '<strong>One-hot encoding:</strong> Biến phân loại có $k$ giá trị loại trừ nhau $\\Rightarrow$ sinh $\\tilde{k} = k$ biến nhị phân, trong đó <strong>đúng 1</strong> phần tử bằng $1$.',
          '<strong>Dummy encoding:</strong> Sinh $\\tilde{k} = k - 1$ biến giả, chọn 1 giá trị làm <em>cơ sở (baseline)</em> (toàn $0$). Mục đích: <strong>tránh đa cộng tuyến hoàn hảo</strong> khi mô hình có $\\theta_0$ (như Hồi quy tuyến tính) để $X^\\top X$ khả nghịch. Trong Scikit-learn: <code>OneHotEncoder(drop=\'first\', handle_unknown=\'ignore\')</code>.',
          '<strong>Tri thức tiên thiên về cấu trúc (Structural prior) & Không thể định danh (Non-identifiable):</strong> Giới hạn $f \\in \\mathcal{H}$ giúp bài toán khả thi; nhiều vector tham số $\\theta$ khác nhau có thể ánh xạ tới cùng một hàm $f$ (không đơn ánh) nhưng trong ML ứng dụng thường không đáng ngại.',
          '<strong>Quy tắc vàng chống Data Leakage (TH Buổi 1 & 2):</strong> Luôn chia Train/Test trước mọi bước tiền xử lý; chỉ <code>fit_transform()</code> trên Train và <code>transform()</code> trên Test (nên gói bằng <code>ColumnTransformer</code> + <code>Pipeline</code>).'
        ],
        formulas: [
          {
            label: 'Tổng số đặc trưng sau Dummy vs One-hot',
            math: '$$p_{\\text{sau Dummy}} = p_{\\text{số}} + \\sum_{m} (k_m - 1), \\qquad p_{\\text{sau One-hot}} = p_{\\text{số}} + \\sum_{m} k_m$$',
            note: 'Không tính cột hằng số $1$ của hệ số tự do $\\theta_0$ (trừ khi đề hỏi rõ số cột của ma trận thiết kế $X$).'
          },
          {
            label: 'Hai không gian giả thuyết mẫu trong Slide Ch.1 (Trang 35–36)',
            math: '$$\\text{Bậc 2 hai biến (6 tham số): } f(x) = \\theta_0 + \\theta_1 x_1 + \\theta_2 x_2 + \\theta_3 x_1^2 + \\theta_4 x_2^2 + \\theta_5 x_1 x_2, \\; \\theta \\in \\mathbb{R}^6$$ $$\\text{Mạng RBF Gauss: } f(x) = \\sum_{i=1}^{k} a_i \\exp\\big(-\\beta \\|x - c_i\\|^2\\big)$$',
            note: 'Trong mạng RBF: $a_i$ (trọng số) và $c_i$ (tâm) là <strong>tham số</strong>; số lượng tâm $k$ và băng thông $\\beta$ là <strong>siêu tham số</strong>.'
          }
        ]
      },
      {
        heading: '3. Rủi ro thực nghiệm (ERM) & Tối ưu hóa Gradient Descent',
        bullets: [
          '<strong>Rủi ro lý thuyết</strong> $\\mathcal{R}(f) = \\mathbb{E}_{xy}[L(y, f(x))] = \\int L(y, f(x))\\,dP_{xy}$ không tính trực tiếp được vì $P_{xy}$ chưa biết (ước lượng phi tham số kiểu mật độ nhân KDE gặp <em>"lời nguyền số chiều"</em>; chỉ khả thi khi giả định trước dạng phân phối như LDA/QDA) $\\Rightarrow$ xấp xỉ bằng <strong>Rủi ro thực nghiệm</strong> $\\mathcal{R}_{emp}(f)$.',
          '<strong>Cực tiểu toàn cục vs cục bộ:</strong> Toàn cục: $\\forall \\theta \\in \\Theta,\\; \\mathcal{R}_{emp}(\\hat{\\theta}) \\le \\mathcal{R}_{emp}(\\theta)$ ($\\hat{\\theta}$ không nhất thiết duy nhất). Cục bộ: đúng trong lân cận $\\|\\hat{\\theta} - \\theta\\| < \\epsilon$.',
          '<strong>Điều kiện đủ cực tiểu địa phương</strong> (hàm khả vi liên tục): điểm dừng $\\nabla \\mathcal{R}_{emp}(\\hat{\\theta}) = 0$ <em>và</em> ma trận Hessian $H(\\hat{\\theta})$ <strong>xác định dương</strong>.',
          '<strong>Phân biệt thuật toán tối ưu (Trang 62–63):</strong> GD là phương pháp <strong>bậc 1</strong>; Newton-Raphson là <strong>bậc 2</strong> (dùng Hessian); Momentum & ADAM giúp vượt <em>điểm yên ngựa (saddle points)</em> và tự chỉnh $\\alpha$; <strong>SGD</strong> (mini-batches) dùng cho dữ liệu lớn vượt RAM. $\\alpha$ quá lớn $\\to$ nhảy vượt/phân kỳ; $\\alpha$ quá nhỏ $\\to$ hội tụ chậm (khắc phục bằng <em>learning rate decay</em>).'
        ],
        formulas: [
          {
            label: 'Rủi ro thực nghiệm (ERM)',
            math: '$$\\mathcal{R}_{emp}(\\theta) = \\sum_{i=1}^{n} L\\big(y^{(i)}, f(x^{(i)} \\mid \\theta)\\big), \\qquad \\bar{\\mathcal{R}}_{emp}(\\theta) = \\frac{1}{n}\\mathcal{R}_{emp}(\\theta)$$',
            note: 'Slide HUCE mặc định $\\mathcal{R}_{emp}$ là dạng <em>tổng</em>; hằng số $\\frac{1}{n}$ không làm thay đổi nghiệm tối ưu $\\hat{\\theta} = \\arg\\min_\\theta \\mathcal{R}_{emp}(\\theta)$.'
          },
          {
            label: 'Quy tắc cập nhật Gradient Descent',
            math: '$$\\theta^{[t+1]} = \\theta^{[t]} - \\alpha \\cdot \\nabla \\mathcal{R}_{emp}\\big(\\theta^{[t]}\\big)$$',
            note: 'Chú ý dấu trừ (đi ngược hướng gradient để giảm hàm mất mát). Trong đề thi HUCE, dạng bài GD đôi khi gắn nhãn Ch.1 hoặc Ch.2 — đều dùng chung công thức này.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay — Dummy Encoding & 1 bước Gradient Descent (Đề mẫu HUCE)',
      body: `
        <p><strong>Bài 1 (Mã hóa):</strong> Dữ liệu có 2 biến số (Tuổi, Thu nhập) và 1 biến phân loại <em>Khu vực</em> gồm $k = 5$ giá trị. Dùng Dummy encoding cho hồi quy tuyến tính có $\\theta_0$.</p>
        <p><em>Giải:</em> Biến phân loại sinh $\\tilde{k} = 5 - 1 = 4$ biến giả. Tổng số đặc trưng đầu vào (không tính cột 1) $= 2 + 4 = 6$.</p>
        <p><strong>Bài 2 (GD):</strong> $\\mathcal{R}_{emp}(\\theta) = 2(\\theta - 3)^2 + 5$, $\\theta^{[0]} = 5$, $\\alpha = 0.2$. Tính $\\theta^{[1]}$.</p>
        <p><em>Giải:</em> Đạo hàm $\\frac{d\\mathcal{R}_{emp}}{d\\theta} = 4(\\theta - 3)$. Tại $\\theta^{[0]} = 5$, gradient $= 4(5 - 3) = 8$. Cập nhật: $\\theta^{[1]} = 5 - 0.2 \\times 8 = 3.4$.</p>
      `
    },
    traps: [
      'Nhầm <strong>Dummy encoding ($k-1$)</strong> với <strong>One-hot encoding ($k$)</strong>, hoặc cộng nhầm cột hằng số $1$ của $\\theta_0$ khi đề ghi rõ "không tính cột hằng số".',
      'Quên số hạng tương tác $x_1 x_2$ khi đếm số tham số đa thức bậc 2 hai biến (đủ là $6$ tham số: $\\theta_0, x_1, x_2, x_1^2, x_2^2, x_1 x_2$).',
      'Quên nhân hệ số bên ngoài khi lấy đạo hàm hợp: với $2(\\theta - 3)^2$, đạo hàm là $4(\\theta - 3)$ chứ không phải $2(\\theta - 3)$.',
      'Nhầm tham số (<em>parameters</em> $a_i, c_i$ của RBF) với siêu tham số (<em>hyperparameters</em> $k, \\beta$ của RBF).'
    ],
    formulaRows: [
      { name: 'Mã hóa Dummy ($k$ hạng mục)', math: '$\\tilde{k} = k - 1$', note: 'Tránh đa cộng tuyến hoàn hảo khi có $\\theta_0$' },
      { name: 'Mã hóa One-hot ($k$ hạng mục)', math: '$\\tilde{k} = k$', note: 'Đúng 1 phần tử bằng $1$' },
      { name: 'Bậc 2 hai biến / Mạng RBF', math: '$\\theta \\in \\mathbb{R}^6$; $\\sum_{i=1}^k a_i \\exp(-\\beta\\|x-c_i\\|^2)$', note: 'RBF: $a_i, c_i$ là tham số; $k, \\beta$ là siêu tham số' },
      { name: 'Rủi ro thực nghiệm (ERM)', math: '$\\mathcal{R}_{emp}(\\theta) = \\sum_{i=1}^{n} L(y^{(i)}, f(x^{(i)}|\\theta))$', note: 'Trung bình: $\\bar{\\mathcal{R}}_{emp} = \\frac{1}{n}\\mathcal{R}_{emp}$' },
      { name: 'Cập nhật Gradient Descent', math: '$\\theta^{[t+1]} = \\theta^{[t]} - \\alpha \\nabla \\mathcal{R}_{emp}(\\theta^{[t]})$', note: '$\\alpha > 0$: tốc độ học; bậc 1 (Newton dùng Hessian bậc 2)' }
    ]
  },
  {
    id: 2,
    code: 'Ch.2',
    title: 'Hồi quy có giám sát (Supervised Regression)',
    shortTitle: 'Hồi quy OLS, L1 & Đa thức',
    source: 'Slide Chuong2.pdf (31 trang — I2ML) + TH_Buoi_03',
    summary:
      'Mô hình tuyến tính với hàm mất mát L2 (chứng minh nghiệm OLS & ma trận thiết kế), hàm mất mát L1 (LAD bền vững trước outlier), hàm cơ sở & hồi quy đa thức, hiện tượng Runge, điều quy hóa Ridge/Lasso/ElasticNet và phân tích phần dư.',
    sections: [
      {
        heading: '1. Mô hình tuyến tính với hàm mất mát L2 & Chứng minh OLS',
        bullets: [
          '<strong>Ma trận thiết kế:</strong> Chèn cột $1$ vào đầu vector đặc trưng $x \\mapsto (1, x_1, \\dots, x_p)^\\top$ để $X \\in \\mathbb{R}^{n \\times \\tilde{p}}$ ($\\tilde{p} = p+1$) và $\\hat{y} = X\\theta$.',
          '<strong>Diễn giải hệ số:</strong> Khi $x_j$ tăng $1$ đơn vị, $\\hat{y}$ tăng $\\theta_j$ đơn vị theo giả định <em>ceteris paribus</em> (giữ cố định mọi đặc trưng khác).',
          '<strong>3 giả định thống kê cổ điển của OLS (Trang 14):</strong> (1) $x^{(i)}$ i.i.d.; (2) nhiễu chuẩn, <strong>phương sai không đổi (homoskedastic)</strong>: $\\epsilon \\sim \\mathcal{N}(0, \\sigma^2 I) \\Rightarrow y|X \\sim \\mathcal{N}(X\\theta, \\sigma^2 I)$; (3) không đa cộng tuyến hoàn hảo (cột của $X$ độc lập tuyến tính).',
          '<strong>Chẩn đoán phần dư (Residual Analysis — TH Buổi 3):</strong> Phần dư $e_i = y^{(i)} - \\hat{y}^{(i)}$ trên đồ thị Residuals vs. Fitted phải thỏa 3 tiêu chí: (1) $E[e] = 0$, (2) phương sai không đổi (không loe hình phễu), (3) phân phối xấp xỉ chuẩn.'
        ],
        formulas: [
          {
            label: 'Hàm mất mát L2, Tổng bình phương sai số (SSE) & Chứng minh OLS (Trang 16–17)',
            math: '$$\\mathcal{R}_{emp}(\\theta) = \\text{SSE} = \\epsilon^\\top \\epsilon = \\|y - X\\theta\\|_2^2, \\qquad \\frac{\\partial(\\epsilon^\\top \\epsilon)}{\\partial \\theta} = 2\\epsilon^\\top(-X) = 0$$ $$\\Longrightarrow \\quad (X^\\top X)\\hat{\\theta} = X^\\top y \\quad \\Longrightarrow \\quad \\hat{\\theta} = \\underbrace{(X^\\top X)^{-1}}_{\\tilde{p}\\times\\tilde{p}} \\underbrace{X^\\top}_{\\tilde{p}\\times n} \\underbrace{y}_{n\\times 1}$$',
            note: 'Đẳng thức quan trọng: $\\sum_{i=1}^n x^{(i)}(x^{(i)})^\\top = X^\\top X$ (kích thước $\\tilde{p}\\times\\tilde{p}$). Yêu cầu $X^\\top X$ khả nghịch.'
          }
        ]
      },
      {
        heading: '2. Hàm mất mát L1 (LAD) vs L2',
        bullets: [
          '<strong>L1 (Least Absolute Deviations):</strong> $L(y, f(x)) = |y - f(x)|$. Mặt mất mát <strong>lồi nhưng không khả vi tại $y - f(x) = 0$</strong> và <strong>không có nghiệm giải tích</strong>.',
          '<strong>Độ bền vững & Tốc độ (Trang 22–23):</strong> Với L2, phần dư tăng $3\\times \\Rightarrow$ mất mát tăng $9\\times$ (rất nhạy outlier). L1 bền vững hơn hẳn trước điểm dị biệt, nhưng thực nghiệm trên tập <code>weather</code> cho thấy L1 (<code>quantreg::rq</code>) chạy <em>chậm hơn</em> L2 (<code>lm</code>) trên mọi tỷ lệ dữ liệu.'
        ]
      },
      {
        heading: '3. Hàm cơ sở, Hồi quy đa thức, Hiện tượng Runge & Điều quy hóa',
        bullets: [
          '<strong>Hàm cơ sở (Basis functions):</strong> $f(x) = \\theta_0 + \\sum_{j=1}^p \\theta_j \\phi_j(x_j)$ với $\\phi_j$ có thể là $x^3, \\sin(x_1), \\max(0, x_2), \\sqrt{x_3}$. Đánh đổi: linh hoạt hơn nhưng kém trực quan khi giải thích hệ số.',
          '<strong>Bản chất "tuyến tính theo tham số" (Trang 27):</strong> Hồi quy đa thức $f(x) = \\theta_0 + \\sum_{k=1}^d \\theta_k x^k$ phi tuyến theo biến đầu vào $x$, nhưng thỏa $a f(x,\\theta) + b f(x,\\theta^*) = f(x, a\\theta + b\\theta^*)$ nên <strong>tuyến tính theo $\\theta$</strong> và giải trực tiếp bằng OLS trên ma trận thiết kế $X \\in \\mathbb{R}^{n\\times(d+1)}$.',
          '<strong>Hiện tượng Runge & Thực nghiệm <code>dailybike</code> (Trang 30–31):</strong> Tăng bậc $d$ tăng sức chứa nhưng gây dao động dữ dội ở biên; với $m$ điểm cách đều cần $d < 2\\sqrt{m}$ (vd $m=50 \\Rightarrow d < 14.14$). Trên dữ liệu thuê xe đạp <code>dailybike</code> (dùng 3 biến dummy cho 4 mùa), Test RMSE giảm từ $121.9$ ($d=1$) xuống tốt nhất $117.6$ tại $d=3$.',
          '<strong>Điều quy hóa (TH Buổi 3):</strong> Mọi thuật toán Regularization bắt buộc chuẩn hóa đặc trưng trước (<code>StandardScaler</code>) và <strong>không phạt hệ số tự do $\\theta_0$</strong>.'
        ],
        formulas: [
          {
            label: 'Hồi quy đa thức & Điều kiện ổn định Runge',
            math: '$$f(x) = \\theta_0 + \\sum_{k=1}^{d} \\theta_k x^k, \\qquad \\text{Ổn định nội suy } m \\text{ điểm cách đều: } d < 2\\sqrt{m}$$',
            note: 'Ví dụ đếm tham số đa biến (Trang 29): $f(x) = \\theta_0 + \\theta_1 x_1 + \\sum_{k=1}^7 \\theta_{2,k} x_2^k$ có $1 + 1 + 7 = 9$ tham số.'
          },
          {
            label: 'Hàm mục tiêu ElasticNet / Ridge / Lasso (TH Buổi 3)',
            math: '$$J(w) = \\frac{1}{2n}\\|y - Xw\\|_2^2 + \\alpha\\left[\\rho\\|w_{1:p}\\|_1 + \\frac{1 - \\rho}{2}\\|w_{1:p}\\|_2^2\\right]$$',
            note: '$\\rho = 0$: <strong>Ridge (L2)</strong> có nghiệm đóng $\\hat{\\theta}_{\\text{Ridge}} = (X^\\top X + \\lambda \\tilde{I})^{-1} X^\\top y$ với $\\tilde{I} = \\text{diag}(0, 1, \\dots, 1)$ (không phạt $\\theta_0$); $\\rho = 1$: <strong>Lasso (L1)</strong> tạo nghiệm thưa ép trọng số về đúng $0$; $0 < \\rho < 1$: <strong>ElasticNet</strong>.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay — Tính SSE từ mô hình tuyến tính (Đề mẫu HUCE)',
      body: `
        <p><strong>Đề bài:</strong> Cho $f(x) = 1.5 + 2x$ và 3 điểm: $(1, 4)$, $(2, 5)$, $(3, 6.5)$. Tính $\\text{SSE} = \\sum_{i=1}^3 (y^{(i)} - f(x^{(i)}))^2$.</p>
        <p><em>Giải từng bước:</em></p>
        <p>1. Tính dự đoán $\\hat{y}$: $\\hat{y}^{(1)} = 1.5 + 2(1) = 3.5$; $\\hat{y}^{(2)} = 5.5$; $\\hat{y}^{(3)} = 7.5$.</p>
        <p>2. Tính phần dư $r_i = y^{(i)} - \\hat{y}^{(i)}$: $r_1 = 0.5$, $r_2 = -0.5$, $r_3 = -1.0$.</p>
        <p>3. Tổng bình phương: $\\text{SSE} = 0.5^2 + (-0.5)^2 + (-1.0)^2 = 0.25 + 0.25 + 1.0 = 1.5$.</p>
      `
    },
    traps: [
      'Nhầm <strong>SSE</strong> (tổng bình phương) với <strong>MSE</strong> (trung bình bình phương — phải chia $n$). Đọc kỹ xem đề hỏi $\\mathcal{R}_{emp} = \\sum$ hay $\\text{MSE} = \\frac{1}{n}\\sum$!',
      'Nghĩ rằng hồi quy đa thức $y = \\theta_0 + \\theta_1 x + \\theta_2 x^2$ là "mô hình phi tuyến theo tham số" — SAI: nó vẫn tuyến tính theo $\\theta$ và giải được bằng OLS.',
      'Quên rằng L1 loss vẫn <strong>lồi</strong> (convex), chỉ là <em>không khả vi</em> tại $0$ và <em>không có nghiệm giải tích</em>.',
      'Trong công thức Ridge dạng ma trận với cột hằng số $1$, nếu dùng ma trận đơn vị đầy đủ $\\lambda I$ thì sẽ vô tình phạt luôn $\\theta_0$; chuẩn phải dùng $\\tilde{I} = \\text{diag}(0, 1, \\dots, 1)$.'
    ],
    formulaRows: [
      { name: 'Tổng bình phương sai số (SSE)', math: '$\\text{SSE} = \\sum_{i=1}^n (y^{(i)} - \\hat{y}^{(i)})^2 = \\|y - X\\theta\\|_2^2$', note: 'Rủi ro thực nghiệm L2 dạng tổng' },
      { name: 'Nghiệm OLS (Normal Equations)', math: '$\\hat{\\theta} = (X^\\top X)^{-1} X^\\top y$', note: '$X \\in \\mathbb{R}^{n \\times (p+1)}$ có cột $1$, $X^\\top X$ khả nghịch' },
      { name: 'Hàm mất mát L1 (LAD)', math: '$L_1 = |y - f(x)|$', note: 'Bền vững trước outlier, lồi nhưng không khả vi tại $0$' },
      { name: 'Điều kiện ổn định Runge', math: '$d < 2\\sqrt{m}$', note: '$m$ điểm cách đều, đa thức bậc $d$' },
      { name: 'Ridge (L2) & Lasso (L1)', math: '$\\hat{\\theta}_{\\text{Ridge}} = (X^\\top X + \\lambda\\tilde{I})^{-1}X^\\top y$', note: '$\\tilde{I}=\\text{diag}(0,1,\\dots,1)$ không phạt $\\theta_0$; Lasso ép $\\theta_j=0$' }
    ]
  },
  {
    id: 3,
    code: 'Ch.3',
    title: 'Phân loại (Classification)',
    shortTitle: 'Phân loại, LDA/QDA & Naive Bayes',
    source: 'Slide Chuong3.pdf (64 trang — I2ML)',
    summary:
      'Tiếp cận Sinh vs Phân biệt, bộ phân loại tuyến tính & Tâm gần nhất (Nearest Centroid), Hồi quy Logistic (sigmoid, log-odds, log-loss), Phân tích phân biệt LDA/QDA (công thức hàm phân biệt, dịch chuyển prior, số tham số) và Naive Bayes (làm mượt Laplace).',
    sections: [
      {
        heading: '1. Tiếp cận Sinh vs Phân biệt & Bộ phân loại tuyến tính',
        bullets: [
          '<strong>3 dạng đầu ra:</strong> Nhãn cứng $h(x)$, Vector xác suất $\\pi(x)$ ($\\sum_k \\pi_k(x) = 1$), và Vector điểm số $f(x)$. Phân loại nhị phân $\\{-1, +1\\}$: $f(x) = f_1(x) - f_{-1}(x)$, $h(x) = \\text{sgn}(f(x) - c)$ (mặc định $c = 0$); dạng xác suất $\\{0, 1\\}$: $h(x) = \\mathbb{I}(\\pi(x) \\ge c)$ (mặc định $c = 0.5$).',
          '<strong>Tiếp cận Sinh (Generative):</strong> Mô hình hóa mật độ lớp $p(x \\mid y = k)$ và tiên nghiệm $\\pi_k = P(y = k)$, rồi dùng định lý Bayes tính hậu nghiệm. Gồm: <strong>Naive Bayes, LDA, QDA</strong>.',
          '<strong>Tiếp cận Phân biệt (Discriminant):</strong> Học trực tiếp $f(x)$ hoặc $\\pi(x)$ qua ERM. Gồm: <strong>Hồi quy Logistic, SVM, Mạng nơ-ron</strong>.',
          '<strong>Bộ phân loại tuyến tính & Biến đổi đặc trưng (Trang 24–29):</strong> Tồn tại phép biến đổi đơn điệu $g$ sao cho $g(f_k(x)) = w_k^\\top x + b_k$ $\\Rightarrow$ ranh giới giữa lớp $i, j$ là siêu phẳng $(w_i - w_j)^\\top x + (b_i - b_j) = 0$. Dữ liệu 1D không tách tuyến tính có thể chiếu sang 2D qua $x \\mapsto (x, |x|)$ để tách tuyến tính hoàn hảo.'
        ],
        formulas: [
          {
            label: 'Định lý Bayes (Mô hình sinh) & Bộ phân loại Tâm gần nhất (Nearest Centroid)',
            math: '$$P(y = k \\mid x) = \\frac{p(x \\mid y = k)\\,\\pi_k}{\\sum_{j=1}^{g} p(x \\mid y = j)\\,\\pi_j}, \\qquad \\text{Ranh giới Nearest Centroid: } 2(\\mu_2 - \\mu_1)^\\top x = \\mu_2^\\top \\mu_2 - \\mu_1^\\top \\mu_1$$',
            note: 'Tâm gần nhất ($d_1 = \\|x - \\mu_1\\|^2 = d_2 = \\|x - \\mu_2\\|^2$) tạo ranh giới là mặt phẳng trung trực giữa $\\mu_1, \\mu_2$ $\\Rightarrow$ là <strong>bộ phân loại tuyến tính</strong>.'
          }
        ]
      },
      {
        heading: '2. Hồi quy Logistic (Logistic Regression)',
        bullets: [
          'Thuộc tiếp cận <strong>phân biệt</strong> và là <strong>bộ phân loại tuyến tính</strong> (log-odds $= \\theta^\\top x$ tuyến tính theo $x$).',
          '<strong>Hình học hàm Sigmoid (Trang 34):</strong> Hệ số tự do $\\theta_0$ dịch ngang điểm uốn; hệ số tỷ lệ $\\alpha$ trong $s(\\alpha f)$ càng lớn thì đường cong càng dốc (tiệm cận hàm bước nhảy).',
          '<strong>4 điểm tối ưu quan trọng:</strong> (1) Dùng LM trực tiếp cho xác suất ngoài $[0,1]$; (2) Dùng L2 trên sigmoid làm bài toán <strong>không lồi</strong>; (3) Log-loss <strong>lồi ngặt</strong> nhưng <strong>không có nghiệm giải tích</strong> (giải bằng GD / IRLS / Newton-Raphson); (4) Nếu dữ liệu <em>phân tách tuyến tính hoàn hảo</em>, $\\|\\theta\\| \\to \\infty$ không hội tụ $\\Rightarrow$ bắt buộc dùng Regularization.'
        ],
        formulas: [
          {
            label: 'Hàm Sigmoid, Odds & Logit',
            math: '$$\\pi(x \\mid \\theta) = s(\\theta^\\top x) = \\frac{1}{1 + e^{-\\theta^\\top x}}, \\qquad \\text{logit}(\\pi) = \\log\\left(\\frac{\\pi}{1 - \\pi}\\right) = \\theta^\\top x$$',
            note: 'Ranh giới chuẩn $\\pi(x) = 0.5 \\iff \\theta^\\top x = 0$. Ví dụ slide: $\\pi = 0.75 \\Rightarrow \\text{odds} = 3:1$, $\\text{logit} = \\log(3) \\approx 1.10$.'
          },
          {
            label: 'Hàm mất mát Bernoulli (Log-loss / MLE)',
            math: '$$L(y, \\pi(x)) = -y\\log\\pi(x) - (1-y)\\log(1-\\pi(x)) = -y f(x) + \\log\\big(1 + e^{f(x)}\\big)$$',
            note: 'Đạo hàm rất gọn: $\\frac{\\partial L}{\\partial f(x)} = \\pi(x) - y$. Phạt cực nặng khi sai mà tự tin ($y=1, \\pi \\to 0 \\Rightarrow L \\to +\\infty$).'
          }
        ]
      },
      {
        heading: '3. Phân tích Phân biệt (LDA & QDA)',
        bullets: [
          'Cả LDA và QDA đều là mô hình <strong>Sinh</strong>, giả định mật độ Chuẩn đa biến $x \\mid (y=k) \\sim \\mathcal{N}(\\mu_k, \\Sigma_k)$.',
          '<strong>LDA:</strong> Dùng <strong>chung</strong> $\\Sigma_k = \\Sigma$ $\\Rightarrow$ triệt tiêu $-\\frac{1}{2}x^\\top \\Sigma^{-1} x$ $\\Rightarrow$ ranh giới là <strong>siêu phẳng</strong>. Khi xác suất tiên nghiệm $\\pi_k$ lệch, ranh giới dịch về phía lớp thiểu số.',
          '<strong>QDA:</strong> Mỗi lớp có $\\Sigma_k$ riêng $\\Rightarrow$ ranh giới bậc hai (parabol, elip, hypebol; trong 1D có thể tạo <strong>các khoảng rời xen kẽ</strong>, vd slide p.51: $x < 159.6$ Nam, $159.6 < x < 175.5$ Nữ, $x > 175.5$ Nam). Khi $p$ lớn, QDA ước lượng quá nhiều tham số gây overfitting $\\Rightarrow$ LDA thường tổng quát hóa tốt hơn.'
        ],
        formulas: [
          {
            label: 'Hàm phân biệt tường minh của LDA & QDA (Trang 49–52)',
            math: '$$\\text{LDA: } f_k(x) = w_{0k} + x^\\top w_k, \\quad w_{0k} = \\log\\pi_k - \\frac{1}{2}\\mu_k^\\top \\Sigma^{-1}\\mu_k, \\quad w_k = \\Sigma^{-1}\\mu_k$$ $$\\text{QDA: } \\delta_k(x) = \\log\\pi_k - \\frac{1}{2}\\log|\\Sigma_k| - \\frac{1}{2}\\mu_k^\\top\\Sigma_k^{-1}\\mu_k + x^\\top\\Sigma_k^{-1}\\mu_k - \\frac{1}{2}x^\\top\\Sigma_k^{-1}x$$',
            note: 'Ước lượng mẫu: $\\hat{\\pi}_k = \\frac{n_k}{n}$, $\\hat{\\mu}_k = \\frac{1}{n_k}\\sum_{i:y^{(i)}=k} x^{(i)}$, $\\hat{\\Sigma}_k = \\frac{1}{n_k - 1}\\sum_{i:y^{(i)}=k}(x^{(i)}-\\hat{\\mu}_k)(x^{(i)}-\\hat{\\mu}_k)^\\top$ (LDA gộp mẫu số $n - g$).'
          },
          {
            label: 'Số tham số hiệp phương sai độc lập (Hay ra thi!)',
            math: '$$\\text{LDA: } \\frac{p(p+1)}{2}, \\qquad \\text{QDA: } g \\cdot \\frac{p(p+1)}{2}, \\qquad \\text{Gaussian NB: } g \\cdot p$$',
            note: 'Nếu đếm <em>toàn bộ</em> tham số mô hình: cộng thêm $(g - 1)$ tiên nghiệm $\\pi_k$ và $g \\cdot p$ kỳ vọng $\\mu_k$.'
          }
        ]
      },
      {
        heading: '4. Naive Bayes & Làm mượt Laplace (Hay ra thi)',
        bullets: [
          '<strong>Giả định ngây thơ:</strong> $p(x \\mid y = k) = \\prod_{j=1}^p p(x_j \\mid y = k)$. <strong>Gaussian NB</strong> chính là QDA với ma trận hiệp phương sai $\\Sigma_k = \\text{diag}(\\sigma_{k1}^2, \\dots, \\sigma_{kp}^2)$.',
          '<strong>Bẫy xác suất 0 (Ví dụ Titanic — Trang 61–62):</strong> Không có hành khách hạng 1 nào tử vong trong mẫu $\\Rightarrow \\hat{p}(\\text{hạng}=1 \\mid \\text{tử vong}) = 0$, kéo cả tích xác suất về $0$ bất chấp giới tính nam.',
          '<strong>Góc nhìn Bayes của Làm mượt Laplace:</strong> Tương đương đặt phân phối tiên nghiệm <em>Dirichlet đều</em>, đảm bảo $\\sum_{m=1}^{M_j} \\hat{p}_{kjm} = 1$. NB lọc Spam rất hiệu quả dù vi phạm giả định độc lập vì phân loại chỉ cần <em>đúng thứ hạng</em> xác suất.'
        ],
        formulas: [
          {
            label: 'Công thức Làm mượt Laplace (Categorical Naive Bayes)',
            math: '$$\\hat{p}_{kjm} = \\hat{p}(x_j = m \\mid y = k) = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j}$$',
            note: '$n_{kjm}$: số mẫu lớp $k$ có $x_j = m$; $n_k$: tổng số mẫu lớp $k$; $M_j$: số giá trị phân biệt của đặc trưng $x_j$; mặc định $\\alpha = 1$.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay từ Slide Ch.3 — Prior Shift 1D, QDA 2D & Laplace',
      body: `
        <p><strong>Bài 1 (LDA 1D & Ảnh hưởng của Prior — Slide p.45–46):</strong> Tại chiều cao $x = 172\\text{ cm}$, mật độ $p(x|\\text{Nam}) = 0.0135$ và $p(x|\\text{Nữ}) = 0.088$.<br/>
        – Prior đều ($0.5 / 0.5$): $P(\\text{Nam}|172) = \\frac{0.0135}{0.0135 + 0.088} \\approx 0.1330$ ($13.3\\%$).<br/>
        – Prior lệch ($\\pi_{\\text{Nữ}} = 2\\pi_{\\text{Nam}}$, tức $2/3$ và $1/3$): $P(\\text{Nam}|172) = \\frac{0.0135 \\cdot (1/3)}{0.0135 \\cdot (1/3) + 0.088 \\cdot (2/3)} \\approx 0.0712$ ($7.1\\%$).</p>
        <p><strong>Bài 2 (QDA 2D — Slide p.54–55):</strong> $n = 5$ mẫu: Lớp 1 có $(1,2)^\\top, (2,3)^\\top \\Rightarrow \\hat{\\pi}_1 = 0.4,\\; \\hat{\\mu}_1 = (1.5, 2.5)^\\top,\\; \\hat{\\Sigma}_1 = \\begin{pmatrix} 0.5 & 0.5 \\\\ 0.5 & 0.5 \\end{pmatrix}$. Lớp 2 có $(6,8)^\\top, (7,9)^\\top, (8,10)^\\top \\Rightarrow \\hat{\\pi}_2 = 0.6,\\; \\hat{\\mu}_2 = (7, 9)^\\top,\\; \\hat{\\Sigma}_2 = \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$.</p>
        <p><strong>Bài 3 (Laplace & Tham số QDA — Đề mẫu HUCE):</strong> $n_{\\text{Spam}} = 8, M = 3, n_{\\text{Spam},0} = 0, \\alpha = 1 \\Rightarrow \\hat{p} = \\frac{0+1}{8+3} = \\frac{1}{11} \\approx 0.0909$. QDA với $g=3, p=4 \\Rightarrow 3 \\times \\frac{4 \\times 5}{2} = 30$ tham số hiệp phương sai.</p>
      `
    },
    traps: [
      'Bẫy kinh điển: Thấy chữ "Discriminant" trong <strong>LDA / QDA</strong> tưởng là tiếp cận Phân biệt — <strong>SAI!</strong> Cả LDA và QDA đều là mô hình <strong>Sinh (Generative)</strong>.',
      'Quên nhân $M_j$ ở mẫu số trong làm mượt Laplace: mẫu là $n_k + \\alpha M_j$ ($n_k$ là số mẫu của RIÊNG lớp $k$, không phải tổng $n$).',
      'Nhầm số phần tử của ma trận $p \\times p$ ($p^2$) với số tham số <strong>độc lập</strong> của ma trận đối xứng ($\\frac{p(p+1)}{2}$).'
    ],
    formulaRows: [
      { name: 'Ranh giới Nearest Centroid', math: '$2(\\mu_2 - \\mu_1)^\\top x = \\mu_2^\\top\\mu_2 - \\mu_1^\\top\\mu_1$', note: 'Mặt phẳng trung trực (bộ phân loại tuyến tính)' },
      { name: 'Hàm Sigmoid & Logit', math: '$s(z) = \\frac{1}{1+e^{-z}}$, $\\log\\frac{\\pi}{1-\\pi} = \\theta^\\top x$', note: 'Hồi quy Logistic ($z = \\theta^\\top x$)' },
      { name: 'Log-loss (Bernoulli)', math: '$L = -y\\log\\pi - (1-y)\\log(1-\\pi)$', note: '$\\partial L / \\partial f = \\pi(x) - y$' },
      { name: 'Hàm phân biệt LDA', math: '$f_k(x) = \\log\\pi_k - \\frac{1}{2}\\mu_k^\\top\\Sigma^{-1}\\mu_k + x^\\top\\Sigma^{-1}\\mu_k$', note: 'Chung $\\Sigma$, ranh giới siêu phẳng' },
      { name: 'Tham số hiệp phương sai LDA / QDA', math: '$\\frac{p(p+1)}{2}$ / $g\\cdot\\frac{p(p+1)}{2}$', note: 'Gaussian NB dùng đường chéo: $g\\cdot p$' },
      { name: 'Làm mượt Laplace (Naive Bayes)', math: '$\\hat{p}_{kjm} = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j}$', note: '$M_j$: số giá trị phân biệt của đặc trưng $x_j$' }
    ]
  }
];

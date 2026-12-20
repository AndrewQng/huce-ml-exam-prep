export const CHAPTERS_1_3 = [
  {
    id: 1,
    code: 'Ch.1',
    title: 'Cơ sở Học máy (ML-Basics)',
    shortTitle: 'Cơ sở ML & Mã hóa',
    source: 'Slide Chuong1.pdf (72 trang — I2ML)',
    summary:
      'Phân biệt AI/ML/DL, các kiểu dữ liệu & mã hóa Dummy/One-hot, quá trình sinh dữ liệu i.i.d., khung H-R-O, rủi ro thực nghiệm và tối ưu hóa Gradient Descent.',
    sections: [
      {
        heading: '1. Tổng quan, Phân loại Học máy & Khung H–R–O',
        bullets: [
          '<strong>Quan hệ bao hàm:</strong> $\\text{AI} \\supset \\text{ML} \\supset \\text{DL}$. Học máy (Tom Mitchell, 1998): chương trình học từ kinh nghiệm $E$ trên tác vụ $T$ với độ đo $P$ nếu $P$ cải thiện nhờ $E$.',
          '<strong>ML vs Thống kê:</strong> ML ưu tiên <em>dự đoán chính xác</em> (thống kê phi tham số + tối ưu hóa số); Thống kê ưu tiên <em>suy luận và diễn giải tham số</em>.',
          '<strong>3 nhánh chính:</strong> Học có giám sát (Hồi quy $\\mathcal{Y} \\subseteq \\mathbb{R}$, Phân loại $\\mathcal{Y} = \\{C_1,\\dots,C_g\\}$), Học không giám sát (không có nhãn $y$: phân cụm, giảm chiều PCA, dị biệt, luật kết hợp), Học tăng cường (tác tử tương tác môi trường tối đa hóa tổng phần thưởng).',
          '<strong>Quá trình sinh dữ liệu (DGP):</strong> Giả định $\\mathcal{D} = ((x^{(1)}, y^{(1)}), \\dots, (x^{(n)}, y^{(n)}))$ rút ra <strong>i.i.d.</strong> (độc lập và cùng phân phối) từ $P_{xy}$. Ngoại lệ không i.i.d.: <em>chuỗi thời gian (time series)</em>.'
        ],
        formulas: [
          {
            label: 'Khung H – R – O (Học có giám sát)',
            math: '$$\\text{Học máy} = \\underbrace{\\mathcal{H}}_{\\text{Không gian giả thuyết}} + \\underbrace{\\mathcal{R}}_{\\text{Rủi ro / Mất mát (+ Điều hòa)}} + \\underbrace{\\mathcal{O}}_{\\text{Tối ưu hóa}}$$',
            note: 'Thuật toán học (Learner/Inducer): $\\mathcal{I}: \\mathbb{D} \\times \\Lambda \\to \\mathcal{H}$, nhận dữ liệu $\\mathcal{D}$ và siêu tham số $\\lambda \\in \\Lambda$, trả về mô hình $\\hat{f}$ (hoặc $\\hat{\\theta}$).'
          }
        ]
      },
      {
        heading: '2. Dữ liệu & Mã hóa biến phân loại (Hay ra thi)',
        bullets: [
          '4 kiểu dữ liệu cơ bản: Số thực ($\\in \\mathbb{R}$), Số nguyên ($\\in \\mathbb{Z}$), Phân loại ($\\in \\{C_1,\\dots,C_g\\}$), Nhị phân ($\\in \\{0,1\\}$). Ngoại lệ xử lý trực tiếp biến phân loại không cần mã hóa số: <strong>Cây quyết định</strong>.',
          '<strong>One-hot encoding:</strong> Biến phân loại có $k$ giá trị loại trừ nhau $\\Rightarrow$ sinh $\\tilde{k} = k$ biến nhị phân, trong đó <strong>đúng 1</strong> phần tử bằng $1$.',
          '<strong>Dummy encoding:</strong> Sinh $\\tilde{k} = k - 1$ biến giả, chọn 1 giá trị làm <em>cơ sở (baseline)</em> (biểu diễn toàn $0$). Mục đích: <strong>tránh đa cộng tuyến hoàn hảo</strong> khi mô hình có hệ số tự do $\\theta_0$ (như Hồi quy tuyến tính) để $X^\\top X$ khả nghịch.',
          'Biến thứ tự (<em>ordinal</em>): có thể mã hóa bằng dãy số nguyên tăng dần phản ánh đúng thứ tự.'
        ],
        formulas: [
          {
            label: 'Tổng số đặc trưng sau Dummy vs One-hot',
            math: '$$p_{\\text{sau Dummy}} = p_{\\text{số}} + \\sum_{m} (k_m - 1), \\qquad p_{\\text{sau One-hot}} = p_{\\text{số}} + \\sum_{m} k_m$$',
            note: 'Không tính cột hằng số $1$ của hệ số tự do $\\theta_0$ (trừ khi đề hỏi rõ kích thước ma trận thiết kế $X$ có cột $1$).'
          }
        ]
      },
      {
        heading: '3. Rủi ro thực nghiệm (ERM) & Tối ưu hóa Gradient Descent',
        bullets: [
          '<strong>Rủi ro lý thuyết</strong> $\\mathcal{R}(f) = \\mathbb{E}_{xy}[L(y, f(x))]$ không tính trực tiếp được vì $P_{xy}$ chưa biết $\\Rightarrow$ xấp xỉ bằng <strong>Rủi ro thực nghiệm</strong> $\\mathcal{R}_{emp}(f)$.',
          '<strong>Điều kiện đủ cực tiểu địa phương</strong> (hàm khả vi liên tục): điểm dừng $\\nabla \\mathcal{R}_{emp}(\\hat{\\theta}) = 0$ <em>và</em> ma trận Hessian $H(\\hat{\\theta})$ xác định dương.',
          '<strong>Tốc độ học $\\alpha$:</strong> quá lớn gây nhảy vọt/phân kỳ; quá nhỏ hội tụ rất chậm. Các cải tiến: Learning rate decay, Momentum, ADAM (vượt điểm yên ngựa), SGD (mini-batch cho dữ liệu lớn).'
        ],
        formulas: [
          {
            label: 'Rủi ro thực nghiệm (ERM)',
            math: '$$\\mathcal{R}_{emp}(\\theta) = \\sum_{i=1}^{n} L\\big(y^{(i)}, f(x^{(i)} \\mid \\theta)\\big), \\qquad \\hat{\\theta} = \\arg\\min_{\\theta \\in \\Theta} \\mathcal{R}_{emp}(\\theta)$$',
            note: 'Slide HUCE mặc định $\\mathcal{R}_{emp}$ là dạng <em>tổng</em>; dạng trung bình ký hiệu $\\bar{\\mathcal{R}}_{emp} = \\frac{1}{n}\\mathcal{R}_{emp}$ (cùng điểm tối ưu).'
          },
          {
            label: 'Quy tắc cập nhật Gradient Descent',
            math: '$$\\theta^{[t+1]} = \\theta^{[t]} - \\alpha \\cdot \\nabla \\mathcal{R}_{emp}\\big(\\theta^{[t]}\\big)$$',
            note: 'Chú ý dấu trừ (đi ngược hướng gradient để giảm hàm mất mát).'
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
      'Quên nhân hệ số bên ngoài khi lấy đạo hàm hợp: với $2(\\theta - 3)^2$, đạo hàm là $4(\\theta - 3)$ chứ không phải $2(\\theta - 3)$.',
      'Nhầm tham số (<em>parameters</em> $\\theta$, học từ dữ liệu) với siêu tham số (<em>hyperparameters</em> $\\lambda$, vd số tâm $k$ và băng thông $\\beta$ của RBF, phải chọn trước).'
    ],
    formulaRows: [
      { name: 'Mã hóa Dummy ($k$ hạng mục)', math: '$\\tilde{k} = k - 1$', note: 'Tránh đa cộng tuyến hoàn hảo khi có $\\theta_0$' },
      { name: 'Mã hóa One-hot ($k$ hạng mục)', math: '$\\tilde{k} = k$', note: 'Đúng 1 phần tử bằng $1$' },
      { name: 'Rủi ro thực nghiệm (ERM)', math: '$\\mathcal{R}_{emp}(\\theta) = \\sum_{i=1}^{n} L(y^{(i)}, f(x^{(i)}|\\theta))$', note: 'Trung bình: $\\bar{\\mathcal{R}}_{emp} = \\frac{1}{n}\\mathcal{R}_{emp}$' },
      { name: 'Cập nhật Gradient Descent', math: '$\\theta^{[t+1]} = \\theta^{[t]} - \\alpha \\nabla \\mathcal{R}_{emp}(\\theta^{[t]})$', note: '$\\alpha > 0$: tốc độ học (learning rate)' }
    ]
  },
  {
    id: 2,
    code: 'Ch.2',
    title: 'Hồi quy có giám sát (Supervised Regression)',
    shortTitle: 'Hồi quy & Tối ưu hóa',
    source: 'Slide Chuong2.pdf (31 trang) + TH_Buoi_03',
    summary:
      'Mô hình tuyến tính với hàm mất mát L2 (OLS & Normal Equations), hàm mất mát L1 (LAD bền vững trước outlier), hồi quy đa thức, hiện tượng Runge và chính quy hóa Ridge/Lasso.',
    sections: [
      {
        heading: '1. Mô hình tuyến tính với hàm mất mát L2 (OLS)',
        bullets: [
          '<strong>Ma trận thiết kế:</strong> chèn cột $1$ vào đầu vector đặc trưng $x \\mapsto (1, x_1, \\dots, x_p)^\\top$ để $X \\in \\mathbb{R}^{n \\times (p+1)}$ và $\\hat{y} = X\\theta$.',
          '<strong>Diễn giải hệ số:</strong> Khi $x_j$ tăng $1$ đơn vị, $\\hat{y}$ tăng $\\theta_j$ đơn vị theo giả định <em>ceteris paribus</em> (giữ nguyên các đặc trưng khác).',
          '<strong>3 giả định cổ điển OLS:</strong> (1) $x^{(i)}$ i.i.d.; (2) nhiễu chuẩn, phương sai không đổi (<em>homoskedastic</em>) $\\epsilon \\sim \\mathcal{N}(0, \\sigma^2 I)$; (3) không có đa cộng tuyến hoàn hảo giữa các đặc trưng.'
        ],
        formulas: [
          {
            label: 'Hàm mất mát L2 & Tổng bình phương sai số (SSE)',
            math: '$$L(y, f(x)) = (y - f(x))^2, \\qquad \\mathcal{R}_{emp}(\\theta) = \\text{SSE} = \\sum_{i=1}^{n} \\big(y^{(i)} - \\theta^\\top x^{(i)}\\big)^2 = \\|y - X\\theta\\|_2^2$$',
            note: 'Phần dư (residual) của mẫu $i$: $r_i = y^{(i)} - f(x^{(i)})$. L2 lồi, khả vi mọi nơi và có nghiệm giải tích.'
          },
          {
            label: 'Phương trình chuẩn & Nghiệm OLS',
            math: '$$(X^\\top X)\\hat{\\theta} = X^\\top y \\quad \\Longrightarrow \\quad \\hat{\\theta} = (X^\\top X)^{-1} X^\\top y$$',
            note: 'Yêu cầu $X^\\top X$ khả nghịch (không đa cộng tuyến hoàn hảo, $n \\ge p + 1$).'
          }
        ]
      },
      {
        heading: '2. Hàm mất mát L1 (LAD) vs L2',
        bullets: [
          '<strong>L1 (Least Absolute Deviations):</strong> $L(y, f(x)) = |y - f(x)|$. Mặt mất mát <strong>lồi nhưng không khả vi tại $y - f(x) = 0$</strong> và <strong>không có nghiệm giải tích</strong>.',
          '<strong>Độ bền vững (Robustness):</strong> L2 bình phương phần dư (phần dư tăng $3\\times \\Rightarrow$ mất mát tăng $9\\times$) nên cực kỳ nhạy với điểm dị biệt (<em>outliers</em>). L1 phạt tuyến tính nên bền vững hơn hẳn, đổi lại tối ưu chậm hơn L2.'
        ]
      },
      {
        heading: '3. Hồi quy đa thức, Hiện tượng Runge & Điều quy hóa',
        bullets: [
          '<strong>Tính "tuyến tính":</strong> Hồi quy đa thức $f(x) = \\theta_0 + \\sum_{k=1}^{d} \\theta_k x^k$ phi tuyến theo biến đầu vào $x$, nhưng <strong>vẫn tuyến tính theo tham số $\\theta$</strong> nên giải trực tiếp bằng OLS trên ma trận thiết kế mở rộng $X \\in \\mathbb{R}^{n \\times (d+1)}$.',
          '<strong>Quá khớp & Hiện tượng Runge:</strong> Tăng bậc $d$ làm tăng sức chứa (<em>capacity</em>) nhưng gây dao động mạnh ở vùng biên. Với $m$ điểm cách đều, điều kiện ổn định là $d < 2\\sqrt{m}$ (vd: $m = 50 \\Rightarrow d < 14.14$).',
          '<strong>Điều quy hóa (TH Buổi 3):</strong> Ridge (phạt L2: $\\lambda \\sum \\theta_j^2$, co hệ số gần 0, xử lý đa cộng tuyến); Lasso (phạt L1: $\\lambda \\sum |\\theta_j|$, ép hẳn một số hệ số về $0$ để chọn đặc trưng); ElasticNet (kết hợp cả L1 và L2). <em>Lưu ý:</em> không phạt hệ số tự do $\\theta_0$ và cần chuẩn hóa đặc trưng trước.'
        ],
        formulas: [
          {
            label: 'Hồi quy đa thức & Điều kiện ổn định Runge',
            math: '$$f(x) = \\theta_0 + \\sum_{k=1}^{d} \\theta_k x^k, \\qquad \\text{Ổn định nội suy } m \\text{ điểm cách đều: } d < 2\\sqrt{m}$$',
            note: 'Số tham số của đa thức đơn biến bậc $d$ là $d + 1$ (tính cả $\\theta_0$).'
          },
          {
            label: 'Hàm mục tiêu Ridge (L2) & Lasso (L1)',
            math: '$$J_{\\text{Ridge}}(\\theta) = \\text{SSE} + \\lambda \\sum_{j=1}^{p} \\theta_j^2, \\qquad J_{\\text{Lasso}}(\\theta) = \\text{SSE} + \\lambda \\sum_{j=1}^{p} |\\theta_j|$$',
            note: 'Ridge có nghiệm đóng $\\hat{\\theta}_{\\text{Ridge}} = (X^\\top X + \\lambda I)^{-1} X^\\top y$ (không phạt $\\theta_0$).'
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
      'Quên rằng L1 loss vẫn <strong>lồi</strong> (convex), chỉ là <em>không khả vi</em> tại 0 và <em>không có nghiệm giải tích</em>.'
    ],
    formulaRows: [
      { name: 'Tổng bình phương sai số (SSE)', math: '$\\text{SSE} = \\sum_{i=1}^n (y^{(i)} - \\hat{y}^{(i)})^2$', note: 'Rủi ro thực nghiệm L2 dạng tổng' },
      { name: 'Nghiệm OLS (Normal Equations)', math: '$\\hat{\\theta} = (X^\\top X)^{-1} X^\\top y$', note: '$X \\in \\mathbb{R}^{n \\times (p+1)}$ có cột $1$' },
      { name: 'Hàm mất mát L1 (LAD)', math: '$L_1 = |y - f(x)|$', note: 'Bền vững trước outlier, lồi nhưng không khả vi tại $0$' },
      { name: 'Điều kiện ổn định Runge', math: '$d < 2\\sqrt{m}$', note: '$m$ điểm cách đều, đa thức bậc $d$' },
      { name: 'Điều quy hóa Ridge / Lasso', math: '$\\text{SSE} + \\lambda \\|\\theta_{1:p}\\|_2^2$ / $+ \\lambda \\|\\theta_{1:p}\\|_1$', note: 'Lasso tạo nghiệm thưa (chọn đặc trưng)' }
    ]
  },
  {
    id: 3,
    code: 'Ch.3',
    title: 'Phân loại (Classification)',
    shortTitle: 'Phân loại, QDA & Naive Bayes',
    source: 'Slide Chuong3.pdf (64 trang — I2ML)',
    summary:
      'Tiếp cận Sinh vs Phân biệt, bộ phân loại tuyến tính, Hồi quy Logistic (sigmoid, log-odds, log-loss), Phân tích phân biệt LDA/QDA (số tham số hiệp phương sai) và Naive Bayes (làm mượt Laplace).',
    sections: [
      {
        heading: '1. Phân biệt Tiếp cận Sinh vs Tiếp cận Phân biệt',
        bullets: [
          '<strong>3 dạng đầu ra:</strong> Nhãn cứng $h(x)$, Vector xác suất $\\pi(x)$ ($\\sum_k \\pi_k(x) = 1$), và Vector điểm số $f(x)$. Ngưỡng phân loại nhị phân: $h(x) = \\mathbb{I}(\\pi(x) \\ge c)$ (mặc định $c = 0.5$).',
          '<strong>Tiếp cận Sinh (Generative):</strong> Mô hình hóa mật độ lớp $p(x \\mid y = k)$ và tiên nghiệm $\\pi_k = P(y = k)$, rồi dùng định lý Bayes suy ra hậu nghiệm. Gồm: <strong>Naive Bayes, LDA, QDA</strong>.',
          '<strong>Tiếp cận Phân biệt (Discriminant):</strong> Học trực tiếp hàm phân biệt $f$ hoặc $\\pi(x)$ bằng ERM mà không ước lượng $p(x \\mid y = k)$. Gồm: <strong>Hồi quy Logistic, SVM, Mạng nơ-ron</strong>.'
        ],
        formulas: [
          {
            label: 'Định lý Bayes (Mô hình sinh)',
            math: '$$P(y = k \\mid x) = \\frac{p(x \\mid y = k)\\,\\pi_k}{\\sum_{j=1}^{g} p(x \\mid y = j)\\,\\pi_j}$$',
            note: 'Ranh giới quyết định giữa lớp $i, j$: tập điểm thỏa mãn $f_i(x) = f_j(x)$ và lớn nhất trong các lớp.'
          }
        ]
      },
      {
        heading: '2. Hồi quy Logistic (Logistic Regression)',
        bullets: [
          'Thuộc tiếp cận <strong>phân biệt</strong> và là <strong>bộ phân loại tuyến tính</strong> (vì hàm logit $\\log\\frac{\\pi}{1-\\pi} = \\theta^\\top x$ tuyến tính theo $x$).',
          'Không dùng L2 trên sigmoid vì bài toán ERM <strong>không lồi</strong>. Dùng <strong>Log-loss / Bernoulli loss</strong> thì lồi ngặt (nghiệm toàn cục duy nhất) nhưng <strong>không có nghiệm giải tích</strong> (giải bằng GD / Newton-Raphson / IRLS).',
          '<strong>Trường hợp dữ liệu phân tách tuyến tính hoàn hảo:</strong> $\\|\\theta\\| \\to \\infty$, thuật toán <em>không hội tụ</em> $\\Rightarrow$ cần thêm Regularization.'
        ],
        formulas: [
          {
            label: 'Hàm Sigmoid, Odds & Logit',
            math: '$$\\pi(x \\mid \\theta) = s(\\theta^\\top x) = \\frac{1}{1 + e^{-\\theta^\\top x}}, \\qquad \\text{logit}(\\pi) = \\log\\left(\\frac{\\pi}{1 - \\pi}\\right) = \\theta^\\top x$$',
            note: 'Ranh giới mặc định $\\pi(x) = 0.5 \\iff \\theta^\\top x = 0$. Nếu $\\text{odds} = 3 \\Rightarrow \\pi = \\frac{3}{4} = 0.75$.'
          },
          {
            label: 'Hàm mất mát Bernoulli (Log-loss)',
            math: '$$L(y, \\pi(x)) = -y\\log\\pi(x) - (1-y)\\log(1-\\pi(x)) = -y f(x) + \\log\\big(1 + e^{f(x)}\\big)$$',
            note: 'Đạo hàm rất gọn: $\\frac{\\partial L}{\\partial f(x)} = \\pi(x) - y$.'
          }
        ]
      },
      {
        heading: '3. Phân tích Phân biệt (LDA & QDA)',
        bullets: [
          'Cả LDA và QDA đều là mô hình <strong>Sinh</strong>, giả định $x \\mid (y=k) \\sim \\mathcal{N}(\\mu_k, \\Sigma_k)$.',
          '<strong>LDA:</strong> Dùng <strong>chung</strong> 1 ma trận hiệp phương sai $\\Sigma_k = \\Sigma \\; \\forall k \\Rightarrow$ số hạng bậc hai $-\\frac{1}{2}x^\\top \\Sigma^{-1} x$ triệt tiêu $\\Rightarrow$ ranh giới là <strong>siêu phẳng (tuyến tính)</strong>.',
          '<strong>QDA:</strong> Mỗi lớp ước lượng <strong>riêng</strong> $\\Sigma_k \\Rightarrow$ ranh giới là đường <strong>bậc hai</strong> (parabol, elip, hypebol). Khi số chiều $p$ lớn, QDA quá nhiều tham số dễ overfitting hơn LDA.'
        ],
        formulas: [
          {
            label: 'Số tham số hiệp phương sai độc lập (Hay ra thi!)',
            math: '$$\\text{LDA: } \\frac{p(p+1)}{2}, \\qquad \\text{QDA: } g \\cdot \\frac{p(p+1)}{2}, \\qquad \\text{Gaussian NB: } g \\cdot p$$',
            note: 'Mỗi ma trận hiệp phương sai đối xứng $p \\times p$ có $\\frac{p(p+1)}{2}$ tham số độc lập. Nếu đếm <em>toàn bộ</em> tham số mô hình: cộng thêm $(g - 1)$ tiên nghiệm $\\pi_k$ và $g \\cdot p$ kỳ vọng $\\mu_k$.'
          },
          {
            label: 'Ước lượng tham số mẫu (LDA / QDA)',
            math: '$$\\hat{\\pi}_k = \\frac{n_k}{n}, \\quad \\hat{\\mu}_k = \\frac{1}{n_k}\\sum_{i: y^{(i)}=k} x^{(i)}, \\quad \\hat{\\Sigma}_k = \\frac{1}{n_k - 1}\\sum_{i: y^{(i)}=k} (x^{(i)} - \\hat{\\mu}_k)(x^{(i)} - \\hat{\\mu}_k)^\\top$$',
            note: 'LDA gộp chung: $\\hat{\\Sigma} = \\frac{1}{n - g}\\sum_{k=1}^g \\sum_{i: y^{(i)}=k} (x^{(i)} - \\hat{\\mu}_k)(x^{(i)} - \\hat{\\mu}_k)^\\top$.'
          }
        ]
      },
      {
        heading: '4. Naive Bayes & Làm mượt Laplace (Hay ra thi)',
        bullets: [
          '<strong>Giả định ngây thơ (Naive):</strong> Các đặc trưng độc lập có điều kiện khi biết nhãn $y$: $p(x \\mid y = k) = \\prod_{j=1}^p p(x_j \\mid y = k)$.',
          '<strong>Gaussian NB</strong> chính là QDA với ràng buộc $\\Sigma_k$ là ma trận đường chéo.',
          '<strong>Bẫy xác suất 0:</strong> Nếu một tổ hợp $(x_j = m, y = k)$ chưa từng xuất hiện trong tập train ($n_{kjm} = 0$), tích xác suất bị triệt tiêu về $0$ $\\Rightarrow$ khắc phục bằng <strong>làm mượt Laplace</strong>.',
          'Vẫn lọc Spam rất tốt dù vi phạm giả định độc lập vì phân loại chỉ cần <em>đúng thứ hạng</em> xác suất giữa các lớp.'
        ],
        formulas: [
          {
            label: 'Công thức Làm mượt Laplace (Categorical Naive Bayes)',
            math: '$$\\hat{p}_{kjm} = \\hat{p}(x_j = m \\mid y = k) = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j}$$',
            note: '$n_{kjm}$: số mẫu lớp $k$ có $x_j = m$; $n_k$: tổng số mẫu lớp $k$; $M_j$: số giá trị phân biệt khả dĩ của đặc trưng $x_j$; mặc định $\\alpha = 1$.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay — Laplace Smoothing & Tham số QDA (Đề mẫu HUCE)',
      body: `
        <p><strong>Bài 1 (Naive Bayes):</strong> Lớp <em>Spam</em> có $n_{\\text{Spam}} = 8$. Đặc trưng $X_{\\text{link}} \\in \\{0, 1, \\ge 2\\}$ ($M = 3$), có $n_{\\text{Spam}, 0} = 0$. Với Laplace $\\alpha = 1$:</p>
        <p>$$\\hat{p}(X_{\\text{link}} = 0 \\mid \\text{Spam}) = \\frac{0 + 1}{8 + 1 \\times 3} = \\frac{1}{11} \\approx 0.0909$$</p>
        <p><strong>Bài 2 (QDA):</strong> $g = 3$ lớp, $p = 4$ chiều. Mỗi ma trận $\\hat{\\Sigma}_k$ đối xứng $4 \\times 4$ có $\\frac{4 \\times 5}{2} = 10$ tham số độc lập $\\Rightarrow$ 3 lớp cần $3 \\times 10 = 30$ tham số hiệp phương sai.</p>
      `
    },
    traps: [
      'Bẫy kinh điển: Thấy chữ "Discriminant" trong <strong>LDA / QDA</strong> tưởng là tiếp cận Phân biệt — <strong>SAI!</strong> Cả LDA và QDA đều là mô hình <strong>Sinh (Generative)</strong>.',
      'Quên nhân $M_j$ ở mẫu số trong làm mượt Laplace: mẫu là $n_k + \\alpha M_j$, KHÔNG phải $n_k + \\alpha$ hay $n + \\alpha M_j$ ($n_k$ là số mẫu của RIÊNG lớp $k$, không phải tổng $n$).',
      'Nhầm số phần tử của ma trận $p \\times p$ ($p^2$) với số tham số <strong>độc lập</strong> của ma trận đối xứng ($\\frac{p(p+1)}{2}$).'
    ],
    formulaRows: [
      { name: 'Hàm Sigmoid & Logit', math: '$s(z) = \\frac{1}{1+e^{-z}}$, $\\log\\frac{\\pi}{1-\\pi} = \\theta^\\top x$', note: 'Hồi quy Logistic ($z = \\theta^\\top x$)' },
      { name: 'Log-loss (Bernoulli)', math: '$L = -y\\log\\pi - (1-y)\\log(1-\\pi)$', note: '$\\partial L / \\partial f = \\pi(x) - y$' },
      { name: 'Tham số hiệp phương sai LDA', math: '$\\frac{p(p+1)}{2}$', note: '1 ma trận $\\Sigma$ chung cho $g$ lớp' },
      { name: 'Tham số hiệp phương sai QDA', math: '$g \\cdot \\frac{p(p+1)}{2}$', note: '$g$ ma trận $\\Sigma_k$ đối xứng riêng' },
      { name: 'Làm mượt Laplace (Naive Bayes)', math: '$\\hat{p}_{kjm} = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j}$', note: '$M_j$: số giá trị phân biệt của đặc trưng $x_j$' }
    ]
  }
];

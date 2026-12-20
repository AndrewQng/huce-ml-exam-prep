export const CHAPTERS_1_3 = [
  {
    id: 1,
    code: 'Ch.1',
    title: 'Cơ sở Học máy (ML-Basics)',
    shortTitle: 'Cơ sở ML, Mã hóa & GD',
    source: 'Slide Chuong1.pdf (72 trang, I2ML)',
    summary:
      'Phân biệt AI, ML và DL, cách mã hóa biến phân loại (Dummy và One-hot), giả định dữ liệu i.i.d., khung H-R-O, rủi ro thực nghiệm và tối ưu Gradient Descent.',
    sections: [
      {
        heading: '1. Học máy là gì và khung H-R-O',
        bullets: [
          'Trí tuệ nhân tạo (AI) là lĩnh vực rộng nhất, bên trong có Học máy (ML), và Học sâu (DL) là nhánh con chuyên về mạng nơ-ron. Theo Tom Mitchell (CMU, 1998), một chương trình có học khi kết quả làm tác vụ $T$ (đo bằng chỉ số $P$) tự cải thiện nhờ kinh nghiệm $E$.',
          'Học máy ưu tiên dự đoán chính xác trên dữ liệu mới, còn Thống kê cổ điển ưu tiên giải thích mối quan hệ và suy luận tham số.',
          'Có ba hướng học chính: học có giám sát (biết sẵn nhãn $y$, gồm hồi quy với $\\mathcal{Y} \\subseteq \\mathbb{R}$ và phân loại với $\\mathcal{Y} = \\{C_1,\\dots,C_g\\}$), học không giám sát (không có nhãn $y$, như phân cụm, giảm chiều PCA, phát hiện bất thường, luật kết hợp) và học tăng cường (tác tử tương tác môi trường để tối đa hóa phần thưởng dài hạn, dù phần thưởng thường thưa và đến chậm).',
          'Dữ liệu huấn luyện $\\mathcal{D} = ((x^{(1)}, y^{(1)}), \\dots, (x^{(n)}, y^{(n)}))$ thường được giả định rút ra theo quy luật i.i.d. (các mẫu độc lập và cùng phân phối $P_{xy}$). Dữ liệu chuỗi thời gian như giá cổ phiếu theo ngày là ngoại lệ vi phạm giả định này.'
        ],
        formulas: [
          {
            label: 'Khung H-R-O cho học có giám sát',
            math: '$$\\text{Học máy} = \\underbrace{\\mathcal{H}}_{\\text{Không gian giả thuyết}} + \\underbrace{\\mathcal{R}}_{\\text{Rủi ro / Mất mát (+ Điều hòa)}} + \\underbrace{\\mathcal{O}}_{\\text{Tối ưu hóa}}$$',
            note: 'Thuật toán học $\\mathcal{I}: \\mathbb{D} \\times \\Lambda \\to \\mathcal{H}$ nhận dữ liệu $\\mathcal{D}$ cùng siêu tham số $\\lambda \\in \\Lambda$ để tìm mô hình $\\hat{f}$ (hoặc tham số $\\hat{\\theta}$). Khung H-R-O giải thích được đa số thuật toán phổ biến, nhưng vẫn có những thuật toán không dựa vào tối thiểu hóa rủi ro thực nghiệm.'
          }
        ]
      },
      {
        heading: '2. Kiểu dữ liệu, mã hóa biến phân loại và không gian giả thuyết',
        bullets: [
          'Dữ liệu gồm 4 kiểu cơ bản: số thực ($\\in \\mathbb{R}$), số nguyên ($\\in \\mathbb{Z}$), phân loại ($\\in \\{C_1,\\dots,C_g\\}$) và nhị phân ($\\in \\{0,1\\}$). Tập dữ liệu mẫu Iris có $150$ bông hoa ($50$ mẫu mỗi loài setosa, versicolor, virginica) với $4$ đặc trưng kích thước. Phần lớn mô hình đòi hỏi đầu vào là số; cây quyết định là ngoại lệ có thể xử lý trực tiếp biến phân loại.',
          'Với biến phân loại có $k$ giá trị rời rạc, One-hot encoding tạo ra đúng $\\tilde{k} = k$ cột nhị phân, trong đó mỗi hàng có đúng một số $1$.',
          'Dummy encoding chỉ tạo $\\tilde{k} = k - 1$ cột giả và chọn một giá trị làm mốc (toàn số $0$). Khi mô hình có hệ số tự do $\\theta_0$ như hồi quy tuyến tính, cách này loại bỏ hiện tượng tổng các cột giả luôn bằng cột hằng số $1$ (đa cộng tuyến hoàn hảo), giúp $X^\\top X$ khả nghịch.',
          'Việc chọn trước họ hàm $\\mathcal{H}$ gọi là tri thức tiên thiên về cấu trúc, giúp bài toán tìm hàm trở nên khả thi. Đôi khi nhiều bộ tham số $\\theta$ khác nhau cho ra cùng một hàm $f$ (mô hình không định danh), nhưng điều này ít gây trở ngại khi mục tiêu chính là dự đoán.'
        ],
        formulas: [
          {
            label: 'Đếm số đặc trưng sau Dummy và One-hot',
            math: '$$p_{\\text{sau Dummy}} = p_{\\text{số}} + \\sum_{m} (k_m - 1), \\qquad p_{\\text{sau One-hot}} = p_{\\text{số}} + \\sum_{m} k_m$$',
            note: 'Công thức trên chưa tính cột hằng số $1$ của $\\theta_0$. Chỉ cộng thêm $1$ nếu đề hỏi rõ số cột của ma trận thiết kế $X$.'
          },
          {
            label: 'Hai không gian giả thuyết mẫu trong slide Ch.1 (trang 35, 36)',
            math: '$$\\text{Bậc 2 hai biến (6 tham số): } f(x) = \\theta_0 + \\theta_1 x_1 + \\theta_2 x_2 + \\theta_3 x_1^2 + \\theta_4 x_2^2 + \\theta_5 x_1 x_2, \\; \\theta \\in \\mathbb{R}^6$$ $$\\text{Mạng RBF Gauss: } f(x) = \\sum_{i=1}^{k} a_i \\exp\\big(-\\beta \\|x - c_i\\|^2\\big)$$',
            note: 'Trong mạng RBF, trọng số $a_i$ và tâm $c_i$ là tham số học từ dữ liệu, còn số tâm $k$ và băng thông $\\beta$ là siêu tham số phải chọn trước.'
          }
        ]
      },
      {
        heading: '3. Rủi ro thực nghiệm (ERM) và tối ưu hóa Gradient Descent',
        bullets: [
          'Rủi ro lý thuyết $\\mathcal{R}(f) = \\mathbb{E}_{xy}[L(y, f(x))] = \\int L(y, f(x))\\,dP_{xy}$ không tính trực tiếp được vì ta không biết phân phối thật $P_{xy}$. Ước lượng mật độ phi tham số (như KDE) lại vướng lời nguyền số chiều, trừ khi giả định trước dạng phân phối như LDA hay QDA. Vì vậy ta xấp xỉ bằng rủi ro thực nghiệm $\\mathcal{R}_{emp}(f)$ trên mẫu có sẵn.',
          'Một điểm $\\hat{\\theta}$ là cực tiểu toàn cục nếu $\\mathcal{R}_{emp}(\\hat{\\theta}) \\le \\mathcal{R}_{emp}(\\theta)$ với mọi $\\theta \\in \\Theta$ (điểm cực tiểu có thể có nhiều hơn một). Nếu bất đẳng thức chỉ đúng trong lân cận $\\|\\hat{\\theta} - \\theta\\| < \\epsilon$, đó là cực tiểu cục bộ.',
          'Với hàm khả vi liên tục, điều kiện đủ để $\\hat{\\theta}$ là cực tiểu địa phương gồm hai ý: đạo hàm $\\nabla \\mathcal{R}_{emp}(\\hat{\\theta}) = 0$ và ma trận Hessian $H(\\hat{\\theta})$ xác định dương.',
          'Gradient Descent là thuật toán bậc 1 (chỉ dùng đạo hàm bậc nhất), còn Newton-Raphson là bậc 2 (dùng Hessian). Momentum và ADAM giúp vượt qua điểm yên ngựa và tự điều chỉnh bước nhảy, còn SGD (mini-batch) phù hợp khi dữ liệu lớn vượt bộ nhớ RAM. Nếu chọn tốc độ học $\\alpha$ quá lớn, nghiệm dễ nhảy vọt và phân kỳ; chọn quá nhỏ thì hội tụ chậm (có thể giảm dần $\\alpha$ theo vòng lặp).'
        ],
        formulas: [
          {
            label: 'Rủi ro thực nghiệm (ERM)',
            math: '$$\\mathcal{R}_{emp}(\\theta) = \\sum_{i=1}^{n} L\\big(y^{(i)}, f(x^{(i)} \\mid \\theta)\\big), \\qquad \\bar{\\mathcal{R}}_{emp}(\\theta) = \\frac{1}{n}\\mathcal{R}_{emp}(\\theta)$$',
            note: 'Trong slide HUCE, $\\mathcal{R}_{emp}$ mặc định viết dạng tổng. Chia thêm cho $n$ thành $\\bar{\\mathcal{R}}_{emp}$ không làm thay đổi điểm cực tiểu $\\hat{\\theta}$.'
          },
          {
            label: 'Công thức cập nhật Gradient Descent',
            math: '$$\\theta^{[t+1]} = \\theta^{[t]} - \\alpha \\cdot \\nabla \\mathcal{R}_{emp}\\big(\\theta^{[t]}\\big)$$',
            note: 'Dấu trừ mang nghĩa đi ngược chiều đạo hàm để làm giảm hàm mất mát. Trong đề HUCE, câu tính Gradient Descent có thể gắn nhãn Ch.1 hoặc Ch.2 nhưng đều dùng đúng công thức này.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay: Mã hóa Dummy và 1 bước Gradient Descent (Đề mẫu HUCE)',
      body: `
        <p><strong>Bài 1 (Mã hóa):</strong> Tập dữ liệu có 2 đặc trưng số (Tuổi, Thu nhập) và 1 biến phân loại <em>Khu vực</em> gồm $k = 5$ giá trị. Dùng Dummy encoding cho hồi quy tuyến tính có $\\theta_0$.</p>
        <p><em>Cách làm:</em> Biến phân loại sinh ra $\\tilde{k} = 5 - 1 = 4$ biến giả. Cộng thêm 2 biến số ban đầu, tổng số đặc trưng đầu vào (không tính cột 1) là $2 + 4 = 6$.</p>
        <p><strong>Bài 2 (Gradient Descent):</strong> Cho $\\mathcal{R}_{emp}(\\theta) = 2(\\theta - 3)^2 + 5$, khởi tạo $\\theta^{[0]} = 5$ và $\\alpha = 0.2$. Tính $\\theta^{[1]}$.</p>
        <p><em>Cách làm:</em> Lấy đạo hàm $\\frac{d\\mathcal{R}_{emp}}{d\\theta} = 4(\\theta - 3)$. Tại $\\theta^{[0]} = 5$, đạo hàm bằng $4(5 - 3) = 8$. Cập nhật 1 bước: $\\theta^{[1]} = 5 - 0.2 \\times 8 = 3.4$.</p>
      `
    },
    traps: [
      'Nhầm giữa Dummy encoding ($k-1$ biến) và One-hot encoding ($k$ biến), hoặc cộng thừa cột hằng số $1$ của $\\theta_0$ khi đề yêu cầu không tính cột này.',
      'Bỏ sót số hạng tương tác $x_1 x_2$ khi đếm tham số đa thức bậc 2 hai biến (đủ phải có $6$ tham số: $\\theta_0, x_1, x_2, x_1^2, x_2^2, x_1 x_2$).',
      'Quên nhân hệ số bên ngoài lúc đạo hàm hàm hợp: đạo hàm của $2(\\theta - 3)^2$ là $4(\\theta - 3)$, dễ bị viết nhầm thành $2(\\theta - 3)$.',
      'Lẫn lộn giữa tham số học từ dữ liệu ($a_i, c_i$ trong mạng RBF) và siêu tham số chọn trước ($k, \\beta$).'
    ],
    formulaRows: [
      { name: 'Mã hóa Dummy ($k$ hạng mục)', math: '$\\tilde{k} = k - 1$', note: 'Loại bỏ đa cộng tuyến hoàn hảo khi có $\\theta_0$' },
      { name: 'Mã hóa One-hot ($k$ hạng mục)', math: '$\\tilde{k} = k$', note: 'Mỗi quan sát có đúng một cột bằng $1$' },
      { name: 'Đa thức bậc 2 hai biến và mạng RBF', math: '$\\theta \\in \\mathbb{R}^6$; $\\sum_{i=1}^k a_i \\exp(-\\beta\\|x-c_i\\|^2)$', note: 'Trong RBF: $a_i, c_i$ là tham số; $k, \\beta$ là siêu tham số' },
      { name: 'Rủi ro thực nghiệm (ERM)', math: '$\\mathcal{R}_{emp}(\\theta) = \\sum_{i=1}^{n} L(y^{(i)}, f(x^{(i)}|\\theta))$', note: 'Dạng trung bình $\\bar{\\mathcal{R}}_{emp} = \\frac{1}{n}\\mathcal{R}_{emp}$ cùng điểm tối ưu' },
      { name: 'Cập nhật Gradient Descent', math: '$\\theta^{[t+1]} = \\theta^{[t]} - \\alpha \\nabla \\mathcal{R}_{emp}(\\theta^{[t]})$', note: 'Thuật toán bậc 1; Newton-Raphson là bậc 2 dùng Hessian' }
    ]
  },
  {
    id: 2,
    code: 'Ch.2',
    title: 'Hồi quy có giám sát (Supervised Regression)',
    shortTitle: 'Hồi quy OLS, L1 & Đa thức',
    source: 'Slide Chuong2.pdf (31 trang, I2ML)',
    summary:
      'Hồi quy tuyến tính với hàm mất mát L2 (chứng minh nghiệm đóng OLS), hàm mất mát L1 (LAD bền vững trước ngoại lai), hàm cơ sở, hồi quy đa thức và hiện tượng Runge.',
    sections: [
      {
        heading: '1. Hồi quy tuyến tính với hàm mất mát L2 và nghiệm OLS',
        bullets: [
          'Để viết gọn phép nhân ma trận $\\hat{y} = X\\theta$ có hệ số tự do $\\theta_0$, ta thêm một cột toàn số $1$ vào đầu ma trận thiết kế $X \\in \\mathbb{R}^{n \\times \\tilde{p}}$ (với $\\tilde{p} = p + 1$).',
          'Hệ số $\\theta_j$ cho biết khi đặc trưng $x_j$ tăng thêm $1$ đơn vị thì dự đoán $\\hat{y}$ thay đổi $\\theta_j$ đơn vị, với điều kiện giữ nguyên tất cả các đặc trưng còn lại (giả định ceteris paribus).',
          'Mô hình OLS cổ điển dựa trên 3 giả định (slide trang 14): các mẫu $x^{(i)}$ rút ra i.i.d.; nhiễu tuân theo phân phối chuẩn với phương sai không đổi $\\epsilon \\sim \\mathcal{N}(0, \\sigma^2 I)$ (sai số trải đều, không lúc nhỏ lúc lớn); và các cột đặc trưng độc lập tuyến tính (không đa cộng tuyến hoàn hảo).'
        ],
        formulas: [
          {
            label: 'Hàm mất mát L2, tổng bình phương sai số (SSE) và nghiệm OLS (trang 16, 17)',
            math: '$$\\mathcal{R}_{emp}(\\theta) = \\text{SSE} = \\epsilon^\\top \\epsilon = \\|y - X\\theta\\|_2^2, \\qquad \\frac{\\partial(\\epsilon^\\top \\epsilon)}{\\partial \\theta} = 2\\epsilon^\\top(-X) = 0$$ $$\\Longrightarrow \\quad (X^\\top X)\\hat{\\theta} = X^\\top y \\quad \\Longrightarrow \\quad \\hat{\\theta} = \\underbrace{(X^\\top X)^{-1}}_{\\tilde{p}\\times\\tilde{p}} \\underbrace{X^\\top}_{\\tilde{p}\\times n} \\underbrace{y}_{n\\times 1}$$',
            note: 'Ta có đẳng thức $\\sum_{i=1}^n x^{(i)}(x^{(i)})^\\top = X^\\top X$ (ma trận vuông $\\tilde{p}\\times\\tilde{p}$). Để tồn tại nghiệm đóng, $X^\\top X$ phải khả nghịch.'
          }
        ]
      },
      {
        heading: '2. So sánh hàm mất mát L1 (LAD) và L2 (OLS)',
        bullets: [
          'Hàm mất mát L1 có dạng $L(y, f(x)) = |y - f(x)|$. Mặt mất mát này vẫn lồi nên không lo cực tiểu giả, nhưng gãy góc (không có đạo hàm) tại điểm $y - f(x) = 0$ và không có công thức nghiệm đóng.',
          'Với L2, một sai số lớn gấp $3$ lần sẽ bị phạt nặng gấp $9$ lần, nên đường hồi quy dễ bị kéo lệch về phía các điểm ngoại lai. L1 chỉ phạt tuyến tính nên ổn định hơn hẳn trước ngoại lai, đổi lại tốc độ chạy chậm hơn L2 (đã kiểm chứng trên tập dữ liệu <code>weather</code> giữa <code>quantreg::rq</code> và <code>lm</code>).'
        ]
      },
      {
        heading: '3. Hàm cơ sở, hồi quy đa thức và hiện tượng Runge',
        bullets: [
          'Ta có thể thay biến gốc bằng các hàm cơ sở phi tuyến $\\phi_j(x_j)$ (như $x^3, \\sin(x_1), \\max(0, x_2), \\sqrt{x_3}$) để tạo mô hình $f(x) = \\theta_0 + \\sum_{j=1}^p \\theta_j \\phi_j(x_j)$. Mô hình uốn lượn linh hoạt hơn, nhưng đổi lại khó diễn giải trực tiếp ý nghĩa từng hệ số.',
          'Hồi quy đa thức $f(x) = \\theta_0 + \\sum_{k=1}^d \\theta_k x^k$ tạo đường cong theo biến đầu vào $x$, nhưng vẫn tuyến tính theo tham số $\\theta$ vì thỏa $a f(x,\\theta) + b f(x,\\theta^*) = f(x, a\\theta + b\\theta^*)$. Do đó ta chỉ cần đặt các lũy thừa $x, x^2, \\dots, x^d$ vào ma trận $X \\in \\mathbb{R}^{n\\times(d+1)}$ rồi giải bằng OLS như bình thường.',
          'Tăng bậc đa thức $d$ quá cao làm mô hình khớp luôn cả nhiễu và dao động rất mạnh ở hai đầu biên (hiện tượng Runge). Khi nội suy $m$ điểm cách đều, cần giữ $d < 2\\sqrt{m}$ (ví dụ $m = 50$ thì $d < 14.14$). Trên tập thuê xe đạp <code>dailybike</code> (dùng 3 biến dummy cho 4 mùa), Test RMSE giảm từ $121.9$ ở bậc $1$ xuống tốt nhất $117.6$ ở bậc $3$.'
        ],
        formulas: [
          {
            label: 'Hồi quy đa thức và điều kiện ổn định Runge',
            math: '$$f(x) = \\theta_0 + \\sum_{k=1}^{d} \\theta_k x^k, \\qquad \\text{Điều kiện ổn định với } m \\text{ điểm cách đều: } d < 2\\sqrt{m}$$',
            note: 'Ví dụ đếm tham số (trang 29): mô hình $f(x) = \\theta_0 + \\theta_1 x_1 + \\sum_{k=1}^7 \\theta_{2,k} x_2^k$ có tổng cộng $1 + 1 + 7 = 9$ tham số.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay: Tính SSE của mô hình tuyến tính (Đề mẫu HUCE)',
      body: `
        <p><strong>Đề bài:</strong> Cho mô hình $f(x) = 1.5 + 2x$ và 3 điểm dữ liệu $(1, 4)$, $(2, 5)$, $(3, 6.5)$. Hãy tính $\\text{SSE} = \\sum_{i=1}^3 (y^{(i)} - f(x^{(i)}))^2$.</p>
        <p><em>Cách làm:</em></p>
        <p>1. Thay từng $x$ vào mô hình để tính dự đoán: $\\hat{y}^{(1)} = 3.5$, $\\hat{y}^{(2)} = 5.5$, $\\hat{y}^{(3)} = 7.5$.</p>
        <p>2. Tính phần dư $r_i = y^{(i)} - \\hat{y}^{(i)}$: $r_1 = 0.5$, $r_2 = -0.5$, $r_3 = -1.0$.</p>
        <p>3. Cộng bình phương các phần dư: $\\text{SSE} = 0.5^2 + (-0.5)^2 + (-1.0)^2 = 0.25 + 0.25 + 1.0 = 1.5$.</p>
      `
    },
    traps: [
      'Nhầm giữa SSE (tổng bình phương sai số) và MSE (trung bình bình phương, phải chia thêm cho $n$). Hãy đọc kỹ đề hỏi $\\sum$ hay $\\frac{1}{n}\\sum$.',
      'Cho rằng hồi quy đa thức $y = \\theta_0 + \\theta_1 x + \\theta_2 x^2$ là mô hình phi tuyến theo tham số. Thực tế nó vẫn tuyến tính theo $\\theta$ nên giải trực tiếp được bằng OLS.',
      'Nghĩ rằng hàm mất mát L1 không lồi. Thực ra L1 vẫn lồi, chỉ không có đạo hàm tại $0$ và không có công thức nghiệm đóng.'
    ],
    formulaRows: [
      { name: 'Tổng bình phương sai số (SSE)', math: '$\\text{SSE} = \\sum_{i=1}^n (y^{(i)} - \\hat{y}^{(i)})^2 = \\|y - X\\theta\\|_2^2$', note: 'Rủi ro thực nghiệm L2 dạng tổng (chưa chia $n$)' },
      { name: 'Nghiệm đóng OLS', math: '$\\hat{\\theta} = (X^\\top X)^{-1} X^\\top y$', note: '$X \\in \\mathbb{R}^{n \\times (p+1)}$ có cột $1$, cần $X^\\top X$ khả nghịch' },
      { name: 'Hàm mất mát L1 (LAD)', math: '$L_1 = |y - f(x)|$', note: 'Ít bị kéo bởi ngoại lai, lồi nhưng gãy góc tại $0$' },
      { name: 'Mô hình hàm cơ sở & Đa thức', math: '$f(x) = \\theta_0 + \\sum_{k=1}^d \\theta_k x^k$', note: 'Tuyến tính theo $\\theta$, có $d+1$ tham số cho 1 biến' },
      { name: 'Điều kiện ổn định Runge', math: '$d < 2\\sqrt{m}$', note: 'Bậc đa thức $d$ phải nhỏ hơn ngặt $2\\sqrt{m}$' }
    ]
  },
  {
    id: 3,
    code: 'Ch.3',
    title: 'Phân loại (Classification)',
    shortTitle: 'Phân loại, LDA/QDA & Naive Bayes',
    source: 'Slide Chuong3.pdf (64 trang, I2ML)',
    summary:
      'Phân biệt mô hình Sinh và Phân biệt, bộ phân loại tuyến tính và Tâm gần nhất, Hồi quy Logistic, Phân tích phân biệt LDA/QDA (cách đếm tham số hiệp phương sai) và Naive Bayes kèm làm mượt Laplace.',
    sections: [
      {
        heading: '1. Mô hình Sinh, mô hình Phân biệt và bộ phân loại tuyến tính',
        bullets: [
          'Đầu ra của bài toán phân loại có 3 dạng: nhãn cứng $h(x)$, vector xác suất $\\pi(x)$ (tổng bằng $1$) hoặc vector điểm số $f(x)$. Với phân loại nhị phân nhãn $\\{-1, +1\\}$, ta dùng $f(x) = f_1(x) - f_{-1}(x)$ và $h(x) = \\text{sgn}(f(x) - c)$ (mặc định $c = 0$). Với xác suất $\\{0, 1\\}$, ta so với ngưỡng $h(x) = \\mathbb{I}(\\pi(x) \\ge c)$ (mặc định $c = 0.5$).',
          'Nhóm mô hình Sinh (Generative) ước lượng phân phối dữ liệu của từng lớp $p(x \\mid y = k)$ cùng xác suất tiên nghiệm $\\pi_k = P(y = k)$, rồi dùng định lý Bayes để suy ra lớp. Nhóm này gồm Naive Bayes, LDA và QDA.',
          'Nhóm mô hình Phân biệt (Discriminant) học thẳng hàm điểm số $f(x)$ hoặc xác suất $\\pi(x)$ qua ERM mà không cần ước lượng $p(x \\mid y = k)$. Nhóm này gồm Hồi quy Logistic, SVM và mạng nơ-ron.',
          'Một mô hình là bộ phân loại tuyến tính nếu tồn tại phép biến đổi đơn điệu $g$ đưa điểm số về dạng $g(f_k(x)) = w_k^\\top x + b_k$. Khi đó ranh giới giữa hai lớp $i$ và $j$ là siêu phẳng $(w_i - w_j)^\\top x + (b_i - b_j) = 0$. Với dữ liệu 1D không tách thẳng được, ta có thể biến đổi đặc trưng như $x \\mapsto (x, |x|)$ sang không gian 2D để tách bằng đường thẳng.'
        ],
        formulas: [
          {
            label: 'Định lý Bayes và ranh giới Tâm gần nhất (Nearest Centroid)',
            math: '$$P(y = k \\mid x) = \\frac{p(x \\mid y = k)\\,\\pi_k}{\\sum_{j=1}^{g} p(x \\mid y = j)\\,\\pi_j}, \\qquad 2(\\mu_2 - \\mu_1)^\\top x = \\mu_2^\\top \\mu_2 - \\mu_1^\\top \\mu_1$$',
            note: 'Bộ phân loại Tâm gần nhất gán $x$ về lớp có tâm $\\mu_k$ gần nhất ($\\|x - \\mu_1\\|^2 = \\|x - \\mu_2\\|^2$). Ranh giới là mặt phẳng trung trực của đoạn $\\mu_1\\mu_2$, nên đây là một bộ phân loại tuyến tính.'
          }
        ]
      },
      {
        heading: '2. Hồi quy Logistic (Logistic Regression)',
        bullets: [
          'Hồi quy Logistic thuộc nhóm Phân biệt và là bộ phân loại tuyến tính vì log-odds $\\log\\frac{\\pi}{1-\\pi} = \\theta^\\top x$ là hàm tuyến tính theo $x$.',
          'Trên đồ thị hàm Sigmoid, hệ số tự do $\\theta_0$ dịch điểm uốn sang trái hoặc phải, còn hệ số tỷ lệ $\\alpha$ trong $s(\\alpha f)$ càng lớn thì đường cong càng dựng đứng gần giống hàm bước nhảy.',
          'Ta không dùng hồi quy tuyến tính trực tiếp cho xác suất vì giá trị dự đoán có thể vượt ra ngoài đoạn $[0, 1]$, và cũng không dùng mất mát L2 trên Sigmoid vì hàm mất mát bị mất tính lồi.',
          'Hàm mất mát Bernoulli (Log-loss) lồi ngặt nên có cực tiểu toàn cục duy nhất, nhưng không có nghiệm đóng nên phải giải lặp bằng Gradient Descent, IRLS hoặc Newton-Raphson. Nếu dữ liệu phân tách tuyến tính hoàn hảo, chuẩn $\\|\\theta\\|$ sẽ tăng ra vô cùng và thuật toán không hội tụ nếu thiếu điều quy hóa.'
        ],
        formulas: [
          {
            label: 'Hàm Sigmoid, Odds và Logit',
            math: '$$\\pi(x \\mid \\theta) = s(\\theta^\\top x) = \\frac{1}{1 + e^{-\\theta^\\top x}}, \\qquad \\text{logit}(\\pi) = \\log\\left(\\frac{\\pi}{1 - \\pi}\\right) = \\theta^\\top x$$',
            note: 'Ranh giới mặc định $\\pi(x) = 0.5$ tương đương $\\theta^\\top x = 0$. Ví dụ trên slide: $\\pi = 0.75$ cho $\\text{odds} = 3:1$ và $\\text{logit} = \\log(3) \\approx 1.10$.'
          },
          {
            label: 'Hàm mất mát Bernoulli (Log-loss)',
            math: '$$L(y, \\pi(x)) = -y\\log\\pi(x) - (1-y)\\log(1-\\pi(x)) = -y f(x) + \\log\\big(1 + e^{f(x)}\\big)$$',
            note: 'Đạo hàm theo điểm số rất gọn: $\\frac{\\partial L}{\\partial f(x)} = \\pi(x) - y$. Hàm này phạt rất nặng những dự đoán sai mà lại tự tin ($y = 1$ nhưng $\\pi \\to 0$ làm $L \\to +\\infty$).'
          }
        ]
      },
      {
        heading: '3. Phân tích phân biệt (LDA và QDA)',
        bullets: [
          'Cả LDA và QDA đều thuộc nhóm Sinh và giả định dữ liệu trong mỗi lớp tuân theo phân phối Chuẩn đa biến $x \\mid (y=k) \\sim \\mathcal{N}(\\mu_k, \\Sigma_k)$.',
          'LDA giả định tất cả các lớp dùng chung một ma trận hiệp phương sai $\\Sigma_k = \\Sigma$. Khi so sánh giữa các lớp, số hạng bậc hai $-\\frac{1}{2}x^\\top \\Sigma^{-1} x$ tự triệt tiêu nên ranh giới là siêu phẳng thẳng. Nếu xác suất tiên nghiệm $\\pi_k$ lệch nhau, ranh giới sẽ dịch về phía lớp thiểu số.',
          'QDA cho phép mỗi lớp có một ma trận hiệp phương sai $\\Sigma_k$ riêng, tạo ra ranh giới bậc hai (parabol, elip, hypebol). Trong không gian 1D, QDA có thể chia thành nhiều khoảng xen kẽ (ví dụ slide trang 51: $x < 159.6$ là Nam, $159.6 < x < 175.5$ là Nữ, $x > 175.5$ lại là Nam).',
          'Khi số chiều $p$ lớn còn số mẫu $n$ vừa phải, QDA phải ước lượng quá nhiều tham số nên phương sai cao và dễ quá khớp; lúc đó LDA thường cho kết quả kiểm thử tốt hơn.'
        ],
        formulas: [
          {
            label: 'Hàm phân biệt của LDA và QDA (trang 49 đến 52)',
            math: '$$\\text{LDA: } f_k(x) = w_{0k} + x^\\top w_k, \\quad w_{0k} = \\log\\pi_k - \\frac{1}{2}\\mu_k^\\top \\Sigma^{-1}\\mu_k, \\quad w_k = \\Sigma^{-1}\\mu_k$$ $$\\text{QDA: } \\delta_k(x) = \\log\\pi_k - \\frac{1}{2}\\log|\\Sigma_k| - \\frac{1}{2}\\mu_k^\\top\\Sigma_k^{-1}\\mu_k + x^\\top\\Sigma_k^{-1}\\mu_k - \\frac{1}{2}x^\\top\\Sigma_k^{-1}x$$',
            note: 'Các tham số ước lượng từ mẫu: $\\hat{\\pi}_k = \\frac{n_k}{n}$, $\\hat{\\mu}_k = \\frac{1}{n_k}\\sum_{i:y^{(i)}=k} x^{(i)}$, $\\hat{\\Sigma}_k = \\frac{1}{n_k - 1}\\sum_{i:y^{(i)}=k}(x^{(i)}-\\hat{\\mu}_k)(x^{(i)}-\\hat{\\mu}_k)^\\top$ (LDA gộp chung các lớp với mẫu số $n - g$).'
          },
          {
            label: 'Đếm số tham số hiệp phương sai độc lập (hay ra thi)',
            math: '$$\\text{LDA: } \\frac{p(p+1)}{2}, \\qquad \\text{QDA: } g \\cdot \\frac{p(p+1)}{2}, \\qquad \\text{Gaussian NB: } g \\cdot p$$',
            note: 'Mỗi ma trận đối xứng $p \\times p$ chỉ có $\\frac{p(p+1)}{2}$ phần tử độc lập. Nếu đề hỏi tổng tham số cả mô hình, cộng thêm $(g - 1)$ tiên nghiệm $\\pi_k$ và $g \\cdot p$ thành phần của các vector trung bình $\\mu_k$.'
          }
        ]
      },
      {
        heading: '4. Naive Bayes và làm mượt Laplace',
        bullets: [
          'Naive Bayes giả định các đặc trưng độc lập có điều kiện khi đã biết nhãn $y$, tức $p(x \\mid y = k) = \\prod_{j=1}^p p(x_j \\mid y = k)$. Với biến số liên tục, Gaussian NB chính là trường hợp riêng của QDA khi mọi ma trận $\\Sigma_k$ đều là ma trận đường chéo.',
          'Nếu một giá trị đặc trưng chưa từng xuất hiện cùng lớp $k$ trong tập huấn luyện ($n_{kjm} = 0$), xác suất ước lượng bằng $0$ sẽ kéo cả tích xác suất về $0$ (như ví dụ Titanic trên slide trang 61, nơi không hành khách hạng 1 nào tử vong trong mẫu). Làm mượt Laplace cộng thêm $\\alpha$ vào tử và $\\alpha M_j$ vào mẫu để tránh số $0$ này.',
          'Dưới góc nhìn Bayes, làm mượt Laplace tương đương việc đặt phân phối tiên nghiệm Dirichlet đều và vẫn bảo toàn tổng xác suất bằng $1$. Trong thực tế (như lọc Spam), Naive Bayes chạy tốt dù các từ có tương quan với nhau, vì phân loại chỉ cần xếp đúng thứ tự lớp nào có xác suất lớn hơn.'
        ],
        formulas: [
          {
            label: 'Công thức làm mượt Laplace (Categorical Naive Bayes)',
            math: '$$\\hat{p}_{kjm} = \\hat{p}(x_j = m \\mid y = k) = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j}$$',
            note: 'Trong đó $n_{kjm}$ là số mẫu thuộc lớp $k$ có $x_j = m$, $n_k$ là tổng số mẫu của riêng lớp $k$, $M_j$ là số giá trị rời rạc mà đặc trưng $x_j$ có thể nhận, và mặc định $\\alpha = 1$.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay từ slide Ch.3: LDA lệch prior, QDA 2D và làm mượt Laplace',
      body: `
        <p><strong>Bài 1 (LDA 1D khi đổi prior, slide trang 45 và 46):</strong> Tại chiều cao $x = 172\\text{ cm}$, mật độ $p(x|\\text{Nam}) = 0.0135$ và $p(x|\\text{Nữ}) = 0.088$. Nếu hai lớp có xác suất tiên nghiệm bằng nhau ($0.5$ và $0.5$), ta có $P(\\text{Nam}|172) = \\frac{0.0135}{0.0135 + 0.088} \\approx 0.1330$ ($13.3\\%$). Nếu ưu tiên lệch $\\pi_{\\text{Nữ}} = 2\\pi_{\\text{Nam}}$ (tức $2/3$ và $1/3$), xác suất giảm còn $P(\\text{Nam}|172) = \\frac{0.0135 \\cdot (1/3)}{0.0135 \\cdot (1/3) + 0.088 \\cdot (2/3)} \\approx 0.0712$ ($7.1\\%$).</p>
        <p><strong>Bài 2 (Ước lượng QDA 2D, slide trang 54 và 55):</strong> Với $n = 5$ mẫu, Lớp 1 gồm $(1,2)^\\top, (2,3)^\\top$ cho $\\hat{\\pi}_1 = 0.4$, $\\hat{\\mu}_1 = (1.5, 2.5)^\\top$ và $\\hat{\\Sigma}_1 = \\begin{pmatrix} 0.5 & 0.5 \\\\ 0.5 & 0.5 \\end{pmatrix}$. Lớp 2 gồm $(6,8)^\\top, (7,9)^\\top, (8,10)^\\top$ cho $\\hat{\\pi}_2 = 0.6$, $\\hat{\\mu}_2 = (7, 9)^\\top$ và $\\hat{\\Sigma}_2 = \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$.</p>
        <p><strong>Bài 3 (Laplace và tham số QDA, Đề mẫu HUCE):</strong> Lớp Spam có $n_{\\text{Spam}} = 8$, đặc trưng $X_{\\text{link}}$ nhận $M = 3$ mức và $n_{\\text{Spam},0} = 0$. Với $\\alpha = 1$, ta tính được $\\hat{p} = \\frac{0+1}{8+3} = \\frac{1}{11} \\approx 0.0909$. Với QDA gồm $g = 3$ lớp trên không gian $p = 4$ chiều, tổng số tham số hiệp phương sai là $3 \\times \\frac{4 \\times 5}{2} = 30$.</p>
      `
    },
    traps: [
      'Thấy chữ "Discriminant" trong tên LDA và QDA rồi xếp nhầm sang nhóm Phân biệt. Thực chất cả LDA và QDA đều thuộc nhóm mô hình Sinh (Generative).',
      'Quên nhân $M_j$ ở mẫu số công thức Laplace, hoặc thay nhầm $n_k$ (số mẫu riêng của lớp $k$) bằng tổng cỡ mẫu $n$ của cả tập.',
      'Lấy $p^2$ thay vì $\\frac{p(p+1)}{2}$ khi đếm số tham số độc lập của một ma trận hiệp phương sai đối xứng.'
    ],
    formulaRows: [
      { name: 'Ranh giới Tâm gần nhất (Nearest Centroid)', math: '$2(\\mu_2 - \\mu_1)^\\top x = \\mu_2^\\top\\mu_2 - \\mu_1^\\top\\mu_1$', note: 'Mặt phẳng trung trực (phân loại tuyến tính)' },
      { name: 'Hàm Sigmoid và Logit', math: '$s(z) = \\frac{1}{1+e^{-z}}$, $\\log\\frac{\\pi}{1-\\pi} = \\theta^\\top x$', note: 'Hồi quy Logistic với $z = \\theta^\\top x$' },
      { name: 'Hàm mất mát Bernoulli (Log-loss)', math: '$L = -y\\log\\pi - (1-y)\\log(1-\\pi)$', note: 'Đạo hàm $\\partial L / \\partial f = \\pi(x) - y$' },
      { name: 'Hàm phân biệt LDA', math: '$f_k(x) = \\log\\pi_k - \\frac{1}{2}\\mu_k^\\top\\Sigma^{-1}\\mu_k + x^\\top\\Sigma^{-1}\\mu_k$', note: 'Dùng chung $\\Sigma$, ranh giới là siêu phẳng' },
      { name: 'Tham số hiệp phương sai LDA và QDA', math: '$\\frac{p(p+1)}{2}$ (LDA) và $g\\cdot\\frac{p(p+1)}{2}$ (QDA)', note: 'Gaussian NB dùng đường chéo nên chỉ có $g\\cdot p$' },
      { name: 'Làm mượt Laplace (Naive Bayes)', math: '$\\hat{p}_{kjm} = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j}$', note: '$M_j$ là số giá trị rời rạc của đặc trưng $x_j$' }
    ]
  }
];

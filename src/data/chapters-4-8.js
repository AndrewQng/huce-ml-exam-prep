export const CHAPTERS_4_8 = [
  {
    id: 4,
    code: 'Ch.4',
    title: 'Đánh giá mô hình (Model Evaluation)',
    shortTitle: 'Đánh giá, CV, ROC & AUC',
    source: 'Slide Chuong4.pdf (133 trang — I2ML) + TH_Buoi_06',
    summary:
      'Sai số tổng quát hóa (GE), độ đo Hồi quy (MSE, RMSE, MAE, MAPE, R²), Underfitting/Overfitting, Tái lấy mẫu (k-fold CV, Bootstrap 0.632), độ đo Phân loại (Confusion Matrix, F1, Costs, Brier, Log-loss), đường cong ROC, AUC/Mann-Whitney U, pAUC, Multi-class AUC và đường cong PR.',
    sections: [
      {
        heading: '1. Sai số tổng quát hóa (GE) & Độ đo Hồi quy',
        bullets: [
          '<strong>GE của mô hình cố định:</strong> $\\text{GE}(\\hat{f}, L) = \\mathbb{E}[L(y, \\hat{f}(x))]$, ước lượng không chệch trên tập test độc lập cỡ $m$ với phương sai giảm theo $1/m$.',
          '<strong>Inner loss vs Outer loss:</strong> <em>Inner loss</em> dùng để tối ưu khi huấn luyện (khả vi, vd Log-loss); <em>Outer loss</em> dùng chấm điểm thực tế (vd 0-1 loss không khả vi).',
          '<strong>Underfitting vs Overfitting (định nghĩa slide):</strong> $\\text{UF} = \\text{GE}(\\hat{f}) - \\text{GE}(f^*)$ (lệch so với tối ưu Bayes: train cao, test cao); $\\text{OF} = \\text{GE}(\\hat{f}) - \\mathcal{R}_{emp}(\\hat{f})$ (train thấp, test cao).',
          '<strong>Lưu ý $R^2$:</strong> Trên tập train của mô hình tuyến tính $R^2 \\in [0, 1]$, nhưng trên <strong>tập kiểm thử (test set) $R^2$ có thể âm</strong> khi mô hình kém hơn dự đoán hằng số $\\bar{y}$.'
        ],
        formulas: [
          {
            label: 'Các độ đo Hồi quy cốt lõi',
            math: '$$\\text{MSE} = \\frac{1}{m}\\sum_{i=1}^{m}(y^{(i)}-\\hat{y}^{(i)})^2, \\quad \\text{RMSE} = \\sqrt{\\text{MSE}}, \\quad \\text{MAE} = \\frac{1}{m}\\sum_{i=1}^{m}|y^{(i)}-\\hat{y}^{(i)}|$$',
            note: 'MAPE $= \\frac{1}{m}\\sum \\left|\\frac{y^{(i)} - \\hat{y}^{(i)}}{y^{(i)}}\\right|$ (không dùng được khi có $y^{(i)} = 0$).'
          },
          {
            label: 'Hệ số xác định $R^2$',
            math: '$$R^2 = 1 - \\frac{\\sum_{i=1}^{m}(y^{(i)} - \\hat{y}^{(i)})^2}{\\sum_{i=1}^{m}(y^{(i)} - \\bar{y})^2} = 1 - \\frac{\\text{SSE}_{\\text{mô hình}}}{\\text{SSE}_{\\text{hằng số}}}$$',
            note: 'Bẫy: cùng một MSE nhưng tập dữ liệu có phương sai $y$ lớn hơn sẽ cho $R^2$ cao hơn.'
          }
        ]
      },
      {
        heading: '2. Tái lấy mẫu (Resampling & Cross-Validation)',
        bullets: [
          '<strong>Thiên lệch bi quan (Pessimistic bias):</strong> Mọi ước lượng tái lấy mẫu dùng $n_{\\text{train}} < n$ nên đánh giá hơi bi quan hơn hiệu năng khi train trên đủ $n$ mẫu.',
          '<strong>Holdout:</strong> chia 1 lần (kinh nghiệm $2/3$ train, $1/3$ test) — phương sai cao. <strong>$k$-fold CV:</strong> phổ biến $k=5, 10$; <strong>Stratified CV</strong> giữ nguyên tỷ lệ lớp khi mất cân bằng.',
          '<strong>LOO-CV ($k=n$):</strong> hầu như không chệch nhưng <strong>phương sai cao</strong>. <strong>Repeated CV:</strong> khuyến nghị cho mẫu nhỏ ($n < 200$). <strong>Grouped / Leave-One-Object-Out:</strong> dùng khi nhiều mẫu thuộc cùng 1 đối tượng (tránh rò rỉ dữ liệu).',
          '<strong>Bootstrap:</strong> rút $n$ mẫu <em>có hoàn lại</em> $\\Rightarrow$ tỷ lệ mẫu duy nhất vào tập train (In-Bag) tiến tới $1 - (1 - 1/n)^n \\to 1 - 1/e \\approx 63.2\\%$; tập ngoài túi (OOB) $\\approx 36.8\\%$.'
        ]
      },
      {
        heading: '3. Độ đo Phân loại & Chi phí bất đối xứng (Hay ra thi)',
        bullets: [
          '<strong>Quy ước Ma trận nhầm lẫn trên slide:</strong> Cột = Thực tế ($y$), Hàng = Dự đoán ($\\hat{y}$). $\\text{MCE} = 1 - \\text{ACC}$.',
          '<strong>Nghịch lý Accuracy:</strong> Lớp dương chiếm $0.5\\%$, luôn đoán Âm đạt $\\text{ACC} = 99.5\\%$ nhưng $\\text{TPR} = 0$, $F_1 = 0$.',
          '<strong>Chi phí trung bình (Cost-sensitive):</strong> Đặc biệt quan trọng trong bài toán tín dụng/y khoa khi chi phí $FP$ và $FN$ chênh lệch rất lớn.',
          '<strong>Brier Score (BS):</strong> Nhị phân $\\rho_{\\text{BS}} = \\frac{1}{m}\\sum(\\hat{\\pi}^{(i)} - y^{(i)})^2$; Đa lớp $\\rho_{\\text{BS,MC}} = \\frac{1}{m}\\sum\\sum_k(\\hat{\\pi}_k^{(i)} - o_k^{(i)})^2$. <em>Chú ý:</em> với $g=2$, $\\rho_{\\text{BS,MC}} = 2\\,\\rho_{\\text{BS}}$.'
        ],
        formulas: [
          {
            label: 'Độ đo từ Ma trận nhầm lẫn & F1',
            math: '$$\\text{TPR (Recall)} = \\frac{\\text{TP}}{\\text{TP}+\\text{FN}}, \\quad \\text{FPR} = \\frac{\\text{FP}}{\\text{FP}+\\text{TN}} = 1 - \\text{TNR}, \\quad \\text{PPV (Precision)} = \\frac{\\text{TP}}{\\text{TP}+\\text{FP}}$$',
            note: 'Điểm $F_1 = \\frac{2 \\cdot \\text{PPV} \\cdot \\text{TPR}}{\\text{PPV} + \\text{TPR}} = \\frac{2\\,\\text{TP}}{2\\,\\text{TP} + \\text{FP} + \\text{FN}}$ (không phụ thuộc TN).'
          },
          {
            label: 'Chi phí trung bình trên mỗi quan sát (Costs)',
            math: '$$\\text{Costs} = \\frac{1}{n}\\sum_{i=1}^{n} C\\big[y^{(i)}, \\hat{y}^{(i)}\\big] = \\frac{c_{\\text{TP}}\\text{TP} + c_{\\text{FP}}\\text{FP} + c_{\\text{FN}}\\text{FN} + c_{\\text{TN}}\\text{TN}}{n}$$',
            note: 'Đọc kỹ đơn vị trong đề: tổng chi phí hay <strong>chi phí trung bình trên mỗi hồ sơ</strong> (phải chia $n$).'
          }
        ]
      },
      {
        heading: '4. Đường cong ROC, AUC, pAUC, Multi-class AUC & PR Curve (Hay ra thi)',
        bullets: [
          '<strong>Không gian ROC:</strong> Hoành = $\\text{FPR}$, Tung = $\\text{TPR}$. Điểm lý tưởng $(0,1)$; đường chéo $\\text{TPR}=\\text{FPR}$ là đoán ngẫu nhiên ($\\text{AUC}=0.5$). Nếu dưới đường chéo, đảo nhãn cho điểm $(1-\\text{FPR}, 1-\\text{TPR})$.',
          '<strong>Dựng đường ROC:</strong> Sắp xếp điểm số $\\hat{\\pi}(x)$ <em>giảm dần</em>, xuất phát từ $(0,0)$: gặp mẫu <strong>Pos</strong> đi lên $\\frac{1}{n_+}$, gặp mẫu <strong>Neg</strong> sang phải $\\frac{1}{n_-}$.',
          '<strong>Tính bất biến của ROC:</strong> ROC & AUC <strong>bất biến</strong> khi tỷ lệ lớp $n_+/n_-$ thay đổi trên tập test (khác MCE và PPV).',
          '<strong>Đường cong Precision-Recall (PR):</strong> Trục Recall (TPR) vs Precision (PPV), góc lý tưởng là góc trên bên phải $(1, 1)$. <strong>Ưu việt hơn ROC khi dữ liệu mất cân bằng nặng ($n_- \\gg n_+$)</strong> vì PPV nhạy với FP còn FPR bị mẫu số $n_-$ lớn che khuất.',
          '<strong>Multi-class AUC (Hand & Till):</strong> Trung bình trên $g(g-1)$ cặp có thứ tự; <em>cảnh báo</em>: trong đa lớp thường $\\text{AUC}(k \\mid \\ell) \\neq \\text{AUC}(\\ell \\mid k)$!'
        ],
        formulas: [
          {
            label: 'AUC theo bản chất xếp hạng cặp & Mann-Whitney U',
            math: '$$\\text{AUC} = P\\big(\\hat{\\pi}(x^+) > \\hat{\\pi}(x^-)\\big) = \\frac{1}{n_+ n_-}\\sum_{i \\in \\text{Pos}}\\sum_{j \\in \\text{Neg}} \\Big(\\mathbb{I}[\\hat{\\pi}_i > \\hat{\\pi}_j] + 0.5\\,\\mathbb{I}[\\hat{\\pi}_i = \\hat{\\pi}_j]\\Big) = \\frac{R_+ - \\frac{n_+(n_+ + 1)}{2}}{n_+ n_-}$$',
            note: 'Chỉ phụ thuộc thứ hạng tương đối của điểm số. $\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{\\text{pAUC} - \\text{pAUC}_{\\min}}{\\text{pAUC}_{\\max} - \\text{pAUC}_{\\min}}\\right) \\in [0.5, 1]$.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay — Chi phí Costs & AUC xếp hạng (Đề mẫu HUCE)',
      body: `
        <p><strong>Bài 1 (Costs):</strong> $n = 100$ hồ sơ: $TN=75, FP=5, FN=10, TP=10$. Chi phí $FP = 10.000$ EUR, $FN = 200$ EUR, dự đoán đúng $= 0$.</p>
        <p>$$\\text{Costs} = \\frac{0\\cdot 75 + 10000\\cdot 5 + 200\\cdot 10 + 0\\cdot 10}{100} = \\frac{52000}{100} = 520 \\text{ EUR}$$</p>
        <p><strong>Bài 2 (AUC):</strong> 5 mẫu: Pos $(0.90, 0.60, 0.45)$ ($n_+=3$), Neg $(0.75, 0.20)$ ($n_-=2$). Tổng số cặp $= 3 \\times 2 = 6$.</p>
        <p>Đếm cặp $\\hat{\\pi}(x^+) > \\hat{\\pi}(x^-)$: $0.90$ thắng $2$ mẫu Neg ($0.75, 0.20$); $0.60$ thắng $1$ mẫu ($0.20$); $0.45$ thắng $1$ mẫu ($0.20$). Tổng $= 4$ cặp $\\Rightarrow \\text{AUC} = \\frac{4}{6} \\approx 0.6667$.</p>
      `
    },
    traps: [
      'Quên chia cho $n$ khi tính $\\text{Costs}$ trung bình trên mỗi hồ sơ.',
      'Nhầm <strong>FPR</strong> ($\\frac{FP}{FP+TN}$) với <strong>Precision</strong> ($\\frac{TP}{TP+FP}$), hoặc quên đổi dấu khi mẫu có điểm hòa nhau trong AUC (cặp hòa tính $0.5$).',
      'Nghĩ rằng trong bài toán đa lớp $\\text{AUC}(k \\mid \\ell) = \\text{AUC}(\\ell \\mid k)$ — SAI! Chỉ đúng với nhị phân $g = 2$.',
      'Dùng <strong>ROC</strong> thay vì <strong>PR Curve</strong> khi $n_- \\gg n_+$ (VD 100 Pos vs 10.000 Neg): tăng FP gấp 10 lần chỉ đổi FPR từ 0.001 lên 0.01 nhưng làm Precision tụt từ 91% xuống 50%.'
    ],
    formulaRows: [
      { name: 'MSE / RMSE / MAE', math: '$\\frac{1}{m}\\sum(y-\\hat{y})^2$, $\\sqrt{\\text{MSE}}$, $\\frac{1}{m}\\sum|y-\\hat{y}|$', note: 'RMSE cùng đơn vị $y$; MAE bền vững với outlier' },
      { name: 'Hệ số xác định $R^2$', math: '$1 - \\frac{\\sum(y-\\hat{y})^2}{\\sum(y-\\bar{y})^2}$', note: 'Có thể âm trên tập kiểm thử' },
      { name: 'TPR, FPR, PPV, F1', math: '$\\frac{TP}{TP+FN}$, $\\frac{FP}{FP+TN}$, $\\frac{TP}{TP+FP}$, $\\frac{2\\cdot PPV\\cdot TPR}{PPV+TPR}$', note: '$F_1$ không phụ thuộc TN' },
      { name: 'Chi phí trung bình (Costs)', math: '$\\text{Costs} = \\frac{1}{n}\\sum_{i=1}^n C[y^{(i)}, \\hat{y}^{(i)}]$', note: 'Chi phí trung bình trên 1 quan sát' },
      { name: 'Brier Score (Nhị phân / Đa lớp)', math: '$\\frac{1}{m}\\sum(\\hat{\\pi}-y)^2$ / $\\frac{1}{m}\\sum\\sum_k(\\hat{\\pi}_k-o_k)^2$', note: 'Với $g=2$: $\\rho_{BS,MC} = 2\\rho_{BS}$' },
      { name: 'AUC (Xếp hạng / Mann-Whitney)', math: '$P(\\hat{\\pi}(x^+) > \\hat{\\pi}(x^-)) = \\frac{U}{n_+ n_-}$', note: '$U = R_+ - \\frac{n_+(n_+ + 1)}{2}$' },
      { name: 'Multi-class AUC (Hand & Till)', math: '$\\text{AUC}_{MC} = \\frac{1}{g(g-1)}\\sum_{k\\neq \\ell} \\text{AUC}(k\\mid \\ell)$', note: '$\\text{AUC}(k|\\ell) \\neq \\text{AUC}(\\ell|k)$' },
      { name: 'Tỷ lệ In-Bag / OOB Bootstrap', math: '$\\text{IB} \\to 1 - e^{-1} \\approx 63.2\\%$, $\\text{OOB} \\to e^{-1} \\approx 36.8\\%$', note: 'Mẫu cỡ $n$ rút có hoàn lại' }
    ]
  },
  {
    id: 5,
    code: 'Ch.5',
    title: 'k-Láng giềng gần nhất (k-NN)',
    shortTitle: 'k-NN & Khoảng cách Gower',
    source: 'Slide slides-knn.pdf (10 trang — I2ML) + TH_Buoi_01',
    summary:
      'Bộ phân loại lười biếng (lazy learner) phi tham số, khoảng cách Minkowski (Manhattan, Euclid), dự đoán hồi quy & phân loại, chuẩn hóa thang đo và khoảng cách Gower xử lý dữ liệu hỗn hợp & khuyết thiếu NA.',
    sections: [
      {
        heading: '1. Nguyên lý k-NN & Thước đo khoảng cách Minkowski',
        bullets: [
          '<strong>Lazy learner & Non-parametric:</strong> Không có pha huấn luyện thực sự mà chỉ lưu toàn bộ $\\mathcal{D}_{\\text{train}}$ (không nén dữ liệu); chi phí dồn vào lúc dự đoán.',
          '<strong>Ảnh hưởng của siêu tham số $k$:</strong> $k$ nhỏ (vd $k=1$) $\\Rightarrow$ train error $= 0$, ranh giới gấp khúc, nhạy nhiễu, phương sai cao (<strong>overfitting</strong>); $k$ lớn $\\Rightarrow$ ranh giới mượt hơn, độ chệch (bias) cao hơn (<strong>underfitting</strong>).',
          '<strong>Bắt buộc chuẩn hóa đặc trưng:</strong> Đặc trưng có biên độ lớn (vd Lương hàng triệu vs Tuổi vài chục) sẽ lấn át hoàn toàn khoảng cách nếu không chuẩn hóa (<code>StandardScaler</code> chỉ <code>fit</code> trên train, <code>transform</code> trên test để chống Data Leakage).',
          '<strong>Nhược điểm lớn:</strong> Suy giảm nghiêm trọng khi có <em>đặc trưng nhiễu/không liên quan</em> hoặc số chiều $p$ quá cao.'
        ],
        formulas: [
          {
            label: 'Khoảng cách Minkowski (Manhattan $q=1$, Euclid $q=2$)',
            math: '$$\\|x - \\tilde{x}\\|_q = \\left(\\sum_{j=1}^{p} |x_j - \\tilde{x}_j|^q\\right)^{1/q}$$',
            note: 'Manhattan ($q=1$): $\\sum |x_j - \\tilde{x}_j|$; Euclid ($q=2$): $\\sqrt{\\sum (x_j - \\tilde{x}_j)^2}$; Euclid có trọng số: $\\sqrt{\\sum w_j (x_j - \\tilde{x}_j)^2}$.'
          },
          {
            label: 'Dự đoán Hồi quy & Phân loại từ tập lân cận $N_k(x)$',
            math: '$$\\hat{f}(x) = \\frac{1}{k}\\sum_{i: x^{(i)} \\in N_k(x)} y^{(i)}, \\qquad \\hat{\\pi}_\\ell(x) = \\frac{1}{k}\\sum_{i: x^{(i)} \\in N_k(x)} \\mathbb{I}(y^{(i)} = \\ell)$$',
            note: 'Hồi quy có trọng số khoảng cách ($w^{(i)} = 1/d(x^{(i)}, x)$): $\\hat{f}(x) = \\frac{\\sum w^{(i)} y^{(i)}}{\\sum w^{(i)}}$. Phân loại: biểu quyết đa số $\\hat{h}(x) = \\arg\\max_\\ell \\hat{\\pi}_\\ell(x)$.'
          }
        ]
      },
      {
        heading: '2. Khoảng cách Gower cho dữ liệu hỗn hợp & Khuyết thiếu NA (Hay ra thi)',
        bullets: [
          'Dùng khi dữ liệu trộn lẫn biến số, biến phân loại (định danh), thang đo khác nhau và có <strong>giá trị khuyết thiếu (<code>NA</code>)</strong>.',
          '<strong>Trọng số hợp lệ $\\delta_{x_j, \\tilde{x}_j} \\in \\{0, 1\\}$:</strong> bằng <strong>$0$</strong> nếu đặc trưng $j$ bị <code>NA</code> ở <em>ít nhất một</em> trong hai quan sát (hoặc là biến nhị phân bất đối xứng mà cả hai đều bằng $0$); ngược lại bằng <strong>$1$</strong>.',
          '<strong>Khoảng cách đơn biến $d_{\\text{gower}}(x_j, \\tilde{x}_j) \\in [0, 1]$:</strong><br/>– Biến định danh: bằng $0$ nếu $x_j = \\tilde{x}_j$, bằng $1$ nếu $x_j \\neq \\tilde{x}_j$.<br/>– Biến số (nguyên/thực): $\\frac{|x_j - \\tilde{x}_j|}{\\text{range}_j}$, với $\\text{range}_j = \\max(x_j) - \\min(x_j)$ tính trên <strong>toàn bộ tập dữ liệu</strong>.'
        ],
        formulas: [
          {
            label: 'Công thức Khoảng cách Gower (Slide 8–9/9)',
            math: '$$d_{\\text{gower}}(x, \\tilde{x}) = \\frac{\\sum_{j=1}^{p} \\delta_{x_j, \\tilde{x}_j} \\cdot d_{\\text{gower}}(x_j, \\tilde{x}_j)}{\\sum_{j=1}^{p} \\delta_{x_j, \\tilde{x}_j}} \\in [0, 1]$$',
            note: 'Cực kỳ chú ý mẫu số: chỉ cộng $\\delta_j$ của những đặc trưng hợp lệ (không phải luôn chia cho $p$!).'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay — Khoảng cách Gower có NA (Đề mẫu HUCE)',
      body: `
        <p><strong>Đề bài:</strong> 3 quan sát: $x^{(1)}=(\\text{Nam}, 2000)$, $x^{(2)}=(\\text{Nữ}, 2500)$, $x^{(3)}=(\\text{NA}, 3000)$. Tính $d_{\\text{gower}}(x^{(1)}, x^{(3)})$ và $d_{\\text{gower}}(x^{(1)}, x^{(2)})$.</p>
        <p><em>Bước 1 — Miền biến thiên Lương trên cả 3 quan sát:</em> $\\text{range}_{\\text{Lương}} = 3000 - 2000 = 1000$.</p>
        <p><em>Bước 2 — Giữa $x^{(1)}$ và $x^{(3)}$:</em> Giới tính có <code>NA</code> $\\Rightarrow \\delta_1 = 0$; Lương hợp lệ $\\Rightarrow \\delta_2 = 1$, $d_2 = \\frac{|2000 - 3000|}{1000} = 1$.</p>
        <p>$$d_{\\text{gower}}(x^{(1)}, x^{(3)}) = \\frac{0 \\cdot d_1 + 1 \\cdot 1}{0 + 1} = 1$$</p>
        <p><em>Bước 3 — Giữa $x^{(1)}$ và $x^{(2)}$:</em> Giới tính khác nhau ($\\delta_1 = 1, d_1 = 1$); Lương ($\\delta_2 = 1, d_2 = \\frac{|2000 - 2500|}{1000} = 0.5$).</p>
        <p>$$d_{\\text{gower}}(x^{(1)}, x^{(2)}) = \\frac{1 \\cdot 1 + 1 \\cdot 0.5}{1 + 1} = 0.75$$</p>
      `
    },
    traps: [
      '<strong>Bẫy mẫu số Gower:</strong> Khi có 1 đặc trưng bị <code>NA</code> trong tổng số $p=2$ đặc trưng, mẫu số $\\sum \\delta_j = 0 + 1 = 1$, KHÔNG chia cho $2$!',
      '<strong>Bẫy tính $\\text{range}_j$:</strong> Phải lấy $\\max - \\min$ trên <em>tất cả các quan sát trong bảng dữ liệu</em>, không chỉ 2 quan sát đang so sánh!',
      '<strong>Bẫy Data Leakage khi chuẩn hóa:</strong> Dùng <code>scaler.fit_transform(X_train)</code> và chỉ <code>scaler.transform(X_test)</code> — tuyệt đối không fit scaler trên toàn bộ tập dữ liệu trước khi tách train/test.'
    ],
    formulaRows: [
      { name: 'Khoảng cách Manhattan ($L_1$)', math: '$\\sum_{j=1}^p |x_j - \\tilde{x}_j|$', note: 'Minkowski với $q = 1$' },
      { name: 'Khoảng cách Euclid ($L_2$)', math: '$\\sqrt{\\sum_{j=1}^p (x_j - \\tilde{x}_j)^2}$', note: 'Minkowski với $q = 2$' },
      { name: 'Dự đoán k-NN Hồi quy', math: '$\\hat{f}(x) = \\frac{1}{k}\\sum_{x^{(i)} \\in N_k(x)} y^{(i)}$', note: 'Có trọng số: $w^{(i)} = 1/d(x^{(i)}, x)$' },
      { name: 'Khoảng cách Gower', math: '$d_{\\text{gower}} = \\frac{\\sum \\delta_j d_j}{\\sum \\delta_j}$', note: '$\\delta_j = 0$ nếu có NA; số: $|x_j-\\tilde{x}_j|/\\text{range}_j$; định danh: $\\mathbb{I}(x_j \\neq \\tilde{x}_j)$' }
    ]
  },
  {
    id: 6,
    code: 'Ch.6',
    title: 'Cây quyết định (CART)',
    shortTitle: 'Cây quyết định & Cắt tỉa CCP',
    source: 'Slide Chuong6.pdf (69 trang — I2ML) + TH_Buoi_05',
    summary:
      'Phân hoạch không gian hình chữ nhật song song trục, phát triển cây đệ quy tham lam (ERM), tiêu chí phân chia Hồi quy (SSE) & Phân loại (Gini/Brier, Entropy/Log-loss, bẫy MCE), lối tắt biến phân loại, Surrogate Splits và Hậu cắt tỉa Cost-Complexity Pruning (CCP).',
    sections: [
      {
        heading: '1. Cấu trúc CART & Tiêu chí phân chia (ERM)',
        bullets: [
          '<strong>Mô hình cộng tính trên $M$ vùng chữ nhật $Q_m$:</strong> $f(x) = \\sum_{m=1}^{M} c_m \\mathbb{I}(x \\in Q_m)$. Ngưỡng phân chia đặt ở <em>trung điểm</em> giữa hai điểm kề nhau.',
          '<strong>Hồi quy (L2 / SSE):</strong> Hằng số tối ưu tại nút $\\mathcal{N}$ là trung bình $c_{\\mathcal{N}} = \\bar{y}_{\\mathcal{N}}$; rủi ro $\\mathcal{R}(\\mathcal{N}) = \\sum_{(x,y)\\in\\mathcal{N}} (y - c_{\\mathcal{N}})^2$. Chọn cặp $(j, t)$ cực tiểu hóa $\\mathcal{R}(\\mathcal{N}_1) + \\mathcal{R}(\\mathcal{N}_2)$.',
          '<strong>Phân loại (Gini vs Entropy vs MCE):</strong> Cả Brier score (tương đương <strong>Gini</strong>) và Log-loss (tương đương <strong>Entropy</strong>) đều có dự đoán tối ưu là vector tỷ lệ lớp $\\hat{\\pi}_k^{(\\mathcal{N})}$. <strong>MCE ít được dùng</strong> để chia nút vì không nhạy với cải thiện độ thuần khiết xác suất.'
        ],
        formulas: [
          {
            label: 'Rủi ro phép chia & Độ vẩn đục (Gini / Entropy)',
            math: '$$\\mathcal{R}(\\mathcal{N}, j, t) = \\mathcal{R}(\\mathcal{N}_1) + \\mathcal{R}(\\mathcal{N}_2), \\qquad \\bar{\\mathcal{R}}(\\mathcal{N}, j, t) = \\frac{|\\mathcal{N}_1|}{|\\mathcal{N}|}I(\\mathcal{N}_1) + \\frac{|\\mathcal{N}_2|}{|\\mathcal{N}|}I(\\mathcal{N}_2)$$',
            note: '<strong>Gini:</strong> $I_G(\\mathcal{N}) = \\sum_{k=1}^g \\hat{\\pi}_k(1 - \\hat{\\pi}_k) = 1 - \\sum_{k=1}^g \\hat{\\pi}_k^2$. <strong>Entropy:</strong> $I_E(\\mathcal{N}) = -\\sum_{k=1}^g \\hat{\\pi}_k \\log \\hat{\\pi}_k$.'
          }
        ]
      },
      {
        heading: '2. Khía cạnh tính toán & Giá trị khuyết thiếu',
        bullets: [
          '<strong>Bất biến với biến đổi đơn điệu của đặc trưng:</strong> Biến đổi $\\log(x)$ hay chuẩn hóa thang đo <em>không làm thay đổi</em> cấu trúc cây hay giá trị tiêu chí phân chia (chỉ đổi con số ngưỡng).',
          '<strong>Biến phân loại $m$ mức giá trị:</strong> Có $2^{m-1} - 1$ cách chia thành 2 nhóm. Với hồi quy L2 và phân loại nhị phân, có <strong>lối tắt tối ưu</strong>: sắp xếp $m$ mức theo trung bình $y$ (hoặc tỷ lệ lớp $1$) rồi chỉ cần duyệt $m - 1$ ngưỡng.',
          '<strong>Surrogate Splits (Phép chia đại diện):</strong> Khớp cây cụt độ sâu 1 (decision stump) từ các đặc trưng còn lại để bắt chước phép chia chính — dùng khi đặc trưng chia chính bị khuyết ở lúc dự đoán.'
        ]
      },
      {
        heading: '3. Hiệu ứng chân trời & Cắt tỉa Cost-Complexity Pruning (CCP — Hay ra thi)',
        bullets: [
          '<strong>Pre-pruning (Dừng sớm) & Horizon Effect:</strong> Dừng sớm dựa trên ngưỡng giảm rủi ro có thể bỏ lỡ một phép chia rất tốt ở tầng sâu hơn $\\Rightarrow$ giải quyết bằng <strong>Post-pruning (Hậu cắt tỉa)</strong> từ cây đầy đủ $\\mathcal{T}_0$.',
          '<strong>Thuật toán CCP:</strong> Với tham số phạt $\\alpha \\ge 0$ (chọn qua Cross-validation), tìm cây con $\\mathcal{T} \\subseteq \\mathcal{T}_0$ cực tiểu hóa $\\mathcal{R}_{\\text{reg}}(\\mathcal{T})$. Khi $\\alpha = 0$, giữ nguyên cây đầy đủ $\\mathcal{T}_0$; $\\alpha$ càng lớn thì cây càng bị cắt ngắn.',
          '<strong>Nhược điểm cốt lõi của CART:</strong> (1) Chia song song trục tọa độ (<em>axis-aligned</em>) nên khó khớp ranh giới chéo/tuyến tính; (2) Hàm bậc thang không mượt và <strong>không ngoại suy được</strong>; (3) <strong>Tính không ổn định (phương sai cao)</strong> — đổi 1 điểm dữ liệu có thể đổi hẳn cấu trúc cây.'
        ],
        formulas: [
          {
            label: 'Hàm mục tiêu điều hòa CCP (Slide Tiêu chí dừng & Cắt tỉa 6/8)',
            math: '$$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}) = \\mathcal{R}_{emp}(\\mathcal{T}) + \\alpha |\\mathcal{T}| = \\sum_{m=1}^{|\\mathcal{T}|}\\sum_{i: x^{(i)}\\in Q_m} L\\big(y^{(i)}, c_m\\big) + \\alpha |\\mathcal{T}|$$',
            note: '$|\\mathcal{T}|$: số nút lá của cây $\\mathcal{T}$; $\\alpha \\ge 0$: hệ số phạt độ phức tạp. Cắt tỉa khi $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_{\\text{con}}) \\le \\mathcal{R}_{\\text{reg}}(\\mathcal{T}_{\\text{cha}})$.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay — Cắt tỉa CCP & So sánh Gini vs MCE (Đề mẫu HUCE)',
      body: `
        <p><strong>Bài 1 (CCP):</strong> Cây đầy đủ $\\mathcal{T}_0$ có $|\\mathcal{T}_0| = 6$ lá, rủi ro $\\text{SSE} = 12.5$. Cắt còn cây con $\\mathcal{T}_1$ có $|\\mathcal{T}_1| = 4$ lá, $\\text{SSE} = 15.0$. Với $\\alpha = 1.5$:</p>
        <p>$$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) = 15.0 + 1.5 \\times 4 = 21.0, \\qquad \\mathcal{R}_{\\text{reg}}(\\mathcal{T}_0) = 12.5 + 1.5 \\times 6 = 21.5$$</p>
        <p>Vì $21.0 < 21.5$, cây con $\\mathcal{T}_1$ được ưu tiên chọn!</p>
        <p><strong>Bài 2 (Gini nhị phân):</strong> Một nút có 3 mẫu lớp 1 và 1 mẫu lớp 0 ($\\hat{\\pi}_1 = 0.75, \\hat{\\pi}_0 = 0.25$): $I_G = 1 - (0.75^2 + 0.25^2) = 1 - 0.625 = 0.375$ (hoặc $2 \\cdot 0.75 \\cdot 0.25 = 0.375$).</p>
      `
    },
    traps: [
      'Nhầm $|\\mathcal{T}|$ là tổng số nút của cả cây — <strong>SAI!</strong> Trong CCP, $|\\mathcal{T}|$ là <strong>số nút lá (terminal nodes)</strong>.',
      'Bẫy MCE vs Gini: Hai phép chia có cùng $\\text{MCE} = 0.25$ (VD $(300,100)|(100,300)$ và $(400,200)|(0,200)$), nhưng Gini và Entropy luôn ưu tiên phép chia tạo nút thuần khiết hơn $(0,200)$.',
      'Cho rằng cần chuẩn hóa dữ liệu trước khi huấn luyện CART — SAI: CART bất biến với mọi phép biến đổi đơn điệu của đặc trưng.'
    ],
    formulaRows: [
      { name: 'Độ vẩn đục Gini', math: '$I_G(\\mathcal{N}) = 1 - \\sum_{k=1}^g \\hat{\\pi}_k^2$', note: 'Nhị phân: $2\\hat{\\pi}(1-\\hat{\\pi}) \\in [0, 0.5]$' },
      { name: 'Độ vẩn đục Entropy', math: '$I_E(\\mathcal{N}) = -\\sum_{k=1}^g \\hat{\\pi}_k \\log \\hat{\\pi}_k$', note: 'Tương đương Log-loss đa lớp' },
      { name: 'Số cách chia biến phân loại $m$ mức', math: '$2^{m-1} - 1$ (shortcut: $m - 1$)', note: 'Shortcut tối ưu cho hồi quy L2 & phân loại nhị phân' },
      { name: 'Hàm mục tiêu CCP', math: '$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}) = \\mathcal{R}_{emp}(\\mathcal{T}) + \\alpha |\\mathcal{T}|$', note: '$|\\mathcal{T}|$: số nút lá; chọn $\\alpha$ bằng CV' }
    ]
  },
  {
    id: 7,
    code: 'Ch.7',
    title: 'Rừng ngẫu nhiên (Random Forest)',
    shortTitle: 'Bagging, Random Forest & OOB',
    source: 'Slide Chuong7.pdf (40 trang — I2ML) + TH_Buoi_05',
    summary:
      'Bagging (Bootstrap Aggregation), công thức giảm phương sai ensemble phụ thuộc tương quan $\\rho$, siêu tham số mtry, ước lượng sai số Ngoài túi (OOB), Tầm quan trọng đặc trưng (Permutation FI & Impurity FI) và Độ gần gũi (Proximities).',
    sections: [
      {
        heading: '1. Bagging & Cơ chế giảm phương sai của Random Forest',
        bullets: [
          '<strong>Bagging:</strong> Rút $M$ mẫu bootstrap cỡ $n$ (có hoàn lại), huấn luyện $M$ bộ học đồng nhất kém ổn định (CART không cắt tỉa) rồi lấy trung bình (hồi quy) hoặc biểu quyết đa số / trung bình xác suất (phân loại).',
          '<strong>Random Forest (Breiman, 2001):</strong> Bổ sung cơ chế <strong>chọn ngẫu nhiên <code>mtry</code> đặc trưng tại mỗi nút phân chia</strong> để <em>giảm tương quan $\\rho$</em> giữa các cây (vì nếu có 1 đặc trưng quá mạnh, Bagging thuần túy sẽ tạo ra $M$ cây na ná nhau với $\\rho$ cao).',
          '<strong>Quy tắc chọn <code>mtry</code>:</strong> Phân loại: $\\text{mtry} = \\lfloor \\sqrt{p} \\rfloor$; Hồi quy: $\\text{mtry} = \\lfloor p/3 \\rfloor$.',
          '<strong>RF có bị Overfitting không?</strong> <strong>CÓ</strong> thể bị overfitting (nếu cây quá phức tạp/học nhiễu), nhưng <strong>tăng số cây $M$ (<code>ntrees</code>) không làm tăng overfitting</strong> mà chỉ giảm phương sai về sàn $\\rho\\sigma^2$.'
        ],
        formulas: [
          {
            label: 'Phương sai của Ensemble $M$ cây có phương sai $\\sigma^2$ và tương quan $\\rho$',
            math: '$$\\text{Var}(\\hat{f}) = \\text{Var}\\left(\\frac{1}{M}\\sum_{m=1}^{M} \\hat{b}^{[m]}\\right) = \\rho\\sigma^2 + \\frac{1 - \\rho}{M}\\sigma^2$$',
            note: 'Khi $M \\to \\infty$, $\\text{Var}(\\hat{f}) \\to \\rho\\sigma^2$. Nếu các cây hoàn toàn độc lập ($\\rho = 0$), phương sai giảm tuyến tính $\\frac{\\sigma^2}{M}$.'
          }
        ]
      },
      {
        heading: '2. Ước lượng sai số Ngoài túi (OOB Error)',
        bullets: [
          'Mỗi cây $\\hat{b}^{[m]}$ chỉ thấy các mẫu In-Bag ($\\approx 63.2\\%$); các mẫu còn lại lập thành tập Ngoài túi $\\text{OOB}^{[m]}$ ($\\approx 36.8\\%$).',
          'Để dự đoán OOB cho quan sát $i$, ta <strong>chỉ tổng hợp các cây mà $i$ không nằm trong tập train của cây đó</strong> ($S_{\\text{OOB}}^{(i)}$ cây) $\\Rightarrow$ <strong>không bị thiên lệch lạc quan</strong>, tính miễn phí trong quá trình huấn luyện.',
          'Tương đương holdout $2/3$ – $1/3$ (hoặc 3-fold CV). Lưu ý: khi so sánh RF với các mô hình khác (như SVM/Logistic) vẫn nên dùng chung Cross-Validation để công bằng.'
        ],
        formulas: [
          {
            label: 'Xác suất OOB & Sai số OOB',
            math: '$$P(i \\in \\text{OOB}^{[m]}) = \\left(1 - \\frac{1}{n}\\right)^n \\xrightarrow{n\\to\\infty} \\frac{1}{e} \\approx 0.368, \\qquad \\widehat{\\text{GE}}_{\\text{OOB}} = \\frac{1}{n}\\sum_{i=1}^{n} L\\big(y^{(i)}, \\hat{f}_{\\text{OOB}}^{(i)}\\big)$$',
            note: 'Với $n$ mẫu và $M$ cây, trung bình mỗi mẫu rơi vào tập OOB của khoảng $0.368 \\cdot M$ cây.'
          }
        ]
      },
      {
        heading: '3. Tầm quan trọng đặc trưng (Feature Importance) & Độ gần gũi (Proximities)',
        bullets: [
          '<strong>Permutation Feature Importance (PFI trên OOB):</strong> Hoán vị ngẫu nhiên cột $x_j$ trên dữ liệu OOB (giữ nguyên phân phối biên, phá quan hệ với $y$, <strong>không huấn luyện lại mô hình</strong>): $\\widehat{\\text{FI}}_j = \\widehat{\\text{GE}}_{\\text{OOB}, j} - \\widehat{\\text{GE}}_{\\text{OOB}}$. Đặc trưng càng quan trọng, sai số càng tăng mạnh.',
          '<strong>Impurity-based FI (MDI):</strong> Cộng dồn mức giảm độ vẩn đục / giảm rủi ro tại mọi nút phân chia dùng $x_j$ trên toàn bộ $M$ cây.',
          '<strong>Cảnh báo thiên lệch (Strobl et al., 2007):</strong> <em>Cả PFI và Impurity FI đều có thiên lệch ưu ái đặc trưng có nhiều mức giá trị hơn</em> (biến liên tục hoặc phân loại nhiều hạng mục).',
          '<strong>Độ gần gũi (Proximities):</strong> $\\text{prox}(x^{(i)}, x^{(j)})$ là tỷ lệ số cây mà hai quan sát rơi vào <em>cùng một nút lá</em> (ma trận đối xứng $n \\times n$). Dùng cho: trực quan hóa (MDS), phát hiện ngoại lai, điền khuyết lặp.'
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay — Phương sai Ensemble, mtry & Độ gần gũi',
      body: `
        <p><strong>Bài 1 (Phương sai RF):</strong> $M = 10$ cây có cùng $\\sigma^2 = 4$, tương quan từng cặp $\\rho = 0.2$:</p>
        <p>$$\\text{Var}(\\hat{f}) = 0.2 \\times 4 + \\frac{1 - 0.2}{10} \\times 4 = 0.8 + 0.32 = 1.12$$</p>
        <p><strong>Bài 2 (mtry):</strong> Tập dữ liệu có $p = 16$ đặc trưng: Phân loại dùng $\\text{mtry} = \\lfloor \\sqrt{16} \\rfloor = 4$; Hồi quy dùng $\\text{mtry} = \\lfloor 16/3 \\rfloor = 5$.</p>
        <p><strong>Bài 3 (Proximity):</strong> Nếu $x^{(1)}$ và $x^{(2)}$ rơi vào cùng nút lá ở $4$ trong tổng số $5$ cây $\\Rightarrow \\text{prox}(x^{(1)}, x^{(2)}) = 4/5 = 0.8$.</p>
      `
    },
    traps: [
      'Nghĩ rằng Random Forest <strong>có thể ngoại suy</strong> ngoài miền dữ liệu train — <strong>SAI!</strong> Vì trung bình của các cây hằng từng đoạn vẫn bị chặn bởi $\\min(y_{\\text{train}})$ và $\\max(y_{\\text{train}})$.',
      'Nghĩ rằng tăng số cây <code>ntrees</code> ($M$) lên quá lớn sẽ gây overfitting — <strong>SAI!</strong> Tăng $M$ chỉ làm giảm phương sai tiệm cận $\\rho\\sigma^2$, không gây overfitting.',
      'Nhầm PFI phải huấn luyện lại toàn bộ rừng sau khi xáo trộn cột $x_j$ — <strong>SAI!</strong> PFI chỉ hoán vị trên dữ liệu OOB và đưa qua rừng đã huấn luyện.'
    ],
    formulaRows: [
      { name: 'Phương sai Ensemble $M$ cây', math: '$\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1-\\rho}{M}\\sigma^2$', note: 'Giảm $\\rho$ bằng chọn ngẫu nhiên <code>mtry</code> đặc trưng' },
      { name: 'Quy tắc <code>mtry</code> mặc định', math: 'Phân loại: $\\lfloor\\sqrt{p}\\rfloor$; Hồi quy: $\\lfloor p/3\\rfloor$', note: 'Chọn tại mỗi nút phân chia' },
      { name: 'Xác suất OOB', math: '$P(\\text{OOB}) = (1 - 1/n)^n \\to e^{-1} \\approx 0.368$', note: 'Không bị thiên lệch lạc quan' },
      { name: 'Permutation Feature Importance', math: '$\\widehat{\\text{FI}}_j = \\widehat{\\text{GE}}_{\\text{OOB}, j} - \\widehat{\\text{GE}}_{\\text{OOB}}$', note: 'Không cần huấn luyện lại mô hình' },
      { name: 'Độ gần gũi (Proximity)', math: '$\\text{prox}(x^{(i)}, x^{(j)}) = \\frac{\\text{số cây cùng lá}}{M}$', note: 'Ma trận đối xứng $n \\times n$' }
    ]
  },
  {
    id: 8,
    code: 'Ch.8',
    title: 'Mạng nơ-ron đa tầng (MLP)',
    shortTitle: 'Mạng nơ-ron MLP & Lan truyền',
    source: 'Chuẩn I2ML Neural Networks + Đề mẫu HUCE (Câu 10)',
    summary:
      'Kiến trúc mạng truyền thẳng MLP, ký hiệu ma trận chuẩn HUCE ($z_{in} = W^\\top x + b$), các hàm kích hoạt (ReLU, Sigmoid, Tanh, Identity, Softmax), tính xuôi (Forward pass), đếm số tham số và nguyên lý Lan truyền ngược (Backpropagation).',
    sections: [
      {
        heading: '1. Kiến trúc MLP & Ký hiệu Ma trận chuẩn HUCE (Trọng tâm Câu 10)',
        bullets: [
          '<strong>Cấu trúc truyền thẳng (Feedforward MLP):</strong> Gồm tầng đầu vào ($x \\in \\mathbb{R}^p$), một hoặc nhiều tầng ẩn ($m$ nơ-ron ẩn với hàm kích hoạt phi tuyến $\\sigma$), và tầng đầu ra (hàm kích hoạt đầu ra $\\tau$).',
          '<strong>Quy ước ma trận trọng số $W$ trên đề HUCE (cực kỳ quan trọng!):</strong> Với $p$ đầu vào và $m$ nơ-ron ẩn, ma trận $W \\in \\mathbb{R}^{p \\times m}$ có <strong>cột $j$ là vector trọng số nối tất cả đầu vào tới nơ-ron ẩn thứ $j$</strong>, nên tổng có trọng số viết là $z_{\\text{in}} = W^\\top x + b$.',
          '<strong>Vai trò hàm kích hoạt phi tuyến $\\sigma$:</strong> Nếu mọi tầng đều dùng hàm kích hoạt tuyến tính, chồng nhiều tầng ẩn chỉ thu gọn lại thành <em>một phép biến đổi tuyến tính duy nhất</em> (không học được quan hệ phi tuyến như XOR).'
        ],
        formulas: [
          {
            label: 'Công thức Lan truyền xuôi (Forward Pass — 1 tầng ẩn, chuẩn đề HUCE)',
            math: '$$z_{\\text{in}} = W^\\top x + b, \\qquad z_{\\text{out}} = \\sigma(z_{\\text{in}}), \\qquad f(x) = \\tau\\big(u^\\top z_{\\text{out}} + c\\big)$$',
            note: 'Với $x \\in \\mathbb{R}^p$, $W \\in \\mathbb{R}^{p \\times m}$ (cột $j$ ứng với nơ-ron ẩn $j$), $b \\in \\mathbb{R}^m$, $u \\in \\mathbb{R}^m$ (hoặc ma trận $U \\in \\mathbb{R}^{m \\times g}$ nếu $g$ đầu ra), $c \\in \\mathbb{R}$ (hoặc $\\mathbb{R}^g$).'
          },
          {
            label: 'Tổng số tham số học được (Trọng số + Bias)',
            math: '$$\\text{Số tham số (1 tầng ẩn: } p \\to m \\to g\\text{)} = \\underbrace{(p \\cdot m + m)}_{\\text{tầng ẩn } W, b} + \\underbrace{(m \\cdot g + g)}_{\\text{tầng ra } U, c} = m(p + g + 1) + g$$',
            note: 'Với mạng nhiều tầng $(n_0, n_1, \\dots, n_L)$: tổng số tham số $= \\sum_{\\ell=1}^{L} (n_{\\ell-1} \\cdot n_\\ell + n_\\ell)$.'
          }
        ]
      },
      {
        heading: '2. Các hàm kích hoạt (Activation Functions) & Lựa chọn tầng đầu ra',
        bullets: [
          '<strong>ReLU (phổ biến nhất cho tầng ẩn):</strong> $\\sigma(v) = \\max(0, v)$. Đạo hàm bằng $1$ khi $v > 0$, bằng $0$ khi $v < 0$. Giảm hiện tượng triệt tiêu gradient (<em>vanishing gradient</em>), nhưng có thể gặp "dying ReLU" khi $v \\le 0$.',
          '<strong>Sigmoid (Logistic):</strong> $\\sigma(v) = \\frac{1}{1 + e^{-v}} \\in (0, 1)$, đạo hàm $\\sigma\'(v) = \\sigma(v)(1 - \\sigma(v))$ (cực đại chỉ $0.25$ tại $v=0$ nên dễ gây vanishing gradient ở mạng sâu).',
          '<strong>Tanh:</strong> $\\tanh(v) = \\frac{e^v - e^{-v}}{e^v + e^{-v}} \\in (-1, 1)$, tâm đối xứng tại $0$, đạo hàm $1 - \\tanh^2(v)$.',
          '<strong>Tầng đầu ra $\\tau$ theo bài toán:</strong><br/>– Hồi quy: <strong>Identity</strong> $\\tau(v) = v$ + L2/L1 loss.<br/>– Phân loại nhị phân: <strong>Sigmoid</strong> $\\tau(v) = \\frac{1}{1 + e^{-v}}$ + Binary Cross-Entropy.<br/>– Phân loại đa lớp ($g$ lớp): <strong>Softmax</strong> $\\tau_k(v) = \\frac{e^{v_k}}{\\sum_{j=1}^g e^{v_j}}$ + Multi-class Cross-Entropy.'
        ],
        formulas: [
          {
            label: 'Các hàm kích hoạt chuẩn',
            math: '$$\\text{ReLU}(v) = \\max(0, v), \\qquad \\sigma_{\\text{sig}}(v) = \\frac{1}{1 + e^{-v}}, \\qquad \\text{Softmax}_k(v) = \\frac{e^{v_k}}{\\sum_{j=1}^{g} e^{v_j}}$$',
            note: 'Kiểm tra nhanh: $\\sigma_{\\text{sig}}(0) = 0.5$; tổng các thành phần Softmax luôn bằng $1$.'
          }
        ]
      },
      {
        heading: '3. Lan truyền ngược (Backpropagation) & Tối ưu hóa',
        bullets: [
          '<strong>Nguyên lý:</strong> Áp dụng <strong>quy tắc dây chuyền (chain rule)</strong> truyền sai số từ tầng đầu ra ngược về các tầng ẩn để tính $\\frac{\\partial L}{\\partial W}, \\frac{\\partial L}{\\partial b}$ hiệu quả mà không phải tính lặp lại các đạo hàm trung gian.',
          '<strong>Khác biệt tối ưu so với LM/Logistic:</strong> Hàm rủi ro thực nghiệm của MLP <strong>không lồi (non-convex)</strong>, có nhiều cực tiểu cục bộ và điểm yên ngựa $\\Rightarrow$ dùng SGD / Momentum / Adam, khởi tạo trọng số ngẫu nhiên nhỏ phá vỡ tính đối xứng (không khởi tạo toàn bộ bằng $0$).',
          '<strong>Chống Overfitting cho MLP:</strong> Weight decay (L2 regularization), Early stopping, Dropout.'
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay — Forward Pass MLP với ReLU (Câu 10 Đề mẫu HUCE)',
      body: `
        <p><strong>Đề bài:</strong> Đầu vào $x = (2, -1)^\\top$. Tầng ẩn 2 nơ-ron ReLU với $W = \\begin{pmatrix} 3 & -2 \\\\ 4 & 1 \\end{pmatrix}$ (cột 1 ứng nơ-ron 1, cột 2 ứng nơ-ron 2) và $b = (-5, 1)^\\top$. Tầng ra hồi quy (Identity) với $u = (2, -3)^\\top$, $c = 4$. Tính $f(x)$.</p>
        <p><em>Bước 1 — Tổng có trọng số tầng ẩn $z_{\\text{in}} = W^\\top x + b$:</em></p>
        <p>– Nơ-ron ẩn 1 (lấy <strong>cột 1</strong> của $W$): $z_{1,\\text{in}} = 3(2) + 4(-1) + (-5) = 6 - 4 - 5 = -3$.</p>
        <p>– Nơ-ron ẩn 2 (lấy <strong>cột 2</strong> của $W$): $z_{2,\\text{in}} = (-2)(2) + 1(-1) + 1 = -4 - 1 + 1 = -4$.</p>
        <p><em>Bước 2 — Hàm kích hoạt ReLU:</em> $z_{\\text{out}} = (\\max(0, -3), \\max(0, -4))^\\top = (0, 0)^\\top$.</p>
        <p><em>Bước 3 — Đầu ra hồi quy:</em> $f(x) = u^\\top z_{\\text{out}} + c = 2(0) + (-3)(0) + 4 = 4$.</p>
      `
    },
    traps: [
      '<strong>Bẫy nhân nhầm hàng với cột của $W$!</strong> Khi đề ghi "cột 1 ứng với nơ-ron ẩn 1, cột 2 ứng với nơ-ron ẩn 2" (tức $z_{\\text{in}} = W^\\top x + b$), phải nhân <em>từng cột</em> của $W$ với $x$, KHÔNG lấy từng hàng của $W$!',
      '<strong>Quên cộng hệ số chệch (bias) $b$ hoặc $c$:</strong> Đặc biệt khi ReLU triệt tiêu $z_{\\text{out}} = (0,0)^\\top$, đầu ra vẫn còn $c$ chứ không phải $0$!',
      '<strong>Quên cộng số lượng bias khi đếm tham số MLP:</strong> Một tầng kết nối $n_{\\text{in}} \\to n_{\\text{out}}$ có $n_{\\text{in}} \\cdot n_{\\text{out}} + n_{\\text{out}}$ tham số.'
    ],
    formulaRows: [
      { name: 'Lan truyền xuôi MLP (1 tầng ẩn)', math: '$z_{\\text{in}} = W^\\top x + b$, $z_{\\text{out}} = \\sigma(z_{\\text{in}})$, $f(x) = \\tau(u^\\top z_{\\text{out}} + c)$', note: 'Cột $j$ của $W$ là trọng số vào nơ-ron ẩn $j$' },
      { name: 'Hàm ReLU & Sigmoid', math: '$\\max(0, v)$ và $\\frac{1}{1+e^{-v}}$', note: 'Sigmoid: $\\sigma\'(v) = \\sigma(v)(1-\\sigma(v))$' },
      { name: 'Hàm Softmax (đa lớp)', math: '$\\text{Softmax}_k(v) = \\frac{e^{v_k}}{\\sum_{j=1}^g e^{v_j}}$', note: 'Đầu ra là phân phối xác suất ($\\sum = 1$)' },
      { name: 'Số tham số MLP ($p \\to m \\to g$)', math: '$(p\\cdot m + m) + (m\\cdot g + g)$', note: 'Nhớ tính cả bias $b$ và $c$' }
    ]
  }
];

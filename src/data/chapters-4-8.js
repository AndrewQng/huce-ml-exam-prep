export const CHAPTERS_4_8 = [
  {
    id: 4,
    code: 'Ch.4',
    title: 'Đánh giá mô hình (Model Evaluation)',
    shortTitle: 'Đánh giá, CV, ROC & AUC',
    source: 'Slide Chuong4.pdf (133 trang — I2ML) + TH_Buoi_06',
    summary:
      'Sai số tổng quát hóa (Model GE & Learner GE), độ đo Hồi quy (MSE, RMSE, MAE, MAPE, R², Spearman), Underfitting/Overfitting, Tái lấy mẫu & Sơ đồ chọn CV, độ đo Phân loại (Costs, F1, Brier, Log-loss), đường cong ROC, AUC/Mann-Whitney U, pAUC chuẩn hóa, Multi-class AUC bất đối xứng và đường cong PR.',
    sections: [
      {
        heading: '1. Sai số tổng quát hóa (GE) & Độ đo Hồi quy',
        bullets: [
          '<strong>Model GE vs Learner GE:</strong> Với mô hình cố định $\\hat{f}$: $\\text{GE}(\\hat{f}, L) = \\mathbb{E}[L(y, \\hat{f}(x))]$, ước lượng trên tập test cỡ $m$ không chệch với phương sai $\\frac{1}{m}\\mathbb{V}[L]$. Với thuật toán học $\\mathcal{I}$: $\\text{GE}(\\mathcal{I}, \\lambda, n_{\\text{train}}, \\rho)$ lấy kỳ vọng kép trên cả $\\mathcal{D}_{\\text{train}}$ và $\\mathcal{D}_{\\text{test}}$ ngẫu nhiên.',
          '<strong>Inner loss vs Outer loss:</strong> <em>Inner loss</em> dùng tối ưu khi huấn luyện (khả vi, vd Binomial/Log-loss); <em>Outer loss</em> dùng chấm điểm thực tế (vd 0-1 loss không khả vi, NP-hard).',
          '<strong>Underfitting vs Overfitting (Slide p.46):</strong> $\\text{UF}(\\hat{f}) = \\text{GE}(\\hat{f}) - \\text{GE}(f^*)$ (so với tối ưu Bayes: train cao, test cao); $\\text{OF}(\\hat{f}) = \\text{GE}(\\hat{f}) - \\bar{\\mathcal{R}}_{emp}(\\hat{f})$ (dạng trung bình: train thấp, test cao). Mô hình tuyến tính <em>vẫn có thể bị OF</em> khi số chiều $p$ rất lớn.',
          '<strong>$R^2$ & Bẫy so sánh với MSE (Slide p.17):</strong> $R^2$ tổng quát $= 1 - \\frac{\\text{Loss}_{\\text{phức tạp}}}{\\text{Loss}_{\\text{đơn giản}}}$; trên <strong>tập test $R^2$ có thể âm</strong>. Bẫy: cùng $\\text{MSE} = 0.02$, nửa dữ liệu cho $R^2 = 0.74$ còn toàn bộ dữ liệu cho $R^2 = 0.83$ chỉ vì phương sai $y$ tăng.'
        ],
        formulas: [
          {
            label: 'Các độ đo Hồi quy (MSE, RMSE, MAE, MAPE, R², Spearman)',
            math: '$$\\text{MSE} = \\frac{1}{m}\\sum_{i=1}^{m}(y^{(i)}-\\hat{y}^{(i)})^2, \\quad \\text{MAE} = \\frac{1}{m}\\sum_{i=1}^{m}|y^{(i)}-\\hat{y}^{(i)}|, \\quad \\text{MAPE} = \\frac{1}{m}\\sum_{i=1}^{m}\\left|\\frac{y^{(i)}-\\hat{y}^{(i)}}{y^{(i)}}\\right|$$ $$R^2 = 1 - \\frac{\\sum_{i=1}^{m}(y^{(i)} - \\hat{y}^{(i)})^2}{\\sum_{i=1}^{m}(y^{(i)} - \\bar{y})^2}, \\qquad \\rho_{\\text{Spearman}} = \\frac{\\text{Cov}(\\text{rg}(y), \\text{rg}(\\hat{y}))}{\\sqrt{\\text{Var}(\\text{rg}(y))}\\sqrt{\\text{Var}(\\text{rg}(\\hat{y}))}} \\in [-1, 1]$$',
            note: 'MAPE không dùng được khi có $y^{(i)} = 0$ và rất nhạy khi $|y|$ nhỏ. Spearman $\\rho$ bền vững với outlier và bất biến với phép biến đổi đơn điệu của $\\hat{y}$.'
          }
        ]
      },
      {
        heading: '2. Tái lấy mẫu (Resampling), Sơ đồ Slide 68 & Tuning không Data Leakage',
        bullets: [
          '<strong>Thiên lệch bi quan:</strong> Mọi phương pháp tái lấy mẫu đều huấn luyện trên $n_{\\text{train}} < n$ nên đánh giá hơi bi quan hơn mô hình train trên toàn bộ $\\mathcal{D}$.',
          '<strong>Holdout vs $k$-fold CV vs Subsampling vs Bootstrap:</strong> Holdout (kinh nghiệm $2/3$ train – $1/3$ test) phương sai cao; $k$-fold CV ($k=5,10$; <strong>Stratified</strong> cho lớp lệch); <strong>LOO-CV ($k=n$)</strong> ít chệch nhưng phương sai cao; <strong>Repeated CV</strong> khuyên dùng khi $n < 200$; <strong>Subsampling (Monte Carlo CV)</strong> tối ưu quanh tỷ lệ train $s \\approx 0.8$ (cùng bias như holdout nhưng phương sai nhỏ hơn nhiều, vượt trội Bootstrap vì không tạo điểm lặp); <strong>Bootstrap</strong> có In-Bag $\\to 63.2\\%$, OOB $\\to 36.8\\%$ (biến thể <strong>B632 / B632+</strong> kết hợp thêm train error cho mẫu nhỏ).',
          '<strong>Grouped / Leave-One-Object-Out CV:</strong> Bắt buộc khi nhiều quan sát thuộc cùng 1 đối tượng (bệnh nhân, bệnh viện) để tránh rò rỉ dữ liệu.',
          '<strong>Bẫy không độc lập giữa các fold CV (Bengio & Grandvalet, 2004 — Trang 66–67):</strong> Phương sai thực nghiệm trên $k$ fold ước lượng <em>thấp hơn</em> $\\mathbb{V}[\\widehat{\\text{GE}}]$, <strong>không tồn tại bộ ước lượng không chệch</strong> cho phương sai CV, và chạy t-test chuẩn trên các fold làm phóng đại ý nghĩa thống kê giả tạo.',
          '<strong>Sơ đồ chọn thực tế (Slide 68) & TH Buổi 6:</strong> Có Fast LOO-CV $\\to$ LOO-CV; Mẫu lớn $\\to$ Subsampling / $k$-fold ($k$ nhỏ); Mẫu nhỏ + mô hình đơn giản $\\to$ B632+ / Subsampling / CV; Mẫu nhỏ + phức tạp $\\to$ Subsampling / CV. Luôn đặt tiền xử lý trong <code>Pipeline</code> bên trong <code>GridSearchCV</code> / <code>RandomizedSearchCV</code> và chỉ mở tập Test cuối cùng đúng 1 lần!'
        ]
      },
      {
        heading: '3. Độ đo Phân loại, Chi phí bất đối xứng, Brier & Log-loss',
        bullets: [
          '<strong>Quy ước Ma trận nhầm lẫn trên slide:</strong> Cột = Thực tế ($y$), Hàng = Dự đoán ($\\hat{y}$). $\\text{MCE} = 1 - \\text{ACC}$, $\\text{NPV} = \\frac{TN}{FN + TN}$, $\\text{TNR (Specificity)} = \\frac{TN}{FP + TN}$.',
          '<strong>Điểm $F_1$ & Baseline luôn đoán Dương:</strong> $F_1$ là trung bình hài hòa của PPV và TPR (<em>không phụ thuộc TN</em>). Nếu luôn đoán Âm $\\Rightarrow F_1 = 0$; luôn đoán Dương $\\Rightarrow F_1 = \\frac{2\\cdot PPV}{PPV + 1} = \\frac{2n_+}{n_+ + n}$.',
          '<strong>Brier Score vs Log-loss (Slide p.77–78):</strong> Brier nhị phân $\\rho_{\\text{BS}} = \\frac{1}{m}\\sum(\\hat{\\pi}^{(i)} - y^{(i)})^2$, đa lớp $\\rho_{\\text{BS,MC}} = \\frac{1}{m}\\sum\\sum_k(\\hat{\\pi}_k^{(i)} - o_k^{(i)})^2$ (với $g=2$: $\\rho_{\\text{BS,MC}} = 2\\rho_{\\text{BS}}$). Log-loss đa lớp: $\\rho_{\\text{LL,MC}} = -\\frac{1}{m}\\sum_{i=1}^m\\sum_{k=1}^g o_k^{(i)}\\log\\hat{\\pi}_k^{(i)}$ (phạt cực nặng dự đoán sai tự tin).'
        ],
        formulas: [
          {
            label: 'Độ đo phân loại cốt lõi & Chi phí trung bình (Costs)',
            math: '$$\\text{TPR} = \\frac{\\text{TP}}{\\text{TP}+\\text{FN}}, \\quad \\text{FPR} = \\frac{\\text{FP}}{\\text{FP}+\\text{TN}}, \\quad \\text{PPV} = \\frac{\\text{TP}}{\\text{TP}+\\text{FP}}, \\quad F_1 = \\frac{2\\,\\text{TP}}{2\\,\\text{TP}+\\text{FP}+\\text{FN}}$$ $$\\text{Costs} = \\frac{1}{n}\\sum_{i=1}^{n} C\\big[y^{(i)}, \\hat{y}^{(i)}\\big]$$',
            note: 'Ví dụ ngân hàng slide p.75 ($n=100, TP=70, FP=3, FN=7, TN=20$; $C_{FP}=10000, C_{FN}=100$): $\\text{Costs} = 307\\text{ EUR}$ so với cho vay toàn bộ là $2.300\\text{ EUR}$.'
          }
        ]
      },
      {
        heading: '4. Đường cong ROC, AUC, Mann-Whitney U, pAUC, Multi-class AUC & PR Curve',
        bullets: [
          '<strong>Dựng ROC & Tập Pareto:</strong> Sắp xếp điểm số $\\hat{\\pi}(x)$ <strong>giảm dần</strong>, đi từ $(0,0)$: gặp <code>Pos</code> lên $\\frac{1}{n_+}$, gặp <code>Neg</code> sang phải $\\frac{1}{n_-}$. Ngưỡng $c$ nhỏ (góc trên-phải: chẩn đoán bệnh); $c$ lớn (góc dưới-trái: lọc spam). Nếu dưới đường chéo, đảo nhãn cho $(1-\\text{FPR}, 1-\\text{TPR})$. Các điểm không bị chi phối lập thành <strong>Tập điểm Pareto</strong>.',
          '<strong>Tính bất biến ROC (Slide p.96):</strong> ROC & AUC <strong>bất biến khi tỷ lệ lớp $n_+/n_-$ đổi lúc kiểm thử</strong> (vd tăng lớp Dương từ $50/50$ lên $100/50$ làm MCE đổi từ $0.35 \\to 0.30$ nhưng $\\text{TPR}=0.8, \\text{FPR}=0.5$ giữ nguyên). <em>Lưu ý:</em> đổi tỷ lệ lớp lúc huấn luyện vẫn có thể ảnh hưởng ROC.',
          '<strong>Partial AUC (pAUC) & 2-way pAUC (Slide p.109–114):</strong> Giới hạn diện tích trong vùng quan tâm (vd $\\text{FPR} \\in [0, 0.2]$ hoặc $\\text{TPR} \\in [0.8, 1.0]$; 2-way ràng buộc cả hai). Chuẩn hóa về $[0.5, 1]$ bằng $\\text{pAUC}_{\\text{corrected}}$ (ngẫu nhiên $=0.5$, hoàn hảo $=1.0$).',
          '<strong>Multi-class AUC (Hand & Till, 2001):</strong> Trung bình trên $g(g-1)$ cặp có thứ tự vì trong đa lớp thường <strong>$\\text{AUC}(k \\mid \\ell) \\neq \\text{AUC}(\\ell \\mid k)$</strong>! Chiến lược 1-vs-Rest nhanh hơn ($g$ giá trị) nhưng tạo mất cân bằng lớp nhân tạo (khắc phục bằng trọng số prior — Ferri et al., 2003).',
          '<strong>Đường cong Precision-Recall (PR) & Định lý Davis–Goadrich (2006):</strong> Góc tối ưu ở trên-phải $(1, 1)$; <strong>ưu việt hơn ROC khi $n_- \\gg n_+$</strong>. Một đường cong thống trị hoàn toàn trong không gian ROC <em>khi và chỉ khi</em> nó cũng thống trị trong không gian PR.'
        ],
        formulas: [
          {
            label: 'AUC xếp hạng, Kiểm định Mann-Whitney U & pAUC chuẩn hóa',
            math: '$$\\text{AUC} = P\\big(\\hat{\\pi}(x^+) > \\hat{\\pi}(x^-)\\big) = \\frac{U}{n_+ n_-}, \\qquad U = R_+ - \\frac{n_+(n_+ + 1)}{2}$$ $$\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{\\text{pAUC} - \\text{pAUC}_{\\min}}{\\text{pAUC}_{\\max} - \\text{pAUC}_{\\min}}\\right) \\in [0.5, 1]$$',
            note: '<strong>CẢNH BÁO HƯỚNG THỨ HẠNG:</strong> Tổng thứ hạng $R_+$ trong công thức Mann-Whitney U phải gán theo thứ tự điểm số <strong>TĂNG DẦN</strong> (hạng $1$ = điểm thấp nhất, hạng $n$ = điểm cao nhất)! Nếu gán ngược giảm dần sẽ ra $1 - \\text{AUC}$.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay từ Slide Ch.4 — AUC, Multi-class AUC bất đối xứng & pAUC',
      body: `
        <p><strong>Bài 1 (AUC bằng Mann-Whitney U — Đề mẫu HUCE):</strong> 5 mẫu theo điểm số <strong>tăng dần</strong>: <code>0.20 (Neg, hạng 1)</code>, <code>0.45 (Pos, hạng 2)</code>, <code>0.60 (Pos, hạng 3)</code>, <code>0.75 (Neg, hạng 4)</code>, <code>0.90 (Pos, hạng 5)</code>. Ta có $n_+=3, n_-=2$, $R_+ = 2 + 3 + 5 = 10$.</p>
        <p>$$U = 10 - \\frac{3 \\times 4}{2} = 4 \\implies \\text{AUC} = \\frac{4}{3 \\times 2} = \\frac{4}{6} \\approx 0.6667$$</p>
        <p><strong>Bài 2 (Bất đối xứng Multi-class AUC — Slide p.117–118):</strong> Lớp 1 có $(\\hat{\\pi}_1, \\hat{\\pi}_2, \\hat{\\pi}_3) = (0.7,0.2,0.1)$ và $(0.5,0.3,0.2)$; Lớp 3 có $(0.6,0.1,0.3)$ và $(0.1,0.1,0.8)$.<br/>
        – Tính $\\text{AUC}(3 \\mid 1)$ theo cột $\\hat{\\pi}_3$: Lớp 3 $\\{0.3, 0.8\\}$ thắng cả 4 cặp trước Lớp 1 $\\{0.1, 0.2\\} \\Rightarrow \\text{AUC}(3 \\mid 1) = 4/4 = 1$.<br/>
        – Tính $\\text{AUC}(1 \\mid 3)$ theo cột $\\hat{\\pi}_1$: Lớp 1 $\\{0.7, 0.5\\}$ so với Lớp 3 $\\{0.6, 0.1\\}$ bị đảo cặp $0.5 < 0.6 \\Rightarrow \\text{AUC}(1 \\mid 3) = 3/4 = 0.75 \\neq 1$!</p>
        <p><strong>Bài 3 (pAUC chuẩn hóa — Slide p.111):</strong> Trên vùng $\\text{FPR} \\in [0, 0.2]$, diện tích tối đa $\\text{pAUC}_{\\max} = 0.2$, diện tích đường chéo ngẫu nhiên $\\text{pAUC}_{\\min} = \\frac{1}{2}(0.2)^2 = 0.02$. Nếu mô hình đạt $\\text{pAUC} = 0.11$, ta có $\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{0.11 - 0.02}{0.20 - 0.02}\\right) = 0.75$.</p>
      `
    },
    traps: [
      '<strong>Bẫy thứ hạng Mann-Whitney U:</strong> Dùng hạng giảm dần thay vì <strong>tăng dần</strong> trong $U = R_+ - \\frac{n_+(n_+ + 1)}{2}$ sẽ ra kết quả sai $1 - \\text{AUC}$.',
      'Quên chia cho $n$ khi tính $\\text{Costs}$ trung bình trên mỗi hồ sơ, hoặc nhầm $\\rho_{\\text{BS,MC}} = 2\\,\\rho_{\\text{BS}}$ ở bài toán nhị phân.',
      'Nghĩ rằng trong bài toán đa lớp $\\text{AUC}(k \\mid \\ell) = \\text{AUC}(\\ell \\mid k)$ — SAI! Chỉ đúng với nhị phân $g = 2$.',
      'Dùng ROC thay vì PR Curve khi $n_- \\gg n_+$ (Slide p.123: $n_+ = 110$ với $TP=100, FN=10$ và $n_- = 10.000$): tăng FP từ $10$ lên $100$ chỉ đổi FPR từ $0.001$ lên $0.01$ nhưng làm Precision tụt từ $10/11 \\approx 91\\%$ xuống $50\\%$.'
    ],
    formulaRows: [
      { name: 'MSE / RMSE / MAE / MAPE', math: '$\\frac{1}{m}\\sum(y-\\hat{y})^2$, $\\sqrt{\\text{MSE}}$, $\\frac{1}{m}\\sum|y-\\hat{y}|$, $\\frac{1}{m}\\sum|\\frac{y-\\hat{y}}{y}|$', note: 'MAPE lỗi khi $y=0$; Spearman $\\rho$ bền vững & bất biến đơn điệu' },
      { name: 'Hệ số xác định $R^2$', math: '$1 - \\frac{\\sum(y-\\hat{y})^2}{\\sum(y-\\bar{y})^2}$', note: 'Có thể âm trên tập kiểm thử' },
      { name: 'TPR, FPR, PPV, NPV, F1', math: '$\\frac{TP}{TP+FN}$, $\\frac{FP}{FP+TN}$, $\\frac{TP}{TP+FP}$, $\\frac{TN}{FN+TN}$, $\\frac{2\\cdot TP}{2TP+FP+FN}$', note: 'Luôn đoán Dương: $F_1 = \\frac{2n_+}{n_+ + n}$' },
      { name: 'Chi phí trung bình (Costs)', math: '$\\text{Costs} = \\frac{1}{n}\\sum_{i=1}^n C[y^{(i)}, \\hat{y}^{(i)}]$', note: 'Chi phí trung bình trên 1 quan sát' },
      { name: 'Brier Score & Log-loss đa lớp', math: '$\\frac{1}{m}\\sum\\sum_k(\\hat{\\pi}_k-o_k)^2$; $-\\frac{1}{m}\\sum\\sum_k o_k\\log\\hat{\\pi}_k$', note: 'Với $g=2$: $\\rho_{BS,MC} = 2\\rho_{BS}$' },
      { name: 'AUC & Mann-Whitney U', math: '$\\text{AUC} = \\frac{U}{n_+ n_-},\\; U = R_+ - \\frac{n_+(n_+ + 1)}{2}$', note: '$R_+$ tính theo thứ hạng <strong>tăng dần</strong>' },
      { name: 'pAUC chuẩn hóa $[0.5, 1]$', math: '$\\frac{1}{2}\\left(1 + \\frac{\\text{pAUC} - \\text{pAUC}_{\\min}}{\\text{pAUC}_{\\max} - \\text{pAUC}_{\\min}}\\right)$', note: 'Trên $\\text{FPR} \\in [0, e]$: $\\text{pAUC}_{\\min}=\\frac{e^2}{2}, \\text{pAUC}_{\\max}=e$' },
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
      'Bộ phân loại lười biếng (lazy learner) phi tham số, $k$-lân cận $N_k(x)$, khoảng cách Minkowski (Manhattan, Euclid, Euclid trọng số), dự đoán hồi quy & phân loại, chuẩn hóa thang đo và khoảng cách Gower xử lý dữ liệu hỗn hợp & khuyết thiếu NA.',
    sections: [
      {
        heading: '1. Nguyên lý k-NN, Tập lân cận & Thước đo Minkowski',
        bullets: [
          '<strong>Lazy learner & Non-parametric:</strong> Không có pha huấn luyện thực sự mà chỉ lưu toàn bộ $\\mathcal{D}_{\\text{train}}$ (không nén thông tin); số "tham số" tăng theo $n$.',
          '<strong>Tập $k$-lân cận (Slide p.2):</strong> $N_k(x) = \\{x^{(i)} \\in \\mathcal{D}_{\\text{train}} \\mid d(x^{(i)}, x) \\le d(x^{(k)}, x)\\}$, với $x^{(k)}$ là láng giềng gần thứ $k$.',
          '<strong>Ảnh hưởng của siêu tham số $k$:</strong> $k$ nhỏ ($k=1$) $\\Rightarrow$ train error $= 0$, ranh giới gấp khúc (<em>wiggly</em>), phương sai cao (<strong>overfitting</strong>); $k$ lớn $\\Rightarrow$ ranh giới mượt hơn, bias cao hơn (<strong>underfitting</strong>).',
          '<strong>Chuẩn hóa & Trọng số (Slide p.8):</strong> Bắt buộc chuẩn hóa vì đặc trưng có biên độ lớn sẽ chi phối khoảng cách. Có thể gán trọng số thủ công $w_j$ theo tri thức chuyên môn cho khoảng cách Euclid (việc học $w_j$ từ dữ liệu bằng tuning trong k-NN rất bất tiện; Gaussian Processes xử lý tốt hơn).',
          '<strong>Điểm yếu chí tử:</strong> Độ chính xác sụt giảm nghiêm trọng khi có <em>đặc trưng nhiễu / không liên quan</em>.'
        ],
        formulas: [
          {
            label: 'Khoảng cách Minkowski & Euclid có trọng số',
            math: '$$\\|x - \\tilde{x}\\|_q = \\left(\\sum_{j=1}^{p} |x_j - \\tilde{x}_j|^q\\right)^{1/q}, \\qquad d_{\\text{Euclid}}^{\\text{weighted}}(x, \\tilde{x}) = \\sqrt{\\sum_{j=1}^{p} w_j (x_j - \\tilde{x}_j)^2}$$',
            note: 'Ví dụ slide p.3 với $x=(5,4), \\tilde{x}=(1,1)$: Manhattan ($q=1$) $= |5-1|+|4-1| = 7$; Euclid ($q=2$) $= \\sqrt{4^2 + 3^2} = 5$.'
          },
          {
            label: 'Dự đoán Hồi quy & Phân loại từ $N_k(x)$',
            math: '$$\\hat{f}(x) = \\frac{1}{k}\\sum_{i: x^{(i)} \\in N_k(x)} y^{(i)}, \\qquad \\hat{\\pi}_\\ell(x) = \\frac{1}{k}\\sum_{i: x^{(i)} \\in N_k(x)} \\mathbb{I}(y^{(i)} = \\ell)$$',
            note: 'Hồi quy trọng số khoảng cách ($w^{(i)} = 1/d(x^{(i)}, x)$): $\\hat{f}(x) = \\frac{\\sum w^{(i)} y^{(i)}}{\\sum w^{(i)}}$. Ví dụ Iris ($k=3$, 1 versicolor, 2 virginica): $\\hat{\\pi} = (0, 1/3, 2/3) \\Rightarrow$ chọn virginica.'
          }
        ]
      },
      {
        heading: '2. Khoảng cách Gower cho dữ liệu hỗn hợp & Khuyết thiếu NA (Hay ra thi)',
        bullets: [
          'Xử lý đồng thời biến số, biến phân loại (định danh), thang đo khác nhau và <strong>giá trị khuyết thiếu (<code>NA</code>)</strong>.',
          '<strong>Trọng số hợp lệ $\\delta_{x_j, \\tilde{x}_j} \\in \\{0, 1\\}$:</strong> bằng <strong>$0$</strong> nếu đặc trưng $j$ bị <code>NA</code> ở <em>ít nhất một</em> trong hai quan sát, <strong>HOẶC</strong> là <em>biến nhị phân bất đối xứng</em> (mà giá trị <code>1</code> quan trọng hơn <code>0</code>) và cả hai quan sát đều bằng $0$; ngược lại bằng <strong>$1$</strong>.',
          '<strong>Khoảng cách đơn biến $d_{\\text{gower}}(x_j, \\tilde{x}_j) \\in [0, 1]$:</strong><br/>– Biến định danh: $0$ nếu $x_j = \\tilde{x}_j$, ngược lại bằng $1$.<br/>– Biến số (nguyên/thực): $\\frac{|x_j - \\tilde{x}_j|}{\\text{range}_j}$, với $\\text{range}_j = \\max(x_j) - \\min(x_j)$ tính trên <strong>toàn bộ tập dữ liệu</strong>.'
        ],
        formulas: [
          {
            label: 'Công thức Khoảng cách Gower (Slide 8–9/9)',
            math: '$$d_{\\text{gower}}(x, \\tilde{x}) = \\frac{\\sum_{j=1}^{p} \\delta_{x_j, \\tilde{x}_j} \\cdot d_{\\text{gower}}(x_j, \\tilde{x}_j)}{\\sum_{j=1}^{p} \\delta_{x_j, \\tilde{x}_j}} \\in [0, 1]$$',
            note: 'Cực kỳ chú ý mẫu số: chỉ cộng $\\delta_j$ của những đặc trưng hợp lệ (không luôn chia cho $p$!).'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay gốc từ Slide Ch.5 (Trang 10) — Bảng Gower có NA',
      body: `
        <p><strong>Bảng dữ liệu Slide p.10:</strong> $x^{(1)} = (m, 2340)$, $x^{(2)} = (w, 2100)$, $x^{(3)} = (\\text{NA}, 2680)$. Miền biến thiên Lương trên cả 3 quan sát: $\\text{range} = 2680 - 2100 = 580$.</p>
        <p>1. $d_{\\text{gower}}(x^{(1)}, x^{(2)}) = \\frac{1\\cdot 1 + 1 \\cdot \\frac{|2340 - 2100|}{580}}{1 + 1} = \\frac{1 + 240/580}{2} \\approx \\frac{1 + 0.4138}{2} \\approx 0.7069$ (slide ghi $0.707$).</p>
        <p>2. $d_{\\text{gower}}(x^{(1)}, x^{(3)}) = \\frac{0\\cdot 1 + 1 \\cdot \\frac{|2340 - 2680|}{580}}{0 + 1} = \\frac{340}{580} \\approx 0.5862$ (slide ghi $0.586$).</p>
        <p>3. $d_{\\text{gower}}(x^{(2)}, x^{(3)}) = \\frac{0\\cdot 1 + 1 \\cdot \\frac{|2100 - 2680|}{580}}{0 + 1} = \\frac{580}{580} = 1$.</p>
      `
    },
    traps: [
      '<strong>Bẫy mẫu số Gower:</strong> Khi có 1 đặc trưng bị <code>NA</code> trong tổng số $p=2$ đặc trưng, mẫu số $\\sum \\delta_j = 0 + 1 = 1$, KHÔNG chia cho $2$!',
      '<strong>Bẫy tính $\\text{range}_j$:</strong> Phải lấy $\\max - \\min$ trên <em>toàn bộ bảng dữ liệu</em>, không chỉ 2 quan sát đang so sánh!',
      '<strong>Bẫy Data Leakage khi chuẩn hóa:</strong> Dùng <code>scaler.fit_transform(X_train)</code> và chỉ <code>scaler.transform(X_test)</code>.'
    ],
    formulaRows: [
      { name: 'Khoảng cách Manhattan ($L_1$)', math: '$\\sum_{j=1}^p |x_j - \\tilde{x}_j|$', note: 'Minkowski với $q = 1$' },
      { name: 'Khoảng cách Euclid ($L_2$)', math: '$\\sqrt{\\sum_{j=1}^p (x_j - \\tilde{x}_j)^2}$', note: 'Có trọng số: $\\sqrt{\\sum w_j(x_j-\\tilde{x}_j)^2}$' },
      { name: 'Dự đoán k-NN Hồi quy', math: '$\\hat{f}(x) = \\frac{1}{k}\\sum_{x^{(i)} \\in N_k(x)} y^{(i)}$', note: 'Có trọng số: $w^{(i)} = 1/d(x^{(i)}, x)$' },
      { name: 'Khoảng cách Gower', math: '$d_{\\text{gower}} = \\frac{\\sum \\delta_j d_j}{\\sum \\delta_j}$', note: '$\\delta_j = 0$ nếu có NA hoặc nhị phân bất đối xứng cùng $0$' }
    ]
  },
  {
    id: 6,
    code: 'Ch.6',
    title: 'Cây quyết định (CART)',
    shortTitle: 'Cây quyết định, Gini & CCP',
    source: 'Slide Chuong6.pdf (69 trang — I2ML) + TH_Buoi_05',
    summary:
      'Phân hoạch không gian hình chữ nhật song song trục, phát triển cây đệ quy tham lam (ERM), tiêu chí phân chia Hồi quy (SSE) & Phân loại (Gini/Brier, Entropy/Log-loss, bẫy MCE), lối tắt biến phân loại, Surrogate Splits, 5 tiêu chí dừng và Hậu cắt tỉa Cost-Complexity Pruning (CCP).',
    sections: [
      {
        heading: '1. Cấu trúc CART & Tiêu chí phân chia (ERM)',
        bullets: [
          '<strong>Mô hình cộng tính trên $M$ vùng chữ nhật $Q_m$:</strong> $f(x) = \\sum_{m=1}^{M} c_m \\mathbb{I}(x \\in Q_m)$. Ngưỡng phân chia đặt tại <em>trung điểm</em> giữa hai quan sát kề nhau để tạo lề lớn.',
          '<strong>Hồi quy (L2 / SSE):</strong> Hằng số tối ưu $c_{\\mathcal{N}} = \\bar{y}_{\\mathcal{N}}$; rủi ro $\\mathcal{R}(\\mathcal{N}) = \\sum_{(x,y)\\in\\mathcal{N}} (y - c_{\\mathcal{N}})^2$. Ví dụ slide p.23: Split 1 ($23.4 + 72.4 = 95.8$) thắng Split 2 ($78.1 + 46.1 = 124.2$).',
          '<strong>Phân loại (Gini vs Entropy vs MCE):</strong> Cả Brier đa lớp (tương đương <strong>Gini</strong>) và Log-loss đa lớp (tương đương <strong>Entropy</strong>) đều có dự đoán tối ưu là vector tỷ lệ lớp $\\hat{\\pi}_k^{(\\mathcal{N})}$. <strong>MCE ít được dùng</strong> không phải vì khó tính, mà vì không nhạy với việc tạo nút thuần khiết.'
        ],
        formulas: [
          {
            label: 'Rủi ro phép chia & Độ vẩn đục (Gini / Entropy)',
            math: '$$\\mathcal{R}(\\mathcal{N}, j, t) = \\mathcal{R}(\\mathcal{N}_1) + \\mathcal{R}(\\mathcal{N}_2), \\qquad \\bar{\\mathcal{R}}(\\mathcal{N}, j, t) = \\frac{|\\mathcal{N}_1|}{|\\mathcal{N}|}I(\\mathcal{N}_1) + \\frac{|\\mathcal{N}_2|}{|\\mathcal{N}|}I(\\mathcal{N}_2)$$',
            note: '<strong>Gini:</strong> $I_G(\\mathcal{N}) = \\sum_{k=1}^g \\hat{\\pi}_k(1 - \\hat{\\pi}_k) = 1 - \\sum_{k=1}^g \\hat{\\pi}_k^2$. <strong>Entropy:</strong> $I_E(\\mathcal{N}) = -\\sum_{k=1}^g \\hat{\\pi}_k \\log \\hat{\\pi}_k$ (TH5 dùng $\\log_2$).'
          }
        ]
      },
      {
        heading: '2. Khía cạnh tính toán, Khuyết thiếu & Surrogate Splits',
        bullets: [
          '<strong>Bất biến với biến đổi đơn điệu (Slide p.37):</strong> $x=(1,2,7,10,20), y=(1,1,0.5,9,11)$ chia tại $x < 8.5$ (hai lá $0.83$ và $10$); sau khi lấy $\\ln(x) = (0, 0.7, 1.9, 2.3, 3.0)$, ngưỡng đổi thành $\\ln(x) < 2.1$ nhưng cấu trúc cây và hai lá giữ nguyên hệt $0.83$ và $10$.',
          '<strong>Biến phân loại $m$ mức giá trị (Slide p.40–43):</strong> Có $2^{m-1} - 1$ cách phân hoạch nhị phân. <strong>Lối tắt sắp xếp ($m - 1$ ngưỡng)</strong> được chứng minh tối ưu <em>chỉ cho hồi quy L2 và phân loại nhị phân</em>; bài toán đa lớp hiện chỉ có heuristics.',
          '<strong>Khuyết thiếu & Surrogate Splits (Slide p.45–47):</strong> Khi đánh giá split chỉ trên mẫu không khuyết có thể gây <em>thiên lệch ưu tiên đặc trưng nhiều NA</em>. <strong>Surrogate splits</strong> khớp sẵn cây cụt độ sâu 1 (<em>decision stump</em>) từ các đặc trưng còn lại để dự đoán lại điều kiện chia chính khi gặp NA lúc dự đoán.'
        ]
      },
      {
        heading: '3. 5 Tiêu chí dừng, Hiệu ứng chân trời, CCP & Ưu/Nhược điểm',
        bullets: [
          '<strong>5 tiêu chí dừng (Pre-pruning — Slide p.51):</strong> (1) Đạt số lá tối đa; (2) Nút có quá ít mẫu (<code>min_samples_split</code>); (3) Nút con tạo ra quá ít mẫu (<code>min_samples_leaf</code>); (4) Mức giảm rủi ro nhỏ hơn ngưỡng tối thiểu; (5) Nút đã thuần khiết hoặc mọi mẫu có $x$ giống hệt nhau.',
          '<strong>Hiệu ứng chân trời (Horizon effect) & Hậu cắt tỉa CCP:</strong> Dừng sớm bỏ lỡ phép chia tốt ở tầng sâu hơn $\\Rightarrow$ nuôi cây đầy đủ $\\mathcal{T}_0$ rồi cắt ngược lùi tham lam (<em>greedy backward search</em>) với hệ số phạt $\\alpha$ chọn bằng CV. (Các phương pháp hậu cắt tỉa khác: REP, PEP).',
          '<strong>Nhược điểm cốt lõi của CART:</strong> (1) Chia song song trục tọa độ (<em>axis-aligned</em>) nên khó khớp ranh giới chéo; (2) Hàm bậc thang không mượt và <strong>không ngoại suy được</strong>; (3) <strong>Tính không ổn định (phương sai cao)</strong> — ví dụ Wisconsin Breast Cancer ($n=699, p=9$, Slide p.66): xóa <strong>đúng 1 mẫu</strong> làm <strong>17 mẫu</strong> bị đảo nhãn dự đoán! (Cây khác: AID, CHAID, C4.5 đa nhánh, Unbiased Recursive Partitioning).'
        ],
        formulas: [
          {
            label: 'Hàm mục tiêu điều hòa CCP (Slide Tiêu chí dừng & Cắt tỉa 6/8)',
            math: '$$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}) = \\mathcal{R}_{emp}(\\mathcal{T}) + \\alpha |\\mathcal{T}| = \\sum_{m=1}^{|\\mathcal{T}|}\\sum_{i: x^{(i)}\\in Q_m} L\\big(y^{(i)}, c_m\\big) + \\alpha |\\mathcal{T}|$$',
            note: '$|\\mathcal{T}|$: số nút lá; $\\alpha = 0 \\Rightarrow$ giữ nguyên cây đầy đủ $\\mathcal{T}_0$; $\\alpha$ càng lớn cây càng ngắn.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay từ Slide Ch.6 — Bẫy MCE vs Gini/Entropy (Trang 35) & CCP',
      body: `
        <p><strong>Bài 1 (Bẫy MCE vs Gini — Slide p.35, nút cha 800 mẫu):</strong><br/>
        – <em>Split 1:</em> $\\mathcal{N}_1 = (300, 100)$, $\\mathcal{N}_2 = (100, 300) \\Rightarrow \\text{MCE} = \\frac{200}{800} = 0.25$; $\\bar{I}_G = 0.5 \\cdot 2(0.75)(0.25) + 0.5 \\cdot 2(0.25)(0.75) = 0.375$.<br/>
        – <em>Split 2:</em> $\\mathcal{N}_1 = (400, 200)$ ($\\frac{2}{3}, \\frac{1}{3}$), $\\mathcal{N}_2 = (0, 200)$ (thuần khiết!) $\\Rightarrow$ vẫn $\\text{MCE} = \\frac{200}{800} = 0.25$ (hòa nhau về MCE!), nhưng $\\bar{I}_G = \\frac{600}{800} \\cdot 2\\left(\\frac{2}{3}\\right)\\left(\\frac{1}{3}\\right) + \\frac{200}{800} \\cdot 0 = \\frac{3}{4} \\cdot \\frac{4}{9} = \\frac{1}{3} \\approx 0.3333 < 0.375$ $\\Rightarrow$ Gini (và Entropy: $0.4774 < 0.5623$) chọn ngay Split 2!</p>
        <p><strong>Bài 2 (CCP — Đề mẫu HUCE):</strong> Cây $\\mathcal{T}_0$ ($6$ lá, SSE $=12.5$) vs $\\mathcal{T}_1$ ($4$ lá, SSE $=15.0$) với $\\alpha = 1.5$: $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) = 15.0 + 1.5\\times 4 = 21.0 < \\mathcal{R}_{\\text{reg}}(\\mathcal{T}_0) = 21.5 \\Rightarrow$ chọn $\\mathcal{T}_1$.</p>
      `
    },
    traps: [
      'Nhầm $|\\mathcal{T}|$ là tổng số nút của cả cây — <strong>SAI!</strong> Trong CCP, $|\\mathcal{T}|$ là <strong>số nút lá (terminal nodes)</strong>.',
      'Cho rằng lối tắt sắp xếp $m-1$ phép chia cho biến phân loại tối ưu cho cả phân loại đa lớp — <strong>SAI!</strong> Chỉ được chứng minh tối ưu cho hồi quy L2 và phân loại nhị phân.',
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
      'Ensemble đồng nhất (Bagging), 2 công thức tổng hợp xác suất, chứng minh công thức giảm phương sai $\\rho\\sigma^2 + \\frac{1-\\rho}{M}\\sigma^2$, siêu tham số mtry/ntrees/min.node.size, ước lượng sai số Ngoài túi (OOB), Feature Importance (PFI & MDI) và Độ gần gũi (Proximities & Điền khuyết lặp 3 bước).',
    sections: [
      {
        heading: '1. Bagging & Chứng minh giảm phương sai của Random Forest',
        bullets: [
          '<strong>Ensemble đồng nhất (Homogeneous):</strong> Bagging kết hợp $M$ bộ học cùng họ có phương sai cao (CART không cắt tỉa) huấn luyện trên $M$ mẫu bootstrap $\\mathcal{D}^{[m]}$. Hồi quy: $\\hat{f}(x) = \\frac{1}{M}\\sum_{m=1}^M \\hat{f}^{[m]}(x)$. Phân loại có <strong>2 cách tính xác suất</strong> (Slide p.5): trung bình xác suất $\\frac{1}{M}\\sum \\hat{\\pi}_k^{[m]}(x)$ hoặc tần suất biểu quyết $\\frac{1}{M}\\sum \\mathbb{I}(\\hat{h}^{[m]}(x) = k)$.',
          '<strong>Random Forest (Breiman, 2001):</strong> Tại mỗi nút chia chỉ rút ngẫu nhiên <code>mtry</code> $\\le p$ đặc trưng để <strong>giảm tương quan $\\rho$</strong> giữa các cây. Quy tắc mặc định: Phân loại $\\lfloor \\sqrt{p} \\rfloor$, Hồi quy $\\lfloor p/3 \\rfloor$. <em>Cảnh báo:</em> giảm <code>mtry</code> quá nhỏ làm từng cây quá yếu/ngẫu nhiên (tăng bias).',
          '<strong>Siêu tham số khác (Slide p.14–15):</strong> <code>ntrees</code> ($M$, mặc định $100$ hoặc $500$), <code>min.node.size</code> (mặc định $5$ trong <code>ranger</code>), <code>maxDepth</code> ($\\infty$). RF <strong>có thể bị overfitting</strong> nếu cây học nhiễu, nhưng <strong>tăng $M$ không làm tăng overfitting</strong>.'
        ],
        formulas: [
          {
            label: 'Chứng minh phương sai Ensemble $M$ cây (Slide p.11)',
            math: '$$\\text{Var}\\left(\\frac{1}{M}\\sum_{m=1}^{M} \\hat{b}^{[m]}\\right) = \\frac{1}{M^2}\\left(M\\sigma^2 + 2\\cdot\\frac{M(M-1)}{2}\\rho\\sigma^2\\right) = \\rho\\sigma^2 + \\frac{1 - \\rho}{M}\\sigma^2$$',
            note: 'Là tổ hợp lồi giữa giảm tuyến tính $\\frac{\\sigma^2}{M}$ và không giảm $\\sigma^2$, điều khiển bởi $\\rho$. Khi $M \\to \\infty$, phương sai hội tụ về sàn $\\rho\\sigma^2$.'
          }
        ]
      },
      {
        heading: '2. Ước lượng sai số Ngoài túi (OOB Error)',
        bullets: [
          'Mỗi cây $\\hat{b}^{[m]}$ có tập Trong túi $\\text{IB}^{[m]}$ ($\\approx 63.2\\%$) và Ngoài túi $\\text{OOB}^{[m]}$ ($\\approx 36.8\\%$). Số cây mà quan sát $i$ thuộc OOB là $S_{\\text{OOB}}^{(i)} = \\sum_{m=1}^M \\mathbb{I}(i \\in \\text{OOB}^{[m]})$.',
          'Dự đoán OOB cho $x^{(i)}$ chỉ lấy trung bình trên các cây có $i \\in \\text{OOB}^{[m]}$ $\\Rightarrow$ <strong>không bị thiên lệch lạc quan</strong>, tính miễn phí cho mọi cỡ rừng $\\le M$ (tương đương 3-fold CV / holdout $2/3$–$1/3$). Khi so sánh RF với mô hình khác vẫn cần dùng chung CV.'
        ],
        formulas: [
          {
            label: 'Dự đoán OOB & Sai số OOB (Slide p.23–26)',
            math: '$$P(i \\in \\text{OOB}^{[m]}) = \\left(1 - \\frac{1}{n}\\right)^n \\to e^{-1} \\approx 0.368, \\qquad \\hat{f}_{\\text{OOB}}^{(i)} = \\frac{1}{S_{\\text{OOB}}^{(i)}}\\sum_{m=1}^{M} \\mathbb{I}(i \\in \\text{OOB}^{[m]})\\hat{f}^{[m]}(x^{(i)})$$',
            note: 'Sai số OOB tổng thể: $\\widehat{\\text{GE}}_{\\text{OOB}} = \\frac{1}{n}\\sum_{i=1}^n L(y^{(i)}, \\hat{f}_{\\text{OOB}}^{(i)})$.'
          }
        ]
      },
      {
        heading: '3. Feature Importance (PFI / MDI) & Độ gần gũi (Proximities)',
        bullets: [
          '<strong>Permutation FI (PFI trên OOB):</strong> Hoán vị cột $x_j$ trên dữ liệu OOB (giữ nguyên phân phối biên, phá quan hệ $x_j$–$y$, <strong>không huấn luyện lại rừng</strong>): $\\widehat{\\text{FI}}_j = \\widehat{\\text{GE}}_{\\text{OOB}, j} - \\widehat{\\text{GE}}_{\\text{OOB}}$.',
          '<strong>Impurity FI (MDI):</strong> Cộng dồn mức giảm rủi ro / độ vẩn đục tại mọi nút phân chia dùng $x_j$ trên cả $M$ cây. <em>Cảnh báo (Strobl et al., 2007):</em> <strong>Cả PFI và MDI đều thiên vị đặc trưng có nhiều mức giá trị hơn</strong>.',
          '<strong>Độ gần gũi (Proximities — Slide p.34–40):</strong> $\\text{prox}(x^{(i)}, x^{(j)})$ là tỷ lệ số cây mà hai quan sát rơi vào cùng một nút lá (ma trận đối xứng $n \\times n$). 3 ứng dụng: (1) Trực quan hóa bằng <strong>MDS</strong>, (2) Phát hiện outlier / nhãn sai, (3) <strong>Điền khuyết dữ liệu lặp 3 bước</strong>: (B1) Điền tạm NA bằng trung vị $\\to$ (B2) Huấn luyện RF & tính ma trận độ gần gũi $\\to$ (B3) Thay NA ở $x^{(i)}$ bằng trung bình có trọng số theo độ gần gũi của các giá trị không khuyết $\\to$ lặp lại B2–B3.'
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay — Phương sai RF, Dự đoán OOB & Độ gần gũi',
      body: `
        <p><strong>Bài 1 (Phương sai RF):</strong> $M = 10$ cây, $\\sigma^2 = 4$, tương quan $\\rho = 0.2$: $\\text{Var}(\\hat{f}) = 0.2 \\times 4 + \\frac{0.8}{10} \\times 4 = 0.8 + 0.32 = 1.12$.</p>
        <p><strong>Bài 2 (Dự đoán OOB cho quan sát $i$):</strong> Rừng có $M = 5$ cây với dự đoán trên $x^{(i)}$ là $(10, 12, 14, 11, 15)$, trong đó $x^{(i)}$ nằm trong tập <strong>OOB</strong> của các cây số $2, 3, 5$ (còn cây $1, 4$ là In-Bag). Ta chỉ lấy trung bình trên $S_{\\text{OOB}}^{(i)} = 3$ cây ngoài túi:</p>
        <p>$$\\hat{f}_{\\text{OOB}}^{(i)} = \\frac{12 + 14 + 15}{3} = \\frac{41}{3} \\approx 13.6667$$</p>
        <p><strong>Bài 3 (Proximity — Slide p.35):</strong> Cùng rơi vào 1 lá ở $2$ trên $3$ cây $\\Rightarrow \\text{prox}(x^{(1)}, x^{(2)}) = 2/3 \\approx 0.6667$.</p>
      `
    },
    traps: [
      'Nghĩ rằng Random Forest <strong>có thể ngoại suy</strong> ngoài miền dữ liệu train — <strong>SAI!</strong> Trung bình của các cây hằng từng đoạn vẫn bị chặn trong $[\\min y_{\\text{train}}, \\max y_{\\text{train}}]$.',
      'Nghĩ rằng tăng số cây <code>ntrees</code> ($M$) lên quá lớn sẽ gây overfitting — <strong>SAI!</strong> Tăng $M$ chỉ làm giảm phương sai tiệm cận $\\rho\\sigma^2$, không gây overfitting.',
      'Tính nhầm cả các cây In-Bag khi tính dự đoán OOB $\\hat{f}_{\\text{OOB}}^{(i)}$ — phải bỏ toàn bộ cây mà $i$ nằm trong tập huấn luyện!',
      'Nhầm PFI phải huấn luyện lại toàn bộ rừng sau khi xáo trộn cột $x_j$ — <strong>SAI!</strong> PFI chỉ hoán vị trên dữ liệu OOB và đưa qua rừng đã huấn luyện.'
    ],
    formulaRows: [
      { name: 'Phương sai Ensemble $M$ cây', math: '$\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1-\\rho}{M}\\sigma^2$', note: 'Giảm $\\rho$ bằng chọn ngẫu nhiên <code>mtry</code> đặc trưng' },
      { name: 'Quy tắc <code>mtry</code> mặc định', math: 'Phân loại: $\\lfloor\\sqrt{p}\\rfloor$; Hồi quy: $\\lfloor p/3\\rfloor$', note: 'Chọn tại mỗi nút phân chia' },
      { name: 'Dự đoán & Xác suất OOB', math: '$\\hat{f}_{\\text{OOB}}^{(i)} = \\frac{1}{S_{\\text{OOB}}^{(i)}}\\sum_{i\\in\\text{OOB}^{[m]}}\\hat{f}^{[m]}(x^{(i)})$', note: '$P(\\text{OOB}) = (1-1/n)^n \\to e^{-1} \\approx 0.368$' },
      { name: 'Permutation Feature Importance', math: '$\\widehat{\\text{FI}}_j = \\widehat{\\text{GE}}_{\\text{OOB}, j} - \\widehat{\\text{GE}}_{\\text{OOB}}$', note: 'Không cần huấn luyện lại mô hình' },
      { name: 'Độ gần gũi (Proximity)', math: '$\\text{prox}(x^{(i)}, x^{(j)}) = \\frac{\\text{số cây cùng lá}}{M}$', note: 'Ma trận đối xứng $n \\times n$ (MDS, Outlier, Imputation)' }
    ]
  },
  {
    id: 8,
    code: 'Ch.8',
    title: 'Mạng nơ-ron đa tầng (MLP)',
    shortTitle: 'Mạng nơ-ron MLP & Lan truyền',
    source: 'Chuẩn I2ML Neural Networks + Đề mẫu HUCE (Câu 10)',
    summary:
      'Kiến trúc mạng truyền thẳng MLP, ký hiệu ma trận chuẩn HUCE ($z_{in} = W^\\top x + b$), các hàm kích hoạt (ReLU, Sigmoid, Tanh, Identity, Softmax), tính xuôi (Forward pass), đếm số tham số và nguyên lý Lan truyền ngược (Backpropagation bằng Chain Rule).',
    sections: [
      {
        heading: '1. Kiến trúc MLP & Ký hiệu Ma trận chuẩn HUCE (Trọng tâm Câu 10)',
        bullets: [
          '<strong>Cấu trúc truyền thẳng (Feedforward MLP):</strong> Gồm tầng đầu vào ($x \\in \\mathbb{R}^p$), tầng ẩn ($m$ nơ-ron ẩn với hàm kích hoạt phi tuyến $\\sigma$), và tầng đầu ra (hàm kích hoạt $\\tau$).',
          '<strong>Quy ước ma trận trọng số $W$ trên đề HUCE (cực kỳ quan trọng!):</strong> Với $p$ đầu vào và $m$ nơ-ron ẩn, ma trận $W \\in \\mathbb{R}^{p \\times m}$ có <strong>cột $j$ là vector trọng số nối tất cả đầu vào tới nơ-ron ẩn thứ $j$</strong>, nên $z_{\\text{in}} = W^\\top x + b$.',
          '<strong>Vai trò hàm kích hoạt phi tuyến $\\sigma$:</strong> Nếu mọi tầng dùng hàm tuyến tính, chồng nhiều tầng ẩn chỉ thu gọn lại thành <em>một phép biến đổi tuyến tính duy nhất</em> (không giải được XOR).'
        ],
        formulas: [
          {
            label: 'Công thức Lan truyền xuôi (Forward Pass — 1 tầng ẩn, chuẩn đề HUCE)',
            math: '$$z_{\\text{in}} = W^\\top x + b, \\qquad z_{\\text{out}} = \\sigma(z_{\\text{in}}), \\qquad f(x) = \\tau\\big(u^\\top z_{\\text{out}} + c\\big)$$',
            note: 'Với $x \\in \\mathbb{R}^p$, $W \\in \\mathbb{R}^{p \\times m}$ (cột $j$ ứng với nơ-ron ẩn $j$), $b \\in \\mathbb{R}^m$, $u \\in \\mathbb{R}^m$, $c \\in \\mathbb{R}$.'
          },
          {
            label: 'Tổng số tham số học được (Trọng số + Bias)',
            math: '$$\\text{Số tham số (1 tầng ẩn: } p \\to m \\to g\\text{)} = (p \\cdot m + m) + (m \\cdot g + g) = m(p + g + 1) + g$$',
            note: 'Tổng quát mạng nhiều tầng $(n_0, n_1, \\dots, n_L)$: $\\sum_{\\ell=1}^{L} (n_{\\ell-1} \\cdot n_\\ell + n_\\ell)$.'
          }
        ]
      },
      {
        heading: '2. Các hàm kích hoạt (Activation Functions) & Lựa chọn tầng đầu ra',
        bullets: [
          '<strong>ReLU (tầng ẩn phổ biến nhất):</strong> $\\sigma(v) = \\max(0, v)$, đạo hàm $1$ khi $v > 0$, $0$ khi $v < 0$. Giảm <em>vanishing gradient</em> nhưng có thể gặp "dying ReLU".',
          '<strong>Sigmoid:</strong> $\\sigma(v) = \\frac{1}{1 + e^{-v}} \\in (0, 1)$, đạo hàm $\\sigma\'(v) = \\sigma(v)(1 - \\sigma(v)) \\le 0.25$ (cực đại tại $v = 0$) nên dễ gây triệt tiêu gradient ở mạng sâu.',
          '<strong>Tanh:</strong> $\\tanh(v) = \\frac{e^v - e^{-v}}{e^v + e^{-v}} \\in (-1, 1)$, đạo hàm $1 - \\tanh^2(v)$.',
          '<strong>Tầng đầu ra $\\tau$:</strong> Hồi quy $\\to$ <strong>Identity</strong> ($\\tau(v)=v$); Phân loại nhị phân $\\to$ <strong>Sigmoid</strong> + Binary Cross-Entropy; Đa lớp ($g \\ge 3$) $\\to$ <strong>Softmax</strong> + Multi-class Cross-Entropy.'
        ],
        formulas: [
          {
            label: 'Các hàm kích hoạt chuẩn',
            math: '$$\\text{ReLU}(v) = \\max(0, v), \\qquad \\sigma_{\\text{sig}}(v) = \\frac{1}{1 + e^{-v}}, \\qquad \\text{Softmax}_k(v) = \\frac{e^{v_k}}{\\sum_{j=1}^{g} e^{v_j}}$$',
            note: 'Nhẩm nhanh: $\\sigma_{\\text{sig}}(0) = 0.5$; tổng các thành phần Softmax luôn bằng $1$.'
          }
        ]
      },
      {
        heading: '3. Lan truyền ngược (Backpropagation) & Tối ưu hóa',
        bullets: [
          '<strong>Quy tắc dây chuyền (Chain Rule):</strong> Tính đạo hàm hàm mất mát theo trọng số tầng ra trước, sau đó truyền tín hiệu sai số $\\delta$ ngược về tầng ẩn để cập nhật $W, b$ bằng SGD/Adam mà không tính lặp lại đạo hàm trung gian.',
          '<strong>Hàm rủi ro MLP không lồi (non-convex):</strong> Có nhiều cực tiểu cục bộ và điểm yên ngựa; phải khởi tạo trọng số ngẫu nhiên nhỏ để phá vỡ đối xứng (không khởi tạo toàn bộ bằng $0$).',
          '<strong>Chống Overfitting cho MLP:</strong> Weight decay (L2), Early stopping, Dropout.'
        ],
        formulas: [
          {
            label: 'Lan truyền ngược 1 bước với mất mát L2 ($L = \\frac{1}{2}(y - f(x))^2$, Identity đầu ra)',
            math: '$$\\frac{\\partial L}{\\partial u_j} = (f(x) - y)\\,z_{j,\\text{out}}, \\qquad \\frac{\\partial L}{\\partial c} = f(x) - y, \\qquad \\frac{\\partial L}{\\partial W_{ij}} = (f(x) - y)\\,u_j\\,\\sigma\'(z_{j,\\text{in}})\\,x_i$$',
            note: 'Với ReLU: $\\sigma\'(z_{j,\\text{in}}) = 1$ nếu $z_{j,\\text{in}} > 0$ và $= 0$ nếu $z_{j,\\text{in}} < 0$.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay — Forward Pass MLP ReLU (Câu 10 Đề mẫu HUCE) & Softmax',
      body: `
        <p><strong>Bài 1 (Forward Pass — Câu 10 Đề mẫu HUCE):</strong> $x = (2, -1)^\\top$, $W = \\begin{pmatrix} 3 & -2 \\\\ 4 & 1 \\end{pmatrix}$ (cột 1 ứng nơ-ron 1, cột 2 ứng nơ-ron 2), $b = (-5, 1)^\\top$, $u = (2, -3)^\\top$, $c = 4$.<br/>
        1. $z_{1,\\text{in}} = 3(2) + 4(-1) - 5 = -3$; $z_{2,\\text{in}} = (-2)(2) + 1(-1) + 1 = -4$.<br/>
        2. ReLU: $z_{\\text{out}} = (0, 0)^\\top$.<br/>
        3. Đầu ra: $f(x) = 2(0) + (-3)(0) + 4 = 4$.</p>
        <p><strong>Bài 2 (Softmax):</strong> Vector logit đầu ra $v = (0, 0, \\ln 2)^\\top$. Ta có $e^0 = 1, e^0 = 1, e^{\\ln 2} = 2$, tổng $= 4$ $\\Rightarrow \\text{Softmax}(v) = (0.25, 0.25, 0.50)^\\top$.</p>
      `
    },
    traps: [
      '<strong>Bẫy nhân nhầm hàng với cột của $W$!</strong> Khi đề ghi "cột 1 ứng với nơ-ron ẩn 1, cột 2 ứng với nơ-ron ẩn 2" ($z_{\\text{in}} = W^\\top x + b$), phải nhân <em>từng cột</em> của $W$ với $x$!',
      '<strong>Quên cộng bias $b$ hoặc $c$:</strong> Khi ReLU cho $z_{\\text{out}} = (0,0)^\\top$, đầu ra vẫn bằng $c$ chứ không phải $0$!',
      '<strong>Quên cộng bias khi đếm tham số MLP:</strong> Mỗi tầng $n_{\\text{in}} \\to n_{\\text{out}}$ có $n_{\\text{in}}\\cdot n_{\\text{out}} + n_{\\text{out}}$ tham số.'
    ],
    formulaRows: [
      { name: 'Lan truyền xuôi MLP (1 tầng ẩn)', math: '$z_{\\text{in}} = W^\\top x + b$, $z_{\\text{out}} = \\sigma(z_{\\text{in}})$, $f(x) = \\tau(u^\\top z_{\\text{out}} + c)$', note: 'Cột $j$ của $W$ là trọng số vào nơ-ron ẩn $j$' },
      { name: 'Hàm ReLU & Sigmoid', math: '$\\max(0, v)$ và $\\frac{1}{1+e^{-v}}$', note: 'Sigmoid: $\\sigma\'(v) = \\sigma(v)(1-\\sigma(v)) \\le 0.25$' },
      { name: 'Hàm Softmax (đa lớp)', math: '$\\text{Softmax}_k(v) = \\frac{e^{v_k}}{\\sum_{j=1}^g e^{v_j}}$', note: 'Đầu ra là phân phối xác suất ($\\sum = 1$)' },
      { name: 'Số tham số MLP ($p \\to m \\to g$)', math: '$(p\\cdot m + m) + (m\\cdot g + g)$', note: 'Nhớ tính cả bias $b$ và $c$' },
      { name: 'Đạo hàm tầng ẩn (L2 + Identity)', math: '$\\frac{\\partial L}{\\partial W_{ij}} = (f(x)-y) u_j \\sigma\'(z_{j,\\text{in}}) x_i$', note: 'Quy tắc dây chuyền (Backpropagation)' }
    ]
  }
];

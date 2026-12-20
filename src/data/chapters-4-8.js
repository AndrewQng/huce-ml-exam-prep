export const CHAPTERS_4_8 = [
  {
    id: 4,
    code: 'Ch.4',
    title: 'Đánh giá mô hình (Model Evaluation)',
    shortTitle: 'Đánh giá, CV, ROC & AUC',
    source: 'Slide Chuong4.pdf (133 trang, I2ML)',
    summary:
      'Sai số tổng quát hóa, các độ đo hồi quy và phân loại, hiện tượng chưa đủ khớp và quá khớp, tái lấy mẫu (CV, Subsampling, Bootstrap), đường cong ROC, AUC, Mann-Whitney U, pAUC và đường cong Precision-Recall.',
    sections: [
      {
        heading: '1. Sai số tổng quát hóa và các độ đo hồi quy',
        bullets: [
          'Sai số tổng quát hóa (GE) của một mô hình cố định $\\hat{f}$ là kỳ vọng mất mát trên dữ liệu mới $\\text{GE}(\\hat{f}, L) = \\mathbb{E}[L(y, \\hat{f}(x))]$. Khi ước lượng trên tập kiểm thử độc lập cỡ $m$, giá trị này không chệch và có phương sai giảm dần theo $\\frac{1}{m}\\mathbb{V}[L]$. Với thuật toán học $\\mathcal{I}$, Learner GE lấy kỳ vọng kép trên cả tập train lẫn tập test ngẫu nhiên.',
          'Ta tách hàm mất mát thành hai vai trò: Inner loss dùng lúc huấn luyện (cần trơn và khả vi để chạy tối ưu, như Log-loss), còn Outer loss dùng để chấm điểm thực tế (như 0-1 loss vốn không khả vi và khó tối ưu trực tiếp).',
          'Chưa đủ khớp (Underfitting, slide trang 46) đo bằng độ lệch so với mô hình tối ưu Bayes $\\text{UF}(\\hat{f}) = \\text{GE}(\\hat{f}) - \\text{GE}(f^*)$, biểu hiện là sai số train và test đều cao. Quá khớp (Overfitting) đo bằng khoảng cách $\\text{OF}(\\hat{f}) = \\text{GE}(\\hat{f}) - \\bar{\\mathcal{R}}_{emp}(\\hat{f})$ (train rất thấp nhưng test cao). Ngay cả mô hình tuyến tính vẫn có thể quá khớp nếu số chiều $p$ quá lớn.',
          'Hệ số $R^2$ trên tập kiểm thử có thể mang giá trị âm khi mô hình dự đoán tệ hơn cả việc đoán hằng số trung bình $\\bar{y}$. Ngoài ra, $R^2$ phụ thuộc vào độ trải rộng của $y$: trên slide trang 17, hai mô hình cùng có $\\text{MSE} = 0.02$, nhưng mô hình đánh giá trên nửa tập dữ liệu chỉ đạt $R^2 = 0.74$ trong khi đánh giá trên toàn bộ tập đạt $R^2 = 0.83$ do phương sai $y$ lớn hơn.'
        ],
        formulas: [
          {
            label: 'Các độ đo hồi quy: MSE, RMSE, MAE, MAPE, R² và Spearman',
            math: '$$\\text{MSE} = \\frac{1}{m}\\sum_{i=1}^{m}(y^{(i)}-\\hat{y}^{(i)})^2, \\quad \\text{MAE} = \\frac{1}{m}\\sum_{i=1}^{m}|y^{(i)}-\\hat{y}^{(i)}|, \\quad \\text{MAPE} = \\frac{1}{m}\\sum_{i=1}^{m}\\left|\\frac{y^{(i)}-\\hat{y}^{(i)}}{y^{(i)}}\\right|$$ $$R^2 = 1 - \\frac{\\sum_{i=1}^{m}(y^{(i)} - \\hat{y}^{(i)})^2}{\\sum_{i=1}^{m}(y^{(i)} - \\bar{y})^2}, \\qquad \\rho_{\\text{Spearman}} = \\frac{\\text{Cov}(\\text{rg}(y), \\text{rg}(\\hat{y}))}{\\sqrt{\\text{Var}(\\text{rg}(y))}\\sqrt{\\text{Var}(\\text{rg}(\\hat{y}))}} \\in [-1, 1]$$',
            note: 'MAPE chia cho $y^{(i)}$ nên không dùng được khi có $y^{(i)} = 0$ và rất nhạy khi $|y|$ gần $0$. Hệ số tương quan hạng Spearman bền vững trước ngoại lai và không đổi nếu biến đổi đơn điệu $\\hat{y}$.'
          }
        ]
      },
      {
        heading: '2. Tái lấy mẫu (Resampling) và sơ đồ chọn trên slide',
        bullets: [
          'Mọi cách chia tái lấy mẫu đều chỉ huấn luyện trên $n_{\\text{train}} < n$ quan sát, nên kết quả ước lượng thường hơi bi quan hơn hiệu năng thật khi huấn luyện trên toàn bộ $n$ mẫu.',
          'Holdout chia một lần (thường $2/3$ train, $1/3$ test) dễ dao động mạnh. $k$-fold CV ($k = 5$ hoặc $10$) ổn định hơn, và nên dùng Stratified CV khi các lớp mất cân bằng. LOO-CV ($k = n$) hầu như không chệch nhưng lại có phương sai cao. Khi cỡ mẫu nhỏ ($n < 200$), nên dùng Repeated CV.',
          'Subsampling (Monte Carlo CV) lặp lại phép chia holdout nhiều lần, thường tối ưu quanh tỷ lệ train $s \\approx 0.8$, giúp giảm phương sai mạnh và tránh được các bản ghi trùng lặp như Bootstrap. Với Bootstrap (rút $n$ mẫu có hoàn lại), khoảng $63.2\\%$ mẫu gốc vào tập train và $36.8\\%$ nằm ngoài túi (OOB); các biến thể B632 và B632+ kết hợp thêm sai số train cho mẫu rất nhỏ.',
          'Nếu nhiều quan sát thuộc cùng một đối tượng (như nhiều ảnh X-quang của cùng một bệnh nhân), bắt buộc dùng Grouped CV (Leave-One-Object-Out) để mọi mẫu của cùng đối tượng nằm trọn bên train hoặc bên test.',
          'Các tập train giữa những fold của CV chồng chéo nhau nên không độc lập. Theo Bengio và Grandvalet (2004, slide trang 66 và 67), phương sai tính trên $k$ fold đánh giá thấp hơn phương sai thật, không có bộ ước lượng không chệch cho phương sai CV, và chạy kiểm định t-test thông thường trên các fold dễ gây kết luận sai lệch.',
          'Theo sơ đồ chọn trên slide trang 68: nếu thuật toán có công thức Fast LOO-CV thì dùng LOO-CV; với mẫu lớn dùng Subsampling hoặc $k$-fold ($k$ nhỏ); với mẫu nhỏ và mô hình đơn giản dùng B632+ Bootstrap; với mẫu nhỏ và mô hình phức tạp dùng Repeated $k$-fold CV hoặc Subsampling.'
        ]
      },
      {
        heading: '3. Các độ đo phân loại, chi phí bất đối xứng, Brier và Log-loss',
        bullets: [
          'Trên slide, ma trận nhầm lẫn đặt cột là nhãn thực tế ($y$) và hàng là nhãn dự đoán ($\\hat{y}$). Từ đây ta có tỷ lệ lỗi $\\text{MCE} = 1 - \\text{ACC}$, giá trị dự đoán âm $\\text{NPV} = \\frac{TN}{FN + TN}$ và độ đặc hiệu $\\text{TNR} = \\frac{TN}{FP + TN}$.',
          'Điểm $F_1$ là trung bình hài hòa của Precision (PPV) và Recall (TPR), nên không phụ thuộc vào số lượng TN. Nếu mô hình luôn đoán Âm thì $F_1 = 0$; nếu luôn đoán Dương thì $F_1 = \\frac{2\\cdot PPV}{PPV + 1} = \\frac{2n_+}{n_+ + n}$.',
          'Brier Score đo sai số bình phương trên xác suất dự đoán: bản nhị phân là $\\rho_{\\text{BS}} = \\frac{1}{m}\\sum(\\hat{\\pi}^{(i)} - y^{(i)})^2$, còn bản đa lớp là $\\rho_{\\text{BS,MC}} = \\frac{1}{m}\\sum\\sum_k(\\hat{\\pi}_k^{(i)} - o_k^{(i)})^2$. Riêng khi $g = 2$, công thức đa lớp cho kết quả đúng gấp đôi bản nhị phân ($\\rho_{\\text{BS,MC}} = 2\\rho_{\\text{BS}}$). Log-loss đa lớp $\\rho_{\\text{LL,MC}} = -\\frac{1}{m}\\sum_{i=1}^m\\sum_{k=1}^g o_k^{(i)}\\log\\hat{\\pi}_k^{(i)}$ phạt rất nặng những dự đoán sai mà tự tin.'
        ],
        formulas: [
          {
            label: 'Độ đo phân loại và chi phí trung bình trên mỗi hồ sơ (Costs)',
            math: '$$\\text{TPR} = \\frac{\\text{TP}}{\\text{TP}+\\text{FN}}, \\quad \\text{FPR} = \\frac{\\text{FP}}{\\text{FP}+\\text{TN}}, \\quad \\text{PPV} = \\frac{\\text{TP}}{\\text{TP}+\\text{FP}}, \\quad F_1 = \\frac{2\\,\\text{TP}}{2\\,\\text{TP}+\\text{FP}+\\text{FN}}$$ $$\\text{Costs} = \\frac{1}{n}\\sum_{i=1}^{n} C\\big[y^{(i)}, \\hat{y}^{(i)}\\big]$$',
            note: 'Trong ví dụ ngân hàng trên slide trang 75 ($n=100, TP=70, FP=3, FN=7, TN=20$, chi phí $FP=10.000$ EUR và $FN=100$ EUR), mô hình tốn trung bình $307$ EUR/hồ sơ so với $2.300$ EUR nếu duyệt cho tất cả vay.'
          }
        ]
      },
      {
        heading: '4. Đường cong ROC, AUC, Mann-Whitney U, pAUC và đường cong PR',
        bullets: [
          'Để vẽ đường cong ROC, xếp toàn bộ mẫu kiểm thử theo xác suất $\\hat{\\pi}(x)$ giảm dần rồi đi từ gốc $(0, 0)$: gặp mẫu Dương thực tế thì bước lên $\\frac{1}{n_+}$, gặp mẫu Âm thực tế thì bước sang phải $\\frac{1}{n_-}$. Ngưỡng $c$ nhỏ nằm góc trên bên phải (ưu tiên không bỏ sót, như sàng lọc bệnh); ngưỡng $c$ lớn nằm góc dưới bên trái (ưu tiên ít báo nhầm, như lọc spam). Nếu đường cong nằm dưới đường chéo, chỉ cần đảo ngược nhãn dự đoán sẽ thu được điểm đối xứng $(1-\\text{FPR}, 1-\\text{TPR})$. Các điểm không bị điểm nào vượt trội hơn gọi là tập điểm Pareto.',
          'Đường cong ROC và AUC không thay đổi khi tỷ lệ lớp $n_+/n_-$ thay đổi trên tập kiểm thử (như ví dụ slide trang 96: nhân đôi lớp Dương từ $50/50$ lên $100/50$ làm MCE đổi từ $0.35$ xuống $0.30$, nhưng $\\text{TPR} = 0.8$ và $\\text{FPR} = 0.5$ vẫn giữ nguyên). Tuy nhiên, thay đổi tỷ lệ lớp lúc huấn luyện vẫn có thể ảnh hưởng đến ROC.',
          'Partial AUC (pAUC) chỉ tính diện tích ROC trong dải quan tâm (như $\\text{FPR} \\in [0, 0.2]$ hoặc $\\text{TPR} \\in [0.8, 1.0]$; loại 2-way ràng buộc cả hai chiều) rồi chuẩn hóa về $[0.5, 1]$ bằng $\\text{pAUC}_{\\text{corrected}}$ để dễ đọc (đoán ngẫu nhiên bằng $0.5$, hoàn hảo bằng $1.0$).',
          'Với bài toán đa lớp (Hand và Till, 2001), $\\text{AUC}_{\\text{MC}}$ lấy trung bình trên toàn bộ $g(g-1)$ cặp có thứ tự vì trong đa lớp thường $\\text{AUC}(k \\mid \\ell) \\neq \\text{AUC}(\\ell \\mid k)$. Cách làm 1-vs-Rest chỉ tính $g$ giá trị nhưng dễ tạo mất cân bằng lớp nhân tạo (có thể khắc phục bằng trọng số tiên nghiệm theo Ferri et al., 2003).',
          'Đường cong Precision-Recall (PR) vẽ Recall đối chiếu Precision, có góc tối ưu ở trên bên phải $(1, 1)$ và hữu ích hơn ROC rất nhiều khi dữ liệu mất cân bằng nặng ($n_- \\gg n_+$). Theo định lý Davis và Goadrich (2006), một mô hình thống trị hoàn toàn trong không gian ROC khi và chỉ khi nó cũng thống trị trong không gian PR.'
        ],
        formulas: [
          {
            label: 'AUC xếp hạng, kiểm định Mann-Whitney U và pAUC chuẩn hóa',
            math: '$$\\text{AUC} = P\\big(\\hat{\\pi}(x^+) > \\hat{\\pi}(x^-)\\big) = \\frac{U}{n_+ n_-}, \\qquad U = R_+ - \\frac{n_+(n_+ + 1)}{2}$$ $$\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{\\text{pAUC} - \\text{pAUC}_{\\min}}{\\text{pAUC}_{\\max} - \\text{pAUC}_{\\min}}\\right) \\in [0.5, 1]$$',
            note: 'Lưu ý rất quan trọng về hướng xếp hạng: trong công thức Mann-Whitney U, tổng thứ hạng $R_+$ phải gán theo thứ tự điểm số tăng dần (hạng $1$ là điểm thấp nhất, hạng $n$ là điểm cao nhất). Nếu gán ngược từ cao xuống thấp, kết quả sẽ ra $1 - \\text{AUC}$.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay từ slide Ch.4: Mann-Whitney U, Multi-class AUC và pAUC',
      body: `
        <p><strong>Bài 1 (Tính AUC bằng Mann-Whitney U, Đề mẫu HUCE):</strong> Xếp 5 mẫu theo điểm số tăng dần: <code>0.20 (Neg, hạng 1)</code>, <code>0.45 (Pos, hạng 2)</code>, <code>0.60 (Pos, hạng 3)</code>, <code>0.75 (Neg, hạng 4)</code>, <code>0.90 (Pos, hạng 5)</code>. Có $n_+ = 3$, $n_- = 2$ và $R_+ = 2 + 3 + 5 = 10$.</p>
        <p>$$U = 10 - \\frac{3 \\times 4}{2} = 4 \\implies \\text{AUC} = \\frac{4}{3 \\times 2} = \\frac{4}{6} \\approx 0.6667$$</p>
        <p><strong>Bài 2 (Tính bất đối xứng của Multi-class AUC, slide trang 117 và 118):</strong> Lớp 1 có xác suất $(\\hat{\\pi}_1, \\hat{\\pi}_2, \\hat{\\pi}_3)$ là $(0.7,0.2,0.1)$ và $(0.5,0.3,0.2)$; Lớp 3 là $(0.6,0.1,0.3)$ và $(0.1,0.1,0.8)$. Khi tính $\\text{AUC}(3 \\mid 1)$ theo cột $\\hat{\\pi}_3$, các giá trị Lớp 3 $\\{0.3, 0.8\\}$ lớn hơn cả 4 cặp so với Lớp 1 $\\{0.1, 0.2\\}$, nên $\\text{AUC}(3 \\mid 1) = 4/4 = 1$. Ngược lại, khi tính $\\text{AUC}(1 \\mid 3)$ theo cột $\\hat{\\pi}_1$, cặp $0.5 < 0.6$ bị đảo nên $\\text{AUC}(1 \\mid 3) = 3/4 = 0.75 \\neq 1$.</p>
        <p><strong>Bài 3 (Chuẩn hóa pAUC, slide trang 111):</strong> Trên dải $\\text{FPR} \\in [0, 0.2]$, diện tích tối đa là $\\text{pAUC}_{\\max} = 0.2$ và diện tích đường chéo ngẫu nhiên là $\\text{pAUC}_{\\min} = \\frac{1}{2}(0.2)^2 = 0.02$. Nếu mô hình đạt $\\text{pAUC} = 0.11$, ta có $\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{0.11 - 0.02}{0.20 - 0.02}\\right) = 0.75$.</p>
      `
    },
    traps: [
      'Dùng thứ hạng giảm dần thay vì tăng dần khi thay vào công thức $U = R_+ - \\frac{n_+(n_+ + 1)}{2}$, dẫn tới đáp án bị lật thành $1 - \\text{AUC}$.',
      'Quên chia tổng chi phí cho tổng số hồ sơ $n$ khi đề hỏi chi phí trung bình (Costs), hoặc quên hệ số nhân đôi giữa Brier Score đa lớp và nhị phân ($\\rho_{\\text{BS,MC}} = 2\\,\\rho_{\\text{BS}}$).',
      'Mặc định $\\text{AUC}(k \\mid \\ell) = \\text{AUC}(\\ell \\mid k)$ trong bài toán đa lớp. Đẳng thức này chỉ luôn đúng khi có đúng $2$ lớp.',
      'Chỉ nhìn đường cong ROC khi tập kiểm thử mất cân bằng nặng (slide trang 123: $n_+ = 110$ với $TP=100, FN=10$ và $n_- = 10.000$). Khi FP tăng từ $10$ lên $100$, FPR chỉ nhích từ $0.001$ lên $0.01$ rất khó thấy, nhưng Precision sụt thẳng từ $91\\%$ xuống $50\\%$.'
    ],
    formulaRows: [
      { name: 'MSE, RMSE, MAE và MAPE', math: '$\\frac{1}{m}\\sum(y-\\hat{y})^2$, $\\sqrt{\\text{MSE}}$, $\\frac{1}{m}\\sum|y-\\hat{y}|$, $\\frac{1}{m}\\sum|\\frac{y-\\hat{y}}{y}|$', note: 'MAPE không tính được khi $y=0$; Spearman $\\rho$ bền vững trước ngoại lai' },
      { name: 'Hệ số xác định $R^2$', math: '$1 - \\frac{\\sum(y-\\hat{y})^2}{\\sum(y-\\bar{y})^2}$', note: 'Trên tập kiểm thử có thể mang giá trị âm' },
      { name: 'TPR, FPR, PPV, NPV và F1', math: '$\\frac{TP}{TP+FN}$, $\\frac{FP}{FP+TN}$, $\\frac{TP}{TP+FP}$, $\\frac{TN}{FN+TN}$, $\\frac{2\\cdot TP}{2TP+FP+FN}$', note: 'Nếu luôn đoán Dương thì $F_1 = \\frac{2n_+}{n_+ + n}$' },
      { name: 'Chi phí trung bình (Costs)', math: '$\\text{Costs} = \\frac{1}{n}\\sum_{i=1}^n C[y^{(i)}, \\hat{y}^{(i)}]$', note: 'Nhớ chia tổng chi phí cho tổng số quan sát $n$' },
      { name: 'Brier Score và Log-loss đa lớp', math: '$\\frac{1}{m}\\sum\\sum_k(\\hat{\\pi}_k-o_k)^2$; $-\\frac{1}{m}\\sum\\sum_k o_k\\log\\hat{\\pi}_k$', note: 'Với $g=2$ lớp, Brier đa lớp bằng $2$ lần Brier nhị phân' },
      { name: 'AUC và Mann-Whitney U', math: '$\\text{AUC} = \\frac{U}{n_+ n_-},\\; U = R_+ - \\frac{n_+(n_+ + 1)}{2}$', note: 'Gán hạng $R_+$ theo điểm số tăng dần' },
      { name: 'pAUC chuẩn hóa về $[0.5, 1]$', math: '$\\frac{1}{2}\\left(1 + \\frac{\\text{pAUC} - \\text{pAUC}_{\\min}}{\\text{pAUC}_{\\max} - \\text{pAUC}_{\\min}}\\right)$', note: 'Trên $\\text{FPR} \\in [0, e]$: $\\text{pAUC}_{\\min}=\\frac{e^2}{2}$, $\\text{pAUC}_{\\max}=e$' },
      { name: 'Multi-class AUC (Hand và Till)', math: '$\\text{AUC}_{MC} = \\frac{1}{g(g-1)}\\sum_{k\\neq \\ell} \\text{AUC}(k\\mid \\ell)$', note: 'Tính đủ $g(g-1)$ cặp có thứ tự vì bất đối xứng' },
      { name: 'Tỷ lệ In-Bag và OOB (Bootstrap)', math: '$\\text{IB} \\to 1 - e^{-1} \\approx 63.2\\%$, $\\text{OOB} \\to e^{-1} \\approx 36.8\\%$', note: 'Khi rút $n$ mẫu có hoàn lại với $n$ đủ lớn' }
    ]
  },
  {
    id: 5,
    code: 'Ch.5',
    title: 'k-Láng giềng gần nhất (k-NN)',
    shortTitle: 'k-NN & Khoảng cách Gower',
    source: 'Slide slides-knn.pdf (10 trang, I2ML)',
    summary:
      'Nguyên lý bộ học lười biếng phi tham số, tập lân cận $N_k(x)$, khoảng cách Minkowski (Manhattan và Euclid), dự đoán hồi quy và phân loại, chuẩn hóa thang đo và khoảng cách Gower khi dữ liệu hỗn hợp có giá trị khuyết.',
    sections: [
      {
        heading: '1. Nguyên lý k-NN, tập lân cận và thước đo Minkowski',
        bullets: [
          'k-NN là mô hình phi tham số và thuộc dạng "học lười biếng" (lazy learner): thuật toán không rút gọn dữ liệu thành phương trình lúc huấn luyện mà lưu toàn bộ tập $\\mathcal{D}_{\\text{train}}$ để tra cứu lúc dự đoán.',
          'Tập $k$-lân cận của một điểm mới $x$ gồm $k$ điểm gần nó nhất trong tập huấn luyện: $N_k(x) = \\{x^{(i)} \\in \\mathcal{D}_{\\text{train}} \\mid d(x^{(i)}, x) \\le d(x^{(k)}, x)\\}$, với $x^{(k)}$ là láng giềng gần thứ $k$.',
          'Chọn $k$ quá nhỏ (như $k = 1$) làm sai số huấn luyện bằng $0$, nhưng ranh giới quyết định gấp khúc, nhạy nhiễu và dễ quá khớp. Chọn $k$ quá lớn làm ranh giới mượt dần nhưng dễ bỏ sót cấu trúc cục bộ (chưa đủ khớp).',
          'Do dựa trực tiếp vào khoảng cách, k-NN bắt buộc phải chuẩn hóa thang đo trước khi chạy; nếu không, đặc trưng có đơn vị lớn (như lương tính bằng triệu) sẽ lấn át hoàn toàn các đặc trưng nhỏ (như tuổi). Ta có thể gán trọng số $w_j$ thủ công theo kiến thức miền cho khoảng cách Euclid (tinh chỉnh tự động $w_j$ trong k-NN khá bất tiện; Gaussian Processes xử lý tốt hơn).',
          'Điểm yếu lớn nhất của k-NN là chất lượng dự đoán sụt giảm nhanh khi dữ liệu chứa nhiều đặc trưng nhiễu hoặc không liên quan.'
        ],
        formulas: [
          {
            label: 'Khoảng cách Minkowski và Euclid có trọng số',
            math: '$$\\|x - \\tilde{x}\\|_q = \\left(\\sum_{j=1}^{p} |x_j - \\tilde{x}_j|^q\\right)^{1/q}, \\qquad d_{\\text{Euclid}}^{\\text{weighted}}(x, \\tilde{x}) = \\sqrt{\\sum_{j=1}^{p} w_j (x_j - \\tilde{x}_j)^2}$$',
            note: 'Ví dụ slide trang 3 với $x=(5,4)$ và $\\tilde{x}=(1,1)$: khoảng cách Manhattan ($q=1$) là $|5-1|+|4-1| = 7$, khoảng cách Euclid ($q=2$) là $\\sqrt{4^2 + 3^2} = 5$.'
          },
          {
            label: 'Dự đoán hồi quy và phân loại từ $N_k(x)$',
            math: '$$\\hat{f}(x) = \\frac{1}{k}\\sum_{i: x^{(i)} \\in N_k(x)} y^{(i)}, \\qquad \\hat{\\pi}_\\ell(x) = \\frac{1}{k}\\sum_{i: x^{(i)} \\in N_k(x)} \\mathbb{I}(y^{(i)} = \\ell)$$',
            note: 'Khi gán trọng số nghịch đảo khoảng cách ($w^{(i)} = 1/d(x^{(i)}, x)$), hồi quy dùng trung bình trọng số $\\frac{\\sum w^{(i)} y^{(i)}}{\\sum w^{(i)}}$. Ví dụ Iris ($k=3$, gồm 1 versicolor và 2 virginica): $\\hat{\\pi} = (0, 1/3, 2/3)$ nên dự đoán virginica.'
          }
        ]
      },
      {
        heading: '2. Khoảng cách Gower cho dữ liệu hỗn hợp và khuyết thiếu NA',
        bullets: [
          'Khi bảng dữ liệu trộn lẫn cả biến số, biến phân loại và ô bị khuyết thiếu (<code>NA</code>), ta dùng khoảng cách Gower thay cho Euclid hay Manhattan.',
          'Hệ số hợp lệ $\\delta_{x_j, \\tilde{x}_j} \\in \\{0, 1\\}$ bằng $0$ trong hai trường hợp: đặc trưng $j$ bị <code>NA</code> ở ít nhất một trong hai quan sát, hoặc đó là biến nhị phân bất đối xứng (giá trị <code>1</code> mang ý nghĩa quan trọng hơn <code>0</code>) mà cả hai quan sát đều bằng $0$. Các trường hợp còn lại lấy $\\delta_j = 1$.',
          'Khoảng cách đơn biến $d_{\\text{gower}}(x_j, \\tilde{x}_j)$ luôn nằm trong $[0, 1]$. Với biến định danh, giá trị bằng $0$ nếu hai mẫu giống nhau và bằng $1$ nếu khác nhau. Với biến số, ta lấy $\\frac{|x_j - \\tilde{x}_j|}{\\text{range}_j}$, trong đó $\\text{range}_j = \\max(x_j) - \\min(x_j)$ tính trên toàn bộ cột dữ liệu.'
        ],
        formulas: [
          {
            label: 'Công thức khoảng cách Gower (slide trang 8 và 9)',
            math: '$$d_{\\text{gower}}(x, \\tilde{x}) = \\frac{\\sum_{j=1}^{p} \\delta_{x_j, \\tilde{x}_j} \\cdot d_{\\text{gower}}(x_j, \\tilde{x}_j)}{\\sum_{j=1}^{p} \\delta_{x_j, \\tilde{x}_j}} \\in [0, 1]$$',
            note: 'Mẫu số là tổng các $\\delta_j$ hợp lệ (bỏ qua đặc trưng bị khuyết), chứ không mặc định chia cho tổng số cột $p$.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay gốc từ slide Ch.5 (trang 10): Khoảng cách Gower có NA',
      body: `
        <p><strong>Dữ liệu trên slide:</strong> $x^{(1)} = (m, 2340)$, $x^{(2)} = (w, 2100)$ và $x^{(3)} = (\\text{NA}, 2680)$. Khoảng biến thiên của cột Lương tính trên cả 3 quan sát là $\\text{range} = 2680 - 2100 = 580$.</p>
        <p>1. Giữa $x^{(1)}$ và $x^{(2)}$ (cả hai cột đều hợp lệ): $d_{\\text{gower}}(x^{(1)}, x^{(2)}) = \\frac{1\\cdot 1 + 1 \\cdot \\frac{|2340 - 2100|}{580}}{1 + 1} = \\frac{1 + 240/580}{2} \\approx 0.7069$ (slide làm tròn $0.707$).</p>
        <p>2. Giữa $x^{(1)}$ và $x^{(3)}$ (cột Giới tính có NA nên $\\delta_1 = 0$): $d_{\\text{gower}}(x^{(1)}, x^{(3)}) = \\frac{0\\cdot 1 + 1 \\cdot \\frac{|2340 - 2680|}{580}}{0 + 1} = \\frac{340}{580} \\approx 0.5862$ (slide làm tròn $0.586$).</p>
        <p>3. Giữa $x^{(2)}$ và $x^{(3)}$: $d_{\\text{gower}}(x^{(2)}, x^{(3)}) = \\frac{0\\cdot 1 + 1 \\cdot \\frac{|2100 - 2680|}{580}}{0 + 1} = \\frac{580}{580} = 1$.</p>
      `
    },
    traps: [
      'Chia nhầm mẫu số khoảng cách Gower cho $p = 2$ khi một trong hai đặc trưng bị <code>NA</code>. Khi có $1$ cột khuyết, mẫu số $\\sum \\delta_j = 0 + 1 = 1$.',
      'Tính $\\text{range}_j$ chỉ dựa trên 2 quan sát đang so sánh thay vì lấy $\\max - \\min$ trên toàn bộ bảng dữ liệu.',
      'Bỏ qua bước chuẩn hóa thang đo trước khi tính khoảng cách Euclid hay Manhattan, khiến đặc trưng có biên độ số lớn lấn át hoàn toàn đặc trưng nhỏ.'
    ],
    formulaRows: [
      { name: 'Khoảng cách Manhattan ($L_1$)', math: '$\\sum_{j=1}^p |x_j - \\tilde{x}_j|$', note: 'Minkowski ứng với $q = 1$' },
      { name: 'Khoảng cách Euclid ($L_2$)', math: '$\\sqrt{\\sum_{j=1}^p (x_j - \\tilde{x}_j)^2}$', note: 'Bản có trọng số: $\\sqrt{\\sum w_j(x_j-\\tilde{x}_j)^2}$' },
      { name: 'Dự đoán k-NN hồi quy', math: '$\\hat{f}(x) = \\frac{1}{k}\\sum_{x^{(i)} \\in N_k(x)} y^{(i)}$', note: 'Có trọng số: dùng $w^{(i)} = 1/d(x^{(i)}, x)$' },
      { name: 'Khoảng cách Gower', math: '$d_{\\text{gower}} = \\frac{\\sum \\delta_j d_j}{\\sum \\delta_j}$', note: '$\\delta_j = 0$ nếu có NA hoặc biến nhị phân bất đối xứng cùng $0$' }
    ]
  },
  {
    id: 6,
    code: 'Ch.6',
    title: 'Cây quyết định (CART)',
    shortTitle: 'Cây quyết định, Gini & CCP',
    source: 'Slide Chuong6.pdf (69 trang, I2ML)',
    summary:
      'Cấu trúc chia vùng hình chữ nhật song song trục tọa độ, tiêu chí chia nút cho hồi quy (SSE) và phân loại (Gini, Entropy, bẫy MCE), lối tắt biến phân loại, phép chia đại diện Surrogate splits, tiêu chí dừng và hậu cắt tỉa CCP.',
    sections: [
      {
        heading: '1. Cấu trúc CART và tiêu chí chia nút',
        bullets: [
          'Cây CART chia không gian đặc trưng thành $M$ vùng chữ nhật rời nhau $Q_m$, dự đoán mỗi vùng bằng một hằng số: $f(x) = \\sum_{m=1}^{M} c_m \\mathbb{I}(x \\in Q_m)$. Ngưỡng chia đặt ở trung điểm giữa hai quan sát kề nhau để tạo lề rộng.',
          'Với hồi quy (L2 / SSE), giá trị dự đoán tối ưu tại nút $\\mathcal{N}$ là trung bình mẫu $c_{\\mathcal{N}} = \\bar{y}_{\\mathcal{N}}$ và rủi ro là $\\mathcal{R}(\\mathcal{N}) = \\sum_{(x,y)\\in\\mathcal{N}} (y - c_{\\mathcal{N}})^2$. Cây chọn phép chia làm nhỏ nhất tổng $\\mathcal{R}(\\mathcal{N}_1) + \\mathcal{R}(\\mathcal{N}_2)$ (ví dụ slide trang 23: Split 1 cho $23.4 + 72.4 = 95.8$, thắng Split 2 cho $78.1 + 46.1 = 124.2$).',
          'Với phân loại, cả Brier Score đa lớp (tương đương độ vẩn đục Gini) lẫn Log-loss đa lớp (tương đương Entropy) đều cho dự đoán tối ưu là vector tỷ lệ lớp $\\hat{\\pi}_k^{(\\mathcal{N})}$. Tỷ lệ phân loại sai (MCE) ít được dùng để chia nút vì nó kém nhạy với việc tạo ra các nút con thuần khiết.'
        ],
        formulas: [
          {
            label: 'Rủi ro phép chia và độ vẩn đục Gini, Entropy',
            math: '$$\\mathcal{R}(\\mathcal{N}, j, t) = \\mathcal{R}(\\mathcal{N}_1) + \\mathcal{R}(\\mathcal{N}_2), \\qquad \\bar{\\mathcal{R}}(\\mathcal{N}, j, t) = \\frac{|\\mathcal{N}_1|}{|\\mathcal{N}|}I(\\mathcal{N}_1) + \\frac{|\\mathcal{N}_2|}{|\\mathcal{N}|}I(\\mathcal{N}_2)$$',
            note: 'Độ vẩn đục Gini là $I_G(\\mathcal{N}) = \\sum_{k=1}^g \\hat{\\pi}_k(1 - \\hat{\\pi}_k) = 1 - \\sum_{k=1}^g \\hat{\\pi}_k^2$. Entropy là $I_E(\\mathcal{N}) = -\\sum_{k=1}^g \\hat{\\pi}_k \\log \\hat{\\pi}_k$.'
          }
        ]
      },
      {
        heading: '2. Tính bất biến, biến phân loại và giá trị khuyết thiếu',
        bullets: [
          'Cây CART chỉ nhìn vào thứ tự lớn nhỏ của giá trị đặc trưng, nên mọi phép biến đổi đơn điệu như $\\log(x)$ hay chuẩn hóa thang đo đều giữ nguyên cấu trúc cây và giá trị tiêu chí chia. Trên slide trang 37, dãy $x=(1,2,7,10,20)$ chia tại $x < 8.5$ cho hai lá $0.83$ và $10$; khi lấy $\\ln(x)$, ngưỡng đổi thành $\\ln(x) < 2.1$ còn hai lá giữ nguyên hệt như cũ.',
          'Một biến phân loại có $m$ mức giá trị có tới $2^{m-1} - 1$ cách tách thành hai nhóm khác rỗng. Riêng với hồi quy L2 và phân loại nhị phân, ta có lối tắt tối ưu: sắp xếp $m$ mức theo trung bình $y$ (hoặc tỷ lệ lớp $1$) rồi chỉ cần thử $m - 1$ ngưỡng cắt. Bài toán phân loại đa lớp chưa có lối tắt đảm bảo tối ưu tuyệt đối mà phải dùng heuristics.',
          'Nếu chỉ chấm điểm phép chia trên các mẫu không bị khuyết, cây dễ thiên vị những đặc trưng có nhiều <code>NA</code>. Để định tuyến các mẫu bị khuyết khi dự đoán, CART dùng phép chia đại diện (Surrogate splits): huấn luyện sẵn một cây cụt độ sâu $1$ từ các đặc trưng còn lại nhằm bắt chước kết quả chia trái/phải của nút chính.'
        ]
      },
      {
        heading: '3. Tiêu chí dừng, hiệu ứng chân trời, cắt tỉa CCP và hạn chế của CART',
        bullets: [
          'Có 5 tiêu chí dừng sớm (Pre-pruning, slide trang 51): đạt số lá tối đa, nút hiện tại có quá ít mẫu, nút con sinh ra quá ít mẫu, mức giảm rủi ro quá nhỏ so với ngưỡng, hoặc nút đã thuần khiết (hay mọi mẫu có đặc trưng $x$ trùng nhau).',
          'Dừng sớm dễ gặp hiệu ứng chân trời (Horizon effect), tức dừng ngay trước một phép chia rất tốt ở tầng sâu hơn. Để khắc phục, ta nuôi cây đầy đủ $\\mathcal{T}_0$ rồi hậu cắt tỉa theo thuật toán Cost-Complexity Pruning (CCP) bằng cách cắt lùi tham lam từ dưới lên với hệ số phạt $\\alpha$ chọn qua Cross-validation (ngoài CCP còn có REP và PEP).',
          'CART có ba hạn chế chính: chỉ cắt song song các trục tọa độ nên khó mô tả ranh giới chéo; tạo hàm bậc thang không mượt và không ngoại suy được ra ngoài miền dữ liệu huấn luyện; và rất kém ổn định (phương sai cao). Trên tập Wisconsin Breast Cancer ($n = 699$, slide trang 66), chỉ xóa đúng $1$ quan sát đã làm $17$ quan sát khác bị đổi nhãn dự đoán. Các họ cây khác được nhắc trong bài giảng gồm AID, CHAID, C4.5 (chia nhiều nhánh) và Unbiased Recursive Partitioning.'
        ],
        formulas: [
          {
            label: 'Hàm mục tiêu hậu cắt tỉa CCP (slide Tiêu chí dừng và Cắt tỉa 6/8)',
            math: '$$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}) = \\mathcal{R}_{emp}(\\mathcal{T}) + \\alpha |\\mathcal{T}| = \\sum_{m=1}^{|\\mathcal{T}|}\\sum_{i: x^{(i)}\\in Q_m} L\\big(y^{(i)}, c_m\\big) + \\alpha |\\mathcal{T}|$$',
            note: 'Trong đó $|\\mathcal{T}|$ là số nút lá. Khi $\\alpha = 0$, cây đầy đủ $\\mathcal{T}_0$ được giữ nguyên; tăng $\\alpha$ làm phạt nặng số lá nên cây bị cắt gọn hơn.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay từ slide Ch.6: Bẫy MCE so với Gini (trang 35) và cắt tỉa CCP',
      body: `
        <p><strong>Bài 1 (Tại sao Gini thắng MCE, slide trang 35, nút cha 800 mẫu):</strong> Split 1 tách thành $\\mathcal{N}_1 = (300, 100)$ và $\\mathcal{N}_2 = (100, 300)$, cho $\\text{MCE} = \\frac{200}{800} = 0.25$ và $\\bar{I}_G = 0.5 \\cdot 2(0.75)(0.25) + 0.5 \\cdot 2(0.25)(0.75) = 0.375$. Split 2 tách thành $\\mathcal{N}_1 = (400, 200)$ và $\\mathcal{N}_2 = (0, 200)$ (thuần khiết hoàn toàn), vẫn có cùng $\\text{MCE} = 0.25$, nhưng $\\bar{I}_G = \\frac{600}{800} \\cdot 2\\left(\\frac{2}{3}\\right)\\left(\\frac{1}{3}\\right) + \\frac{200}{800} \\cdot 0 = \\frac{1}{3} \\approx 0.3333 < 0.375$. Vì vậy cả Gini lẫn Entropy ($0.4774 < 0.5623$) đều chọn Split 2.</p>
        <p><strong>Bài 2 (Cắt tỉa CCP, Đề mẫu HUCE):</strong> Cây $\\mathcal{T}_0$ có $6$ lá và SSE $= 12.5$; cây con $\\mathcal{T}_1$ có $4$ lá và SSE $= 15.0$. Với $\\alpha = 1.5$, ta có $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1) = 15.0 + 1.5 \\times 4 = 21.0$, nhỏ hơn $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_0) = 12.5 + 1.5 \\times 6 = 21.5$, nên chọn cắt về $\\mathcal{T}_1$.</p>
      `
    },
    traps: [
      'Đếm nhầm $|\\mathcal{T}|$ là tổng số nút của cả cây. Trong công thức CCP, $|\\mathcal{T}|$ chỉ đếm số nút lá (terminal nodes).',
      'Nghĩ rằng lối tắt sắp xếp $m-1$ ngưỡng cho biến phân loại luôn tối ưu ở mọi bài toán. Thực ra nó chỉ đảm bảo tối ưu cho hồi quy L2 và phân loại nhị phân.',
      'Chuẩn hóa thang đo cho cây quyết định vì sợ chênh lệch đơn vị. Cây CART không bị ảnh hưởng bởi các phép biến đổi đơn điệu của đặc trưng.'
    ],
    formulaRows: [
      { name: 'Độ vẩn đục Gini', math: '$I_G(\\mathcal{N}) = 1 - \\sum_{k=1}^g \\hat{\\pi}_k^2$', note: 'Nhị phân viết gọn là $2\\hat{\\pi}(1-\\hat{\\pi}) \\in [0, 0.5]$' },
      { name: 'Độ vẩn đục Entropy', math: '$I_E(\\mathcal{N}) = -\\sum_{k=1}^g \\hat{\\pi}_k \\log \\hat{\\pi}_k$', note: 'Tương đương Log-loss đa lớp' },
      { name: 'Số phép chia biến phân loại $m$ mức', math: '$2^{m-1} - 1$ (lối tắt: $m - 1$)', note: 'Lối tắt chỉ đảm bảo tối ưu cho hồi quy L2 và phân loại nhị phân' },
      { name: 'Hàm mục tiêu hậu cắt tỉa CCP', math: '$\\mathcal{R}_{\\text{reg}}(\\mathcal{T}) = \\mathcal{R}_{emp}(\\mathcal{T}) + \\alpha |\\mathcal{T}|$', note: '$|\\mathcal{T}|$ là số nút lá; chọn $\\alpha$ qua Cross-validation' }
    ]
  },
  {
    id: 7,
    code: 'Ch.7',
    title: 'Rừng ngẫu nhiên (Random Forest)',
    shortTitle: 'Bagging, Random Forest & OOB',
    source: 'Slide Chuong7.pdf (40 trang, I2ML)',
    summary:
      'Kết hợp đồng nhất bằng Bagging, công thức giảm phương sai của Random Forest theo hệ số tương quan $\\rho$, siêu tham số mtry, sai số ngoài túi (OOB), độ quan trọng đặc trưng (PFI, MDI) và độ gần gũi (Proximities).',
    sections: [
      {
        heading: '1. Bagging và cơ chế giảm phương sai của Random Forest',
        bullets: [
          'Bagging kết hợp $M$ mô hình cùng họ có phương sai cao (thường là cây CART mọc đầy đủ không cắt tỉa), mỗi cây huấn luyện trên một mẫu bootstrap $\\mathcal{D}^{[m]}$. Khi dự đoán hồi quy, ta lấy trung bình $\\hat{f}(x) = \\frac{1}{M}\\sum_{m=1}^M \\hat{f}^{[m]}(x)$. Khi dự đoán xác suất phân loại, slide trang 5 nêu hai cách: lấy trung bình xác suất $\\frac{1}{M}\\sum \\hat{\\pi}_k^{[m]}(x)$ hoặc lấy tỷ lệ số cây bỏ phiếu cho lớp $k$: $\\frac{1}{M}\\sum \\mathbb{I}(\\hat{h}^{[m]}(x) = k)$.',
          'Random Forest (Breiman, 2001) thêm một bước ngẫu nhiên tại mỗi nút chia: chỉ rút ngẫu nhiên <code>mtry</code> đặc trưng (nhỏ hơn $p$) để tìm điểm cắt. Cách này ngăn một vài đặc trưng quá mạnh xuất hiện ở đỉnh của mọi cây, nhờ đó hạ thấp độ tương quan $\\rho$ giữa các cây. Quy tắc mặc định là $\\lfloor \\sqrt{p} \\rfloor$ cho phân loại và $\\lfloor p/3 \\rfloor$ cho hồi quy. Tuy vậy, giảm <code>mtry</code> quá mạnh sẽ làm từng cây yếu đi và tăng độ chệch.',
          'Các siêu tham số khác gồm số cây <code>ntrees</code> ($M$, thường đặt $100$ hoặc $500$), <code>min.node.size</code> (mặc định $5$ trong gói <code>ranger</code>) và <code>maxDepth</code> ($\\infty$). Random Forest vẫn có thể quá khớp nếu từng cây học thuộc nhiễu, nhưng tăng số cây $M$ chỉ giúp giảm phương sai về mức sàn $\\rho\\sigma^2$ chứ không làm tăng nguy cơ quá khớp.'
        ],
        formulas: [
          {
            label: 'Chứng minh phương sai của rừng $M$ cây (slide trang 11)',
            math: '$$\\text{Var}\\left(\\frac{1}{M}\\sum_{m=1}^{M} \\hat{b}^{[m]}\\right) = \\frac{1}{M^2}\\left(M\\sigma^2 + 2\\cdot\\frac{M(M-1)}{2}\\rho\\sigma^2\\right) = \\rho\\sigma^2 + \\frac{1 - \\rho}{M}\\sigma^2$$',
            note: 'Biểu thức là tổ hợp lồi giữa $\\frac{\\sigma^2}{M}$ và $\\sigma^2$ theo trọng số $\\rho$. Khi $M \\to \\infty$, phương sai hội tụ về ngưỡng sàn $\\rho\\sigma^2$, nên muốn giảm tiếp buộc phải giảm $\\rho$.'
          }
        ]
      },
      {
        heading: '2. Ước lượng sai số ngoài túi (OOB Error)',
        bullets: [
          'Ở mỗi cây $\\hat{b}^{[m]}$, khoảng $63.2\\%$ quan sát gốc rơi vào tập trong túi $\\text{IB}^{[m]}$ để huấn luyện, còn khoảng $36.8\\%$ rơi ra tập ngoài túi $\\text{OOB}^{[m]}$. Gọi $S_{\\text{OOB}}^{(i)} = \\sum_{m=1}^M \\mathbb{I}(i \\in \\text{OOB}^{[m]})$ là số cây chưa từng nhìn thấy quan sát $i$.',
          'Dự đoán OOB cho $x^{(i)}$ chỉ tổng hợp kết quả từ đúng $S_{\\text{OOB}}^{(i)}$ cây đó. Vì vậy sai số OOB không bị thiên lệch lạc quan, tính miễn phí ngay trong lúc huấn luyện cho mọi cỡ rừng $\\le M$ và có độ tin cậy tương đương 3-fold CV. Tuy nhiên, khi cần so sánh Random Forest với các mô hình khác như Logistic hay SVM, vẫn nên dùng chung Cross-validation.'
        ],
        formulas: [
          {
            label: 'Xác suất OOB và dự đoán OOB (slide trang 23 đến 26)',
            math: '$$P(i \\in \\text{OOB}^{[m]}) = \\left(1 - \\frac{1}{n}\\right)^n \\to e^{-1} \\approx 0.368, \\qquad \\hat{f}_{\\text{OOB}}^{(i)} = \\frac{1}{S_{\\text{OOB}}^{(i)}}\\sum_{m=1}^{M} \\mathbb{I}(i \\in \\text{OOB}^{[m]})\\hat{f}^{[m]}(x^{(i)})$$',
            note: 'Sai số OOB của cả rừng là $\\widehat{\\text{GE}}_{\\text{OOB}} = \\frac{1}{n}\\sum_{i=1}^n L(y^{(i)}, \\hat{f}_{\\text{OOB}}^{(i)})$.'
          }
        ]
      },
      {
        heading: '3. Độ quan trọng đặc trưng và ma trận độ gần gũi (Proximities)',
        bullets: [
          'Permutation Feature Importance (PFI) xáo trộn ngẫu nhiên cột $x_j$ trên dữ liệu OOB để cắt đứt quan hệ giữa $x_j$ và $y$ (nhưng vẫn giữ nguyên phân phối biên của $x_j$), rồi chấm lại sai số trên rừng có sẵn mà không cần huấn luyện lại: $\\widehat{\\text{FI}}_j = \\widehat{\\text{GE}}_{\\text{OOB}, j} - \\widehat{\\text{GE}}_{\\text{OOB}}$.',
          'Impurity Feature Importance (MDI) cộng dồn toàn bộ mức giảm độ vẩn đục hoặc rủi ro tại mọi nút chia sử dụng $x_j$ trên cả $M$ cây. Theo Strobl et al. (2007), cả PFI lẫn MDI đều có xu hướng thiên vị các đặc trưng có nhiều giá trị phân biệt hơn (biến liên tục hoặc biến phân loại nhiều nhóm).',
          'Độ gần gũi $\\text{prox}(x^{(i)}, x^{(j)})$ là tỷ lệ số cây mà hai quan sát rơi vào cùng một nút lá, tạo nên ma trận đối xứng $n \\times n$ (slide trang 34 đến 40). Ma trận này dùng để vẽ dữ liệu bằng MDS, phát hiện điểm ngoại lai hoặc nhãn sai, và điền khuyết dữ liệu lặp theo 3 bước: điền tạm <code>NA</code> bằng trung vị, chạy RF tính độ gần gũi, rồi cập nhật lại các ô khuyết bằng trung bình có trọng số theo độ gần gũi và lặp lại vài vòng.'
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay: Phương sai RF, dự đoán OOB và độ gần gũi',
      body: `
        <p><strong>Bài 1 (Phương sai rừng):</strong> Rừng có $M = 10$ cây, mỗi cây có $\\sigma^2 = 4$ và tương quan từng cặp $\\rho = 0.2$. Phương sai của cả rừng là $\\text{Var}(\\hat{f}) = 0.2 \\times 4 + \\frac{0.8}{10} \\times 4 = 0.8 + 0.32 = 1.12$.</p>
        <p><strong>Bài 2 (Dự đoán OOB):</strong> Với $M = 5$ cây cho dự đoán trên $x^{(i)}$ lần lượt là $(10, 12, 14, 11, 15)$, trong đó $x^{(i)}$ chỉ thuộc tập OOB của các cây số $2, 3, 5$ (cây $1$ và $4$ là In-Bag). Ta chỉ lấy trung bình trên $3$ cây ngoài túi:</p>
        <p>$$\\hat{f}_{\\text{OOB}}^{(i)} = \\frac{12 + 14 + 15}{3} = \\frac{41}{3} \\approx 13.6667$$</p>
        <p><strong>Bài 3 (Độ gần gũi, slide trang 35):</strong> Hai mẫu $x^{(1)}$ và $x^{(2)}$ rơi vào cùng nút lá ở $2$ trên tổng số $3$ cây, nên $\\text{prox}(x^{(1)}, x^{(2)}) = 2/3 \\approx 0.6667$.</p>
      `
    },
    traps: [
      'Cho rằng Random Forest có thể ngoại suy ra ngoài miền dữ liệu huấn luyện nhờ có nhiều cây. Vì trung bình của các hàm bậc thang vẫn nằm trong $[\\min y_{\\text{train}}, \\max y_{\\text{train}}]$, RF không ngoại suy được.',
      'Lo ngại tăng số cây <code>ntrees</code> ($M$) quá nhiều sẽ gây quá khớp. Thực tế tăng $M$ chỉ làm phương sai tiệm cận $\\rho\\sigma^2$ chứ không gây quá khớp.',
      'Tính gộp luôn các cây In-Bag vào dự đoán OOB $\\hat{f}_{\\text{OOB}}^{(i)}$. Phải loại bỏ toàn bộ cây mà quan sát $i$ có mặt trong tập huấn luyện.',
      'Nhầm rằng PFI phải xóa cột $x_j$ và huấn luyện lại cả rừng. PFI chỉ xáo trộn cột $x_j$ trên tập OOB rồi chạy suy luận lại trên mô hình đã huấn luyện.'
    ],
    formulaRows: [
      { name: 'Phương sai rừng $M$ cây', math: '$\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1-\\rho}{M}\\sigma^2$', note: 'Giảm $\\rho$ nhờ rút ngẫu nhiên <code>mtry</code> đặc trưng ở mỗi nút' },
      { name: 'Quy tắc chọn <code>mtry</code>', math: 'Phân loại: $\\lfloor\\sqrt{p}\\rfloor$; Hồi quy: $\\lfloor p/3\\rfloor$', note: 'Áp dụng tại từng nút phân chia' },
      { name: 'Dự đoán và xác suất OOB', math: '$\\hat{f}_{\\text{OOB}}^{(i)} = \\frac{1}{S_{\\text{OOB}}^{(i)}}\\sum_{i\\in\\text{OOB}^{[m]}}\\hat{f}^{[m]}(x^{(i)})$', note: '$P(\\text{OOB}) = (1-1/n)^n \\to e^{-1} \\approx 0.368$' },
      { name: 'Độ quan trọng hoán vị (PFI)', math: '$\\widehat{\\text{FI}}_j = \\widehat{\\text{GE}}_{\\text{OOB}, j} - \\widehat{\\text{GE}}_{\\text{OOB}}$', note: 'Không cần huấn luyện lại mô hình' },
      { name: 'Độ gần gũi (Proximity)', math: '$\\text{prox}(x^{(i)}, x^{(j)}) = \\frac{\\text{số cây cùng lá}}{M}$', note: 'Ma trận đối xứng $n \\times n$, dùng cho MDS, ngoại lai và điền khuyết' }
    ]
  },
  {
    id: 8,
    code: 'Ch.8',
    title: 'Mạng nơ-ron đa tầng (MLP)',
    shortTitle: 'Mạng nơ-ron MLP & Lan truyền',
    source: 'Chuẩn I2ML Neural Networks và Đề mẫu HUCE (Câu 10)',
    summary:
      'Cấu trúc mạng truyền thẳng MLP, quy ước ma trận trọng số theo cột trong đề HUCE ($z_{in} = W^\\top x + b$), các hàm kích hoạt ReLU, Sigmoid, Tanh, Softmax, đếm số tham số và quy tắc dây chuyền trong lan truyền ngược.',
    sections: [
      {
        heading: '1. Kiến trúc MLP và quy ước ma trận trọng số trên đề HUCE',
        bullets: [
          'Mạng truyền thẳng MLP gồm tầng đầu vào ($x \\in \\mathbb{R}^p$), một hoặc nhiều tầng ẩn ($m$ nơ-ron có hàm kích hoạt phi tuyến $\\sigma$) và tầng đầu ra (hàm kích hoạt $\\tau$).',
          'Trong đề HUCE, ma trận trọng số tầng ẩn $W \\in \\mathbb{R}^{p \\times m}$ xếp theo cột: cột thứ $j$ chứa các trọng số nối từ mọi đầu vào tới nơ-ron ẩn thứ $j$. Nhờ quy ước này, tổng có trọng số viết là $z_{\\text{in}} = W^\\top x + b$.',
          'Hàm kích hoạt phi tuyến $\\sigma$ ở tầng ẩn là bắt buộc. Nếu mọi tầng chỉ dùng hàm tuyến tính, xếp chồng bao nhiêu tầng cũng rút gọn về một phép biến đổi tuyến tính duy nhất và không giải được các bài toán phi tuyến như XOR.'
        ],
        formulas: [
          {
            label: 'Lan truyền xuôi 1 tầng ẩn (chuẩn Câu 10 Đề mẫu HUCE)',
            math: '$$z_{\\text{in}} = W^\\top x + b, \\qquad z_{\\text{out}} = \\sigma(z_{\\text{in}}), \\qquad f(x) = \\tau\\big(u^\\top z_{\\text{out}} + c\\big)$$',
            note: 'Với $x \\in \\mathbb{R}^p$, $W \\in \\mathbb{R}^{p \\times m}$ (cột $j$ đi vào nơ-ron ẩn $j$), $b \\in \\mathbb{R}^m$, $u \\in \\mathbb{R}^m$ và $c \\in \\mathbb{R}$.'
          },
          {
            label: 'Đếm tổng số tham số cần học (trọng số cộng bias)',
            math: '$$\\text{Số tham số (1 tầng ẩn } p \\to m \\to g\\text{)} = (p \\cdot m + m) + (m \\cdot g + g) = m(p + g + 1) + g$$',
            note: 'Với mạng nhiều tầng kích thước $(n_0, n_1, \\dots, n_L)$, tổng tham số bằng $\\sum_{\\ell=1}^{L} (n_{\\ell-1} \\cdot n_\\ell + n_\\ell)$.'
          }
        ]
      },
      {
        heading: '2. Các hàm kích hoạt và cách chọn tầng đầu ra',
        bullets: [
          'ReLU là hàm kích hoạt phổ biến nhất cho tầng ẩn: $\\sigma(v) = \\max(0, v)$, có đạo hàm bằng $1$ khi $v > 0$ và bằng $0$ khi $v < 0$. Hàm này hạn chế hiện tượng triệt tiêu gradient (vanishing gradient), nhưng nếu đầu vào âm liên tục thì nơ-ron bị tắt ("dying ReLU").',
          'Sigmoid nén đầu vào vào khoảng $(0, 1)$ với đạo hàm $\\sigma\'(v) = \\sigma(v)(1 - \\sigma(v)) \\le 0.25$ (đạt cực đại tại $v = 0$). Khi nhân dồn qua nhiều tầng sâu, các giá trị nhỏ hơn $0.25$ làm gradient teo nhanh về $0$.',
          'Tanh đưa đầu ra về khoảng $(-1, 1)$ đối xứng quanh $0$ với đạo hàm $1 - \\tanh^2(v)$.',
          'Cách chọn hàm kích hoạt tầng đầu ra $\\tau$ tùy theo bài toán: hồi quy dùng hàm đồng nhất Identity ($\\tau(v) = v$); phân loại nhị phân dùng Sigmoid kèm Binary Cross-Entropy; phân loại đa lớp ($g \\ge 3$) dùng Softmax kèm Multi-class Cross-Entropy.'
        ],
        formulas: [
          {
            label: 'Công thức ReLU, Sigmoid và Softmax',
            math: '$$\\text{ReLU}(v) = \\max(0, v), \\qquad \\sigma_{\\text{sig}}(v) = \\frac{1}{1 + e^{-v}}, \\qquad \\text{Softmax}_k(v) = \\frac{e^{v_k}}{\\sum_{j=1}^{g} e^{v_j}}$$',
            note: 'Một vài mốc dễ nhẩm: $\\sigma_{\\text{sig}}(0) = 0.5$, và tổng tất cả các thành phần sau Softmax luôn bằng $1$.'
          }
        ]
      },
      {
        heading: '3. Lan truyền ngược (Backpropagation) và huấn luyện',
        bullets: [
          'Lan truyền ngược dùng quy tắc dây chuyền (Chain Rule) tính đạo hàm từ tầng đầu ra ngược về từng tầng ẩn để cập nhật $W, b$ bằng SGD hoặc Adam mà không phải tính lặp lại các đạo hàm trung gian.',
          'Hàm rủi ro thực nghiệm của MLP không lồi, chứa nhiều cực tiểu cục bộ và điểm yên ngựa. Khi khởi tạo, ta phải gán trọng số ngẫu nhiên nhỏ để phá vỡ tính đối xứng; nếu đặt toàn bộ bằng $0$, mọi nơ-ron trong cùng tầng sẽ học giống hệt nhau.',
          'Các kỹ thuật phổ biến giúp giảm quá khớp cho MLP là Weight decay (phạt L2), dừng sớm (Early stopping) và Dropout.'
        ],
        formulas: [
          {
            label: 'Đạo hàm lan truyền ngược 1 bước với mất mát L2 ($L = \\frac{1}{2}(y - f(x))^2$, đầu ra Identity)',
            math: '$$\\frac{\\partial L}{\\partial u_j} = (f(x) - y)\\,z_{j,\\text{out}}, \\qquad \\frac{\\partial L}{\\partial c} = f(x) - y, \\qquad \\frac{\\partial L}{\\partial W_{ij}} = (f(x) - y)\\,u_j\\,\\sigma\'(z_{j,\\text{in}})\\,x_i$$',
            note: 'Với ReLU, $\\sigma\'(z_{j,\\text{in}}) = 1$ nếu $z_{j,\\text{in}} > 0$ và bằng $0$ nếu $z_{j,\\text{in}} < 0$.'
          }
        ]
      }
    ],
    example: {
      title: 'Ví dụ tính tay: Lan truyền xuôi MLP ReLU (Câu 10 Đề mẫu HUCE) và Softmax',
      body: `
        <p><strong>Bài 1 (Lan truyền xuôi, Câu 10 Đề mẫu HUCE):</strong> Cho $x = (2, -1)^\\top$, $W = \\begin{pmatrix} 3 & -2 \\\\ 4 & 1 \\end{pmatrix}$ (cột 1 nối vào nơ-ron ẩn 1, cột 2 nối vào nơ-ron ẩn 2), $b = (-5, 1)^\\top$, $u = (2, -3)^\\top$ và $c = 4$.<br/>
        1. Tính tổng có trọng số tầng ẩn theo từng cột của $W$: $z_{1,\\text{in}} = 3(2) + 4(-1) - 5 = -3$ và $z_{2,\\text{in}} = (-2)(2) + 1(-1) + 1 = -4$.<br/>
        2. Qua hàm ReLU: $z_{\\text{out}} = (\\max(0,-3), \\max(0,-4))^\\top = (0, 0)^\\top$.<br/>
        3. Tính đầu ra hồi quy: $f(x) = 2(0) + (-3)(0) + 4 = 4$.</p>
        <p><strong>Bài 2 (Softmax):</strong> Với vector điểm số $v = (0, 0, \\ln 2)^\\top$, ta tính $e^0 = 1$, $e^0 = 1$, $e^{\\ln 2} = 2$ (tổng bằng $4$), suy ra $\\text{Softmax}(v) = (0.25, 0.25, 0.50)^\\top$.</p>
      `
    },
    traps: [
      'Lấy nhầm từng hàng của ma trận $W$ thay vì từng cột để nhân với $x$. Khi đề ghi $z_{\\text{in}} = W^\\top x + b$ (cột $j$ ứng với nơ-ron ẩn $j$), hãy nhân cột $j$ với $x$.',
      'Quên cộng hệ số chệch $b$ hoặc $c$. Ngay cả khi ReLU đưa $z_{\\text{out}}$ về $(0, 0)^\\top$, đầu ra vẫn còn lại $c$ chứ không phải $0$.',
      'Quên cộng số lượng bias khi đếm tổng tham số của mạng MLP. Mỗi tầng kết nối $n_{\\text{in}}$ vào $n_{\\text{out}}$ có $n_{\\text{in}}\\cdot n_{\\text{out}} + n_{\\text{out}}$ tham số.'
    ],
    formulaRows: [
      { name: 'Lan truyền xuôi MLP (1 tầng ẩn)', math: '$z_{\\text{in}} = W^\\top x + b$, $z_{\\text{out}} = \\sigma(z_{\\text{in}})$, $f(x) = \\tau(u^\\top z_{\\text{out}} + c)$', note: 'Cột $j$ của $W$ là trọng số đi vào nơ-ron ẩn $j$' },
      { name: 'Hàm ReLU và Sigmoid', math: '$\\max(0, v)$ và $\\frac{1}{1+e^{-v}}$', note: 'Đạo hàm Sigmoid đạt tối đa $0.25$ tại $v = 0$' },
      { name: 'Hàm Softmax (đa lớp)', math: '$\\text{Softmax}_k(v) = \\frac{e^{v_k}}{\\sum_{j=1}^g e^{v_j}}$', note: 'Đầu ra tạo thành phân phối xác suất có tổng bằng $1$' },
      { name: 'Số tham số MLP ($p \\to m \\to g$)', math: '$(p\\cdot m + m) + (m\\cdot g + g)$', note: 'Đã gồm cả hệ số chệch $b$ và $c$' },
      { name: 'Đạo hàm tầng ẩn (L2 và Identity)', math: '$\\frac{\\partial L}{\\partial W_{ij}} = (f(x)-y) u_j \\sigma\'(z_{j,\\text{in}}) x_i$', note: 'Áp dụng quy tắc dây chuyền (Backpropagation)' }
    ]
  }
];

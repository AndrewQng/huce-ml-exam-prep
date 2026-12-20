export const CH3_4 = [
  {
    id: 3,
    code: 'Ch.3',
    title: 'Phân loại (Logistic, LDA, QDA & Naive Bayes)',
    shortTitle: 'Logistic, LDA, QDA & Naive Bayes',
    source: 'Chuong3.pdf (64 trang) · Câu 3 & Câu 4 đề mẫu LMS',
    summary:
      'Trọn bộ 6 phần của Chương 3: ba dạng đầu ra của bộ phân loại, so sánh tiếp cận Sinh và Phân biệt, hình học siêu phẳng và Nearest Centroid, Hồi quy Logistic (Sigmoid, Odds/Logit, Log-loss và bẫy tối ưu), Phân tích phân biệt LDA/QDA cùng bộ phân loại Naive Bayes và làm mượt Laplace.',
    sections: [
      {
        heading: '1. Bài toán phân loại, 3 dạng đầu ra và miền quyết định',
        slideRef: 'Slide 1-14',
        paragraphs: [
          'Trong phân loại, biến mục tiêu $y$ nhận giá trị rời rạc thuộc tập hữu hạn $g$ lớp $\\mathcal{Y} = \\{1, \\dots, g\\}$ (nhị phân khi $g = 2$, đa lớp khi $g > 2$). Bộ dữ liệu hoa diên vĩ Iris xuất hiện trở lại với ghi chú lịch sử quan trọng: chính Ronald Fisher (1936) đã dùng tập dữ liệu này lần đầu để minh họa phương pháp Phân tích phân biệt tuyến tính (LDA).',
          'Một mô hình phân loại không nhất thiết chỉ xuất ra nhãn cứng. Slide phân tách rõ 3 cấp độ đầu ra với lượng thông tin tăng dần: nhãn cứng $h(x)$, điểm số liên tục $f(x)$ và xác suất hậu nghiệm $\\pi(x)$. Trong thực tế, dự đoán xác suất hoặc điểm số luôn giàu thông tin hơn vì ta có thể thay đổi ngưỡng cắt $c$ sau khi huấn luyện tùy vào chi phí nhầm lẫn của từng bài toán.'
        ],
        bullets: [
          'Đầu ra nhãn cứng $h: \\mathcal{X} \\to \\mathcal{Y}$ chỉ cho biết lớp dự đoán cuối cùng, không phản ánh mức độ chắc chắn.',
          'Đầu ra điểm số $f: \\mathcal{X} \\to \\mathbb{R}^g$ (hoặc $\\mathbb{R}$ trong nhị phân) biểu thị mức độ ủng hộ cho từng lớp; chọn lớp có điểm cao nhất $h(x) = \\arg\\max_k f_k(x)$.',
          'Đầu ra xác suất hậu nghiệm $\\pi_k(x) \\approx P(y = k \\mid x)$ thỏa mãn $\\pi_k(x) \\in [0, 1]$ và $\\sum_{k=1}^g \\pi_k(x) = 1$. Với bài toán nhị phân, đặt ngưỡng $c \\in (0, 1)$ ta gán nhãn $1$ nếu $\\pi(x) \\ge c$ (ngưỡng chuẩn $c = 0.5$ ứng với chi phí lỗi đối xứng).',
          'Không gian đặc trưng $\\mathcal{X}$ được chia thành các miền quyết định (decision regions) $\\mathcal{X}_k = \\{x \\in \\mathcal{X} : h(x) = k\\}$. Tập các điểm mà hai lớp cao nhất hòa điểm nhau $f_i(x) = f_j(x)$ tạo nên ranh giới quyết định (decision boundary).'
        ]
      },
      {
        heading: '2. Tiếp cận Sinh (Generative) vs Tiếp cận Phân biệt (Discriminant)',
        slideRef: 'Slide 15-21',
        paragraphs: [
          'Để xây dựng bộ phân loại, slide chia các thuật toán thành hai trường phái tư duy lớn. Tiếp cận Phân biệt học trực tiếp ranh giới quyết định hoặc xác suất hậu nghiệm $P(y \\mid x)$ mà không cần biết dữ liệu bên trong mỗi lớp phân phối như thế nào. Ngược lại, Tiếp cận Sinh mô hình hóa cách dữ liệu $x$ được sinh ra trong từng lớp $p(x \\mid y = k)$ cùng xác suất tiên nghiệm $\\pi_k = P(y = k)$, rồi dùng định lý Bayes để suy ngược ra $P(y = k \\mid x)$.'
        ],
        table: {
          caption: 'So sánh Tiếp cận Sinh và Tiếp cận Phân biệt (Slide 15-21)',
          headers: ['Tiêu chí', 'Tiếp cận Sinh (Generative)', 'Tiếp cận Phân biệt (Discriminant)'],
          rows: [
            ['Đối tượng mô hình hóa', 'Phân phối lớp $p(x \\mid y = k)$ và tiên nghiệm $\\pi_k$, suy ra hậu nghiệm qua Bayes', 'Trực tiếp ranh giới quyết định hoặc $P(y = k \\mid x)$'],
            ['Đại diện trong môn học', 'LDA, QDA, Naive Bayes', 'Hồi quy Logistic, Cây quyết định CART, $k$-NN, Mạng nơ-ron MLP'],
            ['Khả năng sinh dữ liệu mới', 'Có thể lấy mẫu dữ liệu giả lập $(x, y)$ từ phân phối đã học', 'Không thể sinh mẫu $x$ mới'],
            ['Độ nhạy với giả định phân phối', 'Hiệu quả cao khi dữ liệu ít và khớp giả định chuẩn; giảm mạnh nếu giả định sai', 'Ít giả định hơn về $p(x \\mid y)$, thường chính xác hơn khi dữ liệu lớn']
          ]
        }
      },
      {
        heading: '3. Bộ phân loại tuyến tính, Nearest Centroid và biến đổi đặc trưng',
        slideRef: 'Slide 22-30',
        paragraphs: [
          'Một bộ phân loại được gọi là tuyến tính nếu các hàm điểm số có dạng tuyến tính theo đặc trưng: $f_k(x) = w_k^\\top x + b_k$. Khi đó ranh giới quyết định giữa hai lớp $i$ và $j$ là tập điểm thỏa mãn $(w_i - w_j)^\\top x + (b_i - b_j) = 0$, về mặt hình học là một siêu phẳng (đường thẳng trong 2D, mặt phẳng trong 3D) chia không gian thành các nửa không gian lồi.',
          'Ví dụ trực quan nhất trong slide là bộ phân loại Tâm gần nhất (Nearest Centroid): mỗi lớp $k$ được đại diện bởi tâm trung bình $\\mu_k$, và điểm mới $x$ được gán vào lớp có khoảng cách Euclid $\\|x - \\mu_k\\|_2$ nhỏ nhất. Khi khai triển $\\|x - \\mu_1\\|_2^2 = \\|x - \\mu_2\\|_2^2$, số hạng bậc hai $x^\\top x$ ở hai vế tự triệt tiêu, để lại đúng phương trình đường trung trực $(\\mu_1 - \\mu_2)^\\top x - \\frac{1}{2}(\\|\\mu_1\\|_2^2 - \\|\\mu_2\\|_2^2) = 0$.'
        ],
        bullets: [
          'Tương tự hồi quy đa thức ở Chương 2, nếu dữ liệu gốc không tách được bằng đường thẳng (ví dụ lớp 1 nằm ở giữa $-1 < x < 1$, lớp 0 nằm hai bên), ta chỉ cần ánh xạ đặc trưng sang không gian mới như $\\phi(x) = (x, |x|)$ hoặc $(x, x^2)$ thì một siêu phẳng trong không gian mới sẽ tách sạch hai lớp.',
          'Một bộ phân loại có thể tuyến tính dù thuộc trường phái Phân biệt (Hồi quy Logistic) hay trường phái Sinh (LDA).'
        ],
        formulas: [
          {
            label: 'Ranh giới siêu phẳng và Nearest Centroid',
            math: '$$(w_i - w_j)^\\top x + (b_i - b_j) = 0, \\qquad \\text{Nearest Centroid: } (\\mu_1 - \\mu_2)^\\top x = \\frac{\\|\\mu_1\\|_2^2 - \\|\\mu_2\\|_2^2}{2}$$',
            note: 'Vector pháp tuyến của siêu phẳng là $(w_i - w_j)$, vuông góc với ranh giới quyết định.'
          }
        ]
      },
      {
        heading: '4. Hồi quy Logistic: Sigmoid, Odds, Logit, Log-loss và 4 bẫy tối ưu',
        slideRef: 'Slide 31-41',
        paragraphs: [
          'Nếu đem hồi quy tuyến tính OLS đi dự đoán nhãn $0/1$, đầu ra $\\theta^\\top x$ có thể vượt ra ngoài đoạn $[0, 1]$ nên không diễn giải được thành xác suất và dễ bị điểm ngoại lai nằm rất sâu trong vùng đúng kéo lệch ranh giới. Hồi quy Logistic khắc phục bằng cách bọc hàm điểm số tuyến tính $f(x) = \\theta^\\top x$ qua hàm Sigmoid $s(f) = \\frac{1}{1 + e^{-f}}$ để ép mọi số thực vào khoảng mở $(0, 1)$.',
          'Về mặt hình học trên trục 1 chiều $s(\\theta_0 + \\theta_1 x)$, điểm uốn nơi xác suất bằng $0.5$ nằm tại $x = -\\theta_0 / \\theta_1$, còn độ dốc tại điểm uốn tỷ lệ thuận với $\\theta_1$ ($|\\theta_1|$ càng lớn thì đường chữ S càng dốc đứng). Lấy tỷ số xác suất thuận nghịch (Odds) và logarit tự nhiên của nó (Logit), ta thấy ngay Hồi quy Logistic mô hình hóa log-odds như một hàm tuyến tính theo đặc trưng $x$.'
        ],
        bullets: [
          'Ví dụ Odds và Logit trên slide: nếu $\\pi(x) = 0.75$ thì $\\text{Odds} = \\frac{0.75}{1 - 0.75} = 3$ (tỷ lệ $3:1$), còn $\\text{Logit} = \\ln(3) \\approx 1.10$. Khi $x_j$ tăng thêm $1$ đơn vị, log-odds cộng thêm $\\theta_j$, tương đương Odds nhân lên $e^{\\theta_j}$ lần.',
          'Ước lượng tham số $\\theta$ dựa trên Hợp lý cực đại (MLE) cho phân phối Bernoulli, tương đương tối thiểu hóa hàm mất mát Log-loss (Binary Cross-Entropy). Viết trực tiếp theo điểm số $f = \\theta^\\top x$, slide 41 rút gọn thành $L(y, f) = -y f + \\ln(1 + e^f)$ để tính đạo hàm cực gọn: $\\frac{\\partial L}{\\partial f} = \\pi(x) - y$.',
          'Bốn lưu ý tối ưu hóa quan trọng trong slide: (1) Nếu dùng mất mát L2 $(y - s(\\theta^\\top x))^2$ lên hàm Sigmoid thì bài toán trở nên <strong>không lồi</strong>, rất dễ kẹt cực tiểu cục bộ; (2) Log-loss theo $\\theta$ là hàm lồi nhưng không có nghiệm đóng giải tích nên phải giải bằng lặp số (GD hoặc Newton-Raphson); (3) Khi dữ liệu tách tuyến tính hoàn toàn (linearly separable), chuẩn $\\|\\theta\\| \\to \\infty$ để đẩy xác suất sát $0$ và $1$, khiến MLE không hội tụ hữu hạn; (4) Luôn kiểm tra kỹ dấu $y \\in \\{0, 1\\}$ so với dạng $y \\in \\{-1, +1\\}$.'
        ],
        formulas: [
          {
            label: 'Hàm Sigmoid, Odds và Logit',
            math: '$$\\pi(x) = s(\\theta^\\top x) = \\frac{1}{1 + e^{-\\theta^\\top x}}, \\qquad \\text{Odds} = \\frac{\\pi(x)}{1 - \\pi(x)} = e^{\\theta^\\top x}, \\qquad \\text{Logit} = \\ln\\frac{\\pi(x)}{1 - \\pi(x)} = \\theta^\\top x$$',
            note: 'Ranh giới tại ngưỡng $c = 0.5$ tương đương $\\theta^\\top x = 0$ (siêu phẳng tuyến tính).'
          },
          {
            label: 'Hàm Log-loss (Bernoulli âm) và Gradient',
            math: '$$L(y, \\pi) = -y\\ln\\pi - (1-y)\\ln(1-\\pi) = -yf + \\ln(1 + e^f), \\qquad \\nabla_\\theta \\mathcal{R}_{\\text{emp}}(\\theta) = \\sum_{i=1}^{n} \\big(\\pi(x^{(i)}) - y^{(i)}\\big) x^{(i)}$$',
            note: 'Rất dễ nhớ: đạo hàm tại mỗi điểm chỉ là hiệu (xác suất dự đoán trừ nhãn thật) nhân với vector đặc trưng $x^{(i)}$.'
          }
        ]
      },
      {
        heading: '5. Phân tích phân biệt LDA và QDA: Hàm phân biệt, tham số và ví dụ 1D/2D',
        slideRef: 'Slide 42-56',
        paragraphs: [
          'Cả LDA và QDA đều đi theo tiếp cận Sinh bằng cách giả định mật độ có điều kiện của mỗi lớp $p(x \\mid y = k)$ tuân theo phân phối Chuẩn đa biến $\\mathcal{N}(\\mu_k, \\Sigma_k)$, rồi dùng định lý Bayes để tính xác suất hậu nghiệm. Sự khác biệt duy nhất về giả định nằm ở ma trận hiệp phương sai: LDA giả định mọi lớp dùng chung một ma trận hiệp phương sai $\\Sigma_1 = \\dots = \\Sigma_g = \\Sigma$, còn QDA cho phép mỗi lớp có ma trận $\\Sigma_k$ riêng.',
          'Hệ quả toán học từ giả định này cực kỳ rõ ràng. Trong LDA, khi lấy logarit tích $\\pi_k p(x \\mid y = k)$, số hạng bậc hai $-\\frac{1}{2} x^\\top \\Sigma^{-1} x$ giống hệt nhau ở mọi lớp nên bị triệt tiêu hoàn toàn khi so sánh lớp, để lại hàm phân biệt tuyến tính $f_k(x) = w_{0k} + x^\\top w_k$ với ranh giới là siêu phẳng. Trong QDA, vì $\\Sigma_k$ khác nhau giữa các lớp nên $-\\frac{1}{2} x^\\top \\Sigma_k^{-1} x$ và $-\\frac{1}{2}\\ln|\\Sigma_k|$ không triệt tiêu, sinh ra ranh giới bậc hai (parabol, elip, hyperbol). Ở ví dụ chiều cao 1 chiều (slide 51), phương sai khác nhau khiến QDA chia trục số thành 3 khoảng rời nhau: $x < 159.6$ (Nam), $159.6 < x < 175.5$ (Nữ), và $x > 175.5$ (Nam).',
          'Bài thí nghiệm benchmark ở slide 56 chỉ ra một bài học thực tế đắt giá: ngay cả khi dữ liệu được sinh từ đúng phân phối của QDA (các lớp có $\\Sigma_k$ khác nhau), khi tăng số chiều đặc trưng $p$ lên cao trong khi $n$ hữu hạn, QDA phải ước lượng quá nhiều tham số hiệp phương sai nên phương sai ước lượng bùng nổ và thường thua ngược lại LDA.'
        ],
        bullets: [
          'Ví dụ dịch chuyển xác suất tiên nghiệm 1 chiều trong slide 45-46: xét người cao $172\\text{ cm}$ có mật độ $p(x \\mid \\text{Nam}) = 0.0135$ và $p(x \\mid \\text{Nữ}) = 0.088$. Khi hai lớp bằng nhau ($\\pi_{\\text{Nam}} = \\pi_{\\text{Nữ}}$), xác suất hậu nghiệm là Nam bằng $\\frac{0.0135}{0.0135 + 0.088} \\approx 13.3\\%$. Khi số lượng Nữ gấp đôi Nam ($\\pi_{\\text{Nam}} = 1/3, \\pi_{\\text{Nữ}} = 2/3$), xác suất hậu nghiệm là Nam tụt gần một nửa xuống còn $\\mathbf{7.12\\%}$ vì ranh giới bị kéo về phía lớp thiểu số.',
          'Ước lượng tham số từ dữ liệu huấn luyện (slide 53): $\\hat{\\pi}_k = n_k / n$, $\\hat{\\mu}_k = \\frac{1}{n_k}\\sum_{i: y^{(i)}=k} x^{(i)}$. Với QDA, ma trận hiệp phương sai từng lớp dùng mẫu số $(n_k - 1)$; với LDA, ma trận gộp chung dùng mẫu số $(n - g)$.'
        ],
        table: {
          caption: 'So sánh số tham số và tính chất của LDA, QDA và Gaussian Naive Bayes ($p$ đặc trưng, $g$ lớp)',
          headers: ['Mô hình', 'Giả định hiệp phương sai', 'Số tham số hiệp phương sai', 'Dạng ranh giới quyết định'],
          rows: [
            ['LDA', 'Dùng chung 1 ma trận đầy đủ $\\Sigma$', '$\\frac{p(p+1)}{2}$', 'Tuyến tính (siêu phẳng)'],
            ['QDA', 'Mỗi lớp có 1 ma trận đầy đủ $\\Sigma_k$', '$g \\cdot \\frac{p(p+1)}{2}$', 'Bậc hai (phi tuyến, có thể tách rời miền)'],
            ['Gaussian Naive Bayes', 'Mỗi lớp có ma trận đường chéo $\\text{diag}(\\sigma_{k1}^2, \\dots, \\sigma_{kp}^2)$', '$g \\cdot p$', 'Bậc hai (nhưng bỏ qua tương quan giữa các đặc trưng)']
          ]
        },
        formulas: [
          {
            label: 'Hàm phân biệt LDA (tuyến tính) và QDA (bậc hai)',
            math: '$$\\text{LDA: } f_k(x) = \\underbrace{\\ln \\pi_k - \\frac{1}{2}\\mu_k^\\top \\Sigma^{-1} \\mu_k}_{w_{0k}} + x^\\top \\underbrace{\\Sigma^{-1}\\mu_k}_{w_k}$$',
            note: 'Với QDA, hàm phân biệt bậc hai là $\\delta_k(x) = \\ln \\pi_k - \\frac{1}{2}\\ln|\\Sigma_k| - \\frac{1}{2}\\mu_k^\\top \\Sigma_k^{-1}\\mu_k + x^\\top \\Sigma_k^{-1}\\mu_k - \\frac{1}{2}x^\\top \\Sigma_k^{-1} x$.'
          },
          {
            label: 'Ước lượng hiệp phương sai mẫu của QDA và LDA',
            math: '$$\\hat{\\Sigma}_k = \\frac{1}{n_k - 1}\\sum_{i: y^{(i)}=k} (x^{(i)} - \\hat{\\mu}_k)(x^{(i)} - \\hat{\\mu}_k)^\\top, \\qquad \\hat{\\Sigma} = \\frac{1}{n - g}\\sum_{k=1}^g \\sum_{i: y^{(i)}=k} (x^{(i)} - \\hat{\\mu}_k)(x^{(i)} - \\hat{\\mu}_k)^\\top$$',
            note: 'Lưu ý sự khác biệt mẫu số: $n_k - 1$ cho từng lớp trong QDA và $n - g$ cho ma trận gộp chung trong LDA.'
          }
        ]
      },
      {
        heading: '6. Naive Bayes: Độc lập có điều kiện, làm mượt Laplace và lọc thư rác',
        slideRef: 'Slide 57-64',
        paragraphs: [
          'Naive Bayes cũng là mô hình sinh dùng định lý Bayes, nhưng đặt một giả định đơn giản hóa rất mạnh (gọi là giả định ngây thơ): khi đã biết nhãn lớp $y = k$, tất cả $p$ đặc trưng $x_1, \\dots, x_p$ độc lập có điều kiện với nhau. Nhờ đó mật độ liên hợp nhiều chiều tách gọn thành tích của $p$ phân phối đơn biến: $p(x \\mid y = k) = \\prod_{j=1}^p p(x_j \\mid y = k)$.',
          'Nhờ phép tách tích này, Naive Bayes xử lý dữ liệu hỗn hợp (vừa có biến số liên tục vừa có biến định danh) cực kỳ tự nhiên: biến liên tục dùng mật độ Chuẩn đơn biến $\\mathcal{N}(\\mu_{kj}, \\sigma_{kj}^2)$ (chính là trường hợp QDA với ma trận hiệp phương sai đường chéo), còn biến định danh dùng xác suất tần suất hạng mục $p_{kjm}$.',
          'Điểm yếu chí tử của ước lượng tần suất thuần túy là bẫy xác suất bằng $0$. Ví dụ tập Titanic trên slide 62: nếu không có hành khách hạng 1 nào thiệt mạng trong tập mẫu, ta thu được $\\hat{p}(x_{\\text{hạng}}=1 \\mid y=\\text{thiệt mạng}) = 0$. Do công thức nhân tích tất cả các đặc trưng lại với nhau, chỉ một thừa số bằng $0$ sẽ xóa sạch toàn bộ thông tin từ các đặc trưng khác và ép xác suất lớp đó về $0$. Giải pháp chuẩn là làm mượt Laplace (add-one smoothing), tương đương đặt phân phối tiên nghiệm Dirichlet đều lên các hạng mục.'
        ],
        bullets: [
          'Công thức lọc thư rác (Spam filtering, slide 64): biểu diễn thư theo mô hình túi từ (Bag of Words). Dù giả định các từ độc lập là sai hiển nhiên trong ngôn ngữ thực tế (từ "trúng" và "thưởng" luôn đi cùng nhau), Naive Bayes vẫn xếp hạng rất tốt để chọn đúng lớp $\\arg\\max_k$, dù các con số xác suất đầu ra thường bị đẩy sát về $0$ hoặc $1$ (quá tự tin).'
        ],
        formulas: [
          {
            label: 'Độc lập có điều kiện và Làm mượt Laplace',
            math: '$$P(y = k \\mid x) \\propto \\pi_k \\prod_{j=1}^{p} p(x_j \\mid y = k), \\qquad \\hat{p}_{kjm} = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j}$$',
            note: 'Trong đó $n_{kjm}$ là số mẫu thuộc lớp $k$ có đặc trưng $x_j$ nhận giá trị $m$, $n_k$ là số mẫu lớp $k$, $M_j$ là số giá trị phân biệt của đặc trưng $x_j$, thường chọn $\\alpha = 1$.'
          }
        ]
      }
    ],
    examples: [
      {
        title: 'Ví dụ 1 (Chuẩn Câu 3 đề mẫu HUCE LMS): Hồi quy Logistic, Odds và Logit',
        body: '<p>Cho mô hình Logistic $\\theta_0 = -1.5, \\theta_1 = 0.8, \\theta_2 = 0.5$ tại điểm $x = (2, 1)^\\top$. Tính xác suất $\\pi(x)$, Odds và Logit.</p><p><strong>Bước 1 (Điểm số tuyến tính = Logit):</strong> $f(x) = -1.5 + 0.8(2) + 0.5(1) = -1.5 + 1.6 + 0.5 = \\mathbf{0.6}$.</p><p><strong>Bước 2 (Xác suất qua Sigmoid):</strong> $\\pi(x) = \\frac{1}{1 + e^{-0.6}} \\approx \\frac{1}{1 + 0.5488} \\approx \\mathbf{0.6457}$ (với ngưỡng $c = 0.5$, gán nhãn lớp $1$).</p><p><strong>Bước 3 (Odds):</strong> $\\text{Odds} = e^{0.6} \\approx \\mathbf{1.8221}$, kiểm tra lại $\\frac{0.6457}{1 - 0.6457} \\approx 1.822$.</p>'
      },
      {
        title: 'Ví dụ 2 (Slide 45-46): Ảnh hưởng của xác suất tiên nghiệm trong LDA 1 chiều',
        body: '<p>Tại chiều cao $x = 172\\text{ cm}$, mật độ hai lớp là $p(x \\mid \\text{Nam}) = 0.0135$ và $p(x \\mid \\text{Nữ}) = 0.088$. Tính $P(\\text{Nam} \\mid x)$ trong hai kịch bản.</p><p><strong>Kịch bản A ($\\pi_{\\text{Nam}} = \\pi_{\\text{Nữ}} = 0.5$):</strong> Tiên nghiệm triệt tiêu nên $P(\\text{Nam} \\mid x) = \\frac{0.0135}{0.0135 + 0.088} = \\frac{0.0135}{0.1015} \\approx \\mathbf{0.1330}$ ($13.3\\%$).</p><p><strong>Kịch bản B ($\\pi_{\\text{Nam}} = 1/3, \\pi_{\\text{Nữ}} = 2/3$):</strong> $P(\\text{Nam} \\mid x) = \\frac{0.0135 \\cdot (1/3)}{0.0135 \\cdot (1/3) + 0.088 \\cdot (2/3)} = \\frac{0.0045}{0.0045 + 0.05867} \\approx \\mathbf{0.0712}$ ($7.12\\%$).</p>'
      },
      {
        title: 'Ví dụ 3 (Slide 54-55): Ước lượng đầy đủ tham số QDA 2 chiều với $n = 5$',
        body: '<p>Lớp 1 ($n_1 = 2$): $x_1 = (1, 2)^\\top, x_2 = (2, 3)^\\top$. Lớp 2 ($n_2 = 3$): $x_3 = (6, 8)^\\top, x_4 = (7, 9)^\\top, x_5 = (8, 10)^\\top$.</p><p><strong>1. Tiên nghiệm:</strong> $\\hat{\\pi}_1 = 2/5 = 0.4$, $\\hat{\\pi}_2 = 3/5 = 0.6$.</p><p><strong>2. Trung bình mẫu:</strong> $\\hat{\\mu}_1 = \\frac{1}{2}\\begin{pmatrix} 3 \\\\ 5 \\end{pmatrix} = \\begin{pmatrix} 1.5 \\\\ 2.5 \\end{pmatrix}$, $\\hat{\\mu}_2 = \\frac{1}{3}\\begin{pmatrix} 21 \\\\ 27 \\end{pmatrix} = \\begin{pmatrix} 7 \\\\ 9 \\end{pmatrix}$.</p><p><strong>3. Hiệp phương sai từng lớp:</strong> Với lớp 1, độ lệch của $x_1, x_2$ là $\\pm(0.5, 0.5)^\\top$, mỗi tích ngoài là $\\begin{pmatrix} 0.25 & 0.25 \\\\ 0.25 & 0.25 \\end{pmatrix}$, chia cho $n_1 - 1 = 1$ thu được $\\hat{\\Sigma}_1 = \\mathbf{\\begin{pmatrix} 0.5 & 0.5 \\\\ 0.5 & 0.5 \\end{pmatrix}}$. Với lớp 2, độ lệch của $x_3, x_4, x_5$ lần lượt là $(-1,-1)^\\top, (0,0)^\\top, (1,1)^\\top$, tổng tích ngoài chia cho $n_2 - 1 = 2$ cho $\\hat{\\Sigma}_2 = \\mathbf{\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}}$.</p>'
      },
      {
        title: 'Ví dụ 4 (Chuẩn Câu 4 đề mẫu HUCE LMS): Naive Bayes với làm mượt Laplace',
        body: '<p>Tập huấn luyện có $n = 10$ mẫu ($n_1 = 4$ thuộc lớp Dương, $n_0 = 6$ thuộc lớp Âm). Đặc trưng hạng mục $x_1$ có $M_1 = 3$ giá trị phân biệt $\\{A, B, C\\}$. Trong lớp Dương, giá trị $C$ chưa từng xuất hiện ($n_{1,1,C} = 0$). Tính xác suất có điều kiện $\\hat{p}(x_1 = C \\mid y = 1)$ với Laplace $\\alpha = 1$.</p><p>Nếu không làm mượt, xác suất là $0/4 = 0$ (gây triệt tiêu cả tích Bayes). Áp dụng công thức Laplace với $M_1 = 3$ và $\\alpha = 1$: $\\hat{p}(x_1 = C \\mid y = 1) = \\frac{0 + 1}{4 + 1 \\times 3} = \\frac{1}{7} \\approx \\mathbf{0.1429}$.</p>'
      }
    ],
    traps: [
      'Nhầm dấu mũ trong Sigmoid: $\\sigma(z) = \\frac{1}{1 + e^{-z}}$, KHÔNG phải $\\frac{1}{1 + e^{z}}$. Khi $z > 0$ thì $\\sigma(z) > 0.5$; khi $z < 0$ thì $\\sigma(z) < 0.5$.',
      'Quên chia chuẩn hóa tổng các lớp ở mẫu số trong định lý Bayes: tích $\\pi_k p(x \\mid y = k)$ chỉ tỷ lệ thuận với hậu nghiệm; muốn ra xác suất thực phải chia cho $\\sum_{j=1}^g \\pi_j p(x \\mid y = j)$.',
      'Sai mẫu số khi làm mượt Laplace: mẫu số phải cộng $\\alpha \\cdot M_j$ (số giá trị phân biệt của <strong>riêng đặc trưng $x_j$ đó</strong>), không phải cộng $\\alpha$ hay số lớp $g$.',
      'Nhầm mẫu số ma trận hiệp phương sai mẫu: QDA chia cho $n_k - 1$ từng lớp, còn LDA ma trận gộp chung chia cho $n - g$.',
      'Tưởng QDA luôn tốt hơn LDA khi các lớp có hiệp phương sai khác nhau: khi $p$ lớn so với $n$, QDA ước lượng quá nhiều tham số ($g \\cdot p(p+1)/2$) nên dễ quá khớp và thua LDA.'
    ],
    formulaRows: [
      {
        name: 'Hàm Sigmoid, Odds & Logit',
        math: '$\\pi(x) = \\frac{1}{1 + e^{-\\theta^\\top x}},\\; \\ln\\frac{\\pi(x)}{1-\\pi(x)} = \\theta^\\top x$',
        note: 'Hồi quy Logistic có ranh giới tuyến tính tại $\\theta^\\top x = 0$.'
      },
      {
        name: 'Log-loss & Gradient Logistic',
        math: '$L(y, f) = -yf + \\ln(1 + e^f),\\; \\frac{\\partial L}{\\partial f} = \\pi(x) - y$',
        note: 'Hàm lồi theo $\\theta$, không có nghiệm đóng; tách tuyến tính hoàn toàn làm $\\|\\theta\\| \\to \\infty$.'
      },
      {
        name: 'Định lý Bayes cho mô hình Sinh',
        math: '$\\pi_k(x) = \\frac{\\pi_k p(x \\mid y = k)}{\\sum_{j=1}^g \\pi_j p(x \\mid y = j)}$',
        note: 'Dùng chung cho LDA, QDA và Naive Bayes.'
      },
      {
        name: 'Hàm phân biệt LDA (chung $\\Sigma$)',
        math: '$f_k(x) = \\ln\\pi_k - \\frac{1}{2}\\mu_k^\\top \\Sigma^{-1}\\mu_k + x^\\top \\Sigma^{-1}\\mu_k$',
        note: 'Số hạng $-\\frac{1}{2}x^\\top \\Sigma^{-1} x$ triệt tiêu nên ranh giới là siêu phẳng.'
      },
      {
        name: 'Hàm phân biệt QDA (riêng $\\Sigma_k$)',
        math: '$\\delta_k(x) = \\ln\\pi_k - \\frac{1}{2}\\ln|\\Sigma_k| - \\frac{1}{2}(x-\\mu_k)^\\top \\Sigma_k^{-1}(x-\\mu_k)$',
        note: 'Số hạng bậc hai không triệt tiêu, ranh giới là mặt bậc hai.'
      },
      {
        name: 'Làm mượt Laplace (Naive Bayes)',
        math: '$\\hat{p}_{kjm} = \\frac{n_{kjm} + \\alpha}{n_k + \\alpha M_j}$',
        note: '$M_j$ là số giá trị phân biệt của đặc trưng $x_j$; thường $\\alpha = 1$.'
      }
    ]
  },
  {
    id: 4,
    code: 'Ch.4',
    title: 'Đánh giá mô hình (Metrics, CV, ROC, AUC & PR)',
    shortTitle: 'Đánh giá mô hình & ROC/AUC',
    source: 'Chuong4.pdf (133 trang) · Câu 5 & Câu 6 đề mẫu LMS',
    summary:
      'Chương dài và quan trọng nhất giáo trình (133 trang slide, 9 phần): sai số tổng quát hóa, trọn bộ 7 độ đo hồi quy, chưa đủ khớp và quá khớp, toàn bộ kỹ thuật lấy mẫu lại và lưu đồ Slide 68, ma trận nhầm lẫn và chi phí bất đối xứng, ROC/AUC, pAUC hiệu chỉnh, AUC đa lớp Hand & Till, đường cong PR và kiểm định Mann-Whitney U.',
    sections: [
      {
        heading: '1. Sai số tổng quát hóa (GE), độ đo tập và mất mát trong/ngoài',
        slideRef: 'Slide 1-12',
        paragraphs: [
          'Mục tiêu tối thượng của học có giám sát không phải đạt điểm tuyệt đối trên dữ liệu đã thấy, mà là dự đoán tốt trên dữ liệu chưa thấy rút từ cùng phân phối $\\mathbb{P}_{xy}$. Để đo chất lượng đó, slide phân biệt hai cấp độ sai số tổng quát hóa (Generalization Error, GE): sai số của một mô hình cố định $\\text{GE}(\\hat{f})$ đã huấn luyện xong, và sai số kỳ vọng của cả bộ học $\\text{GE}(\\mathcal{I}, n)$ lấy trung bình trên mọi tập huấn luyện cỡ $n$ khả dĩ.',
          'Bên cạnh các độ đo tính theo từng điểm rồi lấy trung bình (pointwise loss như MSE, MAE, MCE), nhiều thước đo đánh giá quan trọng chỉ xác định được trên cả một tập dự đoán (set-based performance measure $\\rho(\\mathbf{y}, \\mathbf{F})$), tiêu biểu là $R^2$, $F_1$-score, AUC hay tương quan Spearman. Vì nhiều độ đo ngoài (outer loss) như sai số 0-1 hoặc AUC không khả vi hay thuộc lớp NP-hard, trong thực tế ta tối ưu một hàm mất mát thay thế trơn bên trong (inner loss như Log-loss hoặc L2) rồi đánh giá mô hình bằng độ đo ngoài đúng yêu cầu bài toán.'
        ],
        formulas: [
          {
            label: 'Sai số tổng quát hóa của mô hình và của bộ học',
            math: '$$\\text{GE}(\\hat{f}) = \\mathbb{E}_{(x,y)\\sim \\mathbb{P}_{xy}}\\big[L(y, \\hat{f}(x))\\big], \\qquad \\text{GE}(\\mathcal{I}, n) = \\mathbb{E}_{\\mathcal{D} \\sim \\mathbb{P}_{xy}^n}\\big[\\text{GE}(\\mathcal{I}(\\mathcal{D}))\\big]$$',
            note: 'Trong thực tế $\\text{GE}$ không biết chính xác nên phải ước lượng bằng tập kiểm thử độc lập hoặc kỹ thuật lấy mẫu lại.'
          }
        ]
      },
      {
        heading: '2. Hệ thống 7 độ đo Hồi quy và bẫy diễn giải $R^2$',
        slideRef: 'Slide 13-28',
        paragraphs: [
          'Chương 4 hệ thống hóa đầy đủ 7 độ đo phổ biến cho hồi quy cùng ưu nhược điểm riêng. Điểm cần đặc biệt lưu ý khi làm bài là đơn vị đo, độ nhạy ngoại lai và trường hợp biên (như $y = 0$ với MAPE).',
          'Slide 22-23 cảnh báo một cái bẫy rất dễ gặp với hệ số xác định $R^2$: mô hình có $R^2$ cao hơn chưa chắc có sai số MSE thấp hơn nếu so sánh trên hai tập dữ liệu có phương sai $\\text{Var}(y)$ khác nhau! Trong ví dụ của slide, tập dữ liệu A có $R^2 = 0.74$ còn tập B có $R^2 = 0.83$, nhưng sai số thực tế ở tập A lại nhỏ hơn vì độ biến thiên tự nhiên của $y$ ở tập B rộng hơn nhiều. Ngoài ra, trên tập kiểm thử (hoặc với mô hình không có hệ số chặn), $R^2$ hoàn toàn có thể nhận giá trị <strong>âm</strong> nếu mô hình tệ hơn cả đường hằng số $\\bar{y}$.'
        ],
        table: {
          caption: 'Bảng tổng hợp 7 độ đo hồi quy theo Chuong4.pdf (Slide 13-28)',
          headers: ['Độ đo', 'Công thức', 'Đặc điểm, đơn vị & lưu ý quan trọng'],
          rows: [
            ['SSE', '$\\sum_{i=1}^n (y^{(i)} - \\hat{y}^{(i)})^2$', 'Phụ thuộc kích thước mẫu $n$, đơn vị bình phương, nhạy ngoại lai'],
            ['MSE', '$\\frac{1}{n}\\sum_{i=1}^n (y^{(i)} - \\hat{y}^{(i)})^2$', 'Không phụ thuộc $n$, nhạy ngoại lai, đơn vị bình phương'],
            ['RMSE', '$\\sqrt{\\text{MSE}}$', 'Cùng đơn vị gốc với $y$, dễ diễn giải hơn MSE, vẫn nhạy ngoại lai'],
            ['MAE', '$\\frac{1}{n}\\sum_{i=1}^n |y^{(i)} - \\hat{y}^{(i)}|$', 'Cùng đơn vị với $y$, bền vững với ngoại lai hơn RMSE'],
            ['MedAE', '$\\text{median}(|y^{(i)} - \\hat{y}^{(i)}|)$', 'Cực kỳ bền vững với ngoại lai (chịu được tới $50\\%$ điểm nhiễu)'],
            ['MAPE', '$\\frac{1}{n}\\sum_{i=1}^n \\left|\\frac{y^{(i)} - \\hat{y}^{(i)}}{y^{(i)}}\\right|$', 'Sai số phần trăm không thứ nguyên; <strong>sụp đổ/vô định khi $y^{(i)} = 0$</strong> và phạt bất đối xứng'],
            ['$R^2$ & Spearman $\\rho$', '$R^2 = 1 - \\frac{\\sum (y^{(i)} - \\hat{y}^{(i)})^2}{\\sum (y^{(i)} - \\bar{y})^2}$', 'So với mô hình hằng số $\\bar{y}$ ($R^2 = 0$); có thể âm trên tập test. Spearman $\\rho$ đo tương quan thứ hạng đơn điệu.']
          ]
        },
        callout: {
          tone: 'info',
          title: 'Dạng tổng quát hóa của $R^2$ trong slide',
          body: 'Khi thay mất mát L2 bằng mất mát L1, ta thay mô hình cơ sở $\\bar{y}$ bằng $\\text{median}(y)$ để được $R^2_{\\text{L1}} = 1 - \\frac{\\sum |y^{(i)} - \\hat{y}^{(i)}|}{\\sum |y^{(i)} - \\text{median}(y)|}$. Chỉ dùng $R^2$ để so sánh các mô hình trên <strong>cùng một tập dữ liệu</strong>.'
        }
      },
      {
        heading: '3. Sai số huấn luyện, Chưa đủ khớp (UF) và Quá khớp (OF)',
        slideRef: 'Slide 29-50',
        paragraphs: [
          'Dùng sai số trên chính tập huấn luyện để đánh giá mô hình luôn mang lại ước lượng lạc quan (optimistically biased). Minh họa cực đoan nhất là mô hình 1-NN (Chương 5): trên tập huấn luyện, điểm gần nhất với mỗi mẫu chính là bản thân nó nên sai số huấn luyện luôn bằng $0$, nhưng sai số kiểm thử thực tế có thể rất lớn. Các tiêu chí độ phù hợp nội tại (goodness-of-fit) như AIC hay BIC chỉ phạt thêm số tham số chứ không thay thế được đánh giá ngoài mẫu.',
          'Slide định nghĩa chặt hai trạng thái lỗi qua độ chênh lệch rủi ro: Chưa đủ khớp (Underfitting, UF) xảy ra khi mô hình quá đơn giản nên $\\text{GE}(\\hat{f}) - \\text{GE}(f^*)$ lớn (cả lỗi train lẫn lỗi test đều cao); Quá khớp (Overfitting, OF) xảy ra khi mô hình học thuộc nhiễu tập huấn luyện nên khoảng cách tổng quát hóa $\\text{GE}(\\hat{f}) - \\bar{\\mathcal{R}}_{\\text{emp}}(\\hat{f})$ lớn (lỗi train rất thấp nhưng lỗi test tăng vọt).'
        ],
        table: {
          caption: 'Ví dụ đa thức bậc $d = 1, 3, 9$ minh họa UF và OF trong Chuong4.pdf (Slide 44-47)',
          headers: ['Bậc đa thức $d$', 'Lỗi huấn luyện (Train MSE)', 'Lỗi kiểm thử (Test MSE)', 'Chẩn đoán trạng thái'],
          rows: [
            ['$d = 1$ (đường thẳng)', '$0.036$', '$0.038$', 'Chưa đủ khớp (Underfitting): cả train và test đều cao'],
            ['$d = 3$ (vừa khớp)', '$0.003$', '$0.002$', 'Tối ưu: cân bằng giữa độ phức tạp và tổng quát hóa'],
            ['$d = 9$ (quá phức tạp)', '$0.001$', '$0.046$', 'Quá khớp (Overfitting): train chạm đáy nhưng test vọt lên gấp $23$ lần']
          ]
        },
        bullets: [
          'Bốn cách chống quá khớp được nêu trong slide: áp dụng nguyên lý dao cạo Occam (chọn mô hình đủ đơn giản), tăng lượng dữ liệu hoặc tăng cường dữ liệu (data augmentation), dừng sớm quá trình tối ưu lặp (early stopping) và bổ sung thành phần chuẩn hóa phạt độ phức tạp (regularization).'
        ]
      },
      {
        heading: '4. Các phương pháp lấy mẫu lại (Resampling) và lưu đồ chọn Slide 68',
        slideRef: 'Slide 51-72',
        paragraphs: [
          'Chia tập dữ liệu một lần (Holdout) đơn giản và nhanh nhưng tạo ra sự đánh đổi trực tiếp: tập huấn luyện càng lớn thì mô hình càng sát mô hình thật (giảm độ chệch bi quan), nhưng tập kiểm thử còn lại quá nhỏ khiến ước lượng sai số bị dao động mạnh (phương sai lớn). Thử nghiệm thực nghiệm ở slide 41 chỉ ra tỷ lệ kinh nghiệm $2/3$ huấn luyện và $1/3$ kiểm thử giúp tối thiểu hóa MSE của bộ ước lượng holdout.',
          'Để tận dụng dữ liệu hiệu quả hơn, ta dùng các kỹ thuật lấy mẫu lại (Resampling) như $k$-fold CV, LOO-CV, Repeated CV, Subsampling và Bootstrap. Tuy nhiên slide cũng nhấn mạnh phát hiện của Bengio & Grandvalet (2004): trong $k$-fold CV, các tập huấn luyện giữa các fold trùng nhau tới $(k-2)/(k-1)$ dữ liệu nên các ước lượng sai số giữa các fold <strong>không độc lập</strong>, khiến việc ước lượng chính xác phương sai của CV là bài toán khó.'
        ],
        table: {
          caption: 'So sánh toàn diện 6 kỹ thuật lấy mẫu lại trong Chuong4.pdf (Slide 51-72)',
          headers: ['Phương pháp', 'Cơ chế chia mẫu', 'Ưu điểm & Nhược điểm / Khi nào dùng'],
          rows: [
            ['Holdout', 'Chia 1 lần duy nhất (thường $2/3$ train, $1/3$ test)', 'Rất nhanh, phù hợp dữ liệu rất lớn ($n > 50\\,000$). Phương sai cao khi $n$ nhỏ.'],
            ['$k$-fold CV', 'Chia $k$ phần đều nhau (phổ biến $k = 5$ hoặc $10$), mỗi lần giữ 1 phần làm test', 'Mỗi mẫu đều làm test đúng 1 lần. Giảm mạnh phương sai so với Holdout.'],
            ['Stratified $k$-fold CV', 'Giống $k$-fold nhưng giữ nguyên tỷ lệ các lớp $y$ trong mọi fold', 'Bắt buộc dùng cho bài toán phân loại mất cân bằng lớp hoặc tập nhỏ.'],
            ['LOO-CV ($k = n$)', 'Mỗi lần để lại đúng $1$ mẫu làm test, huấn luyện trên $n - 1$ mẫu', 'Độ chệch cực thấp nhưng tốn $n$ lần huấn luyện và phương sai ước lượng khá cao vì các tập train gần như giống hệt nhau.'],
            ['Repeated $k$-fold CV', 'Lặp lại $k$-fold CV nhiều lần với cách xáo trộn ngẫu nhiên khác nhau', 'Lý tưởng cho tập dữ liệu nhỏ ($n < 200$ đến $500$) để triệt tiêu nhiễu do cách chia fold.'],
            ['Subsampling & Bootstrap', 'Subsampling rút không hoàn lại ($s \\approx 0.8$); Bootstrap rút có hoàn lại $n$ mẫu', 'Bootstrap chứa trung bình $1 - e^{-1} \\approx 63.2\\%$ mẫu gốc trong train và $36.8\\%$ làm OOB test. Có biến thể B632 và B632+ hiệu chỉnh độ chệch.'],
            ['Grouped / LOOO CV', 'Gom toàn bộ các mẫu thuộc cùng một nhóm/bệnh nhân vào chung một fold', 'Bắt buộc khi dữ liệu vi phạm i.i.d. (cấu trúc nhóm, chuỗi thời gian) để tránh rò rỉ dữ liệu (data leakage).']
          ]
        },
        formulas: [
          {
            label: 'Công thức ước lượng lấy mẫu lại tổng quát và Bootstrap .632',
            math: '$$\\widehat{\\text{GE}}_{\\text{CV}} = \\frac{1}{k}\\sum_{j=1}^{k} \\widehat{\\text{GE}}_j, \\qquad \\widehat{\\text{GE}}_{\\text{B632}} = 0.368\\,\\bar{\\mathcal{R}}_{\\text{emp}} + 0.632\\,\\widehat{\\text{GE}}_{\\text{OOB}}$$',
            note: 'Theo lưu đồ Slide 68: dữ liệu lớn ($n$ rất lớn) chọn Holdout; trung bình chọn 5 hoặc 10-fold CV; nhỏ ($n < 500$) chọn Repeated CV; có nhóm/phân tầng chọn Stratified hoặc Grouped CV.'
          }
        ]
      },
      {
        heading: '5. Ma trận nhầm lẫn, hệ thống độ đo Phân loại và Chi phí bất đối xứng',
        slideRef: 'Slide 73-91',
        paragraphs: [
          'Cần đọc thật kỹ quy ước ma trận nhầm lẫn (Confusion Matrix) của slide Chương 4: <strong>Cột biểu diễn nhãn Thực tế (Actual)</strong> và <strong>Hàng biểu diễn nhãn Dự đoán (Predicted)</strong>. Dù xoay hàng hay cột, định nghĩa bốn ô vẫn bất biến: TP là Dương thật đoán Dương, TN là Âm thật đoán Âm, FP là Âm thật đoán nhầm thành Dương (báo động giả), FN là Dương thật bị bỏ sót thành Âm.',
          'Slide nhấn mạnh hai cạm bẫy kinh điển. Thứ nhất là Nghịch lý độ chính xác (Accuracy Paradox): trên tập dữ liệu mất cân bằng có $99.5\\%$ lớp Âm, một mô hình ngớ ngẩn luôn đoán Âm đạt ngay $\\text{ACC} = 99.5\\%$ nhưng $\\text{TPR} = 0$ (vô dụng hoàn toàn). Thứ hai là Chi phí bất đối xứng (Cost-sensitive classification): trong ví dụ tín dụng ngân hàng (slide 82-84), cho vay nhầm khách vỡ nợ (FP hoặc FN tùy quy ước) gây thiệt hại gấp nhiều lần bỏ lỡ một khách tốt; việc dùng ma trận chi phí giúp chọn mô hình hoặc điều chỉnh ngưỡng cắt $c^*$ từ chi phí $307$ EUR vs $2300$ EUR thay vì tối ưu MCE thuần túy.'
        ],
        table: {
          caption: 'Hệ thống độ đo Phân loại nhị phân và Xác suất trong Chuong4.pdf (Slide 73-91)',
          headers: ['Độ đo', 'Công thức', 'Ý nghĩa & Lưu ý khi thi'],
          rows: [
            ['Accuracy (ACC) / MCE', '$\\text{ACC} = \\frac{TP + TN}{n},\\quad \\text{MCE} = 1 - \\text{ACC} = \\frac{FP + FN}{n}$', 'Dễ đánh lừa khi dữ liệu mất cân bằng (Nghịch lý Accuracy)'],
            ['TPR / Recall / Sensitivity', '$\\text{TPR} = \\frac{TP}{TP + FN} = \\frac{TP}{n_+}$', 'Tỷ lệ phát hiện đúng trên tổng số mẫu Dương thực tế'],
            ['TNR / Specificity', '$\\text{TNR} = \\frac{TN}{TN + FP} = \\frac{TN}{n_-}$', 'Tỷ lệ nhận diện đúng trên tổng số mẫu Âm thực tế'],
            ['FPR (Báo động giả)', '$\\text{FPR} = \\frac{FP}{TN + FP} = 1 - \\text{TNR}$', 'Trục hoành của đường cong ROC'],
            ['PPV / Precision', '$\\text{PPV} = \\frac{TP}{TP + FP}$', 'Độ chuẩn xác trong số các ca bị mô hình gắn nhãn Dương'],
            ['NPV', '$\\text{NPV} = \\frac{TN}{TN + FN}$', 'Độ chuẩn xác trong số các ca được mô hình gắn nhãn Âm'],
            ['$F_1$-score', '$F_1 = \\frac{2 \\cdot \\text{PPV} \\cdot \\text{TPR}}{\\text{PPV} + \\text{TPR}} = \\frac{2TP}{2TP + FP + FN}$', 'Trung bình điều hòa Precision & Recall. Nếu luôn đoán Dương thì $F_1 = \\frac{2n_+}{n_+ + n}$.'],
            ['Brier Score', 'Nhị phân: $\\frac{1}{n}\\sum (\\pi_i - y_i)^2$; Đa lớp: $\\frac{1}{n}\\sum_i \\sum_k (\\pi_{ik} - y_{ik})^2$', 'Đo chất lượng xác suất dự đoán. Lưu ý dạng đa lớp gộp cả 2 lớp bằng đúng $2\\times$ dạng nhị phân!'],
            ['Log-loss (Cross-Entropy)', '$-\\frac{1}{n}\\sum [y_i\\ln\\pi_i + (1-y_i)\\ln(1-\\pi_i)]$', 'Phạt cực nặng ($\\to +\\infty$) nếu đoán chắc chắn sai ($\\pi \\to 0$ khi $y = 1$).']
          ]
        }
      },
      {
        heading: '6. Không gian ROC, Đường cong ROC và tính bất biến tỷ lệ lớp',
        slideRef: 'Slide 92-108',
        paragraphs: [
          'Không gian ROC biểu diễn mỗi bộ phân loại nhãn cứng bằng một điểm $(\\text{FPR}, \\text{TPR}) \\in [0, 1]^2$. Góc trên trái $(0, 1)$ là bộ phân loại hoàn hảo, còn đường chéo nối $(0, 0)$ với $(1, 1)$ ứng với đoán ngẫu nhiên ($\\text{TPR} = \\text{FPR}$). Một mô hình nằm bên dưới đường chéo ($\\text{TPR} < \\text{FPR}$) không hề vô dụng: chỉ cần đảo ngược mọi nhãn dự đoán ($0 \\leftrightarrow 1$), điểm mới sẽ đối xứng qua đường chéo thành $(1 - \\text{FPR}, 1 - \\text{TPR})$ và trở thành mô hình tốt hơn ngẫu nhiên.',
          'Với bộ phân loại xuất ra điểm số hoặc xác suất $\\hat{f}(x)$, khi quét ngưỡng cắt $c$ từ $+\\infty$ giảm dần về $-\\infty$, cặp $(\\text{FPR}(c), \\text{TPR}(c))$ vẽ nên một đường bậc thang đơn điệu tăng nối $(0, 0)$ tới $(1, 1)$, gọi là đường cong ROC. Diện tích bên dưới đường cong này là chỉ số AUC $\\in [0, 1]$. Trên tập các mô hình ứng viên, tập các điểm không bị mô hình nào khác vượt trội đồng thời cả FPR nhỏ hơn lẫn TPR lớn hơn tạo thành biên Pareto (Pareto Front).',
          'Tính chất cực kỳ quan trọng trong slide 96 là <strong>tính bất biến với tỷ lệ phân phối lớp</strong>: vì $\\text{TPR} = TP / n_+$ chỉ phụ thuộc cột Dương và $\\text{FPR} = FP / n_-$ chỉ phụ thuộc cột Âm, khi tỷ lệ $n_+ / n_-$ ở tập kiểm thử thay đổi (ví dụ tăng gấp đôi mẫu Dương từ $50/50$ lên $100/50$), cả TPR ($0.8$), FPR ($0.5$) và đường cong ROC/AUC đều <strong>giữ nguyên không đổi</strong>, trong khi MCE lại thay đổi từ $0.35$ xuống $0.30$.'
        ],
        bullets: [
          'Cách dựng đường cong ROC từng bước trên ví dụ $n = 12$ mẫu trong slide: sắp xếp toàn bộ mẫu theo xác suất dự đoán giảm dần; bắt đầu từ $(0, 0)$, mỗi lần gặp mẫu Dương thực tế thì bước lên trên một đoạn $1/n_+$, gặp mẫu Âm thực tế thì bước sang phải một đoạn $1/n_-$ (nếu có nhiều điểm trùng xác suất thì đi chéo đồng thời).'
        ],
        formulas: [
          {
            label: 'Đối xứng qua đường chéo và Diện tích AUC',
            math: '$$(\\text{FPR}_{\\text{mới}}, \\text{TPR}_{\\text{mới}}) = (1 - \\text{FPR},\\; 1 - \\text{TPR}), \\qquad \\text{AUC} = \\int_{0}^{1} \\text{TPR}(\\text{FPR})\\, d\\,\\text{FPR}$$',
            note: 'AUC hoàn hảo $= 1$, đoán ngẫu nhiên $= 0.5$. Nếu $\\text{AUC} < 0.5$, đảo nhãn sẽ cho $\\text{AUC}_{\\text{mới}} = 1 - \\text{AUC} > 0.5$.'
          }
        ]
      },
      {
        heading: '7. AUC một phần (pAUC), pAUC hiệu chỉnh và 2-way pAUC',
        slideRef: 'Slide 109-114',
        paragraphs: [
          'Trong nhiều ứng dụng thực tế như chẩn đoán y khoa hay chống gian lận, ta không chấp nhận tỷ lệ báo động giả quá cao (ví dụ chỉ quan tâm vùng $\\text{FPR} \\in [e_1, e_2]$ như $[0, 0.2]$). Khi đó, AUC toàn phần có thể chọn nhầm mô hình mạnh ở vùng $\\text{FPR} = 0.8$ vô nghĩa. Giải pháp là tính AUC một phần (partial AUC, ký hiệu pAUC) chỉ tích phân trong đoạn $[e_1, e_2]$.',
          'Nhược điểm của pAUC thô là giá trị tối đa chỉ bằng bề rộng $(e_2 - e_1)$ (ví dụ tối đa $0.2$) nên khó so sánh trực giác với thang chuẩn $[0.5, 1]$. Slide 112-113 đưa ra công thức chuẩn hóa $\\text{pAUC}_{\\text{corrected}}$ dựa trên ba miền diện tích hình học: $U = \\text{pAUC}_{\\min}$ là diện tích dưới đường chéo ngẫu nhiên trong $[e_1, e_2]$, $V + U = \\text{pAUC}$ là diện tích thực tế của mô hình, và $U + V + W = \\text{pAUC}_{\\max} = e_2 - e_1$ là diện tích hình chữ nhật tối đa. Khi bài toán đòi hỏi ràng buộc đồng thời cả hai trục ($\\text{TPR} \\ge \\text{TPR}_0$ và $\\text{FPR} \\le \\text{FPR}_0$), ta dùng 2-way partial AUC (slide 114) chỉ tính phần diện tích nằm trong hình chữ nhật giao nhau đó.'
        ],
        formulas: [
          {
            label: 'Công thức chuẩn hóa pAUC (Slide 112-113)',
            math: '$$\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{\\text{pAUC} - \\text{pAUC}_{\\min}}{\\text{pAUC}_{\\max} - \\text{pAUC}_{\\min}}\\right) = \\frac{1}{2}\\left(1 + \\frac{V}{V + W}\\right)$$',
            note: 'Đưa thang đo về đúng chuẩn quen thuộc: mô hình ngẫu nhiên đạt $0.5$ và mô hình hoàn hảo đạt $1.0$.'
          }
        ]
      },
      {
        heading: '8. AUC đa lớp (Multi-class AUC) theo Hand & Till (2001)',
        slideRef: 'Slide 115-120',
        paragraphs: [
          'Mở rộng AUC sang bài toán $g > 2$ lớp không hề đơn giản vì không thể vẽ một đường cong 2 chiều duy nhất. Slide chỉ ra hai cách mở rộng phổ biến: cách One-vs-Rest (1 lớp đối đầu toàn bộ các lớp còn lại) thường bị méo bởi mất cân bằng lớp nghiêm trọng (Ferri 2003), còn cách chuẩn được trình bày kỹ là trung bình theo cặp có thứ tự của Hand & Till (2001).',
          'Một phát hiện rất dễ bị đánh bẫy trong đề thi (slide 115-118): <strong>AUC giữa hai lớp $i$ và $j$ không có tính đối xứng</strong>, tức là $\\text{AUC}(i \\mid j) \\neq \\text{AUC}(j \\mid i)$! Lý do là $\\text{AUC}(i \\mid j)$ dùng cột xác suất $\\hat{\\pi}_i(x)$ để xếp hạng các mẫu thuộc hai lớp $i, j$, còn $\\text{AUC}(j \\mid i)$ lại dùng cột $\\hat{\\pi}_j(x)$ hoàn toàn khác (do $\\hat{\\pi}_i + \\hat{\\pi}_j \\le 1$, không nhất thiết cộng lại bằng $1$ khi có từ 3 lớp trở lên). Do đó Hand & Till phải lấy trung bình trên toàn bộ $g(g - 1)$ cặp có thứ tự.'
        ],
        table: {
          caption: 'Bảng 6 mẫu minh họa tính bất đối xứng $\\text{AUC}(1 \\mid 3) \\neq \\text{AUC}(3 \\mid 1)$ (Slide 115)',
          headers: ['Mẫu', 'Nhãn thật $y$', '$\\hat{\\pi}_1$', '$\\hat{\\pi}_2$', '$\\hat{\\pi}_3$'],
          rows: [
            ['1', 'Lớp 1', '$0.7$', '$0.2$', '$0.1$'],
            ['2', 'Lớp 1', '$0.5$', '$0.3$', '$0.2$'],
            ['3', 'Lớp 2', '$0.3$', '$0.5$', '$0.2$'],
            ['4', 'Lớp 2', '$0.4$', '$0.5$', '$0.1$'],
            ['5', 'Lớp 3', '$0.6$', '$0.1$', '$0.3$'],
            ['6', 'Lớp 3', '$0.1$', '$0.1$', '$0.8$']
          ]
        },
        bullets: [
          'Kiểm chứng trực tiếp từ bảng trên cho cặp lớp 1 và 3: khi tính $\\text{AUC}(1 \\mid 3)$ bằng cột $\\hat{\\pi}_1$, lớp 1 có điểm $(0.7, 0.5)$ còn lớp 3 có $(0.6, 0.1)$; trong $4$ cặp so sánh, lớp 1 thắng $3$ cặp (chỉ thua cặp $0.5 < 0.6$) nên $\\text{AUC}(1 \\mid 3) = 3/4 = 0.75$. Nhưng khi tính $\\text{AUC}(3 \\mid 1)$ bằng cột $\\hat{\\pi}_3$, lớp 3 có $(0.3, 0.8)$ còn lớp 1 có $(0.1, 0.2)$; lớp 3 thắng tuyệt đối cả $4/4$ cặp nên $\\text{AUC}(3 \\mid 1) = 1.00$!'
        ],
        formulas: [
          {
            label: 'Công thức AUC đa lớp của Hand & Till (2001)',
            math: '$$\\text{AUC}_{\\text{Hand-Till}} = \\frac{1}{g(g - 1)} \\sum_{i=1}^{g} \\sum_{j \\neq i} \\text{AUC}(i \\mid j)$$',
            note: 'Cần tính đủ $g(g - 1)$ cặp có thứ tự (hoặc trung bình $\\frac{1}{2}[\\text{AUC}(i \\mid j) + \\text{AUC}(j \\mid i)]$ trên $\\binom{g}{2}$ cặp vô hướng).'
          }
        ]
      },
      {
        heading: '9. Đường cong Precision-Recall (PR) và Kiểm định Mann-Whitney U',
        slideRef: 'Slide 121-133',
        paragraphs: [
          'Khi bài toán cực kỳ mất cân bằng lớp (lớp Dương hiếm, ví dụ $n_+ = 110$ và $n_- = 10\\,000$ ở slide 124), đường cong ROC dễ tạo cảm giác quá lạc quan. Nếu số ca báo động giả FP nhảy vọt gấp $10$ lần từ $10$ lên $100$ (trong khi $TP = 100$ giữ nguyên), thì $\\text{FPR}$ chỉ nhích tí xíu từ $0.001$ lên $0.01$ khiến ROC gần như không đổi, nhưng Precision (PPV) lại rơi tự do từ $\\frac{100}{110} \\approx 90.9\\%$ xuống còn $\\frac{100}{200} = 50\\%$! Do đó với dữ liệu mất cân bằng nặng, đường cong Precision-Recall (trục hoành Recall = TPR, trục tung Precision = PPV) phản ánh trung thực hơn nhiều.',
          'Định lý Davis & Goadrich (2006) trong slide chứng minh rằng một đường cong thống trị hoàn toàn đường cong khác trong không gian ROC khi và chỉ khi nó cũng thống trị hoàn toàn trong không gian PR; tuy nhiên nếu hai đường cong cắt nhau thì mô hình có AUC-ROC cao hơn chưa chắc có AUC-PR cao hơn. Lưu ý khác: đường cơ sở (baseline) của bộ phân loại ngẫu nhiên trên đồ thị PR là đường nằm ngang $y = \\frac{n_+}{n_+ + n_-}$ (phụ thuộc tỷ lệ lớp), và <strong>không được nội suy tuyến tính</strong> giữa các điểm cách xa nhau trên đường PR như trên ROC.',
          'Phần cuối Chương 4 (slide 127-133) liên kết AUC với kiểm định phi tham số Mann-Whitney U (tương đương Wilcoxon rank-sum test). Về mặt xác suất, AUC đúng bằng xác suất một mẫu Dương ngẫu nhiên được mô hình chấm điểm cao hơn một mẫu Âm ngẫu nhiên: $\\text{AUC} = P(\\hat{f}(x^+) > \\hat{f}(x^-)) + \\frac{1}{2}P(\\hat{f}(x^+) = \\hat{f}(x^-))$.'
        ],
        formulas: [
          {
            label: 'Liên hệ giữa Mann-Whitney U và AUC (Slide 127-133)',
            math: '$$U = R_+ - \\frac{n_+(n_+ + 1)}{2}, \\qquad \\text{AUC} = \\frac{U}{n_+ \\cdot n_-}$$',
            note: '<strong>Quy tắc thứ hạng cực kỳ quan trọng:</strong> sắp xếp toàn bộ $n = n_+ + n_-$ quan sát theo điểm số $\\hat{f}(x)$ <strong>tăng dần</strong> (nhỏ nhất nhận hạng $1$, lớn nhất nhận hạng $n$; nếu đồng điểm thì lấy trung bình các hạng), sau đó $R_+$ là tổng thứ hạng của riêng các mẫu thuộc lớp Dương.'
          }
        ]
      }
    ],
    examples: [
      {
        title: 'Ví dụ 1 (Chuẩn Câu 5 đề mẫu HUCE LMS): Ma trận nhầm lẫn, F1 và Brier Score',
        body: '<p>Một mô hình kiểm thử trên $n = 100$ mẫu cho $TP = 36, FP = 4, FN = 14, TN = 46$. Tính Accuracy, TPR (Recall), FPR, PPV (Precision) và $F_1$-score.</p><p><strong>1. Accuracy & MCE:</strong> $\\text{ACC} = \\frac{36 + 46}{100} = 0.82$, $\\text{MCE} = 0.18$.</p><p><strong>2. TPR & FPR:</strong> $\\text{TPR} = \\frac{36}{36 + 14} = \\frac{36}{50} = 0.72$; $\\text{FPR} = \\frac{4}{4 + 46} = \\frac{4}{50} = 0.08$.</p><p><strong>3. PPV & $F_1$:</strong> $\\text{PPV} = \\frac{36}{36 + 4} = 0.90$; $F_1 = \\frac{2 \\times 0.90 \\times 0.72}{0.90 + 0.72} = \\frac{1.296}{1.62} = \\mathbf{0.80}$ (hoặc $\\frac{2 \\cdot 36}{72 + 4 + 14} = \\frac{72}{90} = 0.80$).</p>'
      },
      {
        title: 'Ví dụ 2 (Chuẩn Câu 6 đề mẫu HUCE LMS): Tính AUC bằng Mann-Whitney U (có đồng điểm)',
        body: '<p>Cho 5 mẫu kiểm thử gồm 3 lớp Dương ($+$) và 2 lớp Âm ($-$) với điểm số $\\hat{f}$: $(+, 0.9), (-, 0.7), (+, 0.7), (+, 0.4), (-, 0.2)$. Tính $U$ và $\\text{AUC}$.</p><p><strong>Bước 1 (Sắp xếp điểm số TĂNG DẦN và gán hạng từ 1 đến 5):</strong></p><p>0.2 ($-$): hạng 1 | 0.4 ($+$): hạng 2 | 0.7 ($-$) và 0.7 ($+$) đồng điểm ở vị trí 3 và 4 nên cùng nhận hạng trung bình $(3+4)/2 = 3.5$ | 0.9 ($+$): hạng 5.</p><p><strong>Bước 2 (Tính $R_+$ cho 3 mẫu Dương):</strong> $R_+ = 2 + 3.5 + 5 = 10.5$.</p><p><strong>Bước 3 (Tính $U$ và AUC):</strong> $U = 10.5 - \\frac{3(3+1)}{2} = 10.5 - 6 = 4.5$, suy ra $\\text{AUC} = \\frac{4.5}{3 \\times 2} = \\mathbf{0.75}$.</p>'
      },
      {
        title: 'Ví dụ 3 (Slide 96): Kiểm chứng tính bất biến tỷ lệ lớp của TPR/FPR',
        body: '<p>Tập 1 có 50 Dương, 50 Âm: $TP = 40, FN = 10, FP = 25, TN = 25 \\Rightarrow \\text{TPR} = 0.8, \\text{FPR} = 0.5, \\text{MCE} = 35/100 = 0.35$.</p><p>Tập 2 nhân đôi số mẫu Dương lên 100 Dương, giữ 50 Âm: $TP = 80, FN = 20, FP = 25, TN = 25$. Khi đó $\\text{TPR} = 80/100 = \\mathbf{0.8}$ và $\\text{FPR} = 25/50 = \\mathbf{0.5}$ hoàn toàn không đổi, nhưng $\\text{MCE} = (20+25)/150 = \\mathbf{0.30}$ bị giảm dù chất lượng mô hình không đổi.</p>'
      },
      {
        title: 'Ví dụ 4 (Slide 112-113): Tính $\\text{pAUC}_{\\text{corrected}}$ trên vùng $\\text{FPR} \\in [0, 0.2]$',
        body: '<p>Giả sử trong đoạn $\\text{FPR} \\in [0, 0.2]$, đường ROC có diện tích thô $\\text{pAUC} = 0.14$. Hãy quy đổi về $\\text{pAUC}_{\\text{corrected}}$.</p><p><strong>Bước 1:</strong> $\\text{pAUC}_{\\max} = 0.2 - 0 = 0.20$. Diện tích tam giác dưới đường chéo ngẫu nhiên $\\text{pAUC}_{\\min} = \\frac{1}{2}(0.2)(0.2) = 0.02$.</p><p><strong>Bước 2:</strong> $\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{0.14 - 0.02}{0.20 - 0.02}\\right) = \\frac{1}{2}\\left(1 + \\frac{0.12}{0.18}\\right) = \\frac{1}{2}(1 + 0.6667) \\approx \\mathbf{0.8333}$.</p>'
      },
      {
        title: 'Ví dụ 5 (Slide 22-23): Tính $R^2$ và trường hợp $R^2$ âm trên tập kiểm thử',
        body: '<p>Trên 3 điểm kiểm thử $y = (2, 4, 6)$ có $\\bar{y} = 4$, mô hình dự đoán $\\hat{y} = (5, 4, 3)$. Tính MSE và $R^2$.</p><p>Ta có $\\text{SSE} = (2-5)^2 + (4-4)^2 + (6-3)^2 = 18 \\Rightarrow \\text{MSE} = 6$. Tổng bình phương toàn phần $\\text{SST} = (2-4)^2 + (4-4)^2 + (6-4)^2 = 8$. Do đó $R^2 = 1 - \\frac{18}{8} = \\mathbf{-1.25} < 0$, cho thấy mô hình dự đoán tệ hơn cả việc đoán hằng số $\\bar{y} = 4$.</p>'
      }
    ],
    traps: [
      'Sắp xếp nhầm thứ tự <strong>giảm dần</strong> thay vì <strong>tăng dần</strong> khi tính tổng thứ hạng $R_+$ trong Mann-Whitney U: xếp ngược chiều sẽ ra đúng $1 - \\text{AUC}$!',
      'Nhầm mẫu số giữa Precision ($TP + FP$, theo hàng dự đoán Dương) và Recall/TPR ($TP + FN$, theo cột Dương thực tế).',
      'Nhầm quy ước hàng/cột trên ma trận nhầm lẫn của đề bài: luôn đọc kỹ tiêu đề "Thực tế (Actual)" và "Dự đoán (Predicted)" trước khi gán $FP$ hay $FN$.',
      'Cho rằng $\\text{AUC}(i \\mid j) = \\text{AUC}(j \\mid i)$ trong bài toán đa lớp: sai vì hai phép tính dùng hai cột xác suất $\\hat{\\pi}_i$ và $\\hat{\\pi}_j$ khác nhau.',
      'Dùng MAPE khi dữ liệu có giá trị $y^{(i)} = 0$ (gây chia cho $0$), hoặc so sánh $R^2$ giữa hai tập dữ liệu có $\\text{Var}(y)$ khác nhau.',
      'Quên hệ số $2\\times$ giữa Brier Score nhị phân $\\frac{1}{n}\\sum(\\pi_i - y_i)^2$ và Brier Score đa lớp tính tổng trên cả hai lớp $\\frac{1}{n}\\sum_i [(\\pi_{i1}-y_{i1})^2 + (\\pi_{i0}-y_{i0})^2]$.'
    ],
    formulaRows: [
      {
        name: 'MSE, RMSE, MAE, MAPE',
        math: '$\\text{RMSE} = \\sqrt{\\frac{1}{n}\\sum (y_i-\\hat{y}_i)^2},\\; \\text{MAE} = \\frac{1}{n}\\sum |y_i-\\hat{y}_i|$',
        note: 'MAPE chia cho $|y_i|$ nên vô định khi $y_i = 0$.'
      },
      {
        name: 'Hệ số xác định $R^2$',
        math: '$R^2 = 1 - \\frac{\\sum (y_i - \\hat{y}_i)^2}{\\sum (y_i - \\bar{y})^2}$',
        note: 'Có thể nhận giá trị âm trên tập kiểm thử; chỉ so sánh trên cùng một tập dữ liệu.'
      },
      {
        name: 'TPR, FPR, PPV và $F_1$',
        math: '$\\text{TPR} = \\frac{TP}{TP+FN},\\; \\text{FPR} = \\frac{FP}{TN+FP},\\; \\text{PPV} = \\frac{TP}{TP+FP},\\; F_1 = \\frac{2TP}{2TP+FP+FN}$',
        note: 'TPR và FPR bất biến với tỷ lệ lớp; PPV và $F_1$ phụ thuộc mạnh tỷ lệ lớp.'
      },
      {
        name: 'Brier Score & Log-loss',
        math: '$\\text{BS}_{\\text{bin}} = \\frac{1}{n}\\sum (\\pi_i - y_i)^2,\\; \\text{BS}_{\\text{multi}} = \\frac{1}{n}\\sum_i \\sum_k (\\pi_{ik} - y_{ik})^2$',
        note: 'Brier đa lớp cho $g = 2$ lớn gấp đôi Brier nhị phân.'
      },
      {
        name: 'pAUC hiệu chỉnh',
        math: '$\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{\\text{pAUC} - \\text{pAUC}_{\\min}}{\\text{pAUC}_{\\max} - \\text{pAUC}_{\\min}}\\right)$',
        note: 'Đưa pAUC về thang $[0.5, 1]$ (ngẫu nhiên $= 0.5$, hoàn hảo $= 1$).'
      },
      {
        name: 'AUC đa lớp Hand & Till (2001)',
        math: '$\\text{AUC}_{\\text{HT}} = \\frac{1}{g(g-1)}\\sum_{i=1}^g \\sum_{j \\neq i} \\text{AUC}(i \\mid j)$',
        note: 'Tính đủ $g(g-1)$ cặp có thứ tự vì $\\text{AUC}(i \\mid j) \\neq \\text{AUC}(j \\mid i)$.'
      },
      {
        name: 'Mann-Whitney U & AUC',
        math: '$U = R_+ - \\frac{n_+(n_+ + 1)}{2},\\; \\text{AUC} = \\frac{U}{n_+ n_-}$',
        note: 'Bắt buộc xếp điểm số theo thứ tự <strong>tăng dần</strong> trước khi gán thứ hạng.'
      }
    ]
  }
];

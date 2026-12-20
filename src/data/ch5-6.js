export const CH5_6 = [
  {
    id: 5,
    code: 'Ch.5',
    title: 'k Láng giềng gần nhất (k-NN & Khoảng cách Gower)',
    shortTitle: 'k-NN & Khoảng cách Gower',
    source: 'slides-knn.pdf (10 trang) · Câu 7 đề mẫu LMS',
    summary:
      'Trọn vẹn toàn bộ 10 trang slide Chương 5: bản chất học lười phi tham số, khoảng cách Minkowski (Manhattan và Euclid), dự đoán hồi quy/phân loại có và không có trọng số, hiệu ứng của siêu tham số k và chuẩn hóa thang đo, đến công thức khoảng cách Gower xử lý dữ liệu hỗn hợp và khuyết thiếu.',
    sections: [
      {
        heading: '1. Bản chất Học lười (Lazy Learning), phi tham số và tập láng giềng',
        slideRef: 'Slide 1-3',
        paragraphs: [
          'Khác với Hồi quy tuyến tính hay Logistic vốn cố nén toàn bộ dữ liệu huấn luyện thành một vector tham số $\\theta$ gọn nhẹ rồi bỏ dữ liệu gốc, $k$ Láng giềng gần nhất ($k$-Nearest Neighbors, $k$-NN) là mô hình <strong>phi tham số</strong> (non-parametric) và thuộc nhóm <strong>học lười</strong> (lazy learning).',
          'Trong giai đoạn huấn luyện, $k$-NN gần như không tính toán tối ưu hóa gì mà chỉ lưu trữ toàn bộ tập huấn luyện $\\mathcal{D}$ vào bộ nhớ. Toàn bộ chi phí tính toán được dồn sang thời điểm dự đoán: khi có một điểm truy vấn mới $x$, thuật toán đo khoảng cách $d(x, x^{(i)})$ từ $x$ tới mọi điểm huấn luyện, chọn ra tập $N_k(x)$ gồm đúng $k$ điểm gần $x$ nhất rồi tổng hợp nhãn của chúng.'
        ],
        bullets: [
          'Độ phức tạp bộ nhớ và thời gian dự đoán cho mỗi điểm mới đều tăng tuyến tính theo kích thước tập huấn luyện $O(np)$ nếu tìm kiếm vét cạn, nên $k$-NN dự đoán chậm trên tập dữ liệu lớn và dễ bị ảnh hưởng bởi lời nguyền số chiều khi $p$ lớn.',
          'Mô hình không áp đặt bất kỳ hình dạng toàn cục nào (tuyến tính hay bậc hai) lên ranh giới quyết định, nên có thể học các ranh giới cực kỳ uốn lượn một cách tự nhiên.'
        ],
        formulas: [
          {
            label: 'Định nghĩa tập $k$ láng giềng gần nhất $N_k(x)$',
            math: '$$N_k(x) = \\big\\{ i \\in \\{1, \\dots, n\\} : x^{(i)} \\text{ thuộc } k \\text{ điểm có } d(x, x^{(i)}) \\text{ nhỏ nhất} \\big\\}$$',
            note: 'Siêu tham số cốt lõi của thuật toán gồm số láng giềng $k$, thước đo khoảng cách $d(\\cdot, \\cdot)$ và cách đánh trọng số (nếu có).'
          }
        ]
      },
      {
        heading: '2. Khoảng cách Minkowski ($L_1$ Manhattan và $L_2$ Euclid)',
        slideRef: 'Slide 4',
        paragraphs: [
          'Khi tất cả $p$ đặc trưng đều là biến số thực, thước đo chuẩn trong slide là khoảng cách Minkowski bậc $q \\ge 1$. Thay đổi bậc $q$ thu được các hình học khoảng cách quen thuộc, trong đó hai trường hợp hay ra thi nhất là $q = 1$ và $q = 2$.'
        ],
        table: {
          caption: 'Các trường hợp đặc biệt của khoảng cách Minkowski (Slide 4)',
          headers: ['Bậc $q$', 'Tên gọi', 'Công thức', 'Ý nghĩa hình học'],
          rows: [
            ['$q = 1$', 'Manhattan ($L_1$)', '$d_1(x, \\tilde{x}) = \\sum_{j=1}^p |x_j - \\tilde{x}_j|$', 'Đi dọc theo các trục ô bàn cờ (đường đi khối phố)'],
            ['$q = 2$', 'Euclid ($L_2$)', '$d_2(x, \\tilde{x}) = \\sqrt{\\sum_{j=1}^p (x_j - \\tilde{x}_j)^2}$', 'Đường chim bay thẳng giữa hai điểm (mặc định phổ biến nhất)'],
            ['$q \\to \\infty$', 'Chebyshev ($L_\\infty$)', '$d_\\infty(x, \\tilde{x}) = \\max_j |x_j - \\tilde{x}_j|$', 'Chênh lệch lớn nhất trên một chiều bất kỳ']
          ]
        },
        formulas: [
          {
            label: 'Khoảng cách Minkowski tổng quát bậc $q$',
            math: '$$d_q(x, \\tilde{x}) = \\left( \\sum_{j=1}^{p} |x_j - \\tilde{x}_j|^q \\right)^{1/q}$$',
            note: 'Ví dụ chuẩn trên slide với $x = (1, 1)$ và $\\tilde{x} = (5, 4)$: Manhattan $d_1 = |1-5| + |1-4| = 7$, Euclid $d_2 = \\sqrt{4^2 + 3^2} = 5$.'
          }
        ]
      },
      {
        heading: '3. Quy tắc dự đoán Hồi quy và Phân loại (có và không có trọng số)',
        slideRef: 'Slide 5-6',
        paragraphs: [
          'Sau khi xác định được $N_k(x)$, cách tổng hợp nhãn phụ thuộc vào bài toán là hồi quy hay phân loại. Ở dạng cơ bản (đồng trọng số), mọi láng giềng trong $N_k(x)$ có vai trò ngang nhau. Tuy nhiên một điểm nằm rất sát $x$ rõ ràng đáng tin cậy hơn một điểm nằm mãi ở rìa vùng $k$ láng giềng, vì vậy ta có thể gán trọng số giảm dần theo khoảng cách (phổ biến nhất là nghịch đảo khoảng cách $w_i = \\frac{1}{d(x, x^{(i)})}$).'
        ],
        bullets: [
          'Trong <strong>hồi quy không trọng số</strong>, dự đoán là trung bình cộng nhãn của $k$ láng giềng: $\\hat{f}(x) = \\frac{1}{k}\\sum_{i \\in N_k(x)} y^{(i)}$. Với trọng số khoảng cách, ta tính trung bình có trọng số $\\hat{f}(x) = \\frac{\\sum_{i \\in N_k(x)} w_i y^{(i)}}{\\sum_{i \\in N_k(x)} w_i}$.',
          'Trong <strong>phân loại</strong>, xác suất hậu nghiệm ước lượng cho lớp $c$ là tỷ lệ láng giềng thuộc lớp $c$: $\\hat{\\pi}_c(x) = \\frac{1}{k}\\sum_{i \\in N_k(x)} \\mathbb{I}(y^{(i)} = c)$ (hoặc tỷ lệ tổng trọng số $\\frac{\\sum_{i \\in N_k(x)} w_i \\mathbb{I}(y^{(i)} = c)}{\\sum_{i \\in N_k(x)} w_i}$), rồi chọn nhãn đa số $\\hat{h}(x) = \\arg\\max_c \\hat{\\pi}_c(x)$.',
          'Trong ví dụ hoa Iris với $k = 3$ trên slide 6, nếu 3 láng giềng gần nhất gồm 2 mẫu versicolor và 1 mẫu virginica thì xác suất dự đoán là $(0, 2/3, 1/3)$ và nhãn cuối cùng là versicolor. Với bài toán nhị phân, nên chọn $k$ lẻ để hạn chế tình huống hòa phiếu.'
        ],
        formulas: [
          {
            label: 'Công thức dự đoán $k$-NN có trọng số $w_i = 1 / d(x, x^{(i)})$',
            math: '$$\\hat{f}_{\\text{reg}}(x) = \\frac{\\sum_{i \\in N_k(x)} w_i y^{(i)}}{\\sum_{i \\in N_k(x)} w_i}, \\qquad \\hat{\\pi}_c(x) = \\frac{\\sum_{i \\in N_k(x)} w_i \\mathbb{I}(y^{(i)} = c)}{\\sum_{i \\in N_k(x)} w_i}$$',
            note: 'Nếu một điểm huấn luyện trùng khít $x$ ($d = 0$), gán thẳng nhãn của điểm đó (tránh chia cho $0$).'
          }
        ]
      },
      {
        heading: '4. Ảnh hưởng của siêu tham số $k$, chuẩn hóa thang đo và trọng số đặc trưng',
        slideRef: 'Slide 7-8',
        paragraphs: [
          'Siêu tham số $k$ điều khiển trực tiếp sự đánh đổi giữa độ phức tạp và độ mượt của mô hình. Khi $k$ rất nhỏ (cực đoan $k = 1$), mô hình tạo ra các đảo quyết định gồ ghề bám sát từng điểm nhiễu, sai số trên tập huấn luyện bằng $0$ nhưng dễ <strong>quá khớp</strong> (phương sai cao, độ chệch thấp). Ngược lại, khi $k$ tăng rất lớn (cực đoan $k = n$), mọi điểm đều có chung một tập láng giềng là toàn bộ dữ liệu nên mô hình luôn đoán hằng số $\\bar{y}$ hoặc lớp đa số toàn cục, rơi vào <strong>chưa đủ khớp</strong> (độ chệch cao, phương sai thấp).',
          'Một yêu cầu tiền xử lý bắt buộc của $k$-NN là <strong>chuẩn hóa đặc trưng</strong> (standardization: đưa về trung bình $0$, độ lệch chuẩn $1$, hoặc đưa về cùng đoạn $[0, 1]$). Nếu giữ nguyên đơn vị gốc với chiều cao tính bằng milimet (cỡ $1700$) và số năm kinh nghiệm (cỡ $5$), sự chênh lệch vài milimet sẽ hoàn toàn lấn át toàn bộ thông tin của biến năm kinh nghiệm trong công thức Euclid.',
          'Ngoài ra slide 8 còn nhắc đến khoảng cách Euclid có trọng số đặc trưng $\\sqrt{\\sum_j w_j (x_j - \\tilde{x}_j)^2}$ để nhấn mạnh đặc trưng quan trọng hơn, đồng thời lưu ý việc tự chọn tay hàng chục trọng số $w_j$ là khó khả thi (các phương pháp nâng cao như Gaussian Processes sẽ tự học độ dài thang đo tương ứng).'
        ]
      },
      {
        heading: '5. Khoảng cách Gower cho dữ liệu hỗn hợp, nhị phân bất đối xứng và khuyết thiếu',
        slideRef: 'Slide 9-10',
        paragraphs: [
          'Khoảng cách Minkowski chỉ dùng được cho biến số đầy đủ. Khi dữ liệu thực tế chứa lẫn lộn biến số liên tục, biến phân loại định danh, biến nhị phân bất đối xứng và thậm chí có giá trị bị khuyết thiếu (<code>NA</code>), slide giới thiệu thước đo chuẩn là <strong>khoảng cách Gower</strong>.',
          'Ý tưởng của Gower rất thanh lịch: chuẩn hóa khoảng cách từng đặc trưng thành phần $d_j(x_j, \\tilde{x}_j)$ về đúng đoạn $[0, 1]$, nhân với cờ hợp lệ $\\delta_j(x_j, \\tilde{x}_j) \\in \\{0, 1\\}$ rồi lấy trung bình có trọng số chỉ trên các đặc trưng hợp lệ (đặc trưng nào có <code>NA</code> hoặc cùng bằng $0$ ở biến nhị phân bất đối xứng sẽ bị đặt $\\delta_j = 0$ và loại khỏi cả tử lẫn mẫu).'
        ],
        bullets: [
          'Với đặc trưng số thực $x_j$: $d_j(x_j, \\tilde{x}_j) = \\frac{|x_j - \\tilde{x}_j|}{R_j}$, trong đó $R_j = \\max_i x_j^{(i)} - \\min_i x_j^{(i)}$ là khoảng biến thiên (range) trên toàn bộ tập dữ liệu.',
          'Với đặc trưng định danh (categorical) hoặc nhị phân đối xứng: $d_j = 0$ nếu $x_j = \\tilde{x}_j$ (giống nhau), và $d_j = 1$ nếu $x_j \\neq \\tilde{x}_j$ (khác nhau).',
          'Quy tắc cờ $\\delta_j$: đặt $\\delta_j = 0$ nếu ít nhất một trong hai giá trị $x_j, \\tilde{x}_j$ bị khuyết thiếu (<code>NA</code>), HOẶC nếu $x_j$ là biến nhị phân bất đối xứng (ví dụ có mắc bệnh hiếm hay không) và cả hai quan sát đều cùng vắng mặt (cùng bằng $0$). Mọi trường hợp khác đặt $\\delta_j = 1$.'
        ],
        table: {
          caption: 'Dữ liệu 3 quan sát và kết quả 3 cặp khoảng cách Gower trên slide 10 (Range lương $R = 2680 - 2100 = 580$)',
          headers: ['Cặp quan sát', 'Giới tính ($d_1, \\delta_1$)', 'Thu nhập ($d_2, \\delta_2$)', 'Khoảng cách Gower $d_{\\text{Gower}}$'],
          rows: [
            ['(1) <code>(m, 2340)</code> vs (2) <code>(w, 2100)</code>', '$m \\neq w \\Rightarrow d_1 = 1, \\delta_1 = 1$', '$\\frac{|2340 - 2100|}{580} = \\frac{240}{580} \\approx 0.4138,\\; \\delta_2 = 1$', '$\\frac{1 + 0.4138}{1 + 1} \\approx \\mathbf{0.7069}$'],
            ['(1) <code>(m, 2340)</code> vs (3) <code>(NA, 2680)</code>', 'Có <code>NA</code> $\\Rightarrow \\delta_1 = 0$ (bỏ qua)', '$\\frac{|2340 - 2680|}{580} = \\frac{340}{580} \\approx 0.5862,\\; \\delta_2 = 1$', '$\\frac{0.5862}{1} \\approx \\mathbf{0.5862}$'],
            ['(2) <code>(w, 2100)</code> vs (3) <code>(NA, 2680)</code>', 'Có <code>NA</code> $\\Rightarrow \\delta_1 = 0$ (bỏ qua)', '$\\frac{|2100 - 2680|}{580} = \\frac{580}{580} = 1,\\; \\delta_2 = 1$', '$\\frac{1}{1} = \\mathbf{1.0000}$']
          ]
        },
        formulas: [
          {
            label: 'Công thức khoảng cách Gower tổng quát',
            math: '$$d_{\\text{Gower}}(x, \\tilde{x}) = \\frac{\\sum_{j=1}^{p} w_j \\, \\delta_j(x_j, \\tilde{x}_j) \\, d_j(x_j, \\tilde{x}_j)}{\\sum_{j=1}^{p} w_j \\, \\delta_j(x_j, \\tilde{x}_j)}$$',
            note: 'Mặc định $w_j = 1$ cho mọi đặc trưng. Giá trị kết quả luôn nằm trong đoạn $[0, 1]$.'
          }
        ]
      }
    ],
    examples: [
      {
        title: 'Ví dụ 1 (Chuẩn Câu 7 đề mẫu HUCE LMS): Tính khoảng cách Gower có giá trị NA',
        body: '<p>Cho 3 bản ghi với 3 đặc trưng (Giới tính định danh, Tuổi số thực, Điểm thi số thực): $x^{(1)} = (\\text{Nam}, 20, 8.0)$, $x^{(2)} = (\\text{Nữ}, 25, 6.0)$, $x^{(3)} = (\\text{NA}, 30, 10.0)$. Tính $d_{\\text{Gower}}(x^{(1)}, x^{(3)})$ với trọng số đều.</p><p><strong>Bước 1 (Tính khoảng biến thiên $R_j$ trên cả tập dữ liệu):</strong> $R_{\\text{tuổi}} = 30 - 20 = 10$; $R_{\\text{điểm}} = 10.0 - 6.0 = 4.0$.</p><p><strong>Bước 2 (Tính từng thành phần giữa $x^{(1)}$ và $x^{(3)}$):</strong> Giới tính có <code>NA</code> nên $\\delta_1 = 0$. Tuổi: $d_2 = |20 - 30|/10 = 1.0, \\delta_2 = 1$. Điểm: $d_3 = |8.0 - 10.0|/4.0 = 0.5, \\delta_3 = 1$.</p><p><strong>Bước 3 (Chia cho tổng $\\delta_j$ hợp lệ):</strong> $d_{\\text{Gower}} = \\frac{1.0 + 0.5}{1 + 1} = \\frac{1.5}{2} = \\mathbf{0.75}$ (tuyệt đối không chia cho $3$).</p>'
      },
      {
        title: 'Ví dụ 2: Dự đoán $k$-NN hồi quy có trọng số nghịch đảo khoảng cách',
        body: '<p>Với $k = 3$, điểm truy vấn $x$ có 3 láng giềng gần nhất mang nhãn $y = (10, 14, 20)$ và khoảng cách tương ứng $d = (1, 2, 4)$. So sánh dự đoán không trọng số và có trọng số $w_i = 1/d_i$.</p><p><strong>Không trọng số:</strong> $\\hat{y} = \\frac{10 + 14 + 20}{3} \\approx \\mathbf{14.67}$.</p><p><strong>Có trọng số nghịch đảo:</strong> $w = (1, 0.5, 0.25)$, tổng trọng số $\\sum w_i = 1.75$. Dự đoán $\\hat{y} = \\frac{1(10) + 0.5(14) + 0.25(20)}{1.75} = \\frac{10 + 7 + 5}{1.75} = \\frac{22}{1.75} \\approx \\mathbf{12.57}$ (bị kéo gần về phía láng giềng gần nhất $y=10$).</p>'
      },
      {
        title: 'Ví dụ 3 (Slide 4): So sánh Manhattan và Euclid',
        body: '<p>Giữa $x = (1, 1)$ và $\\tilde{x} = (5, 4)$: khoảng cách Manhattan ($L_1$) là $|1-5| + |1-4| = 4 + 3 = \\mathbf{7}$; khoảng cách Euclid ($L_2$) là $\\sqrt{(1-5)^2 + (1-4)^2} = \\sqrt{16 + 9} = \\mathbf{5}$. Luôn có bất đẳng thức $d_\\infty \\le d_2 \\le d_1$.</p>'
      }
    ],
    traps: [
      'Tính khoảng biến thiên $R_j$ chỉ trên 2 điểm đang so sánh thay vì trên <strong>toàn bộ tập dữ liệu</strong> (tìm $\\max - \\min$ trên cả cột).',
      'Chia mẫu số Gower cho tổng số đặc trưng $p$ thay vì tổng số đặc trưng hợp lệ $\\sum \\delta_j$ khi có giá trị <code>NA</code> hoặc cặp $(0, 0)$ của biến nhị phân bất đối xứng.',
      'Quên chuẩn hóa đặc trưng số thực trước khi tính khoảng cách Euclid/Manhattan, khiến đặc trưng có biên độ số lớn chi phối hoàn toàn tập láng giềng.',
      'Nhầm chiều đánh đổi của $k$: $k$ càng <strong>nhỏ</strong> mô hình càng phức tạp (dễ quá khớp, train error của 1-NN luôn bằng $0$); $k$ càng <strong>lớn</strong> mô hình càng đơn giản và dễ chưa đủ khớp.'
    ],
    formulaRows: [
      {
        name: 'Khoảng cách Minkowski',
        math: '$d_q(x, \\tilde{x}) = \\left(\\sum_{j=1}^p |x_j - \\tilde{x}_j|^q\\right)^{1/q}$',
        note: '$q = 1$: Manhattan; $q = 2$: Euclid; cần chuẩn hóa thang đo trước khi tính.'
      },
      {
        name: 'Dự đoán $k$-NN có trọng số',
        math: '$\\hat{f}(x) = \\frac{\\sum_{i \\in N_k(x)} w_i y^{(i)}}{\\sum_{i \\in N_k(x)} w_i},\\; w_i = \\frac{1}{d(x, x^{(i)})}$',
        note: 'Không trọng số đặt $w_i = 1$; phân loại lấy tỷ lệ lớp có trọng số cao nhất.'
      },
      {
        name: 'Khoảng cách Gower',
        math: '$d_{\\text{Gower}}(x, \\tilde{x}) = \\frac{\\sum_{j=1}^p w_j \\delta_j d_j}{\\sum_{j=1}^p w_j \\delta_j}$',
        note: 'Biến số: $d_j = |x_j - \\tilde{x}_j|/R_j$; định danh: $0$ nếu giống, $1$ nếu khác; $\\delta_j = 0$ khi NA hoặc nhị phân bất đối xứng cùng $0$.'
      }
    ]
  },
  {
    id: 6,
    code: 'Ch.6',
    title: 'Cây quyết định (CART, Impurity & Cắt tỉa CCP)',
    shortTitle: 'Cây quyết định CART & CCP',
    source: 'Chuong6.pdf (69 trang) · Câu 8 đề mẫu LMS',
    summary:
      'Đầy đủ 7 phần của Chương 6: mô hình hình chữ nhật song song trục tọa độ, phân hoạch đệ quy tham lam theo ERM, mối liên hệ Gini/Entropy với Brier/Log-loss, bất biến đơn điệu và lối tắt biến phân loại, phân chia đại diện xử lý dữ liệu khuyết, hiệu ứng chân trời và hậu cắt tỉa CCP, cùng ưu nhược điểm và tính bất ổn của cây.',
    sections: [
      {
        heading: '1. Mô hình hình chữ nhật cộng tính và quy ước điểm phân chia',
        slideRef: 'Slide 1-14',
        paragraphs: [
          'Cây phân loại và hồi quy (CART, Breiman et al. 1984) chia không gian đặc trưng $\\mathcal{X}$ thành $M$ vùng hình chữ nhật rời nhau $Q_1, \\dots, Q_M$ có các cạnh song song với các trục tọa độ (axis-aligned), rồi gán một hằng số dự đoán $c_m$ (hoặc vector xác suất lớp) cho toàn bộ mọi điểm rơi vào vùng lá $Q_m$.',
          'Mỗi nút trong của cây thực hiện đúng một phép cắt nhị phân theo một đặc trưng đơn lẻ $x_j \\le t$ (nhánh trái) và $x_j > t$ (nhánh phải). Với đặc trưng số liên tục đã sắp xếp $x_j^{(1)} < x_j^{(2)} < \\dots < x_j^{(n)}$, chỉ cần xét tối đa $n - 1$ điểm cắt nằm chính giữa hai giá trị kề nhau $t = \\frac{1}{2}(x_j^{(i)} + x_j^{(i+1)})$ để tạo biên cách đều an toàn nhất.'
        ],
        formulas: [
          {
            label: 'Hàm dự đoán hằng từng đoạn của cây CART',
            math: '$$f(x) = \\sum_{m=1}^{M} c_m \\,\\mathbb{I}(x \\in Q_m)$$',
            note: 'Trong hồi quy L2, hằng số tối ưu tại lá là trung bình mẫu $c_m = \\bar{y}_{Q_m}$; trong phân loại là xác suất tỷ lệ lớp $\\hat{\\pi}_k^{(m)}$.'
          }
        ]
      },
      {
        heading: '2. Phân hoạch đệ quy tham lam (ERM) và Cây hồi quy',
        slideRef: 'Slide 15-26',
        paragraphs: [
          'Tìm cây có cấu trúc tối ưu toàn cục trên toàn bộ các cách chia khả dĩ là bài toán NP-khó. Do đó CART sử dụng chiến lược <strong>tham lam từ trên xuống</strong> (greedy top-down recursive binary splitting): tại nút cha $\\mathcal{N}$, ta duyệt toàn bộ các cặp (đặc trưng $j$, ngưỡng cắt $t$) để chia $\\mathcal{N}$ thành hai nút con $\\mathcal{N}_1, \\mathcal{N}_2$ sao cho tổng rủi ro sau khi chia đạt giá trị nhỏ nhất.',
          'Trong cây hồi quy với mất mát L2, tổng rủi ro sau chia chính là tổng SSE của hai nút con: $\\mathcal{R}(\\mathcal{N}_1) + \\mathcal{R}(\\mathcal{N}_2)$. Slide 22 minh họa trên dữ liệu thực khi so sánh hai phép cắt ứng viên: phép cắt đầu tiên cho tổng rủi ro $95.8$ thấp hơn hẳn phép cắt thứ hai là $124.2$, nên cây chọn phép cắt $95.8$ rồi lặp lại đệ quy trên từng nhánh con.'
        ],
        formulas: [
          {
            label: 'Tiêu chí chọn điểm chia tối ưu tại nút $\\mathcal{N}$ theo góc nhìn ERM',
            math: '$$\\min_{j, t} \\Big[ \\mathcal{R}(\\mathcal{N}_1) + \\mathcal{R}(\\mathcal{N}_2) \\Big], \\qquad \\mathcal{R}(\\mathcal{N}) = \\sum_{i \\in \\mathcal{N}} L\\big(y^{(i)}, c_{\\mathcal{N}}\\big)$$',
            note: 'Tương đương tối đa hóa mức giảm rủi ro (hoặc mức giảm độ vẩn đục có trọng số) $\\Delta \\mathcal{R} = \\mathcal{R}(\\mathcal{N}) - \\mathcal{R}(\\mathcal{N}_1) - \\mathcal{R}(\\mathcal{N}_2)$.'
          }
        ]
      },
      {
        heading: '3. Cây phân loại: Tương đương giữa ERM và Độ vẩn đục (Gini, Entropy, MCE)',
        slideRef: 'Slide 27-35',
        paragraphs: [
          'Nhiều tài liệu mô tả CART qua khái niệm độ vẩn đục (impurity), nhưng slide 34 khẳng định rất rõ rằng cây quyết định hoàn toàn có thể hiểu trọn vẹn dưới góc nhìn ERM. Cụ thể, phương sai trong nút chính là mất mát L2; độ vẩn đục <strong>Gini</strong> tương đương toán học với <strong>điểm số Brier</strong>; còn độ vẩn đục <strong>Entropy</strong> tương đương với <strong>mất mát Log-loss</strong>.',
          'Một câu hỏi rất hay xuất hiện trong đề thi (slide 35): vì cây tối ưu bằng vòng lặp tìm kiếm chứ không cần đạo hàm, tại sao ta không chia nút trực tiếp bằng tỷ lệ phân loại sai (MCE / mất mát 0-1)? Lý do là MCE kém nhạy với sự thay đổi xác suất lớp nên bỏ qua cơ hội tạo ra nút con thuần khiết. Bảng dưới đây chép nguyên ví dụ 800 mẫu trong slide 35 chứng minh điều đó: cả hai phép phân chia đều có tổng số lỗi bằng $200/800$ (MCE hòa nhau $0.25$), nhưng Phép chia 2 tạo ra một nút con hoàn toàn thuần khiết $(0, 200)$, và cả Gini lẫn Entropy đều chấm điểm tốt hơn rõ rệt cho Phép chia 2.'
        ],
        table: {
          caption: 'Ví dụ 800 mẫu trong Chuong6.pdf (Slide 35): MCE hòa nhau nhưng Gini và Entropy đều chọn Phép chia 2',
          headers: ['Phép phân chia', 'Nút con $\\mathcal{N}_1$ (Lớp 0, Lớp 1)', 'Nút con $\\mathcal{N}_2$ (Lớp 0, Lớp 1)', 'MCE sau chia', 'Gini có trọng số', 'Entropy có trọng số (ln)'],
          rows: [
            ['Phép chia 1', '$(300, 100)$ ($n_1=400$)', '$(100, 300)$ ($n_2=400$)', '$0.2500$', '$0.3750$', '$0.5623$'],
            ['Phép chia 2 (thuần khiết hơn)', '$(400, 200)$ ($n_1=600$)', '$(0, 200)$ ($n_2=200$, thuần)', '$0.2500$ (hòa)', '$\\mathbf{0.3333}$ (tốt hơn)', '$\\mathbf{0.4774}$ (tốt hơn)']
          ]
        },
        formulas: [
          {
            label: 'Độ vẩn đục Gini (Brier) và Entropy (Log-loss) tại nút $\\mathcal{N}$',
            math: '$$I_{\\text{Gini}}(\\mathcal{N}) = \\sum_{k=1}^{g} \\hat{\\pi}_k(1 - \\hat{\\pi}_k) = 1 - \\sum_{k=1}^{g} \\hat{\\pi}_k^2, \\qquad I_{\\text{Entropy}}(\\mathcal{N}) = -\\sum_{k=1}^{g} \\hat{\\pi}_k \\ln \\hat{\\pi}_k$$',
            note: 'Rủi ro sau chia có trọng số theo kích thước nút: $I_{\\text{split}} = \\frac{|\\mathcal{N}_1|}{|\\mathcal{N}|} I(\\mathcal{N}_1) + \\frac{|\\mathcal{N}_2|}{|\\mathcal{N}|} I(\\mathcal{N}_2)$. (Đôi khi Entropy dùng $\\log_2$, giá trị tỷ lệ theo hằng số $\\ln 2$ và không đổi thứ tự chọn phép chia).'
          }
        ]
      },
      {
        heading: '4. Khía cạnh tính toán: Biến đổi đơn điệu và lối tắt đặc trưng phân loại',
        slideRef: 'Slide 36-44',
        paragraphs: [
          'Vì CART chỉ so sánh thứ tự lớn hơn hay nhỏ hơn của giá trị đặc trưng, mọi <strong>phép biến đổi đơn điệu</strong> (như lấy $\\log(x)$, căn bậc hai, hay chuẩn hóa tuyến tính) đều không làm thay đổi cấu trúc cây hay giá trị tiêu chí phân chia, mà chỉ biến đổi con số ngưỡng cắt tương ứng. Ví dụ trên slide 37 với 5 điểm $x = (1, 2, 7, 10, 20)$: cây gốc chia tại $x < 8.5$ (tách 3 điểm trái trung bình $0.83$, 2 điểm phải trung bình $10$); sau khi biến đổi $\\ln(x) = (0, 0.7, 1.9, 2.3, 3.0)$, cây ra cấu trúc và dự đoán giống hệt, chỉ đổi ngưỡng thành $\\log(x) < 2.1$.',
          'Với đặc trưng phân loại định danh có $m$ mức giá trị, số cách phân hoạch thành 2 nhóm không rỗng là $2^{m-1} - 1$ (tăng theo hàm mũ, ví dụ $m = 20$ đã có hơn nửa triệu cách). Slide 39-44 trình bày lối tắt toán học nổi tiếng giúp giảm từ $2^{m-1} - 1$ xuống chỉ còn tối đa <strong>$m - 1$</strong> phép chia, đồng thời <strong>đảm bảo tìm đúng phép chia tối ưu toàn cục</strong>:'
        ],
        bullets: [
          'Với <strong>phân loại nhị phân (0-1)</strong> (Breiman et al. 1984; Ripley 1996): tính tỷ lệ nhãn $1$ trong từng danh mục tại nút $\\mathcal{N}$, sắp xếp $m$ danh mục theo tỷ lệ này tăng dần rồi xử lý như biến thứ bậc (chỉ thử $m - 1$ điểm cắt).',
          'Với <strong>hồi quy mất mát L2</strong> (Fisher 1958): tính giá trị trung bình biến mục tiêu $y$ trong từng danh mục, sắp xếp tăng dần rồi chỉ thử $m - 1$ điểm cắt.',
          'Với <strong>phân loại đa lớp ($g > 2$)</strong>: kết quả tối ưu trên không còn đúng tổng quát nữa, thực tế chỉ có các thuật toán phỏng đoán (heuristics, Wright & König 2019).'
        ]
      },
      {
        heading: '5. Xử lý dữ liệu khuyết thiếu và Phép phân chia đại diện (Surrogate Splits)',
        slideRef: 'Slide 45-47',
        paragraphs: [
          'Khi tìm điểm chia ở nút $\\mathcal{N}$ trên đặc trưng $x_j$, CART chỉ tính tiêu chí trên các quan sát không bị khuyết $x_j$ (slide 45 cảnh báo điều này vô tình có thể gây thiên lệch ưu tiên chọn đặc trưng có nhiều giá trị khuyết thiếu). Để vẫn đưa được quan sát bị khuyết $x_j$ đi xuống cây khi dự đoán, CART xây dựng các <strong>phép phân chia đại diện</strong> (Surrogate splits) ngay lúc huấn luyện.',
          'Cách tạo một phép phân chia đại diện rất trực quan (slide 46-47): giả sử phép chia chính ở nút là <code>Sepal.Length &lt; 5.8</code>. Ta tạo thêm một nhãn nhị phân phụ <code>TRUE / FALSE</code> ghi lại kết quả chia của quy tắc chính, rồi huấn luyện một cây quyết định cụt độ sâu 1 (decision stump) dùng các đặc trưng còn lại (bỏ <code>Sepal.Length</code>) để bắt chước sát nhất cách tách <code>TRUE / FALSE</code> đó. Khi dự đoán, nếu mẫu bị khuyết <code>Sepal.Length</code>, cây dùng ngay phép phân chia đại diện tốt nhất (và dự phòng vài phép đại diện kế tiếp nếu đặc trưng đại diện cũng bị khuyết).'
        ]
      },
      {
        heading: '6. Quá khớp, 5 tiêu chí dừng, Hiệu ứng chân trời và Hậu cắt tỉa CCP',
        slideRef: 'Slide 48-61',
        paragraphs: [
          'Nếu để CART chia đệ quy đến tận cùng khi mỗi lá chỉ còn 1 mẫu, cây sẽ nhớ thuộc lòng mọi điểm nhiễu và quá khớp nặng. Ta có thể chặn sớm quá trình phát triển cây (tiền cắt tỉa / pre-pruning) bằng 5 tiêu chí dừng nêu ở slide 51: đạt số lượng lá hoặc độ sâu tối đa, nút chứa quá ít quan sát, phép chia sinh nút con quá nhỏ, mức giảm rủi ro không đạt ngưỡng tối thiểu, hoặc nút đã thuần khiết hoàn toàn (hay có đặc trưng giống hệt nhau).',
          'Tuy nhiên tiền cắt tỉa mắc phải <strong>Hiệu ứng chân trời (Horizon Effect)</strong> (slide 52): một phép chia hiện tại có thể chỉ giảm rủi ro rất ít khiến tiêu chí dừng cắt ngang, trong khi ngay tầng dưới đó lại ẩn chứa một phép chia cực tốt giúp rủi ro tụt dốc mạnh. Vì vậy giải pháp tiêu chuẩn là <strong>hậu cắt tỉa</strong> (post-pruning): cứ cho cây mọc lớn $T_0$, sau đó cắt ngược từ dưới lên bằng phương pháp <strong>Cắt tỉa Chi phí - Độ phức tạp (Cost-Complexity Pruning, CCP)</strong>.'
        ],
        bullets: [
          'CCP cộng thêm một lượng phạt tỷ lệ với số nút lá $|T|$ điều khiển bởi siêu tham số $\\alpha \\ge 0$: $\\mathcal{R}_{\\text{reg}}(T) = \\sum_{m=1}^{|T|} \\sum_{i: x^{(i)} \\in Q_m} L(y^{(i)}, c_m) + \\alpha |T|$. Khi $\\alpha = 0$, ta luôn giữ nguyên cây lớn $T_0$; siêu tham số $\\alpha$ được chọn bằng kiểm định chéo (CV).',
          'Thuật toán tìm kiếm lùi tham lam trên ví dụ slide 56-61 với $\\alpha = 1.2$: từ cây ban đầu, thử thu gọn từng nút trong thành nút lá và so sánh rủi ro chuẩn hóa của 4 ứng viên ($29.51$, $16.78$, $18.40$, $18.82$), chọn nhánh cho rủi ro thấp nhất ($16.78$) và tiếp tục cắt lùi cho tới khi rủi ro bắt đầu tăng lại; cây con đầu tiên có rủi ro nhỏ nhất toàn chuỗi được chọn làm kết quả cuối cùng.',
          'Ngoài CCP, slide 55 còn nhắc tên hai phương pháp hậu cắt tỉa kinh điển khác là REP (Reduced Error Pruning) và PEP (Pessimistic Error Pruning).'
        ],
        formulas: [
          {
            label: 'Hàm mục tiêu Cắt tỉa Chi phí - Độ phức tạp (CCP)',
            math: '$$\\mathcal{R}_{\\text{reg}}(T) = \\sum_{m=1}^{|T|} \\sum_{i: x^{(i)} \\in Q_m} L\\big(y^{(i)}, c_m\\big) + \\alpha |T|$$',
            note: 'Trong đó $|T|$ là số nút lá của cây con $T$, $\\alpha \\ge 0$ là hệ số phạt độ phức tạp chọn qua CV.'
          }
        ]
      },
      {
        heading: '7. Ưu nhược điểm của CART, tính bất ổn và các họ cây khác',
        slideRef: 'Slide 62-69',
        paragraphs: [
          'Cây quyết định là một trong những mô hình dễ diễn giải và ít đòi hỏi tiền xử lý nhất, nhưng một cây đơn lẻ hiếm khi đạt hiệu năng dự đoán đỉnh cao vì 3 nhược điểm lớn: khó biểu diễn ranh giới chéo/tuyến tính (phải chia bậc thang nhiều lần), dự đoán là hàm hằng từng đoạn không mượt và <strong>không thể ngoại suy</strong> vượt khỏi miền $y$ của tập huấn luyện, đặc biệt là <strong>tính không ổn định (phương sai) rất cao</strong>.',
          'Bằng chứng kinh điển ở slide 66 trên tập dữ liệu Ung thư vú Wisconsin ($n = 699$ mẫu, 9 đặc trưng): chỉ cần loại bỏ duy nhất <strong>1 quan sát</strong> rồi khớp lại cây, cấu trúc cây thay đổi hẳn và nhãn dự đoán bị đảo ngược cho tới <strong>17 quan sát</strong> (6 lành thành ác, 11 ác thành lành). Chính nhược điểm phương sai cao này là động lực trực tiếp dẫn tới Bagging và Random Forest ở Chương 7.'
        ],
        table: {
          caption: 'Tổng hợp Ưu điểm và Nhược điểm cốt lõi của CART (Slide 63-69)',
          headers: ['Ưu điểm nổi bật', 'Nhược điểm cố hữu'],
          rows: [
            ['Dễ hiểu, dễ trực quan hóa, đáp ứng yêu cầu giải thích pháp lý', 'Phương sai rất cao (không ổn định): đổi 1 mẫu làm đổi cấu trúc cây'],
            ['Bất biến với biến đổi đơn điệu của đặc trưng, không cần chuẩn hóa thang đo', 'Khó xấp xỉ quan hệ tuyến tính chéo (cần nhiều vết cắt bậc thang)'],
            ['Tự động xử lý biến phân loại, giá trị khuyết (surrogate) và tương tác đặc trưng', 'Hàm dự đoán bậc thang không trơn tru và không thể ngoại suy ngoài miền huấn luyện'],
            ['Ít bị ảnh hưởng bởi ngoại lai ở đặc trưng $x$, tự động chọn lọc đặc trưng', 'Hiệu năng dự đoán đơn lẻ thường kém hơn tổ hợp cây (Random Forest)']
          ]
        },
        bullets: [
          'Các dòng thuật toán cây khác được giới thiệu ở slide 69: AID (Sonquist & Morgan 1964) và CHAID (Kass 1980) dùng bảng chéo Chi-bình phương; C4.5 (Quinlan 1993) hỗ trợ phân chia đa nhánh thay vì chỉ nhị phân; và Phân hoạch đệ quy không chệch URP (Hothorn, Hornik & Zeileis 2006) giúp khắc phục thiên lệch chọn biến nhiều giá trị.'
        ]
      }
    ],
    examples: [
      {
        title: 'Ví dụ 1 (Chuẩn Câu 8 đề mẫu HUCE LMS): Tính độ vẩn đục Gini và mức giảm Gini',
        body: '<p>Nút cha $\\mathcal{N}$ có $10$ mẫu gồm $6$ lớp A và $4$ lớp B. Phép chia tách thành nút trái $\\mathcal{N}_1$ gồm $(5A, 1B)$ và nút phải $\\mathcal{N}_2$ gồm $(1A, 3B)$. Tính Gini cha, Gini có trọng số sau chia và mức giảm độ vẩn đục $\\Delta I$.</p><p><strong>Bước 1 (Gini cha):</strong> $I(\\mathcal{N}) = 1 - (0.6^2 + 0.4^2) = 1 - (0.36 + 0.16) = \\mathbf{0.48}$.</p><p><strong>Bước 2 (Gini từng nút con):</strong> $I(\\mathcal{N}_1) = 1 - \\left((5/6)^2 + (1/6)^2\\right) = 1 - \\frac{26}{36} = \\frac{10}{36} \\approx 0.2778$; $I(\\mathcal{N}_2) = 1 - \\left((1/4)^2 + (3/4)^2\\right) = 1 - \\frac{10}{16} = 0.3750$.</p><p><strong>Bước 3 (Gini sau chia & mức giảm):</strong> $I_{\\text{split}} = \\frac{6}{10}(0.2778) + \\frac{4}{10}(0.3750) = 0.1667 + 0.1500 = \\mathbf{0.3167}$. Mức giảm $\\Delta I = 0.48 - 0.3167 = \\mathbf{0.1633}$.</p>'
      },
      {
        title: 'Ví dụ 2: Kiểm chứng tay ví dụ 800 mẫu MCE vs Gini trong Slide 35',
        body: '<p><strong>Phép chia 1:</strong> $\\mathcal{N}_1 = (300, 100)$ có $\\hat{\\pi} = (0.75, 0.25) \\Rightarrow I_{\\text{Gini}} = 2(0.75)(0.25) = 0.375$. Tương tự $\\mathcal{N}_2 = (100, 300)$ cũng có $I_{\\text{Gini}} = 0.375$. Tổng có trọng số $= \\frac{400}{800}(0.375) + \\frac{400}{800}(0.375) = \\mathbf{0.375}$.</p><p><strong>Phép chia 2:</strong> $\\mathcal{N}_1 = (400, 200)$ có $\\hat{\\pi} = (2/3, 1/3) \\Rightarrow I_{\\text{Gini}} = 2(2/3)(1/3) = 4/9 \\approx 0.4444$. Nút $\\mathcal{N}_2 = (0, 200)$ thuần khiết nên $I_{\\text{Gini}} = 0$. Tổng có trọng số $= \\frac{600}{800}(4/9) + \\frac{200}{800}(0) = \\frac{3}{4} \\cdot \\frac{4}{9} = \\frac{1}{3} \\approx \\mathbf{0.3333} < 0.375$. Do đó Gini chọn Phép chia 2 dù MCE hai bên đều bằng $200/800 = 0.25$.</p>'
      },
      {
        title: 'Ví dụ 3: Quyết định cắt tỉa CCP với hệ số phạt $\\alpha$',
        body: '<p>Cây đầy đủ $T_0$ có $|T_0| = 6$ lá và tổng sai số huấn luyện $\\mathcal{R}_{\\text{emp}}(T_0) = 12.0$. Nếu cắt bỏ một nhánh con để còn $|T_1| = 4$ lá, tổng sai số tăng nhẹ lên $\\mathcal{R}_{\\text{emp}}(T_1) = 14.2$. Với $\\alpha = 1.5$, ta có nên cắt tỉa không?</p><p>Tính rủi ro chuẩn hóa: $\\mathcal{R}_{\\text{reg}}(T_0) = 12.0 + 1.5 \\times 6 = \\mathbf{21.0}$; $\\mathcal{R}_{\\text{reg}}(T_1) = 14.2 + 1.5 \\times 4 = \\mathbf{20.2}$. Vì $20.2 < 21.0$, CCP <strong>chọn cắt tỉa</strong> sang $T_1$ (ngưỡng hòa là $\\alpha^* = \\frac{14.2 - 12.0}{6 - 4} = 1.1$).</p>'
      }
    ],
    traps: [
      'Quên nhân trọng số kích thước nút $\\frac{|\\mathcal{N}_1|}{|\\mathcal{N}|}$ và $\\frac{|\\mathcal{N}_2|}{|\\mathcal{N}|}$ khi tính Gini/Entropy sau phân chia, mà lấy trung bình cộng đơn thuần $(I_1 + I_2)/2$ dù hai nút con có kích thước khác nhau.',
      'Nhầm rằng cây hồi quy cũng cần chuẩn hóa thang đo đặc trưng như $k$-NN: CART bất biến với mọi phép biến đổi đơn điệu của đặc trưng $x$.',
      'Áp dụng nhầm lối tắt sắp xếp $m - 1$ của biến phân loại cho phân loại đa lớp ($g > 2$) và cho rằng nó đảm bảo tối ưu toàn cục: lối tắt chỉ đảm bảo tối ưu cho hồi quy L2 và phân loại nhị phân.',
      'Nghĩ rằng CART có thể ngoại suy xu hướng tăng/giảm khi $x$ vượt xa vùng dữ liệu huấn luyện: thực tế dự đoán luôn bị chặn phẳng ở hằng số $c_m$ của nút lá ngoài cùng.'
    ],
    formulaRows: [
      {
        name: 'Độ vẩn đục Gini (Brier)',
        math: '$I_{\\text{Gini}}(\\mathcal{N}) = 1 - \\sum_{k=1}^{g} \\hat{\\pi}_k^2$',
        note: 'Bằng $0$ khi nút thuần khiết; đạt cực đại $1 - 1/g$ khi các lớp đều nhau ($0.5$ với nhị phân).'
      },
      {
        name: 'Độ vẩn đục Entropy (Log-loss)',
        math: '$I_{\\text{Entropy}}(\\mathcal{N}) = -\\sum_{k=1}^{g} \\hat{\\pi}_k \\ln \\hat{\\pi}_k$',
        note: 'Bằng $0$ khi nút thuần khiết; nhạy với xác suất hơn MCE.'
      },
      {
        name: 'Mức giảm độ vẩn đục sau chia',
        math: '$\\Delta I = I(\\mathcal{N}) - \\frac{|\\mathcal{N}_1|}{|\\mathcal{N}|} I(\\mathcal{N}_1) - \\frac{|\\mathcal{N}_2|}{|\\mathcal{N}|} I(\\mathcal{N}_2)$',
        note: 'Phép chia tối ưu đạt $\\Delta I$ lớn nhất (tức độ vẩn đục có trọng số sau chia nhỏ nhất).'
      },
      {
        name: 'Số cách chia biến phân loại $m$ mức',
        math: 'Vét cạn: $2^{m-1} - 1$; Lối tắt tối ưu: $m - 1$',
        note: 'Lối tắt $m - 1$ đảm bảo tối ưu cho hồi quy L2 và phân loại nhị phân.'
      },
      {
        name: 'Mục tiêu cắt tỉa CCP',
        math: '$\\mathcal{R}_{\\text{reg}}(T) = \\mathcal{R}_{\\text{emp}}(T) + \\alpha |T|$',
        note: '$|T|$ là số nút lá; $\\alpha = 0$ chọn cây đầy đủ $T_0$.'
      }
    ]
  }
];

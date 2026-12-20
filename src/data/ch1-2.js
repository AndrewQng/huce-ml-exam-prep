export const CH1_2 = [
  {
    id: 1,
    code: 'Ch.1',
    title: 'Học máy cơ bản & Tối ưu hóa (ML-Basics)',
    shortTitle: 'ML-Basics & Gradient Descent',
    source: 'Chuong1.pdf (72 trang) · Câu 1 đề mẫu LMS',
    summary:
      'Toàn bộ 7 phần của bài giảng Chương 1: từ vị trí của Học máy trong AI, biểu diễn dữ liệu và mã hóa đặc trưng, giả định i.i.d. của quy trình sinh dữ liệu, không gian giả thuyết, tối thiểu hóa rủi ro thực nghiệm (ERM), thuật toán hạ gradient cho đến khung thống nhất H-R-O.',
    sections: [
      {
        heading: '1. AI, Học máy, Học sâu và bài toán học từ dữ liệu',
        slideRef: 'Slide 1-12',
        paragraphs: [
          'Trí tuệ nhân tạo (AI) là lĩnh vực rộng lớn hướng tới các hệ thống có khả năng thực hiện nhiệm vụ thông minh. Học máy (Machine Learning) là một nhánh nằm trong AI, nơi máy tính không chạy theo luật if-else do con người lập trình cứng mà tự rút ra quy luật từ dữ liệu. Học sâu (Deep Learning) lại là một nhánh hẹp hơn trong Học máy, dùng mạng nơ-ron nhiều tầng để tự học cả biểu diễn đặc trưng.',
          'Slide mở đầu nhắc đến nhận định nổi tiếng của Arthur C. Clarke rằng công nghệ đủ tiên tiến sẽ khó phân biệt với phép thuật, đồng thời đặt lại góc nhìn thực tế: phía sau các ứng dụng thông minh vẫn là toán học, dữ liệu và tối ưu hóa. Định nghĩa chuẩn trong bài giảng thuộc về Tom Mitchell (1998), gom mọi hệ thống học máy vào đúng ba thành phần là tác vụ $T$, thước đo hiệu năng $P$ và kinh nghiệm $E$.'
        ],
        bullets: [
          'Theo Tom Mitchell (1998), một chương trình được gọi là học từ kinh nghiệm $E$ đối với tác vụ $T$ và thước đo $P$ nếu hiệu năng đo bởi $P$ trên tác vụ $T$ được cải thiện theo kinh nghiệm $E$.',
          'Học máy khác Thống kê cổ điển ở mục tiêu chính: Học máy ưu tiên độ chính xác dự đoán trên dữ liệu mới và sẵn sàng dùng mô hình phức tạp (kể cả hộp đen), còn Thống kê chú trọng suy luận, kiểm định giả thuyết và giải thích quan hệ giữa các biến.',
          'Ba nhóm bài toán lớn gồm Học có giám sát (dữ liệu có nhãn $y$, chia thành hồi quy khi $y$ liên tục và phân loại khi $y$ rời rạc), Học không giám sát (không có nhãn $y$, tìm cấu trúc ẩn như phân cụm hay giảm chiều) và Học tăng cường (tác tử tương tác môi trường để tối đa hóa phần thưởng dài hạn).'
        ],
        table: {
          caption: 'So sánh nhanh ba nhánh Học máy và mục tiêu với Thống kê (Slide 5-12)',
          headers: ['Nhánh / Góc nhìn', 'Dữ liệu đầu vào', 'Mục tiêu chính', 'Ví dụ điển hình'],
          rows: [
            ['Học có giám sát', 'Cặp đặc trưng và nhãn $(x^{(i)}, y^{(i)})$', 'Học hàm $\\hat{f}(x)$ dự đoán chính xác $y$ mới', 'Dự đoán giá nhà (hồi quy), lọc thư rác (phân loại)'],
            ['Học không giám sát', 'Chỉ có đặc trưng $x^{(i)}$, không có $y$', 'Khám phá cấu trúc, nhóm hoặc mật độ dữ liệu', 'Phân cụm khách hàng, giảm chiều PCA'],
            ['Học tăng cường', 'Trạng thái, hành động và phần thưởng', 'Tìm chính sách hành động tối đa thưởng tích lũy', 'Chơi cờ vây, điều khiển robot tự hành'],
            ['Thống kê cổ điển', 'Mẫu quan sát kèm giả định phân phối chặt', 'Ước lượng tham số, suy luận và giải thích nguyên nhân', 'Kiểm định $p$-value, ước lượng khoảng tin cậy']
          ]
        }
      },
      {
        heading: '2. Dữ liệu, kiểu đặc trưng, mã hóa và bộ dữ liệu Iris',
        slideRef: 'Slide 13-22',
        paragraphs: [
          'Trong học có giám sát, tập dữ liệu được ký hiệu là $\\mathcal{D} = \\{(x^{(1)}, y^{(1)}), \\dots, (x^{(n)}, y^{(n)})\\}$ gồm $n$ quan sát (hàng) và $p$ đặc trưng (cột). Mỗi quan sát là một vector $x^{(i)} = (x^{(i)}_1, \\dots, x^{(i)}_p)^\\top \\in \\mathcal{X}$, đi kèm đầu ra $y^{(i)} \\in \\mathcal{Y}$.',
          'Ví dụ kinh điển xuyên suốt slide là bộ dữ liệu hoa diên vĩ Iris gồm $n = 150$ mẫu, $p = 4$ đặc trưng số thực (chiều dài đài, chiều rộng đài, chiều dài cánh, chiều rộng cánh) và $g = 3$ lớp loài hoa (setosa, versicolor, virginica). Trước khi đưa vào mô hình toán học, các đặc trưng phi số phải được mã hóa đúng bản chất để tránh gán nhầm thứ tự giả tạo.'
        ],
        bullets: [
          'Đặc trưng số (numerical) gồm liên tục (chiều cao, nhiệt độ) và rời rạc đếm được (số phòng, số lần truy cập).',
          'Đặc trưng phân loại có thứ tự (ordinal) có quan hệ lớn hơn, nhỏ hơn tự nhiên như mức hài lòng (thấp, trung bình, cao) hoặc kích cỡ áo (S, M, L).',
          'Đặc trưng phân loại định danh (nominal) không hề có thứ tự giữa các giá trị như màu sắc (đỏ, xanh, vàng) hay quốc gia.',
          'Đặc trưng nhị phân (binary) chỉ có đúng hai trạng thái (0/1 hoặc đúng/sai).'
        ],
        table: {
          caption: 'Các cách mã hóa biến phân loại trong slide Chương 1 (Slide 18-21)',
          headers: ['Phương pháp', 'Cách biến đổi cho biến có $m$ mức', 'Khi nào dùng và lưu ý'],
          rows: [
            ['Ordinal encoding', 'Gán trực tiếp số nguyên $1, 2, \\dots, m$ giữ nguyên thứ tự', 'Chỉ dùng cho biến có thứ tự thật sự. Nếu áp dụng cho biến định danh sẽ tạo khoảng cách giả.'],
            ['One-hot encoding', 'Tạo $m$ cột nhị phân $0/1$, mỗi quan sát bật đúng một cột bằng $1$', 'Dùng cho biến định danh. Lưu ý tổng $m$ cột luôn bằng $1$, gây đa cộng tuyến nếu mô hình tuyến tính có thêm hệ số chặn.'],
            ['Dummy encoding', 'Tạo $m - 1$ cột nhị phân, bỏ một mức làm nhóm tham chiếu (tất cả bằng $0$)', 'Tránh suy biến ma trận $X^\\top X$ trong hồi quy tuyến tính có hệ số chặn $\\theta_0$.']
          ]
        }
      },
      {
        heading: '3. Quy trình sinh dữ liệu (DGP) và giả định i.i.d.',
        slideRef: 'Slide 23-30',
        paragraphs: [
          'Học máy coi dữ liệu quan sát được là kết quả lấy mẫu từ một phân phối xác suất liên hợp chưa biết $\\mathbb{P}_{xy}$ trên $\\mathcal{X} \\times \\mathcal{Y}$, gọi là quy trình sinh dữ liệu (Data Generating Process, viết tắt DGP). Mọi phép đánh giá mô hình sau này đều nhằm trả lời câu hỏi mô hình có dự đoán tốt trên các mẫu mới sinh ra từ đúng $\\mathbb{P}_{xy}$ đó hay không.',
          'Nền tảng toán học của hầu hết các thuật toán trong giáo trình là giả định i.i.d. (independent and identically distributed), nghĩa là các cặp quan sát $(x^{(i)}, y^{(i)})$ được rút độc lập với nhau và cùng tuân theo một phân phối $\\mathbb{P}_{xy}$. Nếu dữ liệu là chuỗi thời gian có tự tương quan hoặc chứa các mẫu lặp lại theo cùng một bệnh nhân, giả định i.i.d. bị vi phạm và việc chia tập ngẫu nhiên sẽ làm sai lệch đánh giá.'
        ],
        bullets: [
          'Phân phối liên hợp có thể phân rã thành $\\mathbb{P}_{xy} = \\mathbb{P}_x \\cdot \\mathbb{P}_{y \\mid x}$, trong đó mô hình phân biệt tập trung thẳng vào $\\mathbb{P}_{y \\mid x}$ còn mô hình sinh mô hình hóa cả $\\mathbb{P}_{x \\mid y}$ và $\\mathbb{P}_y$.',
          'Trong slide theo trường phái tần suất (frequentist), tham số $\\theta$ là hằng số chưa biết chứ không phải biến ngẫu nhiên. Do đó ký hiệu $p(x \\mid \\theta)$ hay $f(x \\mid \\theta)$ chỉ có nghĩa là hàm được tham số hóa bởi $\\theta$, không mang nghĩa xác suất có điều kiện theo định lý Bayes.'
        ],
        formulas: [
          {
            label: 'Ký hiệu tập dữ liệu và giả định i.i.d.',
            math: '$$\\mathcal{D} = \\left\\{\\left(x^{(1)}, y^{(1)}\\right), \\dots, \\left(x^{(n)}, y^{(n)}\\right)\\right\\} \\stackrel{\\text{i.i.d.}}{\\sim} \\mathbb{P}_{xy}$$',
            note: 'Mỗi quan sát được rút độc lập từ cùng một phân phối liên hợp chưa biết $\\mathbb{P}_{xy}$.'
          }
        ]
      },
      {
        heading: '4. Không gian giả thuyết, tham số, siêu tham số và bộ học',
        slideRef: 'Slide 31-42',
        paragraphs: [
          'Nếu tìm hàm $f: \\mathcal{X} \\to \\mathcal{Y}$ trên tập tất cả các hàm toán học khả dĩ, bài toán sẽ bất khả thi vì luôn tồn tại vô số hàm đi qua chính xác mọi điểm huấn luyện nhưng đoán sai hoàn toàn ở điểm mới. Do đó ta phải giới hạn tìm kiếm trong một không gian giả thuyết $\\mathcal{H}$ chọn trước. Quyết định chọn $\\mathcal{H}$ chính là tiền nghiệm cấu trúc (structural prior) mà con người đưa vào bài toán.',
          'Một điểm rất dễ nhầm khi làm bài là tách bạch tham số mô hình $\\theta \\in \\Theta$ với siêu tham số $\\lambda \\in \\Lambda$. Tham số $\\theta$ được thuật toán tối ưu tự động tìm ra từ dữ liệu $\\mathcal{D}$, còn siêu tham số $\\lambda$ do người dùng chọn trước khi chạy thuật toán để định hình không gian giả thuyết hoặc quy trình tối ưu.'
        ],
        bullets: [
          'Bộ học (learner / inducer) là một ánh xạ $\\mathcal{I}: \\mathbb{D} \\times \\Lambda \\to \\mathcal{H}$ nhận dữ liệu huấn luyện $\\mathcal{D}$ và siêu tham số $\\lambda$, trả về một mô hình cụ thể $\\hat{f} = \\mathcal{I}(\\mathcal{D}, \\lambda) \\in \\mathcal{H}$.',
          'Một mô hình gọi là không định danh (non-identifiable) nếu tồn tại hai bộ tham số khác nhau $\\theta_1 \\neq \\theta_2$ nhưng tạo ra cùng một hàm dự đoán $f(x \\mid \\theta_1) = f(x \\mid \\theta_2)$ với mọi $x$ (ví dụ hoán vị hai nút ẩn trong mạng nơ-ron hoặc thêm cột thừa phụ thuộc tuyến tính).',
          'Slide minh họa 3 không gian giả thuyết tăng dần độ phức tạp: đường thẳng 1 chiều $f(x) = \\theta_0 + \\theta_1 x$ (2 tham số), đa thức bậc hai 2 chiều $f(x_1, x_2) = \\theta_0 + \\theta_1 x_1 + \\theta_2 x_2 + \\theta_3 x_1^2 + \\theta_4 x_2^2 + \\theta_5 x_1 x_2$ (6 tham số), và tổ hợp $k$ hàm cơ sở Gaussian RBF $f(x) = \\sum_{m=1}^k w_m \\exp(-\\beta \\|x - c_m\\|^2)$ (tham số là $w_m, c_m$; siêu tham số là số tâm $k$ và độ rộng $\\beta$).'
        ],
        formulas: [
          {
            label: 'Không gian giả thuyết tham số hóa và Bộ học',
            math: '$$\\mathcal{H} = \\{f(\\cdot \\mid \\theta) : \\theta \\in \\Theta\\}, \\qquad \\mathcal{I}: \\mathbb{D} \\times \\Lambda \\to \\mathcal{H}, \\quad \\hat{f} = \\mathcal{I}(\\mathcal{D}, \\lambda)$$',
            note: 'Phân biệt rõ: bộ học $\\mathcal{I}$ là thuật toán tạo ra mô hình, còn $\\hat{f}$ là mô hình cụ thể sau khi đã khớp trên tập $\\mathcal{D}$.'
          }
        ]
      },
      {
        heading: '5. Hàm mất mát, Rủi ro lý thuyết và Tối thiểu hóa rủi ro thực nghiệm (ERM)',
        slideRef: 'Slide 43-55',
        paragraphs: [
          'Để đo mức độ sai lệch khi dự đoán $f(x)$ thay cho nhãn thật $y$, ta dùng hàm mất mát $L(y, f(x)) \\ge 0$. Mục tiêu lý tưởng là tìm hàm $f$ làm cực tiểu rủi ro lý thuyết $\\mathcal{R}(f)$, tức giá trị kỳ vọng của mất mát trên toàn bộ phân phối thực $\\mathbb{P}_{xy}$.',
          'Tuy nhiên trên thực tế ta không bao giờ biết chính xác $\\mathbb{P}_{xy}$. Nếu cố ước lượng mật độ $\\mathbb{P}_{xy}$ bằng phương pháp phi tham số như ước lượng mật độ nhân (KDE), ta sẽ vấp ngay lời nguyền số chiều (curse of dimensionality) khi $p$ tăng lên. Lối thoát duy nhất là xấp xỉ kỳ vọng lý thuyết bằng trung bình hoặc tổng mất mát trên tập huấn luyện hữu hạn $\\mathcal{D}$, gọi là rủi ro thực nghiệm $\\mathcal{R}_{\\text{emp}}(f)$.'
        ],
        bullets: [
          'Nhân thêm hằng số dương $\\frac{1}{n}$ (từ tổng $\\mathcal{R}_{\\text{emp}}$ sang trung bình $\\bar{\\mathcal{R}}_{\\text{emp}}$) không làm thay đổi vị trí điểm tối ưu $\\hat{\\theta} = \\arg\\min_\\theta \\mathcal{R}_{\\text{emp}}(\\theta)$.',
          'Nếu $\\mathcal{H}$ chỉ gồm hữu hạn vài ứng viên như ví dụ bảng dưới đây trong slide, ta có thể tính hết rồi chọn mô hình có rủi ro nhỏ nhất. Nhưng khi $\\Theta = \\mathbb{R}^d$ vô hạn, ta phải giải bài toán tối ưu liên tục trên mặt hàm $\\mathcal{R}_{\\text{emp}}(\\theta)$.'
        ],
        table: {
          caption: 'Ví dụ duyệt bảng chọn mô hình theo ERM trong Chuong1.pdf (Slide 50-51)',
          headers: ['Mô hình ứng viên', 'Hệ số chặn $\\theta_{\\text{intercept}}$', 'Hệ số góc $\\theta_{\\text{slope}}$', 'Rủi ro thực nghiệm $\\mathcal{R}_{\\text{emp}}(\\theta)$'],
          rows: [
            ['$f_1$', '$2$', '$3$', '$194.62$'],
            ['$f_2$', '$3$', '$2$', '$127.12$'],
            ['$f_3$', '$6$', '$-1$', '$95.81$'],
            ['$f_4$', '$1$', '$1.5$', '$57.96$'],
            ['$f_5$ (tối ưu trong 5 ứng viên)', 'Cập nhật tối ưu', 'Cập nhật tối ưu', '$23.40$ (nhỏ nhất)']
          ]
        },
        formulas: [
          {
            label: 'Rủi ro lý thuyết và Rủi ro thực nghiệm (ERM)',
            math: '$$\\mathcal{R}(f) = \\mathbb{E}_{xy}\\big[L(y, f(x))\\big] = \\int L(y, f(x))\\,d\\mathbb{P}_{xy}, \\qquad \\mathcal{R}_{\\text{emp}}(\\theta) = \\sum_{i=1}^{n} L\\big(y^{(i)}, f(x^{(i)} \\mid \\theta)\\big)$$',
            note: 'Rủi ro thực nghiệm trung bình $\\bar{\\mathcal{R}}_{\\text{emp}}(\\theta) = \\frac{1}{n}\\mathcal{R}_{\\text{emp}}(\\theta)$ có cùng nghiệm tối ưu $\\hat{\\theta}$.'
          }
        ]
      },
      {
        heading: '6. Tối ưu hóa, Hàm lồi và Thuật toán Hạ gradient (Gradient Descent)',
        slideRef: 'Slide 56-66',
        paragraphs: [
          'Mặt rủi ro $\\mathcal{R}_{\\text{emp}}(\\theta)$ có thể có nhiều điểm cực tiểu cục bộ (local minimum) và điểm yên ngựa nếu bài toán không lồi. Khi hàm rủi ro là hàm lồi, mọi cực tiểu cục bộ đều đồng thời là cực tiểu toàn cục. Điều kiện đủ bậc hai để một điểm dừng ($\\nabla \\mathcal{R}_{\\text{emp}}(\\hat{\\theta}) = 0$) là cực tiểu cục bộ chặt là ma trận Hessian $H(\\hat{\\theta}) = \\nabla^2 \\mathcal{R}_{\\text{emp}}(\\hat{\\theta})$ xác định dương (positive definite, mọi trị riêng đều dương).',
          'Khi không giải được phương trình $\\nabla \\mathcal{R}_{\\text{emp}}(\\theta) = 0$ bằng công thức đóng, ta dùng thuật toán lặp Hạ gradient (Gradient Descent). Xuất phát từ một điểm khởi tạo $\\theta^{[0]}$, ở mỗi vòng lặp ta bước ngược chiều vector gradient vì hướng $-\\nabla \\mathcal{R}_{\\text{emp}}(\\theta^{[t]})$ là hướng giảm cục bộ dốc nhất. Trong chuỗi minh họa ở slide 58-60, rủi ro giảm nhanh ngay những bước đầu: $\\mathcal{R}_{\\text{emp}}(\\theta^{[0]}) = 76.25 \\to \\mathcal{R}_{\\text{emp}}(\\theta^{[1]}) \\approx 42.73 \\to \\mathcal{R}_{\\text{emp}}(\\theta^{[2]}) \\approx 25.08$ rồi tiến dần về điểm dừng $\\hat{\\theta}$.'
        ],
        bullets: [
          'Tốc độ học $\\alpha > 0$ kiểm soát độ dài bước nhảy. Chọn $\\alpha$ quá lớn sẽ khiến điểm cập nhật nhảy vọt qua đáy thung lũng và phân kỳ; chọn $\\alpha$ quá nhỏ lại làm thuật toán bò rất chậm. Thực tế thường giảm dần $\\alpha$ theo số vòng lặp (learning rate decay).',
          'Khi số mẫu $n$ rất lớn, tính gradient trên toàn bộ $n$ mẫu mỗi bước (Batch GD) trở nên tốn kém. Hạ gradient ngẫu nhiên (SGD) và Mini-batch SGD chỉ ước lượng gradient trên 1 mẫu hoặc một lô nhỏ, vừa nhanh hơn vừa có nhiễu nhẹ giúp thoát khỏi cực tiểu cục bộ nông.'
        ],
        table: {
          caption: 'So sánh các thuật toán tối ưu trong slide Chương 1 (Slide 58-66)',
          headers: ['Thuật toán', 'Thông tin sử dụng', 'Ưu điểm', 'Hạn chế chính'],
          rows: [
            ['Gradient Descent (bậc 1)', 'Vector đạo hàm bậc 1 $\\nabla \\mathcal{R}_{\\text{emp}}$ trên cả tập', 'Đơn giản, chi phí mỗi bước $O(nd)$, dễ cài đặt', 'Phụ thuộc mạnh vào $\\alpha$, chậm ở thung lũng hẹp'],
            ['Phương pháp Newton (bậc 2)', 'Cả gradient và nghịch đảo Hessian $H^{-1}$', 'Hội tụ rất nhanh gần cực tiểu, tự chỉnh bước theo độ cong', 'Tính và nghịch đảo $H$ tốn $O(d^3)$, bất khả thi khi $d$ lớn'],
            ['Momentum / Adam', 'Gradient bậc 1 kèm trung bình động (quán tính)', 'Giảm dao động zíc-zắc, tự điều chỉnh bước từng chiều', 'Thêm siêu tham số điều chỉnh'],
            ['SGD / Mini-batch SGD', 'Gradient ước lượng trên 1 mẫu hoặc 1 lô nhỏ', 'Rất nhanh với dữ liệu lớn, hỗ trợ học trực tuyến', 'Đường đi nhiễu quanh đáy, cần giảm $\\alpha$ để hội tụ mịn']
          ]
        },
        formulas: [
          {
            label: 'Công thức cập nhật Hạ gradient (Gradient Descent)',
            math: '$$\\theta^{[t+1]} = \\theta^{[t]} - \\alpha \\nabla_\\theta \\mathcal{R}_{\\text{emp}}(\\theta^{[t]})$$',
            note: 'Cập nhật từng thành phần đồng thời (simultaneous update) từ giá trị cũ $\\theta^{[t]}$.'
          }
        ]
      },
      {
        heading: '7. Khung thống nhất H-R-O và các ngoại lệ cần nhớ',
        slideRef: 'Slide 67-72',
        paragraphs: [
          'Phần kết của Chương 1 gói toàn bộ các thuật toán học có giám sát vào một khung tư duy ba thành phần gọi là H-R-O: Không gian giả thuyết (Hypothesis space), Rủi ro (Risk = hàm mất mát + chuẩn hóa nếu có) và Tối ưu hóa (Optimization). Nhìn qua lăng kính này, mọi thuật toán trong các chương sau đều chỉ khác nhau ở ba lựa chọn này.',
          'Dù khung H-R-O rất gọn, slide cũng lưu ý không phải bộ học nào cũng khớp hoàn toàn vào khuôn này. Ví dụ rõ nhất là $k$-NN (Chương 5): thuật toán không có tham số $\\theta$ hay bước tối ưu lặp nào trong lúc huấn luyện mà chỉ lưu toàn bộ tập dữ liệu và tính khoảng cách khi dự đoán.'
        ],
        table: {
          caption: 'Ánh xạ các thuật toán chính trong môn học vào khung H-R-O (Slide 67-72)',
          headers: ['Thuật toán', 'H (Không gian giả thuyết)', 'R (Hàm mất mát / Rủi ro)', 'O (Phương pháp tối ưu)'],
          rows: [
            ['Hồi quy tuyến tính OLS (Ch.2)', 'Hàm tuyến tính $\\theta_0 + \\theta^\\top x$', 'Mất mát bình phương L2 (SSE)', 'Nghiệm đóng $(X^\\top X)^{-1} X^\\top y$'],
            ['Hồi quy L1 / LAD (Ch.2)', 'Hàm tuyến tính $\\theta_0 + \\theta^\\top x$', 'Mất mát tuyệt đối L1 $|y - f(x)|$', 'Quy hoạch tuyến tính / tối ưu số (không có nghiệm đóng)'],
            ['Hồi quy Logistic (Ch.3)', 'Hàm tuyến tính qua sigmoid $\\sigma(\\theta^\\top x)$', 'Log-loss (Bernoulli âm)', 'Tối ưu lặp số (GD, Newton-Raphson / IRLS)'],
            ['Cây quyết định CART (Ch.6)', 'Hàm hằng từng đoạn trên hình chữ nhật trục', 'SSE (hồi quy), Gini hoặc Entropy (phân loại)', 'Phân hoạch đệ quy tham lam từ trên xuống + CCP'],
            ['$k$-NN (Ch.5) - Ngoại lệ', 'Phi tham số, định nghĩa cục bộ theo láng giềng', 'Không tối ưu hàm rủi ro lúc huấn luyện', 'Học lười (lazy learning), chỉ lưu dữ liệu']
          ]
        }
      }
    ],
    examples: [
      {
        title: 'Ví dụ 1 (Chuẩn Câu 1 đề mẫu HUCE LMS): Một bước Gradient Descent 1 biến',
        body: '<p>Cho hàm rủi ro thực nghiệm $\\mathcal{R}_{\\text{emp}}(\\theta) = 3(\\theta - 4)^2 + 5$, khởi tạo $\\theta^{[0]} = 10$ và tốc độ học $\\alpha = 0.1$. Tính $\\theta^{[1]}$ sau 1 bước cập nhật.</p><p><strong>Bước 1 (Tính đạo hàm):</strong> $\\frac{d\\mathcal{R}_{\\text{emp}}}{d\\theta} = 6(\\theta - 4)$.</p><p><strong>Bước 2 (Thay $\\theta^{[0]} = 10$):</strong> $\\nabla \\mathcal{R}_{\\text{emp}}(10) = 6(10 - 4) = 36$.</p><p><strong>Bước 3 (Cập nhật):</strong> $\\theta^{[1]} = 10 - 0.1 \\times 36 = 10 - 3.6 = \\mathbf{6.4}$. Kiểm tra rủi ro: ban đầu $3(6)^2 + 5 = 113$, sau 1 bước giảm xuống $3(2.4)^2 + 5 = 22.28$.</p>'
      },
      {
        title: 'Ví dụ 2: Gradient Descent hàm hai biến cập nhật đồng thời',
        body: '<p>Cho $\\mathcal{R}_{\\text{emp}}(\\theta_1, \\theta_2) = (\\theta_1 - 2)^2 + 2(\\theta_2 + 1)^2$, điểm xuất phát $\\theta^{[0]} = (5, 3)^\\top$ và $\\alpha = 0.25$. Tìm $\\theta^{[1]}$.</p><p><strong>Bước 1:</strong> Tính vector gradient $\\nabla \\mathcal{R}_{\\text{emp}}(\\theta_1, \\theta_2) = \\begin{pmatrix} 2(\\theta_1 - 2) \\\\ 4(\\theta_2 + 1) \\end{pmatrix}$.</p><p><strong>Bước 2:</strong> Tại $(5, 3)$, ta có $\\nabla \\mathcal{R}_{\\text{emp}}(5, 3) = \\begin{pmatrix} 6 \\\\ 16 \\end{pmatrix}$.</p><p><strong>Bước 3:</strong> Cập nhật đồng thời cả hai chiều: $\\theta_1^{[1]} = 5 - 0.25 \\times 6 = 3.5$ và $\\theta_2^{[1]} = 3 - 0.25 \\times 16 = -1.0$. Vậy $\\theta^{[1]} = \\mathbf{(3.5, -1.0)^\\top}$.</p>'
      },
      {
        title: 'Ví dụ 3: Đếm tham số và tách bạch siêu tham số (Slide 37-40)',
        body: '<p>Xét mô hình đa thức bậc 2 trên 2 đặc trưng $f(x_1, x_2) = \\theta_0 + \\theta_1 x_1 + \\theta_2 x_2 + \\theta_3 x_1^2 + \\theta_4 x_2^2 + \\theta_5 x_1 x_2$ và mô hình RBF gồm $k = 4$ tâm cố định với độ rộng $\\beta = 0.5$.</p><p>Mô hình đa thức bậc 2 có đúng <strong>6 tham số</strong> $(\\theta_0, \\dots, \\theta_5)$ học từ dữ liệu, còn bậc đa thức $d = 2$ là <strong>siêu tham số</strong>. Với mô hình RBF, số hàm cơ sở $k = 4$ và hệ số $\\beta = 0.5$ là siêu tham số chọn trước, còn các trọng số $w_1, \\dots, w_4$ là tham số cần tối ưu.</p>'
      }
    ],
    traps: [
      'Nhầm dấu trừ thành dấu cộng trong cập nhật Gradient Descent: luôn đi <strong>ngược</strong> chiều gradient ($\\theta^{[t+1]} = \\theta^{[t]} - \\alpha \\nabla \\mathcal{R}_{\\text{emp}}$) vì gradient chỉ hướng tăng nhanh nhất.',
      'Quên hệ số đạo hàm khi tính $\\frac{d}{d\\theta}[a(\\theta - c)^2] = 2a(\\theta - c)$ hoặc quên dấu trừ trong hàm bậc hai đổi biến.',
      'Nhầm lẫn giữa tham số $\\theta$ (học từ dữ liệu như trọng số $\\theta_0, \\theta_1$) với siêu tham số $\\lambda$ (chọn trước như tốc độ học $\\alpha$, bậc đa thức $d$, số láng giềng $k$).',
      'Nhầm One-hot encoding ($m$ cột) với Dummy encoding ($m - 1$ cột): One-hot kết hợp cột hệ số chặn $1$ sẽ tạo ra phụ thuộc tuyến tính trong ma trận thiết kế $X$.'
    ],
    formulaRows: [
      {
        name: 'Bộ ba Tom Mitchell (1998)',
        math: '$(T, P, E)$',
        note: 'Tác vụ $T$, thước đo hiệu năng $P$, kinh nghiệm $E$.'
      },
      {
        name: 'Rủi ro lý thuyết $\\mathcal{R}(f)$',
        math: '$\\mathcal{R}(f) = \\mathbb{E}_{xy}[L(y, f(x))]$',
        note: 'Không tính trực tiếp được vì không biết phân phối thực $\\mathbb{P}_{xy}$.'
      },
      {
        name: 'Rủi ro thực nghiệm (ERM)',
        math: '$\\mathcal{R}_{\\text{emp}}(\\theta) = \\sum_{i=1}^{n} L(y^{(i)}, f(x^{(i)} \\mid \\theta))$',
        note: 'Nhân thêm $1/n$ không đổi nghiệm tối ưu $\\hat{\\theta}$.'
      },
      {
        name: 'Cập nhật Hạ gradient (GD)',
        math: '$\\theta^{[t+1]} = \\theta^{[t]} - \\alpha \\nabla_\\theta \\mathcal{R}_{\\text{emp}}(\\theta^{[t]})$',
        note: 'Nếu $\\alpha$ quá lớn có thể phân kỳ; nếu quá nhỏ hội tụ rất chậm.'
      },
      {
        name: 'Điều kiện cực tiểu cục bộ chặt',
        math: '$\\nabla \\mathcal{R}_{\\text{emp}}(\\hat{\\theta}) = 0,\\; H(\\hat{\\theta}) \\succ 0$',
        note: 'Hàm lồi đảm bảo mọi cực tiểu cục bộ đều là cực tiểu toàn cục.'
      }
    ]
  },
  {
    id: 2,
    code: 'Ch.2',
    title: 'Hồi quy có giám sát (OLS, L1 & Đa thức)',
    shortTitle: 'Hồi quy OLS, L1 & Đa thức',
    source: 'Chuong2.pdf (31 trang) · Câu 2 đề mẫu LMS',
    summary:
      'Đầy đủ 5 phần của Chương 2: từ biểu diễn ma trận thiết kế và ý nghĩa ceteris paribus, chứng minh nghiệm đóng OLS, so sánh chi tiết mất mát L1 (LAD) với L2 trên dữ liệu có ngoại lai, đến mô hình tuyến tính tổng quát theo hàm cơ sở và hồi quy đa thức (hiện tượng Runge, đếm tham số).',
    sections: [
      {
        heading: '1. Mô hình hồi quy tuyến tính, ma trận thiết kế và ceteris paribus',
        slideRef: 'Slide 1-8',
        paragraphs: [
          'Hồi quy tuyến tính giả định đầu ra liên tục $y$ có thể xấp xỉ bởi tổ hợp tuyến tính của $p$ đặc trưng cộng với hệ số chặn $\\theta_0$. Để viết gọn dưới dạng tích vô hướng $f(x) = \\theta^\\top x$, ta bổ sung một thành phần hằng số $x_0 = 1$ vào đầu mỗi vector đặc trưng.',
          'Gom toàn bộ $n$ quan sát thành từng hàng, ta thu được ma trận thiết kế (Design Matrix) $X \\in \\mathbb{R}^{n \\times (p+1)}$ có cột đầu tiên toàn số $1$. Mỗi trọng số $\\theta_j$ có diễn giải trực quan theo nguyên tắc ceteris paribus (giữ nguyên mọi đặc trưng khác): khi $x_j$ tăng thêm $1$ đơn vị và các đặc trưng còn lại không đổi, giá trị dự đoán $\\hat{y}$ thay đổi đúng một lượng $\\theta_j$.'
        ],
        bullets: [
          'Đặt phần dư (residual) của quan sát thứ $i$ là $r^{(i)} = y^{(i)} - f(x^{(i)})$. Hình học trong slide 6 biểu diễn mất mát L2 bằng diện tích các hình vuông có cạnh đúng bằng $|r^{(i)}|$.',
          'Với cùng một tập dữ liệu $n = 5$ điểm ở slide 7, bốn đường thẳng ứng viên khác nhau cho tổng bình phương sai số (SSE) lần lượt là $16.86$, $24.29$, $10.61$ và $5.88$. Bài toán OLS đi tìm bộ $\\hat{\\theta}$ làm cực tiểu giá trị SSE này trên toàn bộ $\\mathbb{R}^{p+1}$.'
        ],
        formulas: [
          {
            label: 'Mô hình hồi quy tuyến tính và Ma trận thiết kế',
            math: '$$f(x) = \\theta_0 + \\sum_{j=1}^{p} \\theta_j x_j = \\theta^\\top x, \\qquad X = \\begin{pmatrix} 1 & x_1^{(1)} & \\cdots & x_p^{(1)} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 1 & x_1^{(n)} & \\cdots & x_p^{(n)} \\end{pmatrix} \\in \\mathbb{R}^{n \\times (p+1)}$$',
            note: 'Khi không có hệ số chặn $\\theta_0$, ta bỏ cột toàn $1$ đầu tiên và $X$ chỉ còn kích thước $n \\times p$.'
          }
        ]
      },
      {
        heading: '2. Ước lượng Bình phương tối thiểu (OLS) và chứng minh dạng đóng',
        slideRef: 'Slide 9-16',
        paragraphs: [
          'Mất mát L2 (bình phương phần dư) dẫn tới hàm rủi ro thực nghiệm là Tổng bình phương sai số $\\text{SSE}(\\theta) = \\|y - X\\theta\\|_2^2 = (y - X\\theta)^\\top (y - X\\theta)$. Vì đây là hàm bậc hai lồi theo $\\theta$ và khả vi tại mọi điểm, ta tìm được nghiệm giải tích đóng mà không cần chạy vòng lặp.',
          'Khai triển $\\text{SSE}(\\theta) = y^\\top y - 2\\theta^\\top X^\\top y + \\theta^\\top X^\\top X \\theta$, lấy đạo hàm theo vector $\\theta$ rồi đặt bằng $0$: $-2X^\\top y + 2X^\\top X \\theta = 0$. Rút gọn số $2$ ta thu được hệ phương trình chuẩn (Normal Equations) $(X^\\top X)\\hat{\\theta} = X^\\top y$.'
        ],
        bullets: [
          'Ba giả định cổ điển gắn với OLS trong slide: quan hệ kỳ vọng là tuyến tính theo tham số, sai số có trung bình $0$ và phương sai không đổi (homoscedasticity), đồng thời các cột của $X$ độc lập tuyến tính để ma trận $X^\\top X$ khả nghịch.',
          'Kiểm tra kích thước rất quan trọng khi bấm máy tính tay: nếu $X$ có kích thước $n \\times \\tilde{p}$ (với $\\tilde{p} = p + 1$ khi có hệ số chặn), thì $X^\\top X$ luôn là ma trận vuông đối xứng cỡ $\\tilde{p} \\times \\tilde{p}$ và $X^\\top y$ là vector cột cỡ $\\tilde{p} \\times 1$.',
          'Nếu hai cột đặc trưng tỉ lệ nhau hoặc số chiều vượt quá số mẫu ($\\tilde{p} > n$), hạng của $X^\\top X$ bị hụt nên không tồn tại ma trận nghịch đảo $(X^\\top X)^{-1}$ duy nhất.'
        ],
        formulas: [
          {
            label: 'Phương trình chuẩn và Nghiệm đóng OLS',
            math: '$$(X^\\top X)\\hat{\\theta} = X^\\top y \\quad \\Longrightarrow \\quad \\hat{\\theta} = (X^\\top X)^{-1} X^\\top y$$',
            note: 'Với ma trận $2 \\times 2$: $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ khi $ad - bc \\neq 0$.'
          },
          {
            label: 'Công thức hồi quy đơn biến 1 đặc trưng ($p = 1$)',
            math: '$$\\hat{\\theta}_1 = \\frac{\\sum_{i=1}^n (x^{(i)} - \\bar{x})(y^{(i)} - \\bar{y})}{\\sum_{i=1}^n (x^{(i)} - \\bar{x})^2}, \\qquad \\hat{\\theta}_0 = \\bar{y} - \\hat{\\theta}_1 \\bar{x}$$',
            note: 'Đường hồi quy OLS có hệ số chặn luôn đi qua điểm trọng tâm dữ liệu $(\\bar{x}, \\bar{y})$.'
          }
        ]
      },
      {
        heading: '3. Hồi quy L1 (LAD) và so sánh chi tiết với L2 (OLS)',
        slideRef: 'Slide 17-22',
        paragraphs: [
          'Thay vì bình phương phần dư, hồi quy L1 (Least Absolute Deviations, viết tắt LAD) tối thiểu hóa tổng trị tuyệt đối sai số $\\mathcal{R}_{\\text{emp}}(\\theta) = \\sum_{i=1}^n |y^{(i)} - \\theta^\\top x^{(i)}|$. Cả hai hàm mất mát L1 và L2 đều đối xứng và đều là hàm lồi theo $\\theta$, nhưng hành vi tối ưu và độ bền với ngoại lai lại rất khác nhau.',
          'Trên dữ liệu sạch mô phỏng $y = 1 + 0.5 x_1 + \\epsilon$ với $\\epsilon \\sim \\mathcal{N}(0, 0.01)$ (slide 21), hai mô hình cho kết quả khá gần nhau: L1 ước lượng $(0.91, 0.53)$ còn L2 ước lượng $(0.91, 0.57)$. Tuy nhiên trên tập dữ liệu thực <code>weather</code> có điểm ngoại lai (slide 22), đường hồi quy L2 (<code>lm</code>) bị kéo lệch mạnh về phía điểm ngoại lai vì sai số tăng gấp $3$ lần sẽ bị phạt nặng gấp $9$ lần, trong khi L1 (<code>quantreg::rq</code>) chỉ phạt tuyến tính gấp $3$ lần nên bám sát xu hướng số đông hơn hẳn.'
        ],
        table: {
          caption: 'So sánh toàn diện Hồi quy L1 (LAD) và L2 (OLS) theo Chuong2.pdf (Slide 18-22)',
          headers: ['Tiêu chí', 'Mất mát L2 (OLS)', 'Mất mát L1 (LAD)'],
          rows: [
            ['Biểu thức mất mát', '$L(y, f(x)) = (y - f(x))^2$', '$L(y, f(x)) = |y - f(x)|$'],
            ['Tính lồi', 'Lồi (lồi chặt khi $X^\\top X \\succ 0$)', 'Lồi, nhưng không lồi chặt'],
            ['Khả vi', 'Khả vi trơn tại mọi điểm', 'Không khả vi tại điểm phần dư $y - f(x) = 0$'],
            ['Nghiệm giải tích', 'Có nghiệm đóng $(X^\\top X)^{-1} X^\\top y$', 'Không có nghiệm đóng, giải bằng quy hoạch tuyến tính hoặc tối ưu số'],
            ['Tính duy nhất nghiệm', 'Duy nhất nếu $X^\\top X$ khả nghịch', 'Có thể có vô số nghiệm cùng đạt giá trị rủi ro nhỏ nhất'],
            ['Độ nhạy với ngoại lai', 'Rất nhạy (lệch gấp $3\\times$ bị phạt gấp $9\\times$)', 'Bền vững (robust), phạt tăng tuyến tính theo sai số'],
            ['Hằng số dự đoán tối ưu (khi không dùng $x$)', 'Trung bình mẫu $\\bar{y}$', 'Trung vị mẫu $\\text{median}(y)$']
          ]
        }
      },
      {
        heading: '4. Mô hình tuyến tính tổng quát theo hàm cơ sở',
        slideRef: 'Slide 23-27',
        paragraphs: [
          'Nhiều người lầm tưởng hồi quy tuyến tính chỉ vẽ được đường thẳng hoặc mặt phẳng. Slide 26-27 nhấn mạnh điểm cốt lõi: tính tuyến tính của mô hình tuyến tính là <strong>tuyến tính theo tham số $\\theta$</strong>, không bắt buộc tuyến tính theo đặc trưng đầu vào $x$.',
          'Cụ thể, xét mô hình $f(x) = \\theta_0 + \\theta_1 x^2$. Nếu tổ hợp hai đầu vào $a x + b x^*$ thì $f(ax + bx^*, \\theta) \\neq a f(x, \\theta) + b f(x^*, \\theta)$, tức là phi tuyến theo $x$. Nhưng nếu tổ hợp hai vector tham số $a\\theta + b\\theta^*$, ta có ngay $f(x, a\\theta + b\\theta^*) = a f(x, \\theta) + b f(x, \\theta^*)$. Nhờ tính chất này, chỉ cần thay các cột $x_j$ bằng các cột biến đổi $\\phi_j(x)$ trong ma trận thiết kế $X$, toàn bộ công thức nghiệm đóng OLS $(X^\\top X)^{-1} X^\\top y$ vẫn dùng lại nguyên vẹn.'
        ],
        formulas: [
          {
            label: 'Mô hình tuyến tính theo hàm cơ sở $\\phi_j$',
            math: '$$f(x) = \\theta_0 + \\sum_{j=1}^{k} \\theta_j \\phi_j(x)$$',
            note: 'Hàm cơ sở $\\phi_j(x)$ có thể là lũy thừa $x^d$, hàm $\\log(x)$, hàm tương tác $x_1 x_2$ hoặc hàm sóng sin/cos.'
          }
        ]
      },
      {
        heading: '5. Hồi quy đa thức, hiện tượng Runge và bài toán thực tế dailybike',
        slideRef: 'Slide 28-31',
        paragraphs: [
          'Lựa chọn hàm cơ sở phổ biến nhất là đa thức bậc $d$: biến đổi một đặc trưng $x_j$ thành các đơn thức $x_j, x_j^2, \\dots, x_j^d$. Bậc $d$ càng cao, sức chứa (capacity) của không gian giả thuyết càng lớn và mô hình càng dễ uốn lượn theo dữ liệu phức tạp.',
          'Tuy vậy tăng $d$ quá lớn gây ra hai hệ quả nghiêm trọng. Thứ nhất, mô hình ôm luôn cả nhiễu ngẫu nhiên trên tập huấn luyện và bị quá khớp (overfitting). Thứ hai, đa thức bậc cao xuất hiện hiện tượng Runge: đường cong dao động cực mạnh ở hai đầu miền dữ liệu dù sai số ở giữa rất nhỏ. Để hạn chế dao động biên, slide nêu quy tắc kinh nghiệm cho $m$ điểm nội suy cách đều là chọn $d < 2\\sqrt{m}$ (ví dụ $m = 50 \\Rightarrow d < 2\\sqrt{50} \\approx 14.14$, nên giữ $d \\le 14$).'
        ],
        bullets: [
          'Ví dụ đa biến trong slide 29: với quá trình sinh dữ liệu $y = 1 + 2x_1 + x_2^3 + \\epsilon$ và mô hình $f(x) = \\theta_0 + \\theta_1 x_1 + \\sum_{k=1}^7 \\theta_{2,k} x_2^k$, tổng số tham số cần ước lượng là $1 + 1 + 7 = 9$ tham số.',
          'Ví dụ thực tế OpenML <code>dailybike</code> (slide 31): dự báo số lượt thuê xe đạp từ nhiệt độ (mở rộng đa thức bậc $d$), mùa và độ ẩm. Sai số huấn luyện giảm đều khi $d$ tăng, nhưng sai số kiểm thử (Test RMSE) đạt cực tiểu tại $d = 3$ (giảm từ khoảng $121.9$ ở $d=1$ xuống $117.6$ ở $d=3$) rồi tăng trở lại khi $d$ lớn hơn.'
        ],
        formulas: [
          {
            label: 'Ma trận thiết kế đa thức bậc $d$ (đơn biến) và điều kiện Runge',
            math: '$$X = \\begin{pmatrix} 1 & x^{(1)} & (x^{(1)})^2 & \\cdots & (x^{(1)})^d \\\\ \\vdots & \\vdots & \\vdots & \\ddots & \\vdots \\\\ 1 & x^{(n)} & (x^{(n)})^2 & \\cdots & (x^{(n)})^d \\end{pmatrix}, \\qquad d < 2\\sqrt{m}$$',
            note: 'Bậc đa thức $d$ là siêu tham số (chọn bằng kiểm định chéo), còn $\\theta_0, \\dots, \\theta_d$ là tham số ước lượng bằng OLS.'
          }
        ]
      }
    ],
    examples: [
      {
        title: 'Ví dụ 1 (Chuẩn Câu 2 đề mẫu HUCE LMS): Giải OLS bằng công thức ma trận',
        body: '<p>Cho 3 quan sát $(x, y)$: $(0, 1), (1, 3), (2, 4)$. Hãy ước lượng $\\hat{\\theta} = (\\hat{\\theta}_0, \\hat{\\theta}_1)^\\top$ cho mô hình $f(x) = \\theta_0 + \\theta_1 x$.</p><p><strong>Bước 1 (Lập ma trận thiết kế):</strong> $X = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{pmatrix}$, $y = \\begin{pmatrix} 1 \\\\ 3 \\\\ 4 \\end{pmatrix}$.</p><p><strong>Bước 2 (Tính $X^\\top X$ và $X^\\top y$):</strong> $X^\\top X = \\begin{pmatrix} 3 & 3 \\\\ 3 & 5 \\end{pmatrix}$, $X^\\top y = \\begin{pmatrix} 8 \\\\ 11 \\end{pmatrix}$.</p><p><strong>Bước 3 (Nghịch đảo $2 \\times 2$):</strong> $\\det(X^\\top X) = 3 \\cdot 5 - 3 \\cdot 3 = 6$, suy ra $(X^\\top X)^{-1} = \\frac{1}{6}\\begin{pmatrix} 5 & -3 \\\\ -3 & 3 \\end{pmatrix}$.</p><p><strong>Bước 4 (Tính nghiệm):</strong> $\\hat{\\theta} = \\frac{1}{6}\\begin{pmatrix} 5 \\cdot 8 - 3 \\cdot 11 \\\\ -3 \\cdot 8 + 3 \\cdot 11 \\end{pmatrix} = \\frac{1}{6}\\begin{pmatrix} 7 \\\\ 9 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} 1.167 \\\\ 1.5 \\end{pmatrix}}$. Kiểm tra nhanh: $\\bar{x}=1, \\bar{y}=8/3 \\approx 2.667$, và $\\hat{\\theta}_0 + \\hat{\\theta}_1 \\bar{x} = 7/6 + 9/6 = 16/6 = 8/3$ chính xác.</p>'
      },
      {
        title: 'Ví dụ 2: So sánh tác động ngoại lai lên mất mát L1 và L2',
        body: '<p>Giả sử mô hình cho 4 phần dư là $r = (0, 1, -1, 6)$. So sánh đóng góp của điểm ngoại lai $r_4 = 6$ trong tổng mất mát L1 và L2.</p><p>Với L1: $\\sum |r_i| = 0 + 1 + 1 + 6 = 8$, điểm ngoại lai chiếm $6/8 = 75\\%$ tổng mất mát. Với L2: $\\sum r_i^2 = 0 + 1 + 1 + 36 = 38$, điểm ngoại lai chiếm tới $36/38 \\approx \\mathbf{94.7\\%}$ tổng mất mát. Vì vậy OLS sẽ kéo mạnh đường hồi quy về phía điểm $r_4$ để giảm bình phương sai số này.</p>'
      },
      {
        title: 'Ví dụ 3: Đếm số tham số mô hình đa thức và kiểm tra giới hạn Runge',
        body: '<p>Một bài toán có $m = 36$ điểm huấn luyện và dùng mô hình $f(x_1, x_2) = \\theta_0 + \\sum_{k=1}^4 \\theta_{1,k} x_1^k + \\sum_{k=1}^3 \\theta_{2,k} x_2^k + \\theta_{12} x_1 x_2$.</p><p>Số tham số cần ước lượng là $1 + 4 + 3 + 1 = \\mathbf{9}$ tham số (nên $X^\\top X$ có kích thước $9 \\times 9$). Ngưỡng Runge cho $m = 36$ là $d < 2\\sqrt{36} = 12$; bậc cao nhất đang dùng là $4 < 12$ nên an toàn về dao động biên.</p>'
      }
    ],
    traps: [
      'Quên chèn cột toàn số $1$ vào ma trận thiết kế $X$ khi bài toán có hệ số chặn $\\theta_0$, hoặc ngược lại chèn thừa cột $1$ khi đề bài nói rõ hồi quy đi qua gốc tọa độ $f(x) = \\theta_1 x$.',
      'Cho rằng hồi quy đa thức là mô hình phi tuyến nên không giải được bằng OLS: thực chất nó vẫn tuyến tính theo tham số $\\theta$ và vẫn có nghiệm đóng $(X^\\top X)^{-1} X^\\top y$.',
      'Nhầm rằng hồi quy L1 không lồi nên khó tối ưu: L1 <strong>vẫn lồi</strong>, chỉ là không khả vi tại $0$ và không có nghiệm đóng giải tích.',
      'Tính sai định thức hoặc quên đổi dấu hai phần tử đường chéo phụ khi nghịch đảo ma trận $2 \\times 2$.'
    ],
    formulaRows: [
      {
        name: 'Tổng bình phương sai số (SSE)',
        math: '$\\text{SSE}(\\theta) = (y - X\\theta)^\\top (y - X\\theta)$',
        note: 'Hàm rủi ro thực nghiệm của OLS với mất mát L2.'
      },
      {
        name: 'Nghiệm đóng OLS',
        math: '$\\hat{\\theta} = (X^\\top X)^{-1} X^\\top y$',
        note: 'Tồn tại duy nhất khi các cột của $X$ độc lập tuyến tính.'
      },
      {
        name: 'Hồi quy đơn biến ($p = 1$)',
        math: '$\\hat{\\theta}_1 = \\frac{\\sum (x^{(i)} - \\bar{x})(y^{(i)} - \\bar{y})}{\\sum (x^{(i)} - \\bar{x})^2},\\; \\hat{\\theta}_0 = \\bar{y} - \\hat{\\theta}_1 \\bar{x}$',
        note: 'Nhanh hơn tính ma trận khi chỉ có 1 đặc trưng.'
      },
      {
        name: 'Mất mát L1 (LAD)',
        math: '$\\mathcal{R}_{\\text{emp}}(\\theta) = \\sum_{i=1}^{n} |y^{(i)} - \\theta^\\top x^{(i)}|$',
        note: 'Lồi, bền vững ngoại lai, không khả vi tại $0$, không có nghiệm đóng.'
      },
      {
        name: 'Điều kiện kinh nghiệm Runge',
        math: '$d < 2\\sqrt{m}$',
        note: 'Hạn chế dao động biên khi khớp đa thức bậc $d$ trên $m$ điểm.'
      }
    ]
  }
];

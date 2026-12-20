export const CH7_8 = [
  {
    id: 7,
    code: 'Ch.7',
    title: 'Rừng ngẫu nhiên (Bagging, OOB, PFI & Proximities)',
    shortTitle: 'Bagging & Random Forest',
    source: 'Chuong7.pdf (40 trang) · Câu 9 đề mẫu LMS',
    summary:
      'Đầy đủ 5 phần của Chương 7: Học tổ hợp đồng nhất và dị thể, cơ chế Bagging, Rừng ngẫu nhiên cùng chứng minh toán học công thức giảm phương sai, ước lượng Out-of-Bag (OOB), so sánh độ quan trọng đặc trưng PFI vs MDI và thiên lệch Strobl, đến ma trận độ gần Proximities và quy trình điền khuyết lặp.',
    sections: [
      {
        heading: '1. Học tổ hợp (Ensemble Learning) và kỹ thuật Bagging',
        slideRef: 'Slide 1-12',
        paragraphs: [
          'Như đã thấy ở cuối Chương 6, một cây CART đơn lẻ có độ chệch thấp khi mọc sâu nhưng phương sai rất lớn (chỉ bỏ 1 mẫu dữ liệu là cấu trúc cây đổi hẳn). Học tổ hợp (Ensemble Learning) giải quyết bằng cách kết hợp dự đoán của nhiều bộ học cơ sở (base learners) thành một mô hình chung ổn định hơn nhiều.',
          'Slide phân biệt hai kiểu tổ hợp: <strong>tổ hợp đồng nhất</strong> (homogeneous ensemble, dùng cùng một loại bộ học cơ sở như nhiều cây CART trong Bagging/Random Forest) và <strong>tổ hợp dị thể</strong> (heterogeneous ensemble, ghép nhiều loại mô hình khác nhau như Logistic + k-NN + Cây quyết định).',
          '<strong>Bagging</strong> (Bootstrap Aggregating, Breiman 1996) sinh ra $M$ tập dữ liệu bootstrap $\\mathcal{D}^{[1]}, \\dots, \\mathcal{D}^{[M]}$ bằng cách rút ngẫu nhiên <strong>có hoàn lại</strong> đúng $n$ quan sát từ tập gốc $\\mathcal{D}$, huấn luyện độc lập $M$ cây sâu (không cắt tỉa) rồi tổng hợp kết quả. Nhờ lấy trung bình, Bagging giảm mạnh phương sai mà gần như không làm tăng độ chệch.'
        ],
        bullets: [
          'Tổng hợp <strong>Hồi quy</strong>: lấy trung bình cộng dự đoán của $M$ cây $\\hat{f}_{\\text{bag}}(x) = \\frac{1}{M}\\sum_{m=1}^M \\hat{f}^{[m]}(x)$.',
          'Tổng hợp <strong>Phân loại</strong> có hai cách tính xác suất trong slide 10: (1) lấy trung bình xác suất dự đoán từ các nút lá $\\hat{\\pi}_k(x) = \\frac{1}{M}\\sum_{m=1}^M \\hat{\\pi}_k^{[m]}(x)$, hoặc (2) lấy tần suất biểu quyết đa số (hard voting) $\\hat{\\pi}_k(x) = \\frac{1}{M}\\sum_{m=1}^M \\mathbb{I}(\\hat{h}^{[m]}(x) = k)$. Hai cách này có thể cho ra con số xác suất khác nhau!',
          'Hạn chế của Bagging thuần túy: nếu có một đặc trưng dự báo rất mạnh, hầu hết $M$ cây bootstrap đều chọn chính đặc trưng đó ở nút gốc, khiến các cây tương quan mạnh với nhau ($\\rho$ lớn) và mức giảm phương sai bị chững lại.'
        ],
        formulas: [
          {
            label: 'Dự đoán tổ hợp Bagging / Random Forest',
            math: '$$\\hat{f}_{\\text{ens}}(x) = \\frac{1}{M}\\sum_{m=1}^{M} \\hat{f}^{[m]}(x), \\qquad \\hat{\\pi}_{k,\\text{prob}}(x) = \\frac{1}{M}\\sum_{m=1}^{M} \\hat{\\pi}_k^{[m]}(x)$$',
            note: 'Bagging đặc biệt hiệu quả với bộ học có phương sai cao (cây quyết định sâu), ít tác dụng với bộ học ổn định như hồi quy tuyến tính.'
          }
        ]
      },
      {
        heading: '2. Rừng ngẫu nhiên (Random Forest), chứng minh phương sai và siêu tham số',
        slideRef: 'Slide 13-22',
        paragraphs: [
          'Để phá vỡ sự tương quan giữa các cây trong Bagging, <strong>Rừng ngẫu nhiên (Random Forest)</strong> bổ sung thêm một nguồn ngẫu nhiên thứ hai gọi là <em>feature subsampling</em>: tại <strong>mỗi nút phân chia</strong> (không phải chỉ một lần ở đầu cây), thuật toán chỉ rút ngẫu nhiên một tập con gồm <code>mtry</code> đặc trưng từ $p$ đặc trưng ban đầu rồi mới tìm điểm cắt tối ưu trong tập con đó.',
          'Chứng minh toán học cốt lõi ở slide 15-17 giải thích rõ vì sao Random Forest đánh bại Bagging: giả sử $M$ biến ngẫu nhiên đồng phân phối $\\hat{f}^{[1]}, \\dots, \\hat{f}^{[M]}$ cùng có phương sai $\\sigma^2$ và hệ số tương quan cặp đôi dương $\\rho$. Khi đó phương sai của trung bình $\\hat{f} = \\frac{1}{M}\\sum_{m=1}^M \\hat{f}^{[m]}$ được khai triển thành hai số hạng: $\\text{Var}(\\hat{f}) = \\frac{1}{M^2}\\left(M\\sigma^2 + M(M-1)\\rho\\sigma^2\\right) = \\rho\\sigma^2 + \\frac{1 - \\rho}{M}\\sigma^2$.',
          'Nhìn vào công thức này ta thấy ngay hai kết luận quan trọng: (1) Khi tăng số cây $M \\to \\infty$, số hạng thứ hai $\\frac{1-\\rho}{M}\\sigma^2 \\to 0$ nhưng phương sai không thể giảm thấp hơn ngưỡng sàn $\\rho\\sigma^2$; nhờ giảm <code>mtry</code>, Random Forest kéo trực tiếp $\\rho$ xuống thấp hơn nhiều so với Bagging; (2) Tăng $M$ quá lớn <strong>không gây quá khớp</strong> mà chỉ làm đường sai số tiệm cận phẳng dần (chỉ tốn thêm thời gian tính toán).'
        ],
        table: {
          caption: 'Các siêu tham số chuẩn của Random Forest theo Chuong7.pdf (Slide 18-22)',
          headers: ['Siêu tham số', 'Giá trị mặc định trong slide', 'Vai trò và tác động'],
          rows: [
            ['<code>mtry</code>', 'Phân loại: $\\lfloor \\sqrt{p} \\rfloor$; Hồi quy: $\\lfloor p/3 \\rfloor$', 'Số đặc trưng ứng viên rút tại mỗi nút. Đặt <code>mtry</code> $= p$ thì RF quay về đúng Bagging.'],
            ['<code>ntrees</code> ($M$)', 'Thường $100$ đến $500$ cây', 'Càng lớn phương sai càng ổn định, không làm quá khớp nhưng tốn CPU/RAM.'],
            ['<code>min.node.size</code>', 'Phân loại: $1$; Hồi quy: $5$', 'Số mẫu tối thiểu ở nút lá; nhỏ giúp cây sâu, độ chệch thấp.'],
            ['<code>maxDepth</code>', '$\\infty$ (không cắt tỉa)', 'Thường để cây phát triển đầy đủ rồi nhờ lấy trung bình để triệt tiêu phương sai.']
          ]
        },
        bullets: [
          'Ưu nhược điểm của Random Forest (slide 21-22): hiệu năng dự đoán xuất sắc ngay cả với thiết lập mặc định, dễ song song hóa trên nhiều lõi CPU, ít nhạy siêu tham số. Tuy nhiên RF đánh mất khả năng diễn giải trực quan của một cây đơn lẻ và <strong>vẫn không thể ngoại suy</strong> ra ngoài miền giá trị $y$ của dữ liệu huấn luyện (vì trung bình các hằng số nút lá vẫn nằm trong khoảng $[\\min y, \\max y]$).'
        ],
        formulas: [
          {
            label: 'Công thức phương sai của tổ hợp $M$ cây tương quan cặp $\\rho$',
            math: '$$\\text{Var}\\!\\left(\\frac{1}{M}\\sum_{m=1}^{M} \\hat{f}^{[m]}\\right) = \\rho\\sigma^2 + \\frac{1 - \\rho}{M}\\sigma^2$$',
            note: 'Khi $M \\to \\infty$, phương sai hội tụ về $\\rho\\sigma^2$. Giảm $\\rho$ bằng <code>mtry</code> nhỏ hơn $p$ là chìa khóa giảm sàn phương sai.'
          }
        ]
      },
      {
        heading: '3. Ước lượng Out-of-Bag (OOB): $63.2\\% / 36.8\\%$ và so sánh với CV',
        slideRef: 'Slide 23-28',
        paragraphs: [
          'Khi rút mẫu bootstrap có hoàn lại $n$ lần từ $n$ quan sát, xác suất để một quan sát cố định $i$ bị bỏ sót trong tất cả $n$ lần rút là $\\left(1 - \\frac{1}{n}\\right)^n \\xrightarrow{n \\to \\infty} e^{-1} \\approx 36.8\\%$. Nói cách khác, mỗi cây chỉ dùng trung bình khoảng $63.2\\%$ quan sát gốc khác nhau để huấn luyện, còn $36.8\\%$ quan sát bị bỏ lại gọi là mẫu <strong>Out-of-Bag (OOB)</strong> của cây đó.',
          'Điều tuyệt vời là ta có thể biến chính các mẫu OOB này thành tập kiểm thử nội bộ miễn phí mà không cần tách riêng tập Holdout hay chạy lại $k$-fold CV. Với từng quan sát $i$, ta lọc ra tập $O_i$ gồm tất cả các cây <strong>không hề nhìn thấy mẫu $i$ lúc huấn luyện</strong>, lấy trung bình dự đoán của riêng các cây trong $O_i$ để tạo ra $\\hat{f}_{\\text{OOB}}^{(i)}$, rồi tính mất mát với nhãn thật $y^{(i)}$.'
        ],
        bullets: [
          'Lợi thế lớn của OOB (slide 27): cho phép vẽ đường cong sai số OOB theo số lượng cây $1, 2, \\dots, M$ ngay trong <strong>một lần huấn luyện duy nhất</strong> để chọn số cây đủ lớn.',
          'Lưu ý quan trọng khi so sánh mô hình (slide 28): nếu muốn so sánh công bằng giữa Random Forest với mô hình khác không có OOB (như Hồi quy Logistic hay $k$-NN), ta vẫn phải dùng chung một quy trình kiểm định chéo (CV) trên đúng cùng các fold.'
        ],
        formulas: [
          {
            label: 'Xác suất OOB và Ước lượng sai số OOB',
            math: '$$P(i \\notin \\mathcal{D}^{[m]}) = \\left(1 - \\frac{1}{n}\\right)^n \\approx e^{-1} \\approx 0.368, \\qquad \\widehat{\\text{GE}}_{\\text{OOB}} = \\frac{1}{n}\\sum_{i=1}^{n} L\\Big(y^{(i)}, \\hat{f}_{\\text{OOB}}^{(i)}\\Big)$$',
            note: 'Trong đó $\\hat{f}_{\\text{OOB}}^{(i)} = \\frac{1}{|O_i|}\\sum_{m \\in O_i} \\hat{f}^{[m]}(x^{(i)})$ chỉ lấy trung bình trên các cây không dùng mẫu $i$.'
          }
        ]
      },
      {
        heading: '4. Độ quan trọng đặc trưng: PFI (Permutation) vs MDI và thiên lệch Strobl',
        slideRef: 'Slide 29-34',
        paragraphs: [
          'Vì không thể nhìn trực tiếp cấu trúc hàng trăm cây cùng lúc, Random Forest cung cấp hai thước đo định lượng mức độ đóng góp của từng đặc trưng $x_j$ vào dự đoán: <strong>Độ quan trọng theo hoán vị (PFI)</strong> và <strong>Độ quan trọng theo mức giảm độ vẩn đục trung bình (MDI)</strong>.',
          'Ý tưởng của PFI rất dễ hiểu: trên tập mẫu OOB của mỗi cây $m$, ta tính sai số OOB gốc; sau đó xáo trộn (hoán vị ngẫu nhiên) riêng cột giá trị của đặc trưng $x_j$ trong tập OOB (giữ nguyên mọi cột khác và giữ nguyên cây đã huấn luyện, <strong>không huấn luyện lại mô hình</strong>) rồi đo xem sai số OOB tăng vọt thêm bao nhiêu. Nếu $x_j$ thật sự quan trọng, phá vỡ mối liên hệ của nó với $y$ sẽ làm sai số tăng mạnh.'
        ],
        table: {
          caption: 'So sánh PFI (Permutation Feature Importance) và MDI (Mean Decrease in Impurity) (Slide 29-34)',
          headers: ['Tiêu chí', 'PFI (Hoán vị trên OOB)', 'MDI (Giảm độ vẩn đục trung bình)'],
          rows: [
            ['Cơ chế tính', 'Đo độ tăng sai số OOB khi xáo trộn ngẫu nhiên cột $x_j$ (không cần train lại cây)', 'Cộng dồn mọi mức giảm độ vẩn đục $\\Delta I$ tại các nút dùng $x_j$ trên toàn bộ $M$ cây rồi chia trung bình'],
            ['Dữ liệu sử dụng', 'Đo trên tập OOB (độc lập với tập train của từng cây)', 'Đo trực tiếp trên tập huấn luyện trong quá trình xây cây'],
            ['Độ thiên lệch (Strobl et al. 2007)', 'Khách quan hơn nhiều, ít bị thiên lệch bởi số mức của biến', 'Thiên lệch nặng ưu tiên đặc trưng liên tục hoặc đặc trưng phân loại có nhiều mức giá trị (high cardinality) do có nhiều điểm cắt hơn'],
            ['Giá trị âm?', 'Có thể âm nhẹ (khi xáo trộn biến vô ích vô tình làm giảm nhiễu)', 'Luôn không âm ($\\ge 0$)']
          ]
        },
        formulas: [
          {
            label: 'Công thức PFI trên OOB cho đặc trưng $x_j$',
            math: '$$\\text{PFI}_j = \\frac{1}{M}\\sum_{m=1}^{M} \\Big( \\widehat{\\text{GE}}_{\\text{OOB}}^{[m]}(\\text{xáo } x_j) - \\widehat{\\text{GE}}_{\\text{OOB}}^{[m]}(\\text{gốc}) \\Big)$$',
            note: 'Đặc trưng càng quan trọng thì $\\text{PFI}_j$ càng dương lớn; nếu $\\text{PFI}_j \\approx 0$ nghĩa là đặc trưng hầu như không giúp ích cho dự đoán.'
          }
        ]
      },
      {
        heading: '5. Ma trận độ gần (Proximities) và 3 ứng dụng gồm điền khuyết lặp',
        slideRef: 'Slide 35-40',
        paragraphs: [
          'Ngoài dự đoán và chọn đặc trưng, Random Forest còn tạo ra một sản phẩm phụ rất mạnh là <strong>Ma trận độ gần (Proximity Matrix)</strong> cỡ $n \\times n$ đối xứng, đo mức độ giống nhau giữa mọi cặp quan sát $i$ và $j$ dưới góc nhìn của rừng cây.',
          'Cách tính cực kỳ trực quan (slide 35-36): cho toàn bộ $n$ quan sát đi qua cả $M$ cây trong rừng. Nếu hai quan sát $i$ và $j$ rơi vào <strong>cùng một nút lá</strong> trên một cây, ta cộng $1$ vào bộ đếm cặp $(i, j)$, sau đó chia cho tổng số cây $M$. Ví dụ trên slide 36 với $M = 3$ cây: nếu hai điểm rơi cùng lá ở 2 trong 3 cây thì độ gần $\\text{prox}(i, j) = 2/3 \\approx 0.667$. Trên đường chéo chính luôn có $\\text{prox}(i, i) = 1$, và khoảng cách tương ứng định nghĩa là $d(i, j) = 1 - \\text{prox}(i, j)$.'
        ],
        bullets: [
          '<strong>Ứng dụng 1 (Trực quan hóa MDS):</strong> đưa ma trận khoảng cách $1 - \\text{prox}(i, j)$ vào phép chiếu đa chiều (Multidimensional Scaling) để vẽ dữ liệu nhiều chiều lên mặt phẳng 2D theo cấu trúc cụm mà rừng học được.',
          '<strong>Ứng dụng 2 (Phát hiện ngoại lai / sai nhãn):</strong> một điểm có độ gần rất thấp với hầu hết các điểm cùng lớp với nó là dấu hiệu mạnh của ngoại lai hoặc nhãn bị gán sai.',
          '<strong>Ứng dụng 3 (Điền khuyết lặp 3 bước, slide 38-40):</strong> (Bước 1) Điền thô ban đầu bằng trung vị (biến số) hoặc giá trị phổ biến nhất mode (biến phân loại); (Bước 2) Huấn luyện Random Forest trên dữ liệu đã điền để tính ma trận độ gần $\\text{prox}(i, j)$; (Bước 3) Cập nhật lại các ô khuyết bằng trung bình có trọng số độ gần (biến số) hoặc lớp có tổng độ gần lớn nhất (biến phân loại), rồi lặp lại Bước 2 và Bước 3 khoảng vài lần cho đến khi ổn định.'
        ],
        formulas: [
          {
            label: 'Độ gần (Proximity) giữa hai quan sát $i$ và $j$',
            math: '$$\\text{prox}(i, j) = \\frac{1}{M}\\sum_{m=1}^{M} \\mathbb{I}\\big(\\text{lá}_m(x^{(i)}) = \\text{lá}_m(x^{(j)})\\big) \\in [0, 1]$$',
            note: 'Ma trận độ gần đối xứng $\\text{prox}(i, j) = \\text{prox}(j, i)$ và có đường chéo chính toàn $1$.'
          }
        ]
      }
    ],
    examples: [
      {
        title: 'Ví dụ 1 (Chuẩn Câu 9 đề mẫu HUCE LMS): Tính phương sai tổ hợp RF và ngưỡng khi $M \\to \\infty$',
        body: '<p>Một rừng ngẫu nhiên gồm $M = 10$ cây có phương sai từng cây là $\\sigma^2 = 16$ và tương quan cặp đôi giữa hai cây bất kỳ là $\\rho = 0.25$. Tính phương sai của rừng và giá trị giới hạn khi $M \\to \\infty$.</p><p><strong>Với $M = 10$:</strong> $\\text{Var}(\\hat{f}) = 0.25(16) + \\frac{1 - 0.25}{10}(16) = 4 + 0.075(16) = 4 + 1.2 = \\mathbf{5.2}$ (giảm hơn $3$ lần so với một cây đơn lẻ $16$).</p><p><strong>Khi $M \\to \\infty$:</strong> số hạng thứ hai tiến về $0$, phương sai chạm sàn $\\rho\\sigma^2 = 0.25 \\times 16 = \\mathbf{4.0}$. Để giảm tiếp dưới $4.0$, phải giảm tương quan $\\rho$ (ví dụ giảm <code>mtry</code>) chứ tăng $M$ không thể phá sàn này.</p>'
      },
      {
        title: 'Ví dụ 2: Tính sai số OOB và độ quan trọng hoán vị PFI',
        body: '<p>Giả sử rừng có $M = 3$ cây và 4 quan sát hồi quy. Quan sát $i = 1$ có nhãn thật $y^{(1)} = 10$, là OOB của Cây 1 (đoán $9$) và Cây 3 (đoán $13$), nhưng nằm trong tập bootstrap của Cây 2 (đoán $10$). Dự đoán OOB cho quan sát 1 là bao nhiêu?</p><p>Chỉ lấy trung bình trên các cây mà quan sát 1 là OOB (Cây 1 và Cây 3, <strong>bỏ qua Cây 2</strong>): $\\hat{f}_{\\text{OOB}}^{(1)} = \\frac{9 + 13}{2} = \\mathbf{11}$, sai số bình phương OOB tại mẫu 1 là $(10 - 11)^2 = 1$. Tương tự nếu sai số OOB gốc của cả rừng là $0.12$ và sau khi hoán vị cột $x_2$ sai số OOB tăng lên $0.27$, thì $\\text{PFI}_2 = 0.27 - 0.12 = \\mathbf{0.15}$.</p>'
      },
      {
        title: 'Ví dụ 3: Tính điền khuyết bằng trọng số độ gần (Proximity Imputation)',
        body: '<p>Quan sát $x^{(1)}$ bị khuyết đặc trưng tuổi. Từ ma trận độ gần, ba quan sát đầy đủ gần $x^{(1)}$ nhất có tuổi là $(20, 30, 50)$ và độ gần với $x^{(1)}$ lần lượt là $(0.6, 0.3, 0.1)$. Giá trị tuổi cập nhật ở vòng lặp tiếp theo là bao nhiêu?</p><p>Tính trung bình có trọng số độ gần: $\\hat{x}_{\\text{tuổi}}^{(1)} = \\frac{0.6(20) + 0.3(30) + 0.1(50)}{0.6 + 0.3 + 0.1} = \\frac{12 + 9 + 5}{1.0} = \\mathbf{26.0}$.</p>'
      }
    ],
    traps: [
      'Cho rằng tăng số lượng cây <code>ntrees</code> ($M$) quá lớn sẽ làm Random Forest bị quá khớp: sai, theo công thức $\\rho\\sigma^2 + \\frac{1-\\rho}{M}\\sigma^2$, tăng $M$ chỉ làm giảm dần phương sai về sàn $\\rho\\sigma^2$ chứ không gây quá khớp.',
      'Nhầm rằng PFI phải huấn luyện lại toàn bộ rừng sau khi hoán vị cột $x_j$: PFI giữ nguyên rừng cây đã học và chỉ đánh giá lại trên tập OOB đã xáo trộn cột $x_j$.',
      'Nhầm công thức chọn <code>mtry</code> mặc định giữa phân loại ($\\lfloor \\sqrt{p} \\rfloor$) và hồi quy ($\\lfloor p/3 \\rfloor$). Lưu ý khi <code>mtry</code> $= p$ thì RF suy biến thành Bagging.',
      'Đưa cả các cây đã dùng mẫu $i$ lúc huấn luyện vào tính dự đoán OOB $\\hat{f}_{\\text{OOB}}^{(i)}$: bắt buộc chỉ lấy trung bình trên các cây mà $i$ nằm ngoài túi bootstrap.',
      'Nghĩ rằng ghép nhiều cây trong Random Forest sẽ giúp mô hình ngoại suy được ngoài miền $y$ huấn luyện: không, trung bình các giá trị lá vẫn luôn bị chặn trong khoảng $[\\min y_{\\text{train}}, \\max y_{\\text{train}}]$.'
    ],
    formulaRows: [
      {
        name: 'Phương sai tổ hợp $M$ cây',
        math: '$\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1 - \\rho}{M}\\sigma^2$',
        note: 'Khi $M \\to \\infty$, phương sai bị chặn dưới bởi $\\rho\\sigma^2$.'
      },
      {
        name: 'Siêu tham số <code>mtry</code> mặc định',
        math: 'Phân loại: $\\lfloor \\sqrt{p} \\rfloor$; Hồi quy: $\\lfloor p/3 \\rfloor$',
        note: 'Đặt <code>mtry</code> $= p$ tương đương Bagging thuần túy.'
      },
      {
        name: 'Tỷ lệ mẫu Out-of-Bag (OOB)',
        math: '$P(\\text{OOB}) = \\left(1 - \\frac{1}{n}\\right)^n \\approx e^{-1} \\approx 36.8\\%$',
        note: 'Trung bình mỗi cây dùng $63.2\\%$ mẫu gốc duy nhất và để lại $36.8\\%$ làm OOB.'
      },
      {
        name: 'Độ quan trọng hoán vị (PFI)',
        math: '$\\text{PFI}_j = \\frac{1}{M}\\sum_{m=1}^M \\big(\\text{GE}_{\\text{OOB}}^{[m]}(\\text{xáo } j) - \\text{GE}_{\\text{OOB}}^{[m]}(\\text{gốc})\\big)$',
        note: 'Không train lại mô hình; ít thiên lệch biến nhiều mức hơn MDI (Strobl 2007).'
      },
      {
        name: 'Ma trận độ gần (Proximities)',
        math: '$\\text{prox}(i, j) = \\frac{1}{M}\\sum_{m=1}^M \\mathbb{I}(\\text{lá}_m(i) = \\text{lá}_m(j))$',
        note: 'Dùng cho trực quan hóa MDS, tìm ngoại lai và điền khuyết lặp.'
      }
    ]
  },
  {
    id: 8,
    code: 'Ch.8',
    title: 'Mạng nơ-ron nhân tạo (MLP, Forward & Backprop)',
    shortTitle: 'Mạng nơ-ron MLP',
    source: 'I2ML Ch.8 Neural Networks · Câu 10 đề mẫu LMS',
    summary:
      'Đầy đủ 6 phần kiến thức Mạng nơ-ron truyền thẳng (MLP) sát chuẩn I2ML và Câu 10 đề thi HUCE LMS: từ Perceptron và bài toán XOR, quy ước ma trận trọng số cột HUCE, bảng 6 hàm kích hoạt và đạo hàm, lan truyền thuận, lan truyền ngược bằng quy tắc dây chuyền đến tối ưu phi lồi, phá đối xứng và chống quá khớp.',
    sections: [
      {
        heading: '1. Từ Perceptron đơn tầng đến Mạng truyền thẳng (MLP) và bài toán XOR',
        slideRef: 'Phần 1 · Kiến trúc',
        paragraphs: [
          'Một nơ-ron nhân tạo đơn lẻ (Perceptron) tính tổ hợp tuyến tính của đầu vào cộng hệ số điều chỉnh $z_{\\text{in}} = w^\\top x + b$, rồi đưa qua một hàm kích hoạt phi tuyến $\\sigma(\\cdot)$ để tạo đầu ra $z = \\sigma(z_{\\text{in}})$. Nếu chỉ có một tầng duy nhất, Perceptron chỉ vẽ được đúng một siêu phẳng tuyến tính nên thất bại hoàn toàn trước bài toán phi tuyến kinh điển như cổng logic <strong>XOR</strong> (hai điểm lớp 1 nằm chéo nhau ở $(0, 1), (1, 0)$ còn lớp 0 ở $(0, 0), (1, 1)$).',
          'Mạng nơ-ron truyền thẳng nhiều tầng (Multi-Layer Perceptron, MLP) giải quyết bằng cách xếp thêm một hoặc nhiều <strong>tầng ẩn</strong> (hidden layers) kết nối đầy đủ (fully connected) giữa tầng vào và tầng ra. Điểm mấu chốt phải nhớ: nếu bỏ hàm kích hoạt phi tuyến (chỉ dùng hàm đồng nhất tuyến tính $\\sigma(z) = z$) thì tích nhiều tầng ma trận $W_2^\\top (W_1^\\top x + b_1) + b_2$ lại rút gọn thành đúng một phép biến đổi tuyến tính đơn tầng, mất sạch sức mạnh biểu diễn phi tuyến!'
        ],
        bullets: [
          'Định lý xấp xỉ phổ quát (Universal Approximation Theorem): một mạng MLP chỉ cần 1 tầng ẩn đủ rộng với hàm kích hoạt phi tuyến (không phải đa thức) đã có thể xấp xỉ bất kỳ hàm liên tục nào trên miền đóng bị chặn với sai số nhỏ tùy ý.',
          'Kiến trúc tổng quát gồm: Tầng vào (kích thước $p$ đặc trưng, không tính là tầng có trọng số), các tầng ẩn (mỗi tầng $m_l$ nơ-ron kèm hàm kích hoạt phi tuyến) và Tầng ra (kích thước phụ thuộc bài toán: $1$ nơ-ron cho hồi quy hoặc phân loại nhị phân, $g$ nơ-ron cho phân loại $g$ lớp).'
        ]
      },
      {
        heading: '2. Quy ước ma trận trọng số cột HUCE và cách đếm số tham số',
        slideRef: 'Phần 2 · Chuẩn Câu 10 LMS',
        paragraphs: [
          'Đây là quy ước cực kỳ quan trọng giúp tránh sai lệch chuyển vị khi bấm máy câu 10 đề thi HUCE LMS: trong đề thi và giáo trình I2ML, ma trận trọng số kết nối từ tầng có $p$ nút sang tầng kế tiếp có $m$ nút được viết dưới kích thước <strong>$W \\in \\mathbb{R}^{p \\times m}$</strong>, tức là <strong>mỗi cột thứ $j$ của $W$ chứa các trọng số đi vào nơ-ron ẩn thứ $j$</strong>.',
          'Do đó phép tính tiền kích hoạt (pre-activation) viết là $z_{\\text{in}} = W^\\top x + b \\in \\mathbb{R}^m$ (tức phần tử thứ $j$ bằng tích vô hướng của cột $j$ của $W$ với vector $x$, cộng bias $b_j$). Trước khi nhân ma trận trong phòng thi, luôn kiểm tra nhanh kích thước: $(m \\times p) \\cdot (p \\times 1) + (m \\times 1) = (m \\times 1)$.'
        ],
        bullets: [
          'Cách đếm tổng số tham số của một tầng kết nối đầy đủ từ $d_{\\text{in}}$ nút sang $d_{\\text{out}}$ nút: gồm $d_{\\text{in}} \\times d_{\\text{out}}$ trọng số trong ma trận $W$ cộng thêm $d_{\\text{out}}$ hệ số bias trong vector $b$, tổng là <strong>$(d_{\\text{in}} + 1) \\times d_{\\text{out}}$</strong>.',
          'Ví dụ mạng có $p = 4$ đầu vào, 1 tầng ẩn $m = 5$ nơ-ron và $g = 3$ đầu ra: tầng ẩn có $(4 + 1) \\times 5 = 25$ tham số, tầng ra có $(5 + 1) \\times 3 = 18$ tham số, tổng toàn mạng là $25 + 18 = 43$ tham số.'
        ],
        formulas: [
          {
            label: 'Công thức Lan truyền thuận chuẩn HUCE (cột $j$ của $W$ vào nơ-ron $j$)',
            math: '$$z_{\\text{in}} = W^\\top x + b, \\qquad z = \\sigma(z_{\\text{in}}), \\qquad \\hat{y} = \\tau(u^\\top z + c)$$',
            note: 'Với $x \\in \\mathbb{R}^p$, $W \\in \\mathbb{R}^{p \\times m}$, $b \\in \\mathbb{R}^m$, $u \\in \\mathbb{R}^m$ (hoặc $U \\in \\mathbb{R}^{m \\times g}$ cho $g$ lớp).'
          }
        ]
      },
      {
        heading: '3. Hệ thống 6 hàm kích hoạt và đạo hàm cần nhớ',
        slideRef: 'Phần 3 · Activation',
        paragraphs: [
          'Việc chọn đúng hàm kích hoạt cho tầng ẩn và tầng ra quyết định trực tiếp đến tốc độ hội tụ và ý nghĩa đầu ra của mạng. Ở các tầng ẩn hiện đại, ReLU là lựa chọn mặc định nhờ tính nhanh và tránh bão hòa đạo hàm ở miền dương; còn ở tầng ra, ta chọn hàm tương ứng với miền giá trị của biến mục tiêu $y$.'
        ],
        table: {
          caption: 'Bảng tổng hợp 6 hàm kích hoạt, miền giá trị, đạo hàm và vị trí dùng',
          headers: ['Hàm kích hoạt', 'Công thức $\\sigma(z)$', 'Miền giá trị', 'Đạo hàm $\\sigma\'(z)$', 'Vị trí sử dụng chuẩn'],
          rows: [
            ['ReLU', '$\\max(0, z)$', '$[0, +\\infty)$', '$1$ nếu $z > 0$; $0$ nếu $z < 0$', 'Tầng ẩn (mặc định). Lưu ý hiện tượng Dying ReLU khi $z < 0$.'],
            ['Leaky ReLU', '$\\max(\\alpha z, z)$ ($\\alpha \\approx 0.01$)', '$(-\\infty, +\\infty)$', '$1$ nếu $z > 0$; $\\alpha$ nếu $z < 0$', 'Tầng ẩn, khắc phục Dying ReLU vì vẫn có gradient nhỏ ở miền âm.'],
            ['Sigmoid', '$\\frac{1}{1 + e^{-z}}$', '$(0, 1)$', '$\\sigma(z)(1 - \\sigma(z))$', 'Tầng ra phân loại nhị phân. Tránh dùng sâu ở tầng ẩn vì đạo hàm tối đa $0.25$ (triệt tiêu gradient).'],
            ['Tanh', '$\\frac{e^z - e^{-z}}{e^z + e^{-z}}$', '$(-1, 1)$', '$1 - \\tanh^2(z)$', 'Tầng ẩn (tâm hóa quanh $0$ tốt hơn Sigmoid, nhưng vẫn bão hòa ở hai đầu).'],
            ['Identity (Tuyến tính)', '$z$', '$(-\\infty, +\\infty)$', '$1$', 'Tầng ra bài toán <strong>Hồi quy</strong>.'],
            ['Softmax', '$\\frac{e^{f_k}}{\\sum_{j=1}^g e^{f_j}}$', '$(0, 1)$, tổng $= 1$', 'Đạo hàm kết hợp Cross-Entropy: $\\pi_k - y_k$', 'Tầng ra bài toán <strong>Phân loại đa lớp ($g > 2$)</strong>.']
          ]
        }
      },
      {
        heading: '4. Lan truyền thuận (Forward Pass) từng bước',
        slideRef: 'Phần 4 · Forward Pass',
        paragraphs: [
          'Lan truyền thuận là quá trình đưa vector đầu vào $x$ đi lần lượt từ trái sang phải qua từng tầng để tính giá trị dự đoán $\\hat{y}$ và giá trị mất mát $L(y, \\hat{y})$. Trong phòng thi, làm bài lan truyền thuận cực kỳ dễ ăn trọn điểm nếu tách rõ 3 bước: (1) tính từng phần tử $z_{\\text{in}, j} = \\sum_{i=1}^p W_{ij} x_i + b_j$; (2) áp dụng hàm kích hoạt $\\sigma$ cho từng phần tử $z_j = \\sigma(z_{\\text{in}, j})$ (với ReLU mọi số âm lập tức về $0$); (3) tính đầu ra $\\hat{y} = \\tau(\\sum_{j=1}^m u_j z_j + c)$.'
        ],
        callout: {
          tone: 'info',
          title: 'Mẹo tính nhanh Softmax chống tràn số (numerical stability)',
          body: 'Vì $e^{f_k - M} / \\sum_j e^{f_j - M} = e^{f_k} / \\sum_j e^{f_j}$, ta luôn có thể trừ đi $M = \\max_j f_j$ từ mọi điểm số $f_k$ trước khi lấy hàm mũ $e^{(\\cdot)}$ để số nhỏ gọn, dễ bấm máy và không bị tràn số.'
        }
      },
      {
        heading: '5. Lan truyền ngược (Backpropagation) theo Quy tắc dây chuyền',
        slideRef: 'Phần 5 · Backprop',
        paragraphs: [
          'Mạng MLP có thể chứa hàng nghìn đến hàng triệu trọng số nối tiếp qua nhiều tầng hàm hợp, khiến việc tính đạo hàm trực tiếp cho từng trọng số trở nên cực kỳ lặp lại và chậm chạp. <strong>Lan truyền ngược (Backpropagation)</strong> chính là ứng dụng có hệ thống của <strong>Quy tắc dây chuyền (Chain Rule)</strong> từ tầng ra ngược về tầng vào, tái sử dụng các đạo hàm trung gian (sai số cục bộ $\\delta$) để tính toàn bộ vector gradient $\\nabla_\\theta L$ chỉ trong một lượt quét ngược.',
          'Xét mạng 1 tầng ẩn cho hồi quy với mất mát $L = \\frac{1}{2}(y - \\hat{y})^2$ và tầng ra tuyến tính $\\hat{y} = u^\\top z + c$: đầu tiên ta tính sai số tại tầng ra $\\delta_{\\text{out}} = \\frac{\\partial L}{\\partial \\hat{y}} = \\hat{y} - y$. Từ đó gradient của tầng ra có ngay $\\frac{\\partial L}{\\partial u_j} = \\delta_{\\text{out}} \\cdot z_j$ và $\\frac{\\partial L}{\\partial c} = \\delta_{\\text{out}}$. Tiếp theo, lan truyền sai số ngược qua trọng số $u_j$ và đạo hàm kích hoạt $\\sigma\'(z_{\\text{in}, j})$ về nơ-ron ẩn $j$: $\\delta_j = \\delta_{\\text{out}} \\cdot u_j \\cdot \\sigma\'(z_{\\text{in}, j})$, suy ra ngay $\\frac{\\partial L}{\\partial W_{ij}} = \\delta_j \\cdot x_i$ và $\\frac{\\partial L}{\\partial b_j} = \\delta_j$.'
        ],
        formulas: [
          {
            label: 'Quy tắc dây chuyền Backpropagation (mạng 1 tầng ẩn)',
            math: '$$\\frac{\\partial L}{\\partial u_j} = \\delta_{\\text{out}}\\, z_j, \\qquad \\delta_j = \\delta_{\\text{out}}\\, u_j\\, \\sigma\'(z_{\\text{in}, j}), \\qquad \\frac{\\partial L}{\\partial W_{ij}} = \\delta_j\\, x_i$$',
            note: 'Sau khi có gradient, cập nhật trọng số bằng Gradient Descent (hoặc SGD / Adam): $W_{ij}^{[t+1]} = W_{ij}^{[t]} - \\alpha \\frac{\\partial L}{\\partial W_{ij}}$.'
          }
        ]
      },
      {
        heading: '6. Tối ưu phi lồi, phá đối xứng khi khởi tạo và chống quá khớp',
        slideRef: 'Phần 6 · Training MLP',
        paragraphs: [
          'Khác với OLS hay Hồi quy Logistic, hàm rủi ro thực nghiệm của MLP là <strong>hàm phi lồi</strong> có rất nhiều cực tiểu cục bộ và điểm yên ngựa (chính tính hoán vị đối xứng giữa các nơ-ron ẩn cũng làm mô hình không định danh). Vì vậy kết quả huấn luyện phụ thuộc vào điểm khởi tạo trọng số và kỹ thuật tối ưu.',
          'Một quy tắc bắt buộc khi khởi tạo trọng số: <strong>tuyệt đối không khởi tạo toàn bộ trọng số $W = 0$</strong>! Nếu mọi trọng số đều bằng $0$, tất cả các nơ-ron trong cùng một tầng ẩn sẽ tính ra đúng cùng một giá trị, nhận đúng cùng một gradient ở mọi bước lan truyền ngược và mãi mãi học giống hệt nhau (mất tác dụng có nhiều nơ-ron). Ta phải khởi tạo ngẫu nhiên các giá trị nhỏ quanh $0$ để <strong>phá vỡ tính đối xứng (symmetry breaking)</strong>.'
        ],
        bullets: [
          '<strong>Hiện tượng triệt tiêu gradient (Vanishing Gradient):</strong> khi mạng nhiều tầng dùng Sigmoid ($\\sigma\'(z) \\le 0.25$), tích nhiều đạo hàm nhỏ hơn $0.25$ liên tiếp khiến gradient ở các tầng đầu gần như bằng $0$, trọng số không thể cập nhật. Chuyển sang ReLU giúp khắc phục mạnh hiện tượng này.',
          '<strong>Chống quá khớp cho MLP:</strong> kết hợp chuẩn hóa đặc trưng đầu vào (giúp mặt hàm rủi ro tròn đều hơn để SGD hội tụ nhanh), <strong>Dừng sớm (Early Stopping)</strong> khi sai số tập thẩm định bắt đầu tăng, <strong>Suy giảm trọng số (Weight Decay)</strong> phạt tổng bình phương trọng số $\\lambda \\|W\\|_2^2$, và <strong>Dropout</strong> (tắt ngẫu nhiên một tỷ lệ nơ-ron trong mỗi bước huấn luyện để ngăn các nơ-ron phụ thuộc quá chặt vào nhau).'
        ]
      }
    ],
    examples: [
      {
        title: 'Ví dụ 1 (Chuẩn Câu 10 đề mẫu HUCE LMS): Lan truyền thuận MLP với ReLU và ma trận trọng số cột',
        body: '<p>Cho mạng 1 tầng ẩn gồm 2 nơ-ron dùng kích hoạt ReLU, đầu vào $x = (1, 2)^\\top$, ma trận trọng số cột $W = \\begin{pmatrix} 1 & -2 \\\\ -1 & 1 \\end{pmatrix}$, bias ẩn $b = (0.5, 0)^\\top$, trọng số tầng ra $u = (2, -1)^\\top$, bias ra $c = 1$ (tầng ra tuyến tính). Tính đầu ra $\\hat{y}$.</p><p><strong>Bước 1 (Tiền kích hoạt $z_{\\text{in}} = W^\\top x + b$):</strong></p><p>Nơ-ron ẩn 1 (cột 1 của $W$): $z_{\\text{in}, 1} = 1(1) + (-1)(2) + 0.5 = -0.5$.</p><p>Nơ-ron ẩn 2 (cột 2 của $W$): $z_{\\text{in}, 2} = (-2)(1) + 1(2) + 0 = 0$.</p><p><strong>Bước 2 (Áp dụng ReLU $z_j = \\max(0, z_{\\text{in}, j})$):</strong> $z_1 = \\max(0, -0.5) = 0$; $z_2 = \\max(0, 0) = 0$.</p><p><strong>Bước 3 (Tầng ra tuyến tính):</strong> $\\hat{y} = u_1 z_1 + u_2 z_2 + c = 2(0) + (-1)(0) + 1 = \\mathbf{1.0}$. (Thử lại nếu $W = \\begin{pmatrix} 1 & 2 \\\\ 1 & -1 \\end{pmatrix}$ và $b = (0, 1)^\\top$: $z_{\\text{in}} = (3, 1)^\\top \\Rightarrow z = (3, 1)^\\top \\Rightarrow \\hat{y} = 2(3) - 1(1) + 1 = 6.0$).</p>'
      },
      {
        title: 'Ví dụ 2: Lan truyền thuận tầng ra Softmax 3 lớp',
        body: '<p>Tầng ra của mạng phân loại 3 lớp tạo ra vector logit $f = (2, 1, 0)^\\top$. Tính xác suất Softmax $\\hat{\\pi} = (\\hat{\\pi}_1, \\hat{\\pi}_2, \\hat{\\pi}_3)$.</p><p>Tính lũy thừa: $e^2 \\approx 7.3891$, $e^1 \\approx 2.7183$, $e^0 = 1.0000$. Tổng mẫu số $S = 7.3891 + 2.7183 + 1.0000 = 11.1074$. Suy ra $\\hat{\\pi}_1 = 7.3891 / 11.1074 \\approx \\mathbf{0.6652}$, $\\hat{\\pi}_2 \\approx \\mathbf{0.2447}$, $\\hat{\\pi}_3 \\approx \\mathbf{0.0900}$ (tổng bằng $1.000$, dự đoán lớp 1).</p>'
      },
      {
        title: 'Ví dụ 3: Một bước Lan truyền ngược (Backpropagation) bằng tay',
        body: '<p>Xét mạng nhỏ $x = 2$, 1 nơ-ron ẩn ReLU với $w = 1.5, b = 0$, tầng ra tuyến tính $u = 2, c = 0$, nhãn thật $y = 4$, mất mát $L = \\frac{1}{2}(\\hat{y} - y)^2$, tốc độ học $\\alpha = 0.1$. Tính gradient $\\frac{\\partial L}{\\partial u}$, $\\frac{\\partial L}{\\partial w}$ và cập nhật $u, w$.</p><p><strong>Forward:</strong> $z_{\\text{in}} = 1.5(2) = 3 > 0 \\Rightarrow z = \\text{ReLU}(3) = 3$; $\\hat{y} = 2(3) = 6$; mất mát $L = \\frac{1}{2}(6 - 4)^2 = 2$.</p><p><strong>Backward:</strong> $\\delta_{\\text{out}} = \\hat{y} - y = 6 - 4 = 2$. Do đó $\\frac{\\partial L}{\\partial u} = \\delta_{\\text{out}} \\cdot z = 2(3) = \\mathbf{6}$. Vì $z_{\\text{in}} = 3 > 0$, $\\text{ReLU}\'(3) = 1$, nên $\\delta_1 = \\delta_{\\text{out}} \\cdot u \\cdot 1 = 2(2)(1) = 4$, suy ra $\\frac{\\partial L}{\\partial w} = \\delta_1 \\cdot x = 4(2) = \\mathbf{8}$.</p><p><strong>Cập nhật GD ($\\alpha = 0.1$):</strong> $u_{\\text{mới}} = 2 - 0.1(6) = \\mathbf{1.4}$ và $w_{\\text{mới}} = 1.5 - 0.1(8) = \\mathbf{0.7}$.</p>'
      }
    ],
    traps: [
      'Nhầm hàng với cột của ma trận trọng số $W$ trong câu 10 HUCE LMS: luôn dùng $z_{\\text{in}} = W^\\top x + b$ (mỗi <strong>cột</strong> của $W$ đi vào 1 nơ-ron ẩn), kiểm tra chiều ma trận trước khi nhân.',
      'Quên áp dụng hàm kích hoạt ReLU (quên ép các giá trị âm của $z_{\\text{in}}$ về $0$) trước khi nhân tiếp với trọng số tầng ra $u$.',
      'Quên cộng các tham số <strong>bias</strong> ($+1$ cho mỗi nơ-ron ở tầng đích) khi đề bài yêu cầu đếm tổng số tham số của mạng MLP.',
      'Cho rằng khởi tạo toàn bộ trọng số bằng $0$ là an toàn cho mạng nơ-ron: thực tế nó làm mọi nơ-ron đối xứng giống hệt nhau và không thể học được nhiều đặc trưng khác nhau.',
      'Nhầm rằng hàm mất mát của MLP là hàm lồi như Hồi quy Logistic: bề mặt rủi ro của MLP nhiều tầng là <strong>phi lồi</strong>.'
    ],
    formulaRows: [
      {
        name: 'Lan truyền thuận chuẩn HUCE',
        math: '$z_{\\text{in}} = W^\\top x + b,\\; z = \\sigma(z_{\\text{in}}),\\; \\hat{y} = \\tau(u^\\top z + c)$',
        note: 'Cột thứ $j$ của $W$ là vector trọng số đi vào nơ-ron ẩn thứ $j$.'
      },
      {
        name: 'Số tham số tầng kết nối đầy đủ',
        math: '$(d_{\\text{in}} + 1) \\times d_{\\text{out}}$',
        note: 'Gồm $d_{\\text{in}} d_{\\text{out}}$ trọng số và $d_{\\text{out}}$ hệ số bias.'
      },
      {
        name: 'Hàm ReLU & Đạo hàm',
        math: '$\\text{ReLU}(z) = \\max(0, z),\\; \\text{ReLU}\'(z) = \\mathbb{I}(z > 0)$',
        note: 'Mặc định cho tầng ẩn; giảm hiện tượng triệt tiêu gradient.'
      },
      {
        name: 'Hàm Sigmoid & Softmax',
        math: '$\\sigma(z) = \\frac{1}{1+e^{-z}},\\; \\text{Softmax}(f)_k = \\frac{e^{f_k}}{\\sum_{j=1}^g e^{f_j}}$',
        note: 'Sigmoid cho tầng ra nhị phân; Softmax cho tầng ra đa lớp $g > 2$.'
      },
      {
        name: 'Quy tắc dây chuyền Backprop',
        math: '$\\delta_j = \\delta_{\\text{out}} u_j \\sigma\'(z_{\\text{in}, j}),\\; \\frac{\\partial L}{\\partial W_{ij}} = \\delta_j x_i$',
        note: 'Lan truyền sai số từ tầng ra ngược về tầng vào trong một lượt quét.'
      }
    ]
  }
];

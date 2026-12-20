/**
 * Hardcore Keyword-Only Question Bank (100% pure lecture slide content, Ch.1-Ch.8).
 * Strict rules enforced:
 * - Zero standard ML formulas in prompts or hints (keywords & terminology only).
 * - Only problem-specific functions/matrices with no universal formula are stated.
 * - Multi-step reasoning, inverse solving, model comparison, and subtle slide traps.
 * - Natural Vietnamese prose (no em/en dashes), plain text + KaTeX inside MCQ options.
 *
 * Exports:
 * - HARD_MOCK_EXAMS: 3 tiered hardcore mock exams (15 + 20 + 25 = 60 questions)
 * - HARD_EXTRA_QUESTIONS: 16 extra chapter drill questions (8 numerical + 8 MCQ, 2/chapter)
 * - HARD_CONCEPTUAL_QUESTIONS: all 16 hardcore conceptual MCQs (balanced A/B/C/D)
 */

export const HARD_MOCK_EXAMS = [
  // ============================================================================
  // ĐỀ 05: THỰC CHIẾN 1 (15 câu điền số · Không công thức)
  // ============================================================================
  {
    id: 'exam-noformula-1',
    code: 'ĐỀ 05 · THỰC CHIẾN 1',
    level: 'Thực chiến · Không CT',
    levelKey: 'hardcore',
    category: 'hardcore',
    title: 'Đề 05 (Thực chiến 1, 15 câu điền số): Không công thức, chỉ dùng keyword',
    description:
      '15 câu tính tay nhiều bước phủ đủ 8 chương slide. Bỏ toàn bộ công thức chung trong đề và gợi ý, buộc tự nhớ công thức, tự dựng bảng và chống bẫy.',
    defaultMinutes: 60,
    questions: [
      {
        id: 'nf1-q1',
        chapter: 1,
        difficulty: 'hardcore',
        tag: 'Ch.1: Dummy Encoding & Đa thức bậc 2',
        type: 'numerical',
        prompt:
          '<p>Một tập dữ liệu gồm $2$ đặc trưng số thực $(x_1, x_2)$ và $2$ biến phân loại lần lượt có $4$ mức và $6$ mức. Người ta mở rộng $2$ đặc trưng số thành đa thức bậc $2$ đầy đủ (gồm các số hạng bậc nhất, bình phương và tương tác đôi), đồng thời áp dụng <strong>Dummy encoding</strong> cho cả $2$ biến phân loại, rồi chèn thêm cột hằng số cho hệ số tự do để tạo <strong>ma trận thiết kế $X$</strong> cho OLS.</p><p>Hỏi ma trận thiết kế $X$ có tổng cộng bao nhiêu cột?</p>',
        answer: 14,
        answerDisplay: '14',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Gồm $1$ cột hằng số, $2$ cột bậc nhất ($x_1, x_2$), $2$ cột bình phương ($x_1^2, x_2^2$), $1$ cột tương tác ($x_1 x_2$), cùng $(4 - 1) + (6 - 1) = 8$ cột giả từ Dummy encoding. Tổng số cột là $1 + 2 + 2 + 1 + 8 = \\mathbf{14}$.</p>'
      },
      {
        id: 'nf1-q2',
        chapter: 1,
        difficulty: 'hardcore',
        tag: 'Ch.1: Hạ gradient 2 biến (2 bước)',
        type: 'numerical',
        prompt:
          '<p>Xét hàm rủi ro thực nghiệm hai biến $\\mathcal{R}_{\\text{emp}}(\\theta_1, \\theta_2) = 2(\\theta_1 - 1)^2 + (\\theta_2 + 3)^2$. Xuất phát từ $\\theta^{[0]} = (3, 1)^\\top$ với tốc độ học $\\alpha = 0.25$.</p><p>Sau đúng <strong>2 bước</strong> cập nhật Hạ gradient đồng thời, tính giá trị hàm rủi ro $\\mathcal{R}_{\\text{emp}}(\\theta^{[2]})$.</p>',
        answer: 1,
        answerDisplay: '1',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>Gradient là $(4(\\theta_1 - 1),\\; 2(\\theta_2 + 3))^\\top$. Bước 1 tại $(3, 1)$: gradient bằng $(8, 8)^\\top$, nên $\\theta^{[1]} = (3 - 2,\\; 1 - 2)^\\top = (1, -1)^\\top$. Bước 2 tại $(1, -1)$: gradient bằng $(0, 4)^\\top$, nên $\\theta^{[2]} = (1,\\; -2)^\\top$. Thay lại vào hàm rủi ro: $\\mathcal{R}_{\\text{emp}}(1, -2) = 2(0)^2 + (-2 + 3)^2 = \\mathbf{1}$.</p>'
      },
      {
        id: 'nf1-q3',
        chapter: 2,
        difficulty: 'hardcore',
        tag: 'Ch.2: Khớp OLS đơn biến từ bảng thô',
        type: 'numerical',
        prompt:
          '<p>Cho $4$ điểm huấn luyện $(x, y)$: $(1, 3)$, $(2, 5)$, $(3, 4)$ và $(4, 8)$. Khớp mô hình <strong>Hồi quy tuyến tính đơn biến</strong> theo phương pháp bình phương tối thiểu (OLS).</p><p>Tính giá trị dự đoán của mô hình tại $x = 6$.</p>',
        answer: 9.9,
        answerDisplay: '9.9',
        tolerance: 0.01,
        hint: 'Nhập số thập phân (chính xác đến 2 chữ số).',
        solution:
          '<p>Trung bình $\\bar{x} = 2.5$, $\\bar{y} = 5$. Tổng bình phương độ lệch $x$: $\\sum (x_i - \\bar{x})^2 = (-1.5)^2 + (-0.5)^2 + 0.5^2 + 1.5^2 = 5$. Tử số hiệp phương sai: $(-1.5)(-2) + (-0.5)(0) + (0.5)(-1) + (1.5)(3) = 7$. Suy ra $\\hat{\\theta}_1 = 7/5 = 1.4$ và $\\hat{\\theta}_0 = 5 - 1.4(2.5) = 1.5$. Tại $x = 6$: $\\hat{f}(6) = 1.5 + 1.4(6) = \\mathbf{9.9}$.</p>'
      },
      {
        id: 'nf1-q4',
        chapter: 2,
        difficulty: 'hardcore',
        tag: 'Ch.2: Hồi quy hằng số theo mất mát L1',
        type: 'numerical',
        prompt:
          '<p>Cho $5$ giá trị nhãn mục tiêu trên tập huấn luyện: $y = (2, 3, 5, 8, 32)$. Xét mô hình dự đoán hằng số tối ưu theo <strong>mất mát $L_1$ (LAD)</strong>.</p><p>Tính sai số tuyệt đối trung bình (<strong>MAE</strong>) của mô hình tối ưu này trên tập dữ liệu đã cho.</p>',
        answer: 7,
        answerDisplay: '7',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>Hằng số tối ưu theo mất mát $L_1$ là trung vị của mẫu: $c^* = \\text{median}(2, 3, 5, 8, 32) = 5$ (khác với trung bình $10$ của mất mát $L_2$). Tổng sai số tuyệt đối: $|2-5| + |3-5| + |5-5| + |8-5| + |32-5| = 3 + 2 + 0 + 3 + 27 = 35$. Suy ra $\\text{MAE} = 35 / 5 = \\mathbf{7}$.</p>'
      },
      {
        id: 'nf1-q5',
        chapter: 3,
        difficulty: 'hardcore',
        tag: 'Ch.3: Hậu nghiệm Naive Bayes (Laplace 2 đặc trưng)',
        type: 'numerical',
        prompt:
          '<p>Một tập huấn luyện gồm $20$ mẫu: $8$ mẫu lớp $A$ và $12$ mẫu lớp $B$, mô tả bởi $2$ đặc trưng rời rạc $X_1 \\in \\{\\text{Cao}, \\text{Thấp}\\}$ và $X_2 \\in \\{\\text{Đỏ}, \\text{Xanh}, \\text{Vàng}\\}$. Trong lớp $A$ có $5$ mẫu $X_1 = \\text{Cao}$ và $0$ mẫu $X_2 = \\text{Đỏ}$. Trong lớp $B$ có $3$ mẫu $X_1 = \\text{Cao}$ và $2$ mẫu $X_2 = \\text{Đỏ}$.</p><p>Áp dụng <strong>Naive Bayes</strong> với <strong>làm mượt Laplace</strong> ($\\alpha = 1$), tính xác suất hậu nghiệm cho lớp $A$ tại quan sát $(X_1 = \\text{Cao}, X_2 = \\text{Đỏ})$.</p>',
        answer: 0.3889,
        answerDisplay: '0.3889',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>Tiên nghiệm: $\\hat{\\pi}_A = 8/20 = 0.4$, $\\hat{\\pi}_B = 12/20 = 0.6$. Với Laplace ($\\alpha = 1$, $M_1 = 2, M_2 = 3$): lớp $A$ có $\\hat{p}(X_1=\\text{Cao}\\mid A) = 6/10 = 0.6$, $\\hat{p}(X_2=\\text{Đỏ}\\mid A) = 1/11$, tích chưa chuẩn hóa $s_A = 0.4 \\times 0.6 / 11 = 0.24 / 11$. Lớp $B$ có $\\hat{p}(X_1=\\text{Cao}\\mid B) = 4/14 = 2/7$, $\\hat{p}(X_2=\\text{Đỏ}\\mid B) = 3/15 = 0.2$, tích $s_B = 0.6 \\times (2/7) \\times 0.2 = 0.24 / 7$. Chuẩn hóa Bayes: $P(A \\mid x) = \\frac{1/11}{1/11 + 1/7} = \\frac{7}{18} \\approx \\mathbf{0.3889}$.</p>'
      },
      {
        id: 'nf1-q6',
        chapter: 3,
        difficulty: 'hardcore',
        tag: 'Ch.3: Chênh lệch số tham số QDA và LDA',
        type: 'numerical',
        prompt:
          '<p>Xét bài toán phân loại $g = 4$ lớp trên không gian đặc trưng $p = 5$ chiều. Nếu chuyển từ mô hình <strong>LDA</strong> sang mô hình <strong>QDA</strong>, tổng số tham số độc lập toàn mô hình cần ước lượng tăng thêm bao nhiêu?</p>',
        answer: 45,
        answerDisplay: '45',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Cả LDA và QDA đều có số tham số tiên nghiệm ($g - 1$) và vector kỳ vọng ($g p$) giống nhau. Khác biệt duy nhất là QDA ước lượng $g$ ma trận hiệp phương sai đối xứng $p \\times p$ riêng, còn LDA dùng chung $1$ ma trận. Phần tăng thêm là $(g - 1) \\cdot \\frac{p(p+1)}{2} = 3 \\times 15 = \\mathbf{45}$ tham số.</p>'
      },
      {
        id: 'nf1-q7',
        chapter: 4,
        difficulty: 'hardcore',
        tag: 'Ch.4: Hệ số xác định R² trên tập kiểm thử',
        type: 'numerical',
        prompt:
          '<p>Trên một tập kiểm thử gồm $4$ quan sát có nhãn thực $y = (3, 5, 7, 9)$, một mô hình hồi quy đưa ra dự đoán tương ứng là $\\hat{y} = (6, 2, 10, 6)$.</p><p>Tính <strong>hệ số xác định $R^2$</strong> của mô hình trên tập kiểm thử này.</p>',
        answer: -0.8,
        answerDisplay: '-0.8',
        tolerance: 0.01,
        hint: 'Nhập số thập phân (chú ý dấu).',
        solution:
          '<p>Trung bình nhãn thực $\\bar{y} = (3 + 5 + 7 + 9)/4 = 6$. Sai số mô hình hằng số: $\\text{SSE}_{\\text{base}} = (-3)^2 + (-1)^2 + 1^2 + 3^2 = 20$. Sai số mô hình dự đoán: $\\text{SSE}_{\\text{model}} = (-3)^2 + 3^2 + (-3)^2 + 3^2 = 36$. Suy ra $R^2 = 1 - 36/20 = \\mathbf{-0.8}$.</p>'
      },
      {
        id: 'nf1-q8',
        chapter: 4,
        difficulty: 'hardcore',
        tag: 'Ch.4: Tính AUC có điểm số trùng nhau (Ties)',
        type: 'numerical',
        prompt:
          '<p>Một bộ phân loại nhị phân gán điểm xác suất cho $6$ mẫu kiểm thử: $3$ mẫu Dương tính có điểm $(0.80, 0.60, 0.40)$ và $3$ mẫu Âm tính có điểm $(0.70, 0.60, 0.30)$.</p><p>Tính giá trị <strong>AUC</strong> của mô hình trên tập kiểm thử này.</p>',
        answer: 0.6111,
        answerDisplay: '0.6111',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>Tổng có $3 \\times 3 = 9$ cặp (Dương, Âm). Điểm $0.80$ thắng cả $3$ mẫu Âm ($3$); điểm $0.60$ hòa với $0.60$ ($0.5$) và thắng $0.30$ ($1$); điểm $0.40$ chỉ thắng $0.30$ ($1$). Tổng điểm cặp bằng $3 + 1.5 + 1 = 5.5$, suy ra $\\text{AUC} = 5.5 / 9 = 11/18 \\approx \\mathbf{0.6111}$.</p>'
      },
      {
        id: 'nf1-q9',
        chapter: 4,
        difficulty: 'hardcore',
        tag: 'Ch.4: Khôi phục Ma trận nhầm lẫn và tính F1',
        type: 'numerical',
        prompt:
          '<p>Trên tập kiểm thử $100$ mẫu gồm $25$ mẫu Dương và $75$ mẫu Âm, một bộ phân loại đạt <strong>độ nhạy (TPR)</strong> bằng $0.80$ và <strong>tỷ lệ dương tính giả (FPR)</strong> bằng $0.20$.</p><p>Tính chỉ số <strong>$F_1$-score</strong> của bộ phân loại này.</p>',
        answer: 0.6667,
        answerDisplay: '0.6667',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>Từ $n_+ = 25$ và $\\text{TPR} = 0.80$ suy ra $TP = 20, FN = 5$. Từ $n_- = 75$ và $\\text{FPR} = 0.20$ suy ra $FP = 15, TN = 60$. Suy ra $F_1 = \\frac{2 \\cdot TP}{2 \\cdot TP + FP + FN} = \\frac{40}{40 + 15 + 5} = \\frac{40}{60} \\approx \\mathbf{0.6667}$.</p>'
      },
      {
        id: 'nf1-q10',
        chapter: 5,
        difficulty: 'hardcore',
        tag: 'Ch.5: Khoảng cách Gower đầy đủ (NA & bất đối xứng)',
        type: 'numerical',
        prompt:
          '<p>Cho bảng $4$ bệnh nhân với $4$ đặc trưng theo thứ tự: <em>Triệu chứng hiếm</em> (nhị phân bất đối xứng, $1$ là có), <em>Nhóm máu</em> (định danh), <em>Tuổi</em> (số) và <em>Huyết áp</em> (số):</p><ul><li>$x^{(1)} = (0, A, 25, 110)$</li><li>$x^{(2)} = (0, B, 45, \\text{NA})$</li><li>$x^{(3)} = (1, A, 65, 150)$</li><li>$x^{(4)} = (0, O, 35, 130)$</li></ul><p>Tính <strong>khoảng cách Gower</strong> giữa $x^{(1)}$ và $x^{(2)}$.</p>',
        answer: 0.75,
        answerDisplay: '0.75',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân nếu cần.',
        solution:
          '<p>Cột 1 là nhị phân bất đối xứng và cả hai cùng bằng $0$ nên $\\delta_1 = 0$. Cột 2 khác nhóm máu nên $\\delta_2 = 1, d_2 = 1$. Cột 3 có khoảng biến thiên trên toàn bảng là $65 - 25 = 40$, nên $\\delta_3 = 1, d_3 = |25 - 45|/40 = 0.5$. Cột 4 bị khuyết ở $x^{(2)}$ nên $\\delta_4 = 0$. Suy ra $d_{\\text{gower}} = \\frac{1 + 0.5}{1 + 1} = \\mathbf{0.75}$.</p>'
      },
      {
        id: 'nf1-q11',
        chapter: 6,
        difficulty: 'hardcore',
        tag: 'Ch.6: Chọn phép chia tối ưu theo độ giảm Gini',
        type: 'numerical',
        prompt:
          '<p>Một nút cha trong cây phân loại CART gồm $10$ mẫu nhị phân ($5$ Dương, $5$ Âm). Xét $2$ phép chia ứng viên:</p><ul><li>Phép chia $S_1$: tách thành nút trái ($4$ Dương, $1$ Âm) và nút phải ($1$ Dương, $4$ Âm).</li><li>Phép chia $S_2$: tách thành nút trái ($5$ Dương, $2$ Âm) và nút phải ($0$ Dương, $3$ Âm).</li></ul><p>Tính <strong>mức giảm độ vẩn đục Gini</strong> của phép chia tốt hơn giữa $S_1$ và $S_2$.</p>',
        answer: 0.2143,
        answerDisplay: '0.2143',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>Độ vẩn đục Gini nút cha: $I_G(\\mathcal{N}) = 2(0.5)(0.5) = 0.5$. Với $S_1$: cả hai nút con đều có $I_G = 2(0.8)(0.2) = 0.32$, nên $\\Delta I(S_1) = 0.5 - 0.32 = 0.18$. Với $S_2$: nút trái (7 mẫu) có $I_G = 2(5/7)(2/7) = 20/49$, nút phải thuần khiết ($I_G = 0$), trung bình trọng số bằng $(7/10)(20/49) = 2/7 \\approx 0.2857$, nên $\\Delta I(S_2) = 0.5 - 2/7 = 3/14 \\approx \\mathbf{0.2143}$. Phép chia $S_2$ tốt hơn.</p>'
      },
      {
        id: 'nf1-q12',
        chapter: 6,
        difficulty: 'hardcore',
        tag: 'Ch.6: Ngưỡng phạt CCP qua chuỗi 3 cây con',
        type: 'numerical',
        prompt:
          '<p>Trong hậu cắt tỉa <strong>CCP</strong>, cây đầy đủ $\\mathcal{T}_0$ có $5$ nút lá với tổng rủi ro SSE bằng $8$; cây trung gian $\\mathcal{T}_1$ có $3$ nút lá với SSE bằng $14$; cây gốc $\\mathcal{T}_2$ chỉ còn $1$ nút lá với SSE bằng $24$.</p><p>Tìm giá trị hệ số phạt $\\alpha$ <strong>nhỏ nhất</strong> để hàm mục tiêu điều hòa của cây gốc $\\mathcal{T}_2$ nhỏ hơn hoặc bằng cả $\\mathcal{T}_0$ lẫn $\\mathcal{T}_1$.</p>',
        answer: 5,
        answerDisplay: '5',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>Để $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_2) \\le \\mathcal{R}_{\\text{reg}}(\\mathcal{T}_0)$: $24 + \\alpha \\le 8 + 5\\alpha \\iff \\alpha \\ge 4$. Để $\\mathcal{R}_{\\text{reg}}(\\mathcal{T}_2) \\le \\mathcal{R}_{\\text{reg}}(\\mathcal{T}_1)$: $24 + \\alpha \\le 14 + 3\\alpha \\iff \\alpha \\ge 5$. Do đó cần $\\alpha \\ge \\max(4, 5) = \\mathbf{5}$ (tại $\\alpha = 4.5$ thì $\\mathcal{T}_1$ vẫn tốt hơn $\\mathcal{T}_2$).</p>'
      },
      {
        id: 'nf1-q13',
        chapter: 7,
        difficulty: 'hardcore',
        tag: 'Ch.7: Sai số Ngoài túi (OOB MSE) đa điểm',
        type: 'numerical',
        prompt:
          '<p>Một <strong>Random Forest hồi quy</strong> gồm $4$ cây được đánh giá trên $3$ mẫu huấn luyện có nhãn thực lần lượt là $y^{(1)} = 10$, $y^{(2)} = 20$ và $y^{(3)} = 15$. Dự đoán của $4$ cây kèm trạng thái bootstrap của từng mẫu như sau:</p><ul><li>Mẫu 1: Cây 1 (trong túi): $11$; Cây 2 (OOB): $8$; Cây 3 (OOB): $14$; Cây 4 (trong túi): $9$.</li><li>Mẫu 2: Cây 1 (OOB): $17$; Cây 2 (trong túi): $21$; Cây 3 (OOB): $23$; Cây 4 (OOB): $17$.</li><li>Mẫu 3: Cây 1 (OOB): $18$; Cây 2 (OOB): $18$; Cây 3 (trong túi): $12$; Cây 4 (trong túi): $14$.</li></ul><p>Tính ước lượng <strong>sai số OOB theo thước đo MSE</strong> trên $3$ mẫu trên.</p>',
        answer: 3.6667,
        answerDisplay: '3.6667',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>Chỉ trung bình các cây mà mẫu nằm ngoài túi (OOB): $\\hat{f}_{\\text{OOB}}^{(1)} = (8 + 14)/2 = 11$ (sai số bình phương $1$); $\\hat{f}_{\\text{OOB}}^{(2)} = (17 + 23 + 17)/3 = 19$ (sai số bình phương $1$); $\\hat{f}_{\\text{OOB}}^{(3)} = (18 + 18)/2 = 18$ (sai số bình phương $9$). Suy ra $\\text{MSE}_{\\text{OOB}} = (1 + 1 + 9)/3 = 11/3 \\approx \\mathbf{3.6667}$.</p>'
      },
      {
        id: 'nf1-q14',
        chapter: 8,
        difficulty: 'hardcore',
        tag: 'Ch.8: Forward + Backprop + Cập nhật trọng số MLP',
        type: 'numerical',
        prompt:
          '<p>Xét mạng <strong>MLP hồi quy</strong> gồm $1$ tầng ẩn ($2$ nơ-ron dùng kích hoạt <strong>ReLU</strong>) và tầng ra tuyến tính (Identity), tối ưu bằng <strong>mất mát bình phương hệ số $1/2$</strong>. Cho đầu vào $x = (2, -1)^\\top$, nhãn thực $y = 6$, ma trận trọng số tầng ẩn $W = \\begin{pmatrix} 1 & -1 \\\\ -2 & 3 \\end{pmatrix}$ (mỗi cột ứng với một nơ-ron ẩn), vector bias ẩn $b = (0, 2)^\\top$, trọng số tầng ra $u = (2, -1)^\\top$ và bias ra $c = 1$.</p><p>Thực hiện đúng $1$ bước cập nhật <strong>Lan truyền ngược kèm Hạ gradient</strong> với tốc độ học $\\alpha = 0.1$. Tính giá trị mới của trọng số $W_{11}$ (nối $x_1$ vào nơ-ron ẩn 1).</p>',
        answer: -0.2,
        answerDisplay: '-0.2',
        tolerance: 0.01,
        hint: 'Nhập số thập phân.',
        solution:
          '<ol><li>Lan truyền thuận: $z_{1,\\text{in}} = 1(2) + (-2)(-1) + 0 = 4 \\implies z_{1,\\text{out}} = 4$; $z_{2,\\text{in}} = (-1)(2) + 3(-1) + 2 = -3 \\implies z_{2,\\text{out}} = 0$. Đầu ra $f(x) = 2(4) + (-1)(0) + 1 = 9$.</li><li>Lan truyền ngược: $\\frac{\\partial L}{\\partial W_{11}} = (f(x) - y)\\,u_1\\,\\sigma\'(z_{1,\\text{in}})\\,x_1 = (9 - 6) \\times 2 \\times 1 \\times 2 = 12$.</li><li>Cập nhật GD: $W_{11}^{[1]} = 1 - 0.1 \\times 12 = \\mathbf{-0.2}$.</li></ol>'
      },
      {
        id: 'nf1-q15',
        chapter: 8,
        difficulty: 'hardcore',
        tag: 'Ch.8: Đếm tham số MLP sâu 2 tầng ẩn sau mã hóa',
        type: 'numerical',
        prompt:
          '<p>Một bài toán phân loại $5$ lớp có dữ liệu đầu vào gồm $6$ đặc trưng số và $1$ biến phân loại $4$ mức được mã hóa bằng <strong>Dummy encoding</strong>. Mạng <strong>MLP</strong> kết nối đầy đủ có $2$ tầng ẩn lần lượt gồm $10$ nơ-ron và $6$ nơ-ron, tầng ra dùng Softmax (mọi nơ-ron ẩn và tầng ra đều có bias).</p><p>Tính tổng số tham số học được của toàn bộ mạng MLP này.</p>',
        answer: 201,
        answerDisplay: '201',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Số chiều đầu vào sau Dummy encoding là $p = 6 + (4 - 1) = 9$. Tầng ẩn 1 cần $9 \\times 10 + 10 = 100$ tham số; tầng ẩn 2 cần $10 \\times 6 + 6 = 66$ tham số; tầng ra 5 lớp cần $6 \\times 5 + 5 = 35$ tham số. Tổng cộng $100 + 66 + 35 = \\mathbf{201}$ tham số.</p>'
      }
    ]
  },

  // ============================================================================
  // ĐỀ 06: SIÊU KHÓ 2 (20 câu điền số · Không công thức)
  // ============================================================================
  {
    id: 'exam-noformula-2',
    code: 'ĐỀ 06 · SIÊU KHÓ 2',
    level: 'Siêu khó · Không CT',
    levelKey: 'hardcore',
    category: 'hardcore',
    title: 'Đề 06 (Siêu khó 2, 20 câu điền số): Chiều sâu 8 chương không công thức',
    description:
      '20 câu điền số nâng cao không gợi ý công thức: giải ngược tham số, ngưỡng phân tách LDA/Logistic, Mann-Whitney U ngược, pAUC, k-NN có trọng số từ bảng tọa độ, Entropy/Gini, PFI/Proximity và Backprop Sigmoid.',
    defaultMinutes: 75,
    questions: [
      {
        id: 'nf2-q1',
        chapter: 1,
        difficulty: 'hardcore',
        tag: 'Ch.1: Tốc độ học giới hạn hội tụ của GD',
        type: 'numerical',
        prompt:
          '<p>Cho hàm rủi ro bậc hai một biến $\\mathcal{R}_{\\text{emp}}(\\theta) = 5(\\theta - 4)^2 + 12$ và điểm khởi tạo $\\theta^{[0]} = 6$. Khi thực hiện $1$ bước Hạ gradient với tốc độ học $\\alpha$ không đổi, ta thu được $\\theta^{[1]} = 2$ (đối xứng qua điểm cực tiểu).</p><p>Tìm giá trị tốc độ học $\\alpha$ đã sử dụng.</p>',
        answer: 0.2,
        answerDisplay: '0.2',
        tolerance: 0.001,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Đạo hàm bậc nhất là $10(\\theta - 4)$. Tại $\\theta^{[0]} = 6$, đạo hàm bằng $20$. Từ $\\theta^{[1]} = 6 - 20\\alpha = 2$, suy ra $20\\alpha = 4 \\implies \\alpha = \\mathbf{0.2}$ (đây cũng là ngưỡng bắt đầu dao động không giảm dần).</p>'
      },
      {
        id: 'nf2-q2',
        chapter: 1,
        difficulty: 'hardcore',
        tag: 'Ch.1: Đếm tham số mô hình hỗn hợp Đa thức & Dummy',
        type: 'numerical',
        prompt:
          '<p>Một mô hình hồi quy có hệ số tự do $\\theta_0$, mở rộng $1$ đặc trưng số $x$ thành đa thức bậc $3$, đồng thời đưa thêm $3$ biến phân loại lần lượt có $3$, $5$ và $2$ mức đã mã hóa bằng <strong>Dummy encoding</strong>.</p><p>Hỏi tổng số tham số cần ước lượng của mô hình hồi quy này là bao nhiêu?</p>',
        answer: 11,
        answerDisplay: '11',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Đa thức bậc 3 theo $x$ đóng góp $1$ hệ số tự do $\\theta_0$ và $3$ hệ số của $x, x^2, x^3$. Ba biến phân loại dùng Dummy encoding đóng góp $(3 - 1) + (5 - 1) + (2 - 1) = 2 + 4 + 1 = 7$ hệ số. Tổng số tham số là $1 + 3 + 7 = \\mathbf{11}$.</p>'
      },
      {
        id: 'nf2-q3',
        chapter: 2,
        difficulty: 'hardcore',
        tag: 'Ch.2: Khớp OLS đơn biến và tính SSE huấn luyện',
        type: 'numerical',
        prompt:
          '<p>Cho $4$ điểm huấn luyện $(x, y)$: $(0, 1)$, $(1, 3)$, $(2, 2)$ và $(3, 6)$. Sau khi khớp mô hình <strong>Hồi quy tuyến tính đơn biến OLS</strong> trên $4$ điểm này, hãy tính <strong>tổng bình phương sai số (SSE)</strong> của mô hình trên chính tập huấn luyện.</p>',
        answer: 4.2,
        answerDisplay: '4.2',
        tolerance: 0.01,
        hint: 'Nhập số thập phân (chính xác đến 2 chữ số).',
        solution:
          '<p>Ta có $\\bar{x} = 1.5, \\bar{y} = 3$. Tính $\\sum (x_i - \\bar{x})^2 = 2.25 + 0.25 + 0.25 + 2.25 = 5$ và $\\sum (x_i - \\bar{x})(y_i - \\bar{y}) = (-1.5)(-2) + (-0.5)(0) + (0.5)(-1) + (1.5)(3) = 7$. Suy ra $\\hat{\\theta}_1 = 1.4, \\hat{\\theta}_0 = 3 - 1.4(1.5) = 0.9$. Dự đoán lần lượt là $(0.9, 2.3, 3.7, 5.1)$; phần dư là $(0.1, 0.7, -1.7, 0.9)$. Suy ra $\\text{SSE} = 0.01 + 0.49 + 2.89 + 0.81 = \\mathbf{4.2}$.</p>'
      },
      {
        id: 'nf2-q4',
        chapter: 2,
        difficulty: 'hardcore',
        tag: 'Ch.2: Điều kiện ổn định Runge tìm số mẫu tối thiểu',
        type: 'numerical',
        prompt:
          '<p>Để tránh <strong>hiện tượng Runge</strong> khi nội suy đa thức bậc $d = 12$ trên các điểm cách đều theo điều kiện kinh nghiệm trong slide Chương 2, cần tối thiểu bao nhiêu điểm dữ liệu nguyên $m$?</p>',
        answer: 37,
        answerDisplay: '37',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Điều kiện tránh hiện tượng Runge là $d < 2\\sqrt{m}$ (bất đẳng thức ngặt). Với $d = 12$: $12 < 2\\sqrt{m} \\iff \\sqrt{m} > 6 \\iff m > 36$. Số điểm nguyên nhỏ nhất là $m = \\mathbf{37}$.</p>'
      },
      {
        id: 'nf2-q5',
        chapter: 3,
        difficulty: 'hardcore',
        tag: 'Ch.3: Hồi quy Logistic — Odds, Logit và xác suất',
        type: 'numerical',
        prompt:
          '<p>Một mô hình <strong>Hồi quy Logistic</strong> có hệ số chặn $\\theta_0 = -\\ln 3$ và trọng số $\\theta_1 = \\ln 2$ cho đặc trưng duy nhất $x_1$. Xét quan sát tại $x_1 = 2$.</p><p>Tính xác suất dự đoán thuộc lớp Dương $\\hat{\\pi}(x)$ của mô hình tại điểm này.</p>',
        answer: 0.5714,
        answerDisplay: '0.5714',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>Điểm số tuyến tính (log-odds): $\\eta = \\theta_0 + \\theta_1 x_1 = -\\ln 3 + 2\\ln 2 = \\ln(4/3)$. Suy ra $\\text{Odds} = e^\\eta = 4/3$, và xác suất $\\hat{\\pi}(x) = \\frac{\\text{Odds}}{1 + \\text{Odds}} = \\frac{4/3}{7/3} = \\frac{4}{7} \\approx \\mathbf{0.5714}$.</p>'
      },
      {
        id: 'nf2-q6',
        chapter: 3,
        difficulty: 'hardcore',
        tag: 'Ch.3: Ngưỡng quyết định LDA 1D với tiên nghiệm lệch',
        type: 'numerical',
        prompt:
          '<p>Xét mô hình <strong>LDA 1 chiều</strong> phân loại $2$ lớp $C_1, C_2$ có cùng phương sai $\\sigma^2 = 2$, kỳ vọng $\\mu_1 = 0$, $\\mu_2 = 4$, và xác suất tiên nghiệm lệch với tỷ lệ $\\frac{\\pi_2}{\\pi_1} = e^2$.</p><p>Tính tọa độ ngưỡng quyết định $x^*$ (nơi hai hàm phân biệt tuyến tính bằng nhau).</p>',
        answer: 1,
        answerDisplay: '1',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>Đặt $\\delta_1(x) = \\delta_2(x)$: $x \\frac{\\mu_1}{\\sigma^2} - \\frac{\\mu_1^2}{2\\sigma^2} + \\ln \\pi_1 = x \\frac{\\mu_2}{\\sigma^2} - \\frac{\\mu_2^2}{2\\sigma^2} + \\ln \\pi_2$. Thay số: $0 = 2x - 4 + \\ln(\\pi_2/\\pi_1) = 2x - 4 + 2 = 2x - 2 \\implies x^* = \\mathbf{1}$. Do lớp $C_2$ có tiên nghiệm lớn hơn, ranh giới dịch về phía lớp $C_1$.</p>'
      },
      {
        id: 'nf2-q7',
        chapter: 3,
        difficulty: 'hardcore',
        tag: 'Ch.3: Gradient Log-loss của Hồi quy Logistic',
        type: 'numerical',
        prompt:
          '<p>Xét mô hình <strong>Hồi quy Logistic</strong> đơn biến trên $2$ mẫu huấn luyện: mẫu 1 có $(x^{(1)} = 2, y^{(1)} = 1)$ với xác suất dự đoán $\\hat{\\pi}^{(1)} = 0.75$; mẫu 2 có $(x^{(2)} = -1, y^{(2)} = 0)$ với $\\hat{\\pi}^{(2)} = 0.25$. Hàm rủi ro là tổng <strong>Log-loss</strong> trên tập huấn luyện.</p><p>Tính đạo hàm riêng của rủi ro thực nghiệm theo trọng số $\\theta_1$.</p>',
        answer: -0.75,
        answerDisplay: '-0.75',
        tolerance: 0.01,
        hint: 'Nhập số thập phân (chú ý dấu).',
        solution:
          '<p>Đạo hàm tổng Log-loss theo $\\theta_1$ là $\\sum_{i=1}^n (\\hat{\\pi}^{(i)} - y^{(i)}) x^{(i)}$. Thay số: $(0.75 - 1)(2) + (0.25 - 0)(-1) = -0.50 - 0.25 = \\mathbf{-0.75}$.</p>'
      },
      {
        id: 'nf2-q8',
        chapter: 4,
        difficulty: 'hardcore',
        tag: 'Ch.4: Tìm ngược tổng hạng R+ từ giá trị AUC',
        type: 'numerical',
        prompt:
          '<p>Trên một tập kiểm thử gồm $n_+ = 5$ mẫu Dương và $n_- = 8$ mẫu Âm (không có điểm số trùng nhau), mô hình đạt giá trị $\\text{AUC} = 0.75$. Nếu xếp toàn bộ $13$ mẫu theo điểm xác suất <strong>tăng dần</strong> từ hạng $1$ đến $13$, hãy tính <strong>tổng thứ hạng của $5$ mẫu Dương ($R_+$)</strong> theo liên hệ Mann-Whitney U.</p>',
        answer: 45,
        answerDisplay: '45',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Thống kê Mann-Whitney $U = \\text{AUC} \\times n_+ n_- = 0.75 \\times 40 = 30$. Lại có $U = R_+ - \\frac{n_+(n_+ + 1)}{2} = R_+ - 15$, suy ra $R_+ = 30 + 15 = \\mathbf{45}$.</p>'
      },
      {
        id: 'nf2-q9',
        chapter: 4,
        difficulty: 'hardcore',
        tag: 'Ch.4: Tính pAUC hiệu chỉnh (tự tính pAUC_min và pAUC_max)',
        type: 'numerical',
        prompt:
          '<p>Một đường cong ROC trên vùng $\\text{FPR} \\in [0, 0.2]$ đạt diện tích phần dưới đường cong là $\\text{pAUC} = 0.11$.</p><p>Tính giá trị <strong>pAUC hiệu chỉnh</strong> chuẩn hóa về thang $[0.5, 1]$ trên vùng FPR này.</p>',
        answer: 0.75,
        answerDisplay: '0.75',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân nếu cần.',
        solution:
          '<p>Trên đoạn $[0, e]$ với $e = 0.2$: đường ngẫu nhiên cho $\\text{pAUC}_{\\min} = \\frac{1}{2} e^2 = 0.02$, đường hoàn hảo cho $\\text{pAUC}_{\\max} = e = 0.20$. Chuẩn hóa: $\\text{pAUC}_{\\text{corrected}} = \\frac{1}{2}\\left(1 + \\frac{0.11 - 0.02}{0.20 - 0.02}\\right) = \\frac{1}{2}(1 + 0.5) = \\mathbf{0.75}$.</p>'
      },
      {
        id: 'nf2-q10',
        chapter: 4,
        difficulty: 'hardcore',
        tag: 'Ch.4: Brier Score đa lớp trên bài toán 3 lớp',
        type: 'numerical',
        prompt:
          '<p>Một mô hình phân loại $3$ lớp đánh giá trên $2$ mẫu kiểm thử: mẫu 1 thuộc lớp $1$ có vector xác suất dự đoán $(0.6, 0.3, 0.1)$; mẫu 2 thuộc lớp $3$ có vector xác suất dự đoán $(0.2, 0.2, 0.6)$.</p><p>Tính <strong>Brier Score đa lớp</strong> trên $2$ mẫu kiểm thử này.</p>',
        answer: 0.25,
        answerDisplay: '0.25',
        tolerance: 0.001,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Mẫu 1 (one-hot $(1, 0, 0)$): $(0.6-1)^2 + 0.3^2 + 0.1^2 = 0.16 + 0.09 + 0.01 = 0.26$. Mẫu 2 (one-hot $(0, 0, 1)$): $0.2^2 + 0.2^2 + (0.6-1)^2 = 0.04 + 0.04 + 0.16 = 0.24$. Trung bình trên $2$ mẫu: $\\rho_{\\text{BS,MC}} = (0.26 + 0.24)/2 = \\mathbf{0.25}$.</p>'
      },
      {
        id: 'nf2-q11',
        chapter: 4,
        difficulty: 'hardcore',
        tag: 'Ch.4: MAPE vs RMSE trên cùng bộ dữ liệu',
        type: 'numerical',
        prompt:
          '<p>Trên $3$ mẫu kiểm thử có nhãn thực $y = (10, 20, 25)$, một mô hình hồi quy dự đoán $\\hat{y} = (12, 16, 30)$.</p><p>Tính <strong>sai số phần trăm tuyệt đối trung bình (MAPE)</strong> theo đơn vị phần trăm (ví dụ nhập <code>15</code> cho 15%).</p>',
        answer: 20,
        answerDisplay: '20',
        tolerance: 0.01,
        hint: 'Nhập số theo đơn vị % (không ghi ký hiệu %).',
        solution:
          '<p>Sai số tỷ đối từng điểm: $|10-12|/10 = 0.20$, $|20-16|/20 = 0.20$, $|25-30|/25 = 0.20$. Trung bình bằng $0.20$, tương đương $\\mathbf{20}\\%$.</p>'
      },
      {
        id: 'nf2-q12',
        chapter: 5,
        difficulty: 'hardcore',
        tag: 'Ch.5: Chọn k láng giềng gần nhất và tính k-NN trọng số',
        type: 'numerical',
        prompt:
          '<p>Cho $4$ điểm huấn luyện trên mặt phẳng $2$D cùng nhãn hồi quy $y$:</p><ul><li>$A = (1, 1),\\; y = 10$</li><li>$B = (3, 1),\\; y = 20$</li><li>$C = (1, 4),\\; y = 30$</li><li>$D = (5, 5),\\; y = 50$</li></ul><p>Dùng <strong>khoảng cách Manhattan</strong> với $k = 2$ và <strong>trọng số nghịch đảo khoảng cách</strong> để dự đoán giá trị hồi quy tại điểm truy vấn $x = (2, 1)$.</p>',
        answer: 15,
        answerDisplay: '15',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>Khoảng cách Manhattan tới $x = (2, 1)$: $d(A) = 1$, $d(B) = 1$, $d(C) = 4$, $d(D) = 7$. Hai láng giềng gần nhất là $A$ và $B$ với trọng số đều bằng $1/1 = 1$. Trung bình có trọng số: $(10 + 20) / 2 = \\mathbf{15}$.</p>'
      },
      {
        id: 'nf2-q13',
        chapter: 5,
        difficulty: 'hardcore',
        tag: 'Ch.5: k-NN phân loại có trọng số đảo ngược quyết định',
        type: 'numerical',
        prompt:
          '<p>Xét bài toán phân loại nhị phân dùng <strong>$3$-NN theo khoảng cách Euclid</strong> với trọng số nghịch đảo khoảng cách. Điểm truy vấn $x = (0, 0)$ có $3$ điểm gần nhất là: $(1, 0)$ nhãn Dương, $(3, 4)$ nhãn Âm và $(0, 5)$ nhãn Âm.</p><p>Tính <strong>xác suất dự đoán thuộc lớp Dương</strong> tại $x$ theo $3$-NN có trọng số.</p>',
        answer: 0.7143,
        answerDisplay: '0.7143',
        tolerance: 0.001,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>Khoảng cách Euclid lần lượt là $d_1 = 1$, $d_2 = \\sqrt{3^2 + 4^2} = 5$, $d_3 = 5$. Trọng số tương ứng: $w_1 = 1$, $w_2 = 0.2$, $w_3 = 0.2$ (tổng bằng $1.4$). Dù lớp Âm chiếm $2/3$ về số phiếu, xác suất có trọng số cho lớp Dương là $1 / 1.4 = 5/7 \\approx \\mathbf{0.7143}$.</p>'
      },
      {
        id: 'nf2-q14',
        chapter: 6,
        difficulty: 'hardcore',
        tag: 'Ch.6: Độ giảm Entropy (Information Gain) trong CART',
        type: 'numerical',
        prompt:
          '<p>Một nút cha trong cây phân loại CART có $8$ mẫu nhị phân ($4$ Dương, $4$ Âm) được tách thành nút trái gồm $4$ mẫu ($3$ Dương, $1$ Âm) và nút phải gồm $4$ mẫu ($1$ Dương, $3$ Âm). Dùng <strong>Entropy theo logarit cơ số $2$</strong> (biết $\\log_2 3 \\approx 1.5850$).</p><p>Tính <strong>mức giảm Entropy (Information Gain)</strong> sau phép chia này.</p>',
        answer: 0.1887,
        answerDisplay: '0.1887',
        tolerance: 0.002,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>Entropy nút cha: $H(\\mathcal{N}) = 1$ bit. Mỗi nút con có phân phối $(3/4, 1/4)$, nên $H = -\\frac{3}{4}\\log_2\\frac{3}{4} - \\frac{1}{4}\\log_2\\frac{1}{4} = 2 - \\frac{3}{4}\\log_2 3 \\approx 2 - 1.1887 = 0.8113$ bit. Vì hai nút con đối xứng, độ giảm Entropy là $1 - 0.8113 = \\mathbf{0.1887}$.</p>'
      },
      {
        id: 'nf2-q15',
        chapter: 6,
        difficulty: 'hardcore',
        tag: 'Ch.6: CART hồi quy — Chọn điểm chia giảm SSE tốt nhất',
        type: 'numerical',
        prompt:
          '<p>Một nút cha hồi quy có $4$ điểm $(x, y)$: $(1, 2)$, $(2, 4)$, $(3, 10)$, $(4, 12)$. Ta thử tách tại điểm chia $x \\le 2.5$ thành hai nút con (mỗi nút con dự đoán bằng giá trị tối ưu theo mất mát $L_2$).</p><p>Tính <strong>mức giảm tổng bình phương sai số ($\\Delta \\text{SSE}$)</strong> đạt được sau phép chia này.</p>',
        answer: 64,
        answerDisplay: '64',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>Nút cha có trung bình $\\bar{y} = 7$, $\\text{SSE}_{\\text{cha}} = (-5)^2 + (-3)^2 + 3^2 + 5^2 = 68$. Nút trái $\\{2, 4\\}$ có trung bình $3$, $\\text{SSE}_L = 1 + 1 = 2$. Nút phải $\\{10, 12\\}$ có trung bình $11$, $\\text{SSE}_R = 1 + 1 = 2$. Mức giảm $\\Delta \\text{SSE} = 68 - (2 + 2) = \\mathbf{64}$.</p>'
      },
      {
        id: 'nf2-q16',
        chapter: 7,
        difficulty: 'hardcore',
        tag: 'Ch.7: Giải ngược hệ số tương quan ρ trong Random Forest',
        type: 'numerical',
        prompt:
          '<p>Một Random Forest gồm $M = 10$ cây quyết định, mỗi cây đơn lẻ có phương sai $\\sigma^2 = 20$. Đo thực nghiệm cho thấy phương sai dự đoán của cả rừng bằng $7.4$.</p><p>Tính <strong>hệ số tương quan cặp $\\rho$</strong> giữa hai cây bất kỳ trong rừng.</p>',
        answer: 0.3,
        answerDisplay: '0.3',
        tolerance: 0.001,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Từ $\\text{Var}(\\hat{f}) = \\rho\\sigma^2 + \\frac{1 - \\rho}{M}\\sigma^2$, thay số: $20\\rho + 2(1 - \\rho) = 7.4 \\iff 18\\rho + 2 = 7.4 \\iff 18\\rho = 5.4 \\implies \\rho = \\mathbf{0.3}$.</p>'
      },
      {
        id: 'nf2-q17',
        chapter: 7,
        difficulty: 'hardcore',
        tag: 'Ch.7: Ma trận độ gần (Proximity) trong Random Forest',
        type: 'numerical',
        prompt:
          '<p>Một Random Forest gồm $M = 80$ cây. Khi cho hai quan sát $x^{(i)}$ và $x^{(j)}$ chạy qua toàn bộ $80$ cây, người ta đếm được đúng $26$ cây mà cả hai quan sát cùng rơi vào chung một nút lá.</p><p>Tính giá trị <strong>độ gần (Proximity)</strong> giữa $x^{(i)}$ và $x^{(j)}$ trong ma trận độ gần của Random Forest.</p>',
        answer: 0.325,
        answerDisplay: '0.325',
        tolerance: 0.001,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Giá trị độ gần bằng tỷ lệ cây trong rừng mà hai quan sát rơi vào cùng một nút lá: $\\text{prox}(x^{(i)}, x^{(j)}) = 26 / 80 = \\mathbf{0.325}$.</p>'
      },
      {
        id: 'nf2-q18',
        chapter: 8,
        difficulty: 'hardcore',
        tag: 'Ch.8: Đạo hàm Backprop qua tầng ẩn Sigmoid',
        type: 'numerical',
        prompt:
          '<p>Xét mạng MLP hồi quy dùng mất mát bình phương hệ số $1/2$ và tầng ra tuyến tính. Tại một mẫu có đầu vào $x_1 = 4$ và nhãn thực $y = 5$, mạng dự đoán $f(x) = 7$. Nơ-ron ẩn 1 dùng hàm kích hoạt <strong>Sigmoid</strong> cho đầu ra sau kích hoạt là $z_{1,\\text{out}} = 0.5$ và nối ra đầu ra bằng trọng số $u_1 = 3$.</p><p>Tính đạo hàm riêng của hàm mất mát theo trọng số $W_{11}$.</p>',
        answer: 6,
        answerDisplay: '6',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>Đạo hàm hàm Sigmoid theo đầu ra của chính nó là $\\sigma\'(z_{\\text{in}}) = z_{\\text{out}}(1 - z_{\\text{out}}) = 0.5(1 - 0.5) = 0.25$. Áp dụng quy tắc dây chuyền: $\\frac{\\partial L}{\\partial W_{11}} = (f(x) - y)\\,u_1\\,\\sigma\'(z_{1,\\text{in}})\\,x_1 = (7 - 5) \\times 3 \\times 0.25 \\times 4 = \\mathbf{6}$.</p>'
      },
      {
        id: 'nf2-q19',
        chapter: 8,
        difficulty: 'hardcore',
        tag: 'Ch.8: Mạng MLP 2 tầng ẩn phân loại nhị phân (Forward)',
        type: 'numerical',
        prompt:
          '<p>Mạng MLP nhận đầu vào $x = (1, 2)^\\top$, có $1$ tầng ẩn gồm $2$ nơ-ron <strong>ReLU</strong> với $W = \\begin{pmatrix} 2 & -3 \\\\ -1 & 2 \\end{pmatrix}$ (mỗi cột là trọng số của $1$ nơ-ron ẩn), $b = (1, -1)^\\top$. Tầng ra nhị phân dùng kích hoạt <strong>Sigmoid</strong> với $u = (\\ln 3, 2)^\\top$ và bias $c = -\\ln 3$.</p><p>Tính xác suất đầu ra $f(x)$ của mạng.</p>',
        answer: 0.5,
        answerDisplay: '0.5',
        tolerance: 0.001,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Tầng ẩn: $z_{1,\\text{in}} = 2(1) + (-1)(2) + 1 = 1 \\implies z_{1,\\text{out}} = 1$; $z_{2,\\text{in}} = (-3)(1) + 2(2) - 1 = 0 \\implies z_{2,\\text{out}} = 0$. Đầu vào tầng ra: $v = (\\ln 3)(1) + 2(0) - \\ln 3 = 0$. Qua Sigmoid: $f(x) = \\sigma(0) = \\mathbf{0.5}$.</p>'
      },
      {
        id: 'nf2-q20',
        chapter: 8,
        difficulty: 'hardcore',
        tag: 'Ch.8: Softmax kết hợp Cross-Entropy Loss',
        type: 'numerical',
        prompt:
          '<p>Tầng ra của mạng MLP phân loại $3$ lớp dùng <strong>Softmax</strong> nhận vector điểm số đầu vào $v = (\\ln 2,\\; \\ln 3,\\; \\ln 5)^\\top$. Biết mẫu đang xét thuộc <strong>lớp 2</strong>.</p><p>Tính đạo hàm riêng của hàm mất mát <strong>Cross-Entropy (Log-loss)</strong> theo điểm số $v_2$ (chú ý dấu).</p>',
        answer: -0.7,
        answerDisplay: '-0.7',
        tolerance: 0.001,
        hint: 'Nhập số thập phân (chú ý dấu).',
        solution:
          '<p>Xác suất Softmax của 3 lớp là $(2/10, 3/10, 5/10) = (0.2, 0.3, 0.5)$. Với mất mát Cross-Entropy và nhãn one-hot $o_2 = 1$, đạo hàm theo logit $v_2$ là $\\hat{\\pi}_2 - o_2 = 0.3 - 1 = \\mathbf{-0.7}$.</p>'
      }
    ]
  },

  // ============================================================================
  // ĐỀ 07: TỬ CHIẾN TỔNG HỢP (25 câu: 17 Điền số + 8 Trắc nghiệm bẫy sâu · Không CT)
  // ============================================================================
  {
    id: 'exam-noformula-3',
    code: 'ĐỀ 07 · TỬ CHIẾN 25 CÂU',
    level: 'Tử chiến · 25 câu',
    levelKey: 'hardcore',
    category: 'hardcore',
    title: 'Đề 07 (Tử chiến, 25 câu): 17 Điền số Không CT + 8 Bẫy lý thuyết sâu',
    description:
      'Bài tổng duyệt cường độ cao 25 câu (mặc định 90 phút, quy đổi thang 10): 17 câu điền số không công thức kết hợp 8 câu trắc nghiệm tổng hợp bẫy slide.',
    defaultMinutes: 90,
    questions: [
      {
        id: 'nf3-q1',
        chapter: 1,
        difficulty: 'hardcore',
        tag: 'Ch.1: Bẫy lý thuyết (Hàm lồi, điểm yên ngựa & Hessian)',
        type: 'mcq',
        prompt:
          '<p>Khi tối ưu hàm rủi ro thực nghiệm khả vi bậc hai $\\mathcal{R}_{\\text{emp}}(\\theta)$ trên $\\mathbb{R}^d$, nếu tại $\\theta^*$ có $\\nabla \\mathcal{R}_{\\text{emp}}(\\theta^*) = 0$ nhưng ma trận Hessian $H(\\theta^*)$ có cả giá trị riêng dương lẫn giá trị riêng âm, kết luận nào sau đây <strong>ĐÚNG</strong>?</p>',
        options: [
          '$\\theta^*$ là cực tiểu toàn cục duy nhất của bài toán.',
          '$\\theta^*$ là điểm yên ngựa, không phải cực tiểu cục bộ cũng không phải cực đại cục bộ.',
          'Hàm rủi ro chắc chắn là hàm lồi ngặt trên toàn miền.',
          'Hạ gradient luôn hội tụ về cực tiểu toàn cục bất kể tốc độ học $\\alpha > 0$.'
        ],
        answerIndex: 1,
        solution:
          '<p>Điều kiện đủ cho cực tiểu cục bộ chặt là gradient bằng $0$ và Hessian xác định dương (mọi giá trị riêng dương). Khi Hessian có cả giá trị riêng dương và âm, $\\theta^*$ là điểm yên ngựa.</p>'
      },
      {
        id: 'nf3-q2',
        chapter: 1,
        difficulty: 'hardcore',
        tag: 'Ch.1: Hạ gradient 2 bước hàm bậc 3',
        type: 'numerical',
        prompt:
          '<p>Cho hàm rủi ro $\\mathcal{R}_{\\text{emp}}(\\theta) = \\frac{1}{3}\\theta^3 - 2\\theta^2 + 3\\theta + 4$. Khởi tạo tại $\\theta^{[0]} = 4$ với tốc độ học $\\alpha = 0.2$.</p><p>Tính giá trị $\\theta^{[2]}$ sau <strong>2 bước</strong> cập nhật Hạ gradient.</p>',
        answer: 3.208,
        answerDisplay: '3.208',
        tolerance: 0.002,
        hint: 'Làm tròn 3 chữ số thập phân.',
        solution:
          '<p>Đạo hàm bậc nhất là $\\theta^2 - 4\\theta + 3$. Bước 1 tại $\\theta^{[0]} = 4$: đạo hàm bằng $16 - 16 + 3 = 3$, nên $\\theta^{[1]} = 4 - 0.2(3) = 3.4$. Bước 2 tại $\\theta^{[1]} = 3.4$: đạo hàm bằng $11.56 - 13.6 + 3 = 0.96$, nên $\\theta^{[2]} = 3.4 - 0.2(0.96) = 3.4 - 0.192 = \\mathbf{3.208}$.</p>'
      },
      {
        id: 'nf3-q3',
        chapter: 1,
        difficulty: 'hardcore',
        tag: 'Ch.1: Tham số trong mô hình RBF Gauss',
        type: 'numerical',
        prompt:
          '<p>Xét mạng <strong>hàm cơ sở xuyên tâm (RBF) Gauss</strong> trên không gian $p = 3$ chiều sử dụng $k = 5$ tâm (mỗi tâm là một vector $c_i \\in \\mathbb{R}^3$, đi kèm trọng số vô hướng $a_i$, không tính hệ số chặn ngoài và coi băng thông $\\beta$ là siêu tham số cố định).</p><p>Hỏi mô hình cần học tổng cộng bao nhiêu <strong>tham số</strong> từ dữ liệu?</p>',
        answer: 20,
        answerDisplay: '20',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Mỗi hàm cơ sở có $1$ trọng số $a_i$ và $p = 3$ tọa độ tâm $c_i$, tức $1 + 3 = 4$ tham số. Với $k = 5$ tâm, tổng số tham số cần học là $5 \\times 4 = \\mathbf{20}$ (còn $k$ và $\\beta$ là siêu tham số).</p>'
      },
      {
        id: 'nf3-q4',
        chapter: 2,
        difficulty: 'hardcore',
        tag: 'Ch.2: Nghiệm đóng OLS trên tập dữ liệu đối xứng',
        type: 'numerical',
        prompt:
          '<p>Cho $5$ điểm huấn luyện $(x, y)$: $(-2, 1)$, $(-1, 3)$, $(0, 4)$, $(1, 5)$ và $(2, 12)$. Khớp mô hình <strong>Hồi quy tuyến tính đơn biến OLS</strong>.</p><p>Tính hệ số góc $\\hat{\\theta}_1$ của đường hồi quy tối ưu.</p>',
        answer: 2.4,
        answerDisplay: '2.4',
        tolerance: 0.01,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Ta có $\\bar{x} = 0$, $\\bar{y} = 5$. Tổng bình phương độ lệch $x$: $4 + 1 + 0 + 1 + 4 = 10$. Tử số: $(-2)(-4) + (-1)(-2) + 0 + (1)(0) + (2)(7) = 8 + 2 + 0 + 0 + 14 = 24$. Suy ra $\\hat{\\theta}_1 = 24 / 10 = \\mathbf{2.4}$.</p>'
      },
      {
        id: 'nf3-q5',
        chapter: 2,
        difficulty: 'hardcore',
        tag: 'Ch.2: Bẫy lý thuyết (OLS, L1 và Đa cộng tuyến)',
        type: 'mcq',
        prompt:
          '<p>Trong một tập dữ liệu hồi quy tuyến tính có hệ số tự do $\\theta_0$, đặc trưng $x_3$ luôn thỏa mãn $x_3 = 2x_1 - x_2$ trên mọi mẫu huấn luyện. Phát biểu nào sau đây <strong>ĐÚNG</strong> theo slide Chương 2?</p>',
        options: [
          'Ma trận $X^\\top X$ bị suy biến (không khả nghịch) nên phương trình chuẩn OLS không có nghiệm duy nhất.',
          'Nghiệm đóng OLS vẫn duy nhất miễn là số mẫu $n > 10$.',
          'Chuyển sang hồi quy đa thức bậc 2 sẽ tự động làm $X^\\top X$ khả nghịch.',
          'Mất mát L1 luôn có nghiệm đóng ma trận giống hệt OLS.'
        ],
        answerIndex: 0,
        solution:
          '<p>Vì cột $x_3$ là tổ hợp tuyến tính của $x_1, x_2$, ma trận thiết kế $X$ không đủ hạng cột nên $X^\\top X$ suy biến và OLS không có nghiệm duy nhất.</p>'
      },
      {
        id: 'nf3-q6',
        chapter: 2,
        difficulty: 'hardcore',
        tag: 'Ch.2: So sánh độ nhạy ngoại lai giữa L2 và L1',
        type: 'numerical',
        prompt:
          '<p>Cho tập $5$ giá trị mục tiêu $y = (1, 2, 3, 4, 25)$. Xét hai mô hình hằng số tối ưu: $c_{L2}$ tối ưu theo <strong>mất mát $L_2$</strong> và $c_{L1}$ tối ưu theo <strong>mất mát $L_1$</strong>.</p><p>Tính hiệu $c_{L2} - c_{L1}$.</p>',
        answer: 4,
        answerDisplay: '4',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>Mất mát $L_2$ tối ưu tại trung bình mẫu: $c_{L2} = (1 + 2 + 3 + 4 + 25)/5 = 7$. Mất mát $L_1$ tối ưu tại trung vị mẫu: $c_{L1} = 3$. Hiệu $c_{L2} - c_{L1} = 7 - 3 = \\mathbf{4}$.</p>'
      },
      {
        id: 'nf3-q7',
        chapter: 3,
        difficulty: 'hardcore',
        tag: 'Ch.3: Tổng số tham số độc lập toàn mô hình LDA',
        type: 'numerical',
        prompt:
          '<p>Một mô hình <strong>LDA</strong> phân loại $g = 5$ lớp trên không gian $p = 4$ chiều. Tính <strong>tổng toàn bộ tham số độc lập</strong> cần ước lượng của cả mô hình (gồm tiên nghiệm, kỳ vọng các lớp và ma trận hiệp phương sai dùng chung).</p>',
        answer: 34,
        answerDisplay: '34',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Tiên nghiệm: $g - 1 = 4$. Kỳ vọng: $g \\cdot p = 20$. Một ma trận hiệp phương sai đối xứng $4 \\times 4$ dùng chung: $4 \\times 5 / 2 = 10$. Tổng cộng $4 + 20 + 10 = \\mathbf{34}$ tham số.</p>'
      },
      {
        id: 'nf3-q8',
        chapter: 3,
        difficulty: 'hardcore',
        tag: 'Ch.3: Ước lượng phương sai chung Pooled trong LDA',
        type: 'numerical',
        prompt:
          '<p>Trong mô hình <strong>LDA 1 chiều</strong> với $g = 2$ lớp: lớp $1$ có $n_1 = 3$ mẫu $\\{2, 4, 6\\}$ và lớp $2$ có $n_2 = 3$ mẫu $\\{10, 11, 12\\}$.</p><p>Tính ước lượng phương sai dùng chung không chệch $\\hat{\\sigma}^2$ của LDA trên $6$ mẫu này.</p>',
        answer: 2.5,
        answerDisplay: '2.5',
        tolerance: 0.01,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Kỳ vọng từng lớp: $\\hat{\\mu}_1 = 4$ (tổng bình phương độ lệch $= 4 + 0 + 4 = 8$); $\\hat{\\mu}_2 = 11$ (tổng bình phương độ lệch $= 1 + 0 + 1 = 2$). Mẫu số không chệch của hiệp phương sai chung LDA là $n - g = 6 - 2 = 4$. Suy ra $\\hat{\\sigma}^2 = (8 + 2) / 4 = \\mathbf{2.5}$.</p>'
      },
      {
        id: 'nf3-q9',
        chapter: 3,
        difficulty: 'hardcore',
        tag: 'Ch.3: Bẫy lý thuyết (Tách tuyến tính hoàn toàn Logistic)',
        type: 'mcq',
        prompt:
          '<p>Khi dữ liệu huấn luyện hai lớp <strong>tách tuyến tính hoàn toàn</strong> (tồn tại siêu phẳng phân chia đúng $100\\%$ mẫu huấn luyện), điều gì xảy ra với quá trình cực tiểu hóa tổng Log-loss của <strong>Hồi quy Logistic</strong> không điều chuẩn?</p>',
        options: [
          'Vector tham số hội tụ nhanh về vector $0$.',
          'Ranh giới quyết định chuyển thành đường cong bậc hai giống QDA.',
          'Chuẩn vector tham số $\\|\\hat{\\theta}\\|$ tiến ra vô cùng và nghiệm hữu hạn không tồn tại.',
          'Hàm Log-loss trở thành hàm không lồi với vô số cực đại cục bộ.'
        ],
        answerIndex: 2,
        solution:
          '<p>Với dữ liệu tách tuyến tính hoàn toàn, nhân vector tham số $\\theta$ với hằng số $c \\to +\\infty$ đẩy xác suất tiến sát $0$ và $1$, làm Log-loss tiến dần về $0$ mà không bao giờ đạt cực tiểu hữu hạn.</p>'
      },
      {
        id: 'nf3-q10',
        chapter: 4,
        difficulty: 'hardcore',
        tag: 'Ch.4: Ngưỡng phân loại tối ưu theo ma trận chi phí',
        type: 'numerical',
        prompt:
          '<p>Trong một bài toán phân loại nhị phân có <strong>chi phí bất đối xứng</strong>: dự đoán đúng có chi phí bằng $0$; báo động giả ($FP$) tốn $100$ EUR; bỏ sót ca Dương tính ($FN$) tốn $400$ EUR. Tại một quan sát $x$ có xác suất hậu nghiệm thuộc lớp Dương bằng $\\hat{\\pi}(x)$.</p><p>Tính <strong>ngưỡng xác suất tối ưu $t^*$</strong> (theo nguyên tắc tối thiểu hóa chi phí kỳ vọng) để bắt đầu dự đoán nhãn Dương tính.</p>',
        answer: 0.2,
        answerDisplay: '0.2',
        tolerance: 0.001,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Chi phí kỳ vọng nếu đoán Dương: $C_{FP}(1 - \\pi) = 100(1 - \\pi)$. Chi phí kỳ vọng nếu đoán Âm: $C_{FN} \\pi = 400\\pi$. Đoán Dương tối ưu khi $100(1 - \\pi) \\le 400\\pi \\iff \\pi \\ge \\frac{100}{100 + 400} = \\mathbf{0.2}$.</p>'
      },
      {
        id: 'nf3-q11',
        chapter: 4,
        difficulty: 'hardcore',
        tag: 'Ch.4: Hand & Till Multi-class AUC (3 lớp đầy đủ)',
        type: 'numerical',
        prompt:
          '<p>Xét bài toán phân loại $3$ lớp. Biết $6$ giá trị AUC từng cặp có thứ tự $\\text{AUC}(k \\mid \\ell)$ lần lượt là: $\\text{AUC}(1\\mid 2) = 0.80$, $\\text{AUC}(2\\mid 1) = 0.70$, $\\text{AUC}(1\\mid 3) = 0.90$, $\\text{AUC}(3\\mid 1) = 0.85$, $\\text{AUC}(2\\mid 3) = 0.65$, $\\text{AUC}(3\\mid 2) = 0.60$.</p><p>Tính <strong>Multi-class AUC theo công thức Hand và Till (2001)</strong>.</p>',
        answer: 0.75,
        answerDisplay: '0.75',
        tolerance: 0.001,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Với $g = 3$ có $g(g - 1) = 6$ cặp có thứ tự. Trung bình cộng của $6$ giá trị: $(0.80 + 0.70 + 0.90 + 0.85 + 0.65 + 0.60) / 6 = 4.50 / 6 = \\mathbf{0.75}$.</p>'
      },
      {
        id: 'nf3-q12',
        chapter: 4,
        difficulty: 'hardcore',
        tag: 'Ch.4: Bẫy lý thuyết (Cross-Validation & Rò rỉ dữ liệu)',
        type: 'mcq',
        prompt:
          '<p>Khi đánh giá mô hình bằng <strong>$K$-fold Cross-Validation</strong> có bước chuẩn hóa đặc trưng và chọn lọc đặc trưng, thao tác nào sau đây gây ra <strong>rò rỉ dữ liệu (data leakage)</strong> làm ước lượng sai số bị lạc quan giả tạo?</p>',
        options: [
          'Tính trung bình và độ lệch chuẩn riêng trên từng tập train của mỗi fold rồi áp dụng vào tập validation tương ứng.',
          'Chuẩn hóa thang đo và chọn đặc trưng trên toàn bộ tập dữ liệu trước khi chia thành $K$ fold.',
          'Dùng Stratified $K$-fold để giữ tỷ lệ lớp đồng đều trên dữ liệu mất cân bằng.',
          'Dùng Nested Cross-Validation khi cần đồng thời tinh chỉnh siêu tham số và ước lượng sai số khái quát hóa.'
        ],
        answerIndex: 1,
        solution:
          '<p>Mọi bước tiền xử lý học tham số từ dữ liệu (như trung bình, phương sai, chọn đặc trưng) nếu chạy trên toàn bộ tập trước khi chia fold sẽ làm thông tin từ tập validation lọt vào tập train.</p>'
      },
      {
        id: 'nf3-q13',
        chapter: 4,
        difficulty: 'hardcore',
        tag: 'Ch.4: Tính Log-loss nhị phân chính xác',
        type: 'numerical',
        prompt:
          '<p>Trên $2$ mẫu kiểm thử nhị phân: mẫu 1 có nhãn $y^{(1)} = 1$ được dự đoán xác suất $\\hat{\\pi}^{(1)} = e^{-1}$; mẫu 2 có nhãn $y^{(2)} = 0$ được dự đoán xác suất $\\hat{\\pi}^{(2)} = 1 - e^{-3}$.</p><p>Tính <strong>Log-loss trung bình (logarit tự nhiên)</strong> trên $2$ mẫu này.</p>',
        answer: 2,
        answerDisplay: '2',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<p>Mẫu 1 ($y = 1$): $-\\ln(e^{-1}) = 1$. Mẫu 2 ($y = 0$): $-\\ln(1 - (1 - e^{-3})) = -\\ln(e^{-3}) = 3$. Trung bình trên $2$ mẫu: $(1 + 3)/2 = \\mathbf{2}$.</p>'
      },
      {
        id: 'nf3-q14',
        chapter: 5,
        difficulty: 'hardcore',
        tag: 'Ch.5: Khoảng cách Minkowski bậc 3',
        type: 'numerical',
        prompt:
          '<p>Cho hai vector đặc trưng $x = (1, -2, 3)^\\top$ và $\\tilde{x} = (4, 1, 0)^\\top$. Tính <strong>khoảng cách Minkowski với $q = 3$</strong> giữa hai vector này (biết $\\sqrt[3]{3} \\approx 1.4422$).</p>',
        answer: 4.3267,
        answerDisplay: '4.3267',
        tolerance: 0.005,
        hint: 'Làm tròn 4 chữ số thập phân.',
        solution:
          '<p>Hiệu trị tuyệt đối từng tọa độ là $(3, 3, 3)$. Tổng lập phương bằng $27 + 27 + 27 = 81$. Căn bậc $3$: $\\sqrt[3]{81} = 3\\sqrt[3]{3} \\approx \\mathbf{4.3267}$.</p>'
      },
      {
        id: 'nf3-q15',
        chapter: 5,
        difficulty: 'hardcore',
        tag: 'Ch.5: Bẫy lý thuyết (Lời nguyền số chiều & Chuẩn hóa k-NN)',
        type: 'mcq',
        prompt:
          '<p>Phát biểu nào sau đây là <strong>SAI</strong> về thuật toán <strong>$k$-NN</strong> theo nội dung slide Chương 5?</p>',
        options: [
          'Tăng $k$ quá lớn làm mô hình trơn hơn, giảm phương sai nhưng tăng độ chệch (dễ thiếu khớp).',
          'Trong không gian số chiều $p$ rất lớn, khoảng cách giữa các điểm có xu hướng gần bằng nhau làm khái niệm láng giềng gần nhất kém ý nghĩa.',
          'Với khoảng cách Gower, đặc trưng số đã tự động được chia cho khoảng biến thiên (range) nên không bị chi phối bởi đơn vị đo.',
          'Nếu giữ nguyên dữ liệu gốc chưa chuẩn hóa và dùng khoảng cách Euclid, đặc trưng có khoảng giá trị nhỏ hơn sẽ chi phối mạnh hơn khoảng cách giữa các điểm.'
        ],
        answerIndex: 3,
        solution:
          '<p>Khi chưa chuẩn hóa trong khoảng cách Euclid, đặc trưng có miền giá trị (thang đo) LỚN hơn mới là đặc trưng chi phối áp đảo khoảng cách, không phải đặc trưng có miền giá trị nhỏ hơn.</p>'
      },
      {
        id: 'nf3-q16',
        chapter: 6,
        difficulty: 'hardcore',
        tag: 'Ch.6: Số phép chia biến phân loại (Vét cạn vs Lối tắt)',
        type: 'numerical',
        prompt:
          '<p>Tại một nút của cây hồi quy <strong>CART</strong> (mất mát $L_2$), xét một biến phân loại có $m = 6$ mức giá trị. Nếu áp dụng <strong>lối tắt sắp xếp theo trung bình nhãn mục tiêu</strong> thay vì duyệt vét cạn mọi phân hoạch nhị phân, số phép chia cần kiểm tra giảm đi bao nhiêu phép chia?</p>',
        answer: 26,
        answerDisplay: '26',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Duyệt vét cạn cần $2^{m - 1} - 1 = 2^5 - 1 = 31$ phép chia. Lối tắt sắp xếp chỉ cần kiểm tra $m - 1 = 5$ điểm cắt. Số phép chia giảm được là $31 - 5 = \\mathbf{26}$.</p>'
      },
      {
        id: 'nf3-q17',
        chapter: 6,
        difficulty: 'hardcore',
        tag: 'Ch.6: Độ vẩn đục Gini đa lớp (3 lớp)',
        type: 'numerical',
        prompt:
          '<p>Một nút trong cây phân loại CART $3$ lớp gồm $10$ mẫu phân bổ theo $3$ lớp là $(5, 3, 2)$.</p><p>Tính <strong>độ vẩn đục Gini</strong> tại nút này.</p>',
        answer: 0.62,
        answerDisplay: '0.62',
        tolerance: 0.001,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Tỷ lệ các lớp là $(0.5, 0.3, 0.2)$. Độ vẩn đục Gini đa lớp: $I_G = 1 - (0.5^2 + 0.3^2 + 0.2^2) = 1 - (0.25 + 0.09 + 0.04) = \\mathbf{0.62}$.</p>'
      },
      {
        id: 'nf3-q18',
        chapter: 6,
        difficulty: 'hardcore',
        tag: 'Ch.6: Bẫy lý thuyết (Tiêu chí chia CART: MCE vs Gini/Entropy)',
        type: 'mcq',
        prompt:
          '<p>Vì sao khi tìm phép chia tốt nhất trong quá trình xây dựng cây phân loại <strong>CART</strong>, người ta ưu tiên dùng <strong>Gini hoặc Entropy</strong> thay vì <strong>Tỷ lệ phân loại sai (MCE)</strong>?</p>',
        options: [
          'Vì MCE không nhận giá trị $0$ tại nút thuần khiết.',
          'Vì Gini và Entropy cho phép chia đa nhánh còn MCE chỉ chia nhị phân.',
          'Vì MCE chỉ phụ thuộc vào xác suất lớp đa số nên kém nhạy với thay đổi phân bố xác suất ở các lớp và có thể cho độ giảm bằng $0$ ngay cả khi phép chia tách được một nút con thuần khiết hơn.',
          'Vì MCE chỉ áp dụng được cho bài toán hồi quy biến liên tục.'
        ],
        answerIndex: 2,
        solution:
          '<p>Hàm MCE là tuyến tính từng khúc theo $p$, nên một phép chia cải thiện rõ rệt độ thuần khiết của nút con vẫn có thể cho $\\Delta \\text{MCE} = 0$, trong khi Gini và Entropy lồi chặt nên luôn ưu tiên phép chia thuần khiết hơn.</p>'
      },
      {
        id: 'nf3-q19',
        chapter: 7,
        difficulty: 'hardcore',
        tag: 'Ch.7: Giới hạn phương sai Random Forest và giảm tương quan',
        type: 'numerical',
        prompt:
          '<p>Một mô hình Bagging gồm $M = 100$ cây có phương sai mỗi cây $\\sigma^2 = 16$ và tương quan cặp $\\rho = 0.5$. Khi chuyển sang <strong>Random Forest</strong> bằng cách giảm siêu tham số <code>mtry</code>, phương sai từng cây giữ nguyên xấp xỉ $\\sigma^2 = 16$ nhưng tương quan cặp giảm xuống còn $\\rho = 0.2$ (vẫn dùng $M = 100$ cây).</p><p>Tính phần phương sai của cả tổ hợp <strong>giảm được</strong> khi chuyển từ Bagging sang Random Forest.</p>',
        answer: 4.752,
        answerDisplay: '4.752',
        tolerance: 0.005,
        hint: 'Làm tròn 3 chữ số thập phân.',
        solution:
          '<p>Với Bagging: $\\text{Var}_1 = 0.5(16) + \\frac{0.5}{100}(16) = 8.08$. Với Random Forest: $\\text{Var}_2 = 0.2(16) + \\frac{0.8}{100}(16) = 3.328$. Phần giảm được là $8.08 - 3.328 = \\mathbf{4.752}$.</p>'
      },
      {
        id: 'nf3-q20',
        chapter: 7,
        difficulty: 'hardcore',
        tag: 'Ch.7: Giá trị mtry mặc định cho Phân loại so với Hồi quy',
        type: 'numerical',
        prompt:
          '<p>Một tập dữ liệu có $p = 36$ đặc trưng đầu vào. Theo quy tắc mặc định trong slide Chương 7 cho Random Forest, gọi $m_{\\text{reg}}$ là giá trị <code>mtry</code> mặc định cho bài toán hồi quy và $m_{\\text{clf}}$ là giá trị <code>mtry</code> mặc định cho bài toán phân loại.</p><p>Tính hiệu $m_{\\text{reg}} - m_{\\text{clf}}$.</p>',
        answer: 6,
        answerDisplay: '6',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Mặc định theo slide Ch.7: hồi quy dùng $\\lfloor p / 3 \\rfloor = 36 / 3 = 12$; phân loại dùng $\\lfloor \\sqrt{p} \\rfloor = \\sqrt{36} = 6$. Hiệu $12 - 6 = \\mathbf{6}$.</p>'
      },
      {
        id: 'nf3-q21',
        chapter: 7,
        difficulty: 'hardcore',
        tag: 'Ch.7: Bẫy lý thuyết (PFI so với Impurity FI - Strobl 2007)',
        type: 'mcq',
        prompt:
          '<p>Theo phân tích trong slide Chương 7 về đo độ quan trọng đặc trưng trong <strong>Random Forest</strong>, phát biểu nào sau đây <strong>ĐÚNG</strong>?</p>',
        options: [
          'Độ quan trọng dựa trên mức giảm độ vẩn đục (Impurity FI / MDI) thiên vị mạnh các đặc trưng liên tục hoặc biến phân loại có nhiều mức vì chúng có nhiều điểm cắt ứng viên hơn.',
          'Để tính Permutation Feature Importance (PFI) cho đặc trưng $x_j$, bắt buộc phải huấn luyện lại toàn bộ $M$ cây sau khi loại bỏ cột $x_j$.',
          'Độ quan trọng hoán vị (PFI) luôn nhận giá trị dương chặt đối với mọi đặc trưng kể cả nhiễu ngẫu nhiên.',
          'Sử dụng PFI trên dữ liệu có các đặc trưng tương quan rất mạnh sẽ luôn tách biệt hoàn hảo đóng góp độc lập của từng đặc trưng.'
        ],
        answerIndex: 0,
        solution:
          '<p>Impurity FI (MDI) thiên vị các đặc trưng có nhiều giá trị phân biệt do nhiều điểm cắt ứng viên hơn. PFI chỉ xáo trộn cột trên tập OOB mà không huấn luyện lại rừng, có thể xấp xỉ $0$ hoặc hơi âm với biến nhiễu, và vẫn bị ảnh hưởng bởi đặc trưng tương quan cao.</p>'
      },
      {
        id: 'nf3-q22',
        chapter: 8,
        difficulty: 'hardcore',
        tag: 'Ch.8: Mạng MLP 2 tầng ẩn (Forward pass ReLU)',
        type: 'numerical',
        prompt:
          '<p>Xét mạng <strong>MLP hồi quy</strong> nhận đầu vào $x = (1, -2)^\\top$ đi qua $2$ tầng ẩn đều dùng kích hoạt <strong>ReLU</strong>:</p><ul><li>Tầng ẩn 1 ($2$ nơ-ron): $W^{(1)} = \\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$ (mỗi cột ứng với $1$ nơ-ron), $b^{(1)} = (0, 3)^\\top$.</li><li>Tầng ẩn 2 ($2$ nơ-ron): $W^{(2)} = \\begin{pmatrix} 1 & -2 \\\\ -1 & 1 \\end{pmatrix}$ (mỗi cột ứng với $1$ nơ-ron), $b^{(2)} = (-1, 5)^\\top$.</li><li>Tầng ra tuyến tính (Identity): $u = (3, -2)^\\top$, bias $c = 4$.</li></ul><p>Tính đầu ra $f(x)$ của mạng.</p>',
        answer: 13,
        answerDisplay: '13',
        tolerance: 0.01,
        hint: 'Nhập giá trị số.',
        solution:
          '<ol><li>Tầng ẩn 1: $z^{(1)}_{1,\\text{in}} = 2(1) + (-1)(-2) + 0 = 4 \\implies 4$; $z^{(1)}_{2,\\text{in}} = (-1)(1) + 2(-2) + 3 = -2 \\implies 0$. Vậy $z^{(1)} = (4, 0)^\\top$.</li><li>Tầng ẩn 2: $z^{(2)}_{1,\\text{in}} = 1(4) + (-1)(0) - 1 = 3 \\implies 3$; $z^{(2)}_{2,\\text{in}} = (-2)(4) + 1(0) + 5 = -3 \\implies 0$. Vậy $z^{(2)} = (3, 0)^\\top$.</li><li>Đầu ra: $f(x) = 3(3) - 2(0) + 4 = \\mathbf{13}$.</li></ol>'
      },
      {
        id: 'nf3-q23',
        chapter: 8,
        difficulty: 'hardcore',
        tag: 'Ch.8: Bẫy Dead ReLU trong Lan truyền ngược',
        type: 'numerical',
        prompt:
          '<p>Trong mạng MLP hồi quy dùng mất mát bình phương hệ số $1/2$, đầu vào $x = (3, -2)^\\top$, nhãn $y = 10$, dự đoán hiện tại $f(x) = 4$. Nơ-ron ẩn 2 dùng kích hoạt <strong>ReLU</strong> có tổng đầu vào $z_{2,\\text{in}} = -1.5$, nối ra đầu ra với trọng số $u_2 = 5$, và hiện tại trọng số $W_{12} = 2.5$.</p><p>Tính giá trị mới của trọng số $W_{12}$ sau $1$ bước cập nhật Hạ gradient với tốc độ học $\\alpha = 0.2$.</p>',
        answer: 2.5,
        answerDisplay: '2.5',
        tolerance: 0.001,
        hint: 'Nhập số thập phân.',
        solution:
          '<p>Vì $z_{2,\\text{in}} = -1.5 < 0$ nên đạo hàm ReLU bằng $0$ (hiện tượng Dead ReLU). Do đó $\\frac{\\partial L}{\\partial W_{12}} = 0$, và trọng số không thay đổi sau bước cập nhật: $W_{12}^{[1]} = \\mathbf{2.5}$.</p>'
      },
      {
        id: 'nf3-q24',
        chapter: 8,
        difficulty: 'hardcore',
        tag: 'Ch.8: Tính ngược số nơ-ron tầng ẩn từ tổng tham số',
        type: 'numerical',
        prompt:
          '<p>Một mạng MLP kết nối đầy đủ có $1$ tầng ẩn, nhận $p = 8$ đầu vào và có $g = 3$ nơ-ron đầu ra (mọi nơ-ron tầng ẩn và tầng ra đều có bias). Biết tổng số tham số học được của cả mạng bằng $147$.</p><p>Hỏi tầng ẩn có bao nhiêu nơ-ron?</p>',
        answer: 12,
        answerDisplay: '12',
        tolerance: 0,
        hint: 'Nhập số nguyên.',
        solution:
          '<p>Gọi số nơ-ron tầng ẩn là $m$. Tổng tham số: $(p m + m) + (m g + g) = (8 + 1 + 3)m + 3 = 12m + 3$. Giải $12m + 3 = 147 \\iff 12m = 144 \\implies m = \\mathbf{12}$ nơ-ron.</p>'
      },
      {
        id: 'nf3-q25',
        chapter: 8,
        difficulty: 'hardcore',
        tag: 'Ch.8: Bẫy lý thuyết (Hàm lồi, Xấp xỉ vạn năng & Khởi tạo MLP)',
        type: 'mcq',
        prompt:
          '<p>Phát biểu nào sau đây là <strong>ĐÚNG</strong> về mạng nơ-ron nhân tạo <strong>MLP</strong> theo slide Chương 8?</p>',
        options: [
          'Hàm rủi ro thực nghiệm của MLP có ít nhất $1$ tầng ẩn là hàm lồi ngặt nên Hạ gradient luôn tìm ra cực tiểu toàn cục duy nhất.',
          'Khởi tạo mọi trọng số tầng ẩn bằng cùng một hằng số khác $0$ (ví dụ $0.5$) đã đủ để phá vỡ hoàn toàn tính đối xứng.',
          'Với bài toán hồi quy liên tục có thể nhận giá trị âm, tầng đầu ra của MLP nên dùng hàm kích hoạt Sigmoid.',
          'Định lý xấp xỉ vạn năng đảm bảo mạng $1$ tầng ẩn đủ rộng với kích hoạt phi tuyến không phải đa thức có thể xấp xỉ bất kỳ hàm liên tục nào trên miền compact, nhưng không đảm bảo thuật toán học luôn tìm được nghiệm tối ưu toàn cục.'
        ],
        answerIndex: 3,
        solution:
          '<p>Hàm mất mát của MLP không lồi (nhiều cực tiểu cục bộ và đối xứng hoán vị); khởi tạo bằng cùng một hằng số khác $0$ vẫn không phá vỡ đối xứng; đầu ra hồi quy liên tục phải dùng hàm đồng nhất (Identity), không dùng Sigmoid.</p>'
      }
    ]
  }
];

// ============================================================================
// 16 EXTRA HARDCORE CHAPTER DRILL QUESTIONS (2 per chapter: 1 NUM + 1 MCQ)
// Keyword-only, zero standard formulas in prompts or hints, balanced A/B/C/D.
// ============================================================================
export const HARD_EXTRA_QUESTIONS = [
  // Ch.1
  {
    id: 'hxd-c1-num',
    chapter: 1,
    difficulty: 'hardcore',
    tag: 'Ch.1: Điểm dừng và cực trị qua Hessian',
    sourceLabel: 'Thực chiến Ch.1',
    type: 'numerical',
    prompt:
      '<p>Cho hàm rủi ro thực nghiệm $\\mathcal{R}_{\\text{emp}}(\\theta_1, \\theta_2) = \\theta_1^2 + 3\\theta_2^2 - 4\\theta_1 + 12\\theta_2 + 20$. Tại điểm cực tiểu toàn cục $\\theta^* = (\\theta_1^*, \\theta_2^*)^\\top$, hãy tính giá trị nhỏ nhất của hàm rủi ro $\\mathcal{R}_{\\text{emp}}(\\theta^*)$.</p>',
    answer: 4,
    answerDisplay: '4',
    tolerance: 0.01,
    hint: 'Nhập giá trị số.',
    solution:
      '<p>Giải hệ $\\nabla \\mathcal{R}_{\\text{emp}} = 0$: $2\\theta_1 - 4 = 0 \\implies \\theta_1^* = 2$ và $6\\theta_2 + 12 = 0 \\implies \\theta_2^* = -2$. Hessian là $\\text{diag}(2, 6)$ xác định dương nên đây là cực tiểu toàn cục. Thay vào: $4 + 12 - 8 - 24 + 20 = \\mathbf{4}$.</p>'
  },
  {
    id: 'hxd-c1-mcq',
    chapter: 1,
    difficulty: 'hardcore',
    tag: 'Ch.1: Bẫy lý thuyết (Rủi ro lý thuyết & Đánh đổi Bias-Variance)',
    sourceLabel: 'Thực chiến Ch.1',
    type: 'mcq',
    prompt:
      '<p>Trong khung tối thiểu hóa rủi ro thực nghiệm (ERM), vì sao việc chọn không gian giả thuyết $\\mathcal{H}$ quá giàu (quá phức tạp) để đưa rủi ro thực nghiệm về $0$ lại thường làm tăng rủi ro lý thuyết $\\mathcal{R}(f)$?</p>',
    options: [
      'Vì mô hình khớp cả nhiễu ngẫu nhiên của tập huấn luyện hữu hạn, làm phương sai ước lượng tăng mạnh dẫn tới quá khớp trên dữ liệu mới.',
      'Vì rủi ro thực nghiệm không bao giờ nhỏ hơn rủi ro lý thuyết.',
      'Vì khi tăng độ phức tạp của $\\mathcal{H}$, sai số ước lượng giảm về $0$ còn sai số xấp xỉ tăng vô hạn.',
      'Vì hàm mất mát tự động đổi từ $L_2$ sang $L_1$ khi số tham số vượt quá số mẫu.'
    ],
    answerIndex: 0,
    solution:
      '<p>Không gian giả thuyết quá phức tạp làm giảm sai số xấp xỉ (bias) nhưng tăng vọt sai số ước lượng (variance) trên tập hữu hạn, khiến mô hình học thuộc nhiễu và kém khái quát hóa.</p>'
  },

  // Ch.2
  {
    id: 'hxd-c2-num',
    chapter: 2,
    difficulty: 'hardcore',
    tag: 'Ch.2: Nghiệm đóng OLS hồi quy không hệ số chặn',
    sourceLabel: 'Thực chiến Ch.2',
    type: 'numerical',
    prompt:
      '<p>Cho $3$ điểm $(x, y)$: $(1, 2)$, $(2, 5)$ và $(3, 7)$. Khớp mô hình hồi quy tuyến tính <strong>đi qua gốc tọa độ</strong> (không có hệ số tự do $\\theta_0$) theo phương pháp bình phương tối thiểu (OLS).</p><p>Tính hệ số góc tối ưu $\\hat{\\theta}_1$.</p>',
    answer: 2.3571,
    answerDisplay: '2.3571',
    tolerance: 0.001,
    hint: 'Làm tròn 4 chữ số thập phân.',
    solution:
      '<p>Với $f(x) = \\theta_1 x$, nghiệm đóng OLS là $\\hat{\\theta}_1 = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{1(2) + 2(5) + 3(7)}{1^2 + 2^2 + 3^2} = \\frac{33}{14} \\approx \\mathbf{2.3571}$.</p>'
  },
  {
    id: 'hxd-c2-mcq',
    chapter: 2,
    difficulty: 'hardcore',
    tag: 'Ch.2: Bẫy lý thuyết (Biến đổi biến trong Hồi quy đa thức)',
    sourceLabel: 'Thực chiến Ch.2',
    type: 'mcq',
    prompt:
      '<p>Khi so sánh hồi quy tuyến tính OLS (mất mát $L_2$) và hồi quy LAD (mất mát $L_1$) theo slide Chương 2, cặp tính chất nào sau đây là <strong>ĐÚNG</strong>?</p>',
    options: [
      'Cả hai đều có nghiệm đóng ma trận duy nhất nhưng LAD nhanh hơn OLS.',
      'OLS khả vi khắp nơi và có nghiệm đóng khi $X^\\top X$ khả nghịch; LAD vẫn là bài toán lồi nhưng không khả vi tại phần dư bằng $0$, không có nghiệm đóng và bền vững hơn trước ngoại lai.',
      'LAD không phải bài toán tối ưu lồi nên dễ mắc kẹt ở cực tiểu cục bộ.',
      'OLS bền vững hơn LAD khi tập huấn luyện có điểm ngoại lai ở giá trị nhãn $y$.'
    ],
    answerIndex: 1,
    solution:
      '<p>Hàm mất mát $L_1$ là hàm lồi, bền vững ngoại lai nhưng không khả vi tại $0$ và không có nghiệm đóng; mất mát $L_2$ khả vi, có nghiệm đóng OLS nhưng bình phương phần dư nên rất nhạy với ngoại lai.</p>'
  },

  // Ch.3
  {
    id: 'hxd-c3-num',
    chapter: 3,
    difficulty: 'hardcore',
    tag: 'Ch.3: Tỷ số Odds thay đổi theo đặc trưng Logistic',
    sourceLabel: 'Thực chiến Ch.3',
    type: 'numerical',
    prompt:
      '<p>Trong một mô hình <strong>Hồi quy Logistic</strong>, biết tại $x_1 = 2$ mô hình cho xác suất lớp Dương bằng $0.25$ và trọng số của đặc trưng $x_1$ là $\\theta_1 = \\ln 3$ (các đặc trưng khác giữ nguyên).</p><p>Tính xác suất dự đoán lớp Dương khi tăng $x_1$ thêm $1$ đơn vị lên $x_1 = 3$.</p>',
    answer: 0.5,
    answerDisplay: '0.5',
    tolerance: 0.001,
    hint: 'Nhập số thập phân.',
    solution:
      '<p>Tại $x_1 = 2$, $\\text{Odds} = \\frac{0.25}{1 - 0.25} = \\frac{1}{3}$. Khi tăng $x_1$ thêm $1$ đơn vị, $\\text{Odds}$ nhân với $e^{\\theta_1} = e^{\\ln 3} = 3$, trở thành $\\frac{1}{3} \\times 3 = 1$. Suy ra xác suất mới là $\\frac{1}{1 + 1} = \\mathbf{0.5}$.</p>'
  },
  {
    id: 'hxd-c3-mcq',
    chapter: 3,
    difficulty: 'hardcore',
    tag: 'Ch.3: Bẫy lý thuyết (Naive Bayes độc lập có điều kiện)',
    sourceLabel: 'Thực chiến Ch.3',
    type: 'mcq',
    prompt:
      '<p>Giả định cốt lõi của bộ phân loại <strong>Naive Bayes</strong> phát biểu chính xác điều gì?</p>',
    options: [
      'Các đặc trưng $X_1, \\dots, X_p$ độc lập tuyệt đối với nhau không cần điều kiện lớp $y$.',
      'Mọi đặc trưng bắt buộc tuân theo phân phối chuẩn với cùng ma trận hiệp phương sai.',
      'Các đặc trưng $X_1, \\dots, X_p$ độc lập có điều kiện với nhau khi đã biết nhãn lớp $y$.',
      'Các xác suất tiên nghiệm $\\pi_k$ của mọi lớp phải bằng nhau tuyệt đối.'
    ],
    answerIndex: 2,
    solution:
      '<p>Naive Bayes giả định độc lập có điều kiện theo lớp: $p(x_1, \\dots, x_p \\mid y = k) = \\prod_{j=1}^p p(x_j \\mid y = k)$, không đòi hỏi độc lập biên vô điều kiện.</p>'
  },

  // Ch.4
  {
    id: 'hxd-c4-num',
    chapter: 4,
    difficulty: 'hardcore',
    tag: 'Ch.4: So sánh đường cong ROC và PR khi mất cân bằng tăng',
    sourceLabel: 'Thực chiến Ch.4',
    type: 'numerical',
    prompt:
      '<p>Một mô hình kiểm thử trên tập A ($100$ Dương, $100$ Âm) đạt $\\text{TPR} = 0.80$ và $\\text{FPR} = 0.10$. Khi đem đúng mô hình đó chạy trên tập B mất cân bằng hơn ($100$ Dương, $900$ Âm) với TPR và FPR giữ nguyên không đổi.</p><p>Tính <strong>Precision (PPV)</strong> của mô hình trên tập B.</p>',
    answer: 0.4706,
    answerDisplay: '0.4706',
    tolerance: 0.001,
    hint: 'Làm tròn 4 chữ số thập phân.',
    solution:
      '<p>Trên tập B: $TP = 0.80 \\times 100 = 80$, $FP = 0.10 \\times 900 = 90$. Suy ra $\\text{PPV} = \\frac{80}{80 + 90} = \\frac{80}{170} \\approx \\mathbf{0.4706}$ (trong khi trên tập A là $80/90 \\approx 0.8889$, minh họa việc PPV phụ thuộc mạnh tỷ lệ lớp còn ROC thì bất biến).</p>'
  },
  {
    id: 'hxd-c4-mcq',
    chapter: 4,
    difficulty: 'hardcore',
    tag: 'Ch.4: Bẫy lý thuyết (Brier Score vs Log-loss)',
    sourceLabel: 'Thực chiến Ch.4',
    type: 'mcq',
    prompt:
      '<p>Khi đánh giá bộ phân loại xác suất trên một mẫu có nhãn thực $y = 1$ nhưng mô hình dự đoán sai hoàn toàn với xác suất $\\hat{\\pi}(x) = 0$, sự khác biệt giữa <strong>Brier Score</strong> và <strong>Log-loss</strong> là gì?</p>',
    options: [
      'Cả hai thước đo đều phạt hữu hạn bằng $1$.',
      'Brier Score tiến ra $+\\infty$ còn Log-loss bằng $1$.',
      'Cả hai thước đo đều không áp dụng được cho bộ phân loại xác suất.',
      'Brier Score chỉ phạt hữu hạn (bằng $1$ cho nhị phân), còn Log-loss phạt vô hạn ($+\\infty$) đối với dự đoán tự tin sai tuyệt đối.'
    ],
    answerIndex: 3,
    solution:
      '<p>Với $y = 1, \\hat{\\pi} = 0$, Brier nhị phân cho $(0 - 1)^2 = 1$, còn Log-loss cho $-\\ln(0) = +\\infty$.</p>'
  },

  // Ch.5
  {
    id: 'hxd-c5-num',
    chapter: 5,
    difficulty: 'hardcore',
    tag: 'Ch.5: Khoảng cách Gower với 2 biến nhị phân đối xứng & bất đối xứng',
    sourceLabel: 'Thực chiến Ch.5',
    type: 'numerical',
    prompt:
      '<p>Xét $2$ quan sát mô tả bởi $3$ đặc trưng: $X_1$ là biến <strong>nhị phân đối xứng</strong> (Giới tính: $0$ = Nam, $1$ = Nữ), $X_2$ là biến <strong>nhị phân bất đối xứng</strong> ($1$ = mắc bệnh hiếm, $0$ = không), và $X_3$ là biến số có khoảng biến thiên trên toàn bảng bằng $50$. Biết $x^{(1)} = (0, 0, 20)$ và $x^{(2)} = (0, 0, 35)$.</p><p>Tính <strong>khoảng cách Gower</strong> giữa $x^{(1)}$ và $x^{(2)}$.</p>',
    answer: 0.15,
    answerDisplay: '0.15',
    tolerance: 0.001,
    hint: 'Nhập số thập phân.',
    solution:
      '<p>Cột 1 là nhị phân ĐỐI XỨNG nên cặp $(0, 0)$ vẫn hợp lệ ($\\delta_1 = 1, d_1 = 0$). Cột 2 là nhị phân BẤT ĐỐI XỨNG và cùng bằng $0$ nên bị bỏ qua ($\\delta_2 = 0$). Cột 3 có $\\delta_3 = 1, d_3 = |20 - 35|/50 = 0.3$. Suy ra $d_{\\text{gower}} = \\frac{0 + 0.3}{1 + 0 + 1} = \\mathbf{0.15}$.</p>'
  },
  {
    id: 'hxd-c5-mcq',
    chapter: 5,
    difficulty: 'hardcore',
    tag: 'Ch.5: Bẫy lý thuyết (Đặc tính tính toán của k-NN)',
    sourceLabel: 'Thực chiến Ch.5',
    type: 'mcq',
    prompt:
      '<p>Trong ứng dụng thực tế với tập huấn luyện kích thước $n$ rất lớn, nhược điểm nổi bật nhất của mô hình <strong>học lười (lazy learner) $k$-NN</strong> là gì?</p>',
    options: [
      'Chi phí lưu trữ lớn và thời gian dự đoán chậm vì phải tính khoảng cách tới toàn bộ tập huấn luyện cho mỗi điểm truy vấn mới.',
      'Thời gian huấn luyện cực kỳ lâu do phải chạy hàng nghìn vòng lặp Hạ gradient.',
      'Không thể áp dụng cho bài toán hồi quy biến liên tục.',
      'Ranh giới quyết định của $k$-NN luôn là một siêu phẳng tuyến tính.'
    ],
    answerIndex: 0,
    solution:
      '<p>$k$-NN gần như không tốn thời gian huấn luyện (chỉ lưu tập dữ liệu), nhưng phải lưu toàn bộ $n$ mẫu và tính khoảng cách khi suy luận nên dự đoán chậm khi $n$ lớn.</p>'
  },

  // Ch.6
  {
    id: 'hxd-c6-num',
    chapter: 6,
    difficulty: 'hardcore',
    tag: 'Ch.6: Độ vẩn đục Gini cực đại cho bài toán đa lớp',
    sourceLabel: 'Thực chiến Ch.6',
    type: 'numerical',
    prompt:
      '<p>Trong một bài toán phân loại $g = 5$ lớp, tính giá trị <strong>cực đại</strong> có thể đạt được của <strong>độ vẩn đục Gini</strong> tại một nút của cây quyết định CART.</p>',
    answer: 0.8,
    answerDisplay: '0.8',
    tolerance: 0.001,
    hint: 'Nhập số thập phân.',
    solution:
      '<p>Gini đạt cực đại khi $g$ lớp phân bố đều nhau ($p_k = 1/g$): $I_{G,\\max} = 1 - \\sum_{k=1}^g (1/g)^2 = 1 - 1/g = 1 - 1/5 = \\mathbf{0.8}$.</p>'
  },
  {
    id: 'hxd-c6-mcq',
    chapter: 6,
    difficulty: 'hardcore',
    tag: 'Ch.6: Bẫy lý thuyết (Bất biến đơn điệu & Phép chia CART)',
    sourceLabel: 'Thực chiến Ch.6',
    type: 'mcq',
    prompt:
      '<p>Nếu ta áp dụng một phép biến đổi <strong>tăng ngặt đơn điệu</strong> (ví dụ $x_j \\mapsto \\ln(x_j)$ với $x_j > 0$) lên một đặc trưng số $x_j$, cấu trúc cây quyết định <strong>CART</strong> thay đổi như thế nào?</p>',
    options: [
      'Thứ tự các phép chia thay đổi hoàn toàn nên bắt buộc phải chuẩn hóa z-score trước khi chạy CART.',
      'Cấu trúc chia cây và dự đoán trên tập huấn luyện giữ nguyên không đổi vì CART chỉ phụ thuộc vào thứ tự xếp hạng của các giá trị đặc trưng.',
      'Số lượng nút lá của cây luôn giảm đi một nửa.',
      'Cây CART sẽ mất khả năng phân loại và chỉ chạy được chế độ hồi quy.'
    ],
    answerIndex: 1,
    solution:
      '<p>Phép chia trục song song $x_j \\le t$ chỉ dựa vào thứ tự sắp xếp của $x_j$, nên bất kỳ phép biến đổi tăng ngặt nào cũng bảo toàn thứ tự và cho cùng tập phân hoạch nút.</p>'
  },

  // Ch.7
  {
    id: 'hxd-c7-num',
    chapter: 7,
    difficulty: 'hardcore',
    tag: 'Ch.7: Xác suất mẫu OOB hữu hạn chính xác',
    sourceLabel: 'Thực chiến Ch.7',
    type: 'numerical',
    prompt:
      '<p>Một tập huấn luyện nhỏ chỉ có $n = 4$ quan sát. Ta rút một mẫu <strong>bootstrap</strong> có hoàn lại kích thước $n = 4$ để huấn luyện một cây trong Random Forest.</p><p>Tính xác suất chính xác để một quan sát cố định $x^{(1)}$ <strong>không xuất hiện lần nào</strong> trong mẫu bootstrap này (tức rơi vào tập OOB của cây đó).</p>',
    answer: 0.3164,
    answerDisplay: '0.3164',
    tolerance: 0.001,
    hint: 'Làm tròn 4 chữ số thập phân.',
    solution:
      '<p>Mỗi lần rút có xác suất $1 - 1/n = 3/4$ không chọn trúng $x^{(1)}$. Sau $4$ lần rút độc lập có hoàn lại: $P(\\text{OOB}) = (3/4)^4 = 81 / 256 \\approx \\mathbf{0.3164}$ (chú ý $n = 4$ nhỏ nên không dùng xấp xỉ $e^{-1} \\approx 0.3679$).</p>'
  },
  {
    id: 'hxd-c7-mcq',
    chapter: 7,
    difficulty: 'hardcore',
    tag: 'Ch.7: Bẫy lý thuyết (Tác động của mtry trong Random Forest)',
    sourceLabel: 'Thực chiến Ch.7',
    type: 'mcq',
    prompt:
      '<p>Khi giảm mạnh siêu tham số <code>mtry</code> trong <strong>Random Forest</strong> (từ $p$ xuống rất nhỏ như $1$), sự đánh đổi xảy ra giữa độ tương quan $\\rho$ và phương sai/độ chệch từng cây là gì?</p>',
    options: [
      'Cả độ tương quan $\\rho$ lẫn độ chệch của từng cây đều tăng mạnh.',
      'Độ tương quan $\\rho$ tăng lên vì các cây dùng ít đặc trưng giống nhau hơn.',
      'Độ tương quan $\\rho$ giữa các cây giảm xuống, nhưng mỗi cây riêng lẻ yếu hơn nên độ chệch và phương sai từng cây có thể tăng lên.',
      'Khi đặt $\\text{mtry} = p$, Random Forest cho tương quan $\\rho = 0$ hoàn toàn giữa các cây.'
    ],
    answerIndex: 2,
    solution:
      '<p>Giảm <code>mtry</code> giúp giảm tương quan $\\rho$ giữa các cây nhờ tránh việc một vài đặc trưng mạnh luôn chiếm nút gốc, nhưng nếu giảm quá nhỏ sẽ bỏ sót đặc trưng tốt làm từng cây yếu đi (tăng bias/variance từng cây). Đặt <code>mtry</code> $= p$ chính là Bagging thuần túy.</p>'
  },

  // Ch.8
  {
    id: 'hxd-c8-num',
    chapter: 8,
    difficulty: 'hardcore',
    tag: 'Ch.8: Tính cực đại đạo hàm Sigmoid qua 3 tầng ẩn',
    sourceLabel: 'Thực chiến Ch.8',
    type: 'numerical',
    prompt:
      '<p>Xét hiện tượng <strong>triệt tiêu gradient</strong> ở mạng sâu dùng hàm kích hoạt <strong>Sigmoid</strong> cho cả $3$ tầng ẩn liên tiếp. Biết tại mỗi tầng ẩn, đạo hàm hàm Sigmoid không vượt quá giá trị cực đại của nó.</p><p>Tính giá trị <strong>lớn nhất</strong> có thể của tích $3$ đạo hàm Sigmoid liên tiếp qua $3$ tầng ẩn đó.</p>',
    answer: 0.0156,
    answerDisplay: '0.0156',
    tolerance: 0.0005,
    hint: 'Làm tròn 4 chữ số thập phân.',
    solution:
      '<p>Đạo hàm Sigmoid $\\sigma\'(v) = \\sigma(v)(1 - \\sigma(v))$ đạt cực đại bằng $0.25 = 1/4$ tại $v = 0$. Tích qua $3$ tầng ẩn tối đa là $(1/4)^3 = 1/64 = 0.015625 \\approx \\mathbf{0.0156}$, giải thích vì sao gradient bị thu nhỏ cực nhanh.</p>'
  },
  {
    id: 'hxd-c8-mcq',
    chapter: 8,
    difficulty: 'hardcore',
    tag: 'Ch.8: Bẫy lý thuyết (Bất biến dịch chuyển của Softmax)',
    sourceLabel: 'Thực chiến Ch.8',
    type: 'mcq',
    prompt:
      '<p>Nếu ta trừ tất cả các thành phần của vector đầu vào tầng ra $v = (v_1, \\dots, v_g)^\\top$ đi cùng một hằng số $M = \\max_k v_k$ trước khi tính <strong>Softmax</strong>, kết quả phân phối xác suất đầu ra thay đổi thế nào?</p>',
    options: [
      'Xác suất của lớp lớn nhất giảm đi một nửa.',
      'Tổng các xác suất đầu ra không còn bằng $1$.',
      'Thứ tự các lớp bị đảo ngược hoàn toàn.',
      'Hoàn toàn không thay đổi về mặt toán học, đồng thời giúp tránh tràn số mũ khi tính toán số học.'
    ],
    answerIndex: 3,
    solution:
      '<p>Nhân cả tử và mẫu của Softmax với $e^{-M}$ không làm đổi tỷ số xác suất, nhưng đảm bảo mọi số mũ đều $\\le 0$ để tránh tràn số (overflow).</p>'
  }
];

// All 16 hardcore conceptual MCQs (8 from Đề 07 + 8 from HARD_EXTRA_QUESTIONS)
// Balanced answerIndex distribution: A(0): 4, B(1): 4, C(2): 4, D(3): 4.
export const HARD_CONCEPTUAL_QUESTIONS = [
  ...HARD_MOCK_EXAMS.flatMap((ex) =>
    ex.questions
      .filter((q) => q.type === 'mcq')
      .map((q) => ({ ...q, sourceLabel: ex.code }))
  ),
  ...HARD_EXTRA_QUESTIONS.filter((q) => q.type === 'mcq')
];

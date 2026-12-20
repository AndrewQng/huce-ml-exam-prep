# Ôn thi Học máy HUCE (608807)

Ngữ cảnh miền cho hệ thống tài liệu ôn tập và đề thi thử học phần Học máy (608807 — ĐH Xây dựng Hà Nội), thống nhất thuật ngữ giữa đề cương, bộ slide bài giảng (I2ML) và định dạng kiểm tra trên HUCE LMS.

## Language

**Chương học (Course Chapter)**:
Một trong 8 đơn vị kiến thức đánh số theo bộ slide giảng dạy và đề thi thử HUCE LMS (Ch.1 Cơ sở ML, Ch.2 Hồi quy có giám sát, Ch.3 Phân loại, Ch.4 Đánh giá mô hình, Ch.5 k-NN, Ch.6 CART, Ch.7 Random Forest, Ch.8 MLP). Toàn bộ nội dung thuần 100% từ slide bài giảng, không đưa thêm nội dung thực hành Scikit-learn ngoài slide.
_Avoid_: Bài học, chủ đề, đánh số chương theo đề cương Y2021, kiến thức ngoài slide (Ridge/Lasso/ElasticNet, Pipeline, GridSearchCV)

**Câu hỏi điền số (Numerical Question)**:
Câu hỏi tính toán bằng tay yêu cầu thí sinh nhập một giá trị số học (chấp nhận cả dấu `.` và `,` cùng dung sai làm tròn theo quy định từng câu), mô phỏng dạng câu hỏi trọng tâm của đề thi HUCE LMS.
_Avoid_: Tự luận, bài tập ngắn

**Câu hỏi lý thuyết (Conceptual Question)**:
Câu hỏi trắc nghiệm chọn đáp án nhằm kiểm tra hiểu biết khái niệm, điều kiện áp dụng, ưu nhược điểm và các bẫy lý thuyết thường gặp trong 8 chương.
_Avoid_: Câu hỏi mở, kiểm tra nhanh

**Tài liệu chương (Chapter Notes)**:
Bản tóm tắt có cấu trúc của một Chương học, gồm định nghĩa, ký hiệu toán học chuẩn slide, ví dụ tính tay từng bước và danh sách bẫy hay nhầm.
_Avoid_: Giáo trình, bài giảng đầy đủ

**Bảng công thức (Formula Sheet)**:
Bảng tổng hợp cô đọng toàn bộ công thức tính toán, ký hiệu và điều kiện áp dụng của cả 8 Chương học dùng để tra cứu nhanh và có thể in trực tiếp trước giờ thi.
_Avoid_: Tóm tắt chung, cheat sheet không cấu trúc

**Luyện theo chương (Chapter Drill)**:
Chế độ làm bài lẻ theo từng Chương học, cho phép lọc dạng câu hỏi và xem chấm điểm kèm lời giải chi tiết ngay sau mỗi câu.
_Avoid_: Bài kiểm tra, đề thi thử

**Đề thi thử (Mock Exam)**:
Một bài thi tổng hợp (số câu linh hoạt 10, 15 hoặc 20 câu, chấm quy đổi về thang 10 điểm) mô phỏng trải nghiệm HUCE LMS với điều hướng câu hỏi, đánh dấu cờ (Flag), bộ đếm thời gian và chỉ chấm điểm kèm lời giải sau khi nộp bài. Gồm 3 loại: **Đề gốc HUCE** (10 câu nguyên bản từ ảnh đề mẫu), **Đề chuẩn hóa phân tầng** (3 mức độ: Cơ bản 10 câu, Vận dụng 15 câu, Tổng lực 20 câu) và **Đề sinh tự động** (tùy chọn số câu, độ khó và tỷ lệ điền số/trắc nghiệm).
_Avoid_: Bài tập tổng hợp, quiz cố định cứng 10 câu

## Relationships

- Một **Chương học** có đúng một **Tài liệu chương** và đóng góp công thức vào **Bảng công thức**
- Một **Chương học** chứa nhiều **Câu hỏi điền số** và nhiều **Câu hỏi lý thuyết** thuần từ slide bài giảng
- Một **Luyện theo chương** lọc các **Câu hỏi điền số** và **Câu hỏi lý thuyết** thuộc một **Chương học**
- Một **Đề thi thử** gồm 10, 15 hoặc 20 câu hỏi (quy đổi thang 10 điểm) theo mức độ Cơ bản, Vận dụng hoặc Tổng lực lấy hoàn toàn từ 8 **Chương học** slide

## Example dialogue

> **Sinh viên:** "Thi thật có ra phần code Scikit-learn như Pipeline, Ridge/Lasso hay GridSearchCV từ các buổi thực hành không?"
> **Giảng viên:** "Không. Thông báo lớp 68PM1&PM2 khẳng định nội dung thi chỉ nằm trong bộ slide 8 **Chương học** và không có gì ngoài slide, nhưng số câu và độ khó sẽ thay đổi so với **Đề gốc HUCE**."
> **Sinh viên:** "Khi tôi làm **Luyện theo chương** thì có tính giờ không?"
> **Giảng viên:** "Không. **Luyện theo chương** chấm ngay từng câu để học; chỉ **Đề thi thử** mới mô phỏng đồng hồ đếm ngược, cắm cờ và ẩn lời giải cho đến khi nộp bài."

## Flagged ambiguities

- **Đánh số chương**: Đề cương `608807.Học máy.Y2021.docx` đánh số 7 chương (Ch.4 SVM, Ch.5 Mạng nơ-ron, Ch.6 Học không giám sát), khác hoàn toàn với slide giảng dạy và đề thi thử HUCE LMS. Đã chốt: dùng hệ thống 8 **Chương học** theo slide và đề thi thử (gồm cả Ch.7 Random Forest và Ch.8 MLP).
- **Hình thức thi cuối kỳ & Phạm vi slide**: Đề cương ghi "Tự luận", nhưng thông báo giảng viên (16/12) và đề mẫu HUCE LMS xác nhận thi trực tuyến qua Safe Exam Browser (SEB), nội dung thuần 100% trong slide (không bao gồm phần thực hành Scikit-learn ngoài slide), số câu và độ khó khi thi thật thay đổi so với đề mẫu. Đã chốt: lọc sạch kiến thức ngoài slide trên toàn web và thiết kế **Đề thi thử** phân tầng 10/15/20 câu (quy đổi thang 10) từ Cơ bản đến Nâng cao.
- **Tách biệt kho tài liệu gốc**: Thư mục `Học Máy/` chứa PDF sách giáo trình bản quyền và ảnh nặng. Đã chốt: mã nguồn web nằm độc lập trong `ml-exam-web/` để đẩy lên public repo `AndrewQng/huce-ml-exam-prep`.

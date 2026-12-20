# Ôn thi Học máy HUCE (608807)

Ngữ cảnh miền cho hệ thống tài liệu ôn tập và đề thi thử học phần Học máy (608807 — ĐH Xây dựng Hà Nội), thống nhất thuật ngữ giữa đề cương, bộ slide bài giảng (I2ML) và định dạng kiểm tra trên HUCE LMS.

## Language

**Chương học (Course Chapter)**:
Một trong 8 đơn vị kiến thức đánh số theo bộ slide giảng dạy và đề thi thử HUCE LMS (Ch.1 Cơ sở ML, Ch.2 Tối ưu hóa & Hồi quy, Ch.3 Phân loại, Ch.4 Đánh giá mô hình, Ch.5 k-NN, Ch.6 CART, Ch.7 Random Forest, Ch.8 MLP).
_Avoid_: Bài học, chủ đề, đánh số chương theo đề cương Y2021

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
Một bài thi tổng hợp 10 câu (thang 10 điểm, mặc định 45 phút với tùy chọn 30/45/60 phút hoặc tự do) mô phỏng trải nghiệm HUCE LMS với điều hướng câu hỏi, đánh dấu cờ (Flag), bộ đếm thời gian và chỉ chấm điểm + mở lời giải sau khi nộp bài. Gồm 3 loại: **Đề gốc HUCE** (10 câu nguyên bản từ ảnh đề mẫu), **Đề chuẩn hóa** (4 đề cố định phủ đều 8 chương) và **Đề sinh tự động** (tạo bộ số liệu mới mỗi lượt để luyện tính tay không lặp).
_Avoid_: Bài tập tổng hợp, quiz tự do

## Relationships

- Một **Chương học** có đúng một **Tài liệu chương** và đóng góp công thức vào **Bảng công thức**
- Một **Chương học** chứa nhiều **Câu hỏi điền số** và nhiều **Câu hỏi lý thuyết**
- Một **Luyện theo chương** lọc các **Câu hỏi điền số** và **Câu hỏi lý thuyết** thuộc một **Chương học**
- Một **Đề thi thử** gồm đúng 10 câu hỏi (ưu tiên **Câu hỏi điền số** chuẩn HUCE LMS) lấy từ tập các **Chương học**

## Example dialogue

> **Sinh viên:** "Chương 5 trong đề cương là Mạng nơ-ron, sao đề thi thử ghi Chương 5 là k-NN còn MLP lại là Chương 8?"
> **Giảng viên:** "Đề thi bám theo hệ thống đánh số **Chương học** của bộ slide I2ML: Chương 5 là k-NN, Chương 7 là Random Forest và Chương 8 là Mạng nơ-ron MLP."
> **Sinh viên:** "Khi tôi làm **Luyện theo chương** thì có tính giờ không?"
> **Giảng viên:** "Không — **Luyện theo chương** chấm ngay từng câu để học; chỉ **Đề thi thử** mới mô phỏng đồng hồ đếm ngược, cắm cờ và ẩn lời giải cho đến khi nộp bài."

## Flagged ambiguities

- **Đánh số chương**: Đề cương `608807.Học máy.Y2021.docx` đánh số 7 chương (Ch.4 SVM, Ch.5 Mạng nơ-ron, Ch.6 Học không giám sát), khác hoàn toàn với slide giảng dạy và đề thi thử HUCE LMS — **đã chốt**: dùng hệ thống 8 **Chương học** theo slide và đề thi thử (gồm cả Ch.7 Random Forest và Ch.8 MLP).
- **Hình thức thi cuối kỳ**: Đề cương ghi "Tự luận", nhưng đề thi thử HUCE LMS là 10 **Câu hỏi điền số** — **đã chốt**: lấy **Câu hỏi điền số** làm trọng tâm và bổ sung **Câu hỏi lý thuyết** trắc nghiệm.
- **Tách biệt kho tài liệu gốc**: Thư mục `Học Máy/` chứa PDF sách giáo trình bản quyền và ảnh nặng — **đã chốt**: mã nguồn web nằm độc lập trong `ml-exam-web/` để đẩy lên public repo `AndrewQng/huce-ml-exam-prep`.

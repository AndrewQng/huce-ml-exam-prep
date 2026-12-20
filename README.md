# Ôn thi Học máy (HUCE 608807)

Trang web tĩnh triển khai trên GitHub Pages (không cần server) phục vụ ôn tập và thi thử học phần Học máy (608807), Đại học Xây dựng Hà Nội. Toàn bộ nội dung bám sát 100% slide bài giảng 8 chương (I2ML) và định dạng thi trên HUCE LMS.

## Nội dung chính

- **Tài liệu 8 chương kèm 9 sơ đồ minh họa vector:** Cơ sở ML và mã hóa, Hồi quy (OLS, L1, đa thức, Runge), Phân loại (Logistic, LDA/QDA, Naive Bayes), Đánh giá mô hình (CV, Costs, Brier, ROC/AUC, Mann-Whitney U, pAUC, PR), k-NN và Gower, Cây quyết định CART và CCP, Random Forest và OOB, Mạng nơ-ron MLP.
- **Bảng công thức tra nhanh:** Tổng hợp toàn bộ công thức và điều kiện áp dụng của 8 chương, hỗ trợ in thẳng ra giấy A4.
- **Luyện theo chương:** 96 câu hỏi thuần slide (64 câu điền số tính tay và 32 câu trắc nghiệm bẫy lý thuyết), chấm ngay từng câu kèm lời giải.
- **Phòng thi thử HUCE LMS (quy đổi thang 10):**
  - Đề gốc HUCE LMS (10 câu nguyên bản để quen hình thức)
  - 4 đề phân tầng theo độ khó: Cơ bản (10 câu), Vận dụng (15 câu), Nâng cao (15 câu nhiều bước), Tổng lực (20 câu gồm điền số và trắc nghiệm bẫy slide)
  - Bộ sinh đề tự động tùy chỉnh số câu (10, 15, 20), độ khó (Cơ bản, Hỗn hợp, Nâng cao) và dạng câu hỏi

## Kiến trúc

- Thuần tĩnh HTML5, CSS3 (Flat Academic: không gradient, viền `1px`, bo góc tối đa `2px`), Native ES Modules và KaTeX đóng gói cục bộ (`vendor/katex/`).
- Lưu tiến độ đọc, kết quả luyện tập và lịch sử điểm thi trong `localStorage`.
- Tài liệu miền: [CONTEXT.md](./CONTEXT.md) và [docs/adr/0001-static-zero-build-github-pages.md](./docs/adr/0001-static-zero-build-github-pages.md).

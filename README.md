# Ôn thi Học máy — HUCE 608807

Trang web tĩnh (zero-server, triển khai trực tiếp trên GitHub Pages) phục vụ ôn tập và thi thử học phần **Học máy (608807)** — Trường Đại học Xây dựng Hà Nội.

## Nội dung chính

- **Tài liệu 8 chương (chuẩn I2ML / HUCE):** Cơ sở ML & Mã hóa, Hồi quy & Tối ưu hóa, Phân loại (Logistic, LDA/QDA, Naive Bayes), Đánh giá mô hình (CV, Costs, ROC/AUC, PR), k-NN & Gower, Cây quyết định CART & CCP, Random Forest & OOB, Mạng nơ-ron MLP.
- **Bảng công thức tra nhanh:** Tổng hợp toàn bộ công thức, ký hiệu và điều kiện áp dụng, hỗ trợ in thẳng ra khổ giấy A4 (`@media print`).
- **Luyện theo chương:** 89 câu hỏi (57 câu điền số tính tay + 32 câu trắc nghiệm bẫy lý thuyết), chấm ngay từng câu kèm lời giải chi tiết.
- **Phòng thi thử HUCE LMS:** Mô phỏng giao diện thi 10 câu / 10 điểm (đồng hồ đếm ngược, bảng điều hướng 1–10, cắm cờ Flag, màn hình Attempt Review), bao gồm:
  - **Đề gốc HUCE LMS** (10 câu nguyên bản)
  - **5 Đề chuẩn hóa** phủ đủ 8 chương (gồm Đề 05 chuyển hóa trực tiếp các ví dụ số kinh điển trong slide)
  - **Bộ sinh đề đổi số tự động** (luyện tính tay vô hạn lượt)

## Kiến trúc

- Thuần tĩnh HTML5 + CSS3 (Flat Academic: không gradient, viền `1px`, bo góc tối đa `2px`) + Native ES Modules + KaTeX cục bộ (`vendor/katex/`).
- Lưu tiến độ đọc, kết quả luyện tập và lịch sử điểm thi trong `localStorage`.
- Tài liệu ngữ cảnh miền: [CONTEXT.md](./CONTEXT.md) và [docs/adr/0001-static-zero-build-github-pages.md](./docs/adr/0001-static-zero-build-github-pages.md).

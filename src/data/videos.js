export const LECTURE_VIDEOS = [
  {
    id: 'ch0',
    chapterId: 0,
    code: 'Mở đầu',
    title: 'Bản đồ 8 chương Học máy chuẩn HUCE LMS',
    duration: '00:37',
    slideRef: 'Tổng quan · 420 slide',
    src: './videos/ch0.mp4',
    summary: 'Giới thiệu phạm vi thi thật 100% thuần slide trên SEB và cách học 3 bước cho mỗi chương.'
  },
  {
    id: 'ch1',
    chapterId: 1,
    code: 'Ch.1',
    title: 'Học máy cơ bản & Hạ Gradient',
    duration: '02:31',
    slideRef: 'Chuong1.pdf · 72 slide',
    src: './videos/ch1.mp4',
    summary: 'Tom Mitchell (T, P, E), mã hóa One-hot/Dummy, giả định i.i.d., ERM, giải tay Hạ Gradient (Câu 1) và khung H-R-O.'
  },
  {
    id: 'ch2',
    chapterId: 2,
    code: 'Ch.2',
    title: 'Hồi quy có giám sát (OLS, L1 & Đa thức)',
    duration: '02:18',
    slideRef: 'Chuong2.pdf · 31 slide',
    src: './videos/ch2.mp4',
    summary: 'Ma trận thiết kế có cột 1, nghiệm đóng OLS, so sánh L1 (LAD) vs L2 trên ngoại lai, hồi quy đa thức và hiện tượng Runge.'
  },
  {
    id: 'ch3',
    chapterId: 3,
    code: 'Ch.3',
    title: 'Phân loại: Logistic, LDA, QDA & Naive Bayes',
    duration: '02:55',
    slideRef: 'Chuong3.pdf · 64 slide',
    src: './videos/ch3.mp4',
    summary: 'Tiếp cận Sinh vs Phân biệt, Sigmoid/Odds/Logit, dịch chuyển tiên nghiệm LDA (172 cm), QDA bậc hai và làm mượt Laplace.'
  },
  {
    id: 'ch4',
    chapterId: 4,
    code: 'Ch.4',
    title: 'Đánh giá mô hình: Metrics, CV, ROC, AUC & PR',
    duration: '03:48',
    slideRef: 'Chuong4.pdf · 133 slide',
    src: './videos/ch4.mp4',
    summary: '7 độ đo hồi quy, UF/OF, lưu đồ Resampling Slide 68, ma trận nhầm lẫn, ROC/pAUC/Hand-Till, đường cong PR và Mann-Whitney U.'
  },
  {
    id: 'ch5',
    chapterId: 5,
    code: 'Ch.5',
    title: 'k Láng giềng gần nhất & Khoảng cách Gower',
    duration: '01:50',
    slideRef: 'slides-knn.pdf · 10 slide',
    src: './videos/ch5.mp4',
    summary: 'Học lười phi tham số, Manhattan vs Euclid, tác động siêu tham số k, chuẩn hóa thang đo và giải tay khoảng cách Gower có NA.'
  },
  {
    id: 'ch6',
    chapterId: 6,
    code: 'Ch.6',
    title: 'Cây quyết định CART & Cắt tỉa CCP',
    duration: '02:21',
    slideRef: 'Chuong6.pdf · 69 slide',
    src: './videos/ch6.mp4',
    summary: 'Phân hoạch hình chữ nhật, Gini/Entropy thắng MCE trên 800 mẫu, lối tắt m-1, Surrogate splits, hậu cắt tỉa CCP và tính bất ổn.'
  },
  {
    id: 'ch7',
    chapterId: 7,
    code: 'Ch.7',
    title: 'Bagging & Rừng ngẫu nhiên (Random Forest)',
    duration: '02:17',
    slideRef: 'Chuong7.pdf · 40 slide',
    src: './videos/ch7.mp4',
    summary: 'Bagging vs Random Forest, công thức sàn phương sai ρσ², siêu tham số mtry, OOB 63.2%/36.8%, PFI vs MDI và ma trận Proximities.'
  },
  {
    id: 'ch8',
    chapterId: 8,
    code: 'Ch.8',
    title: 'Mạng nơ-ron nhân tạo MLP (Forward & Backprop)',
    duration: '02:11',
    slideRef: 'I2ML Ch.8 · Câu 10 LMS',
    src: './videos/ch8.mp4',
    summary: 'XOR, quy ước ma trận trọng số cột HUCE, đếm tham số có bias, ReLU/Sigmoid/Softmax, giải tay Câu 10, Backprop và phá đối xứng.'
  },
  {
    id: 'ch9',
    chapterId: 9,
    code: 'Tổng kết',
    title: 'Chiến thuật phòng thi SEB & 5 bẫy hay mất điểm',
    duration: '00:48',
    slideRef: 'Rà soát trước giờ thi',
    src: './videos/ch9.mp4',
    summary: 'Tổng ôn nhanh 5 lỗi tính tay hay mất điểm nhất trên toàn bộ 8 chương trước khi mở Safe Exam Browser.'
  }
];

export function getVideoById(id) {
  if (!id) return LECTURE_VIDEOS[0];
  const str = String(id);
  return (
    LECTURE_VIDEOS.find((v) => v.id === str || String(v.chapterId) === str) ||
    LECTURE_VIDEOS[0]
  );
}

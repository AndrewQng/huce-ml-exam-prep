/**
 * Flat Academic SVG Diagrams for all 8 Chapters of HUCE 608807 Machine Learning.
 * Strict visual rules: ZERO gradients, crisp vector strokes, high contrast, responsive viewBox.
 */

export const CHAPTER_DIAGRAMS = {
  1: {
    title: 'Hình 1.1: Khung H-R-O và 1 bước cập nhật Gradient Descent',
    caption:
      'Bên trái: 3 thành phần H, R, O kết hợp dữ liệu D và siêu tham số λ để tìm mô hình f̂. Bên phải: bước nhảy θ[1] = θ[0] - α·∇R_emp(θ[0]) đi ngược chiều dốc để tiến về đáy parabol R_emp(θ) = 2(θ - 3)² + 5.',
    svg: `
      <svg viewBox="0 0 820 280" width="100%" role="img" aria-label="Khung H-R-O và minh họa Gradient Descent">
        <!-- Left Panel: H-R-O Framework -->
        <rect x="10" y="10" width="390" height="260" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="10" y="10" width="390" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="22" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">A. KHUNG H – R – O (HỌC CÓ GIÁM SÁT)</text>

        <!-- Input Box -->
        <rect x="26" y="54" width="110" height="44" fill="var(--bg-surface)" stroke="var(--text-primary)" stroke-width="1.2"/>
        <text x="81" y="73" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">Dữ liệu D (i.i.d.)</text>
        <text x="81" y="89" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">n mẫu (x(i), y(i))</text>

        <rect x="26" y="114" width="110" height="40" fill="var(--bg-surface)" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="4 3"/>
        <text x="81" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">Siêu tham số λ</text>
        <text x="81" y="146" text-anchor="middle" font-size="10" fill="var(--text-muted)">α, k, bậc d, mtry...</text>

        <!-- Arrows to H-R-O box -->
        <line x1="136" y1="76" x2="164" y2="76" stroke="var(--text-primary)" stroke-width="1.4"/>
        <polygon points="164,76 157,72 157,80" fill="var(--text-primary)"/>
        <line x1="136" y1="134" x2="164" y2="134" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="164,134 157,130 157,138" fill="var(--text-muted)"/>

        <!-- H-R-O Container -->
        <rect x="166" y="48" width="132" height="196" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="232" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">THUẬT TOÁN HỌC I</text>

        <rect x="176" y="75" width="112" height="44" fill="var(--bg-page)" stroke="var(--accent)" stroke-width="1"/>
        <text x="232" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">1. Giả thuyết H</text>
        <text x="232" y="110" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Họ hàm f(x | θ)</text>

        <rect x="176" y="129" width="112" height="44" fill="var(--bg-page)" stroke="var(--accent)" stroke-width="1"/>
        <text x="232" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">2. Rủi ro R_emp</text>
        <text x="232" y="164" text-anchor="middle" font-size="10" fill="var(--text-secondary)">∑ L(y, f(x)) (+ phạt)</text>

        <rect x="176" y="183" width="112" height="44" fill="var(--bg-page)" stroke="var(--accent)" stroke-width="1"/>
        <text x="232" y="202" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">3. Tối ưu hóa O</text>
        <text x="232" y="218" text-anchor="middle" font-size="10" fill="var(--text-secondary)">OLS / GD / Tham lam</text>

        <!-- Output Arrow & Box -->
        <line x1="298" y1="146" x2="318" y2="146" stroke="var(--text-primary)" stroke-width="1.4"/>
        <polygon points="318,146 311,142 311,150" fill="var(--text-primary)"/>

        <rect x="320" y="116" width="68" height="60" fill="var(--ok-bg)" stroke="var(--ok-text)" stroke-width="1.4"/>
        <text x="354" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok-text)">Mô hình</text>
        <text x="354" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok-text)">f̂ (θ̂)</text>

        <!-- Dummy encoding reminder strip -->
        <rect x="26" y="176" width="110" height="68" fill="var(--warn-bg)" stroke="var(--warn-border)" stroke-width="1"/>
        <text x="81" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--warn-text)">Biến phân loại k</text>
        <text x="81" y="211" text-anchor="middle" font-size="10.5" fill="var(--warn-text)">Dummy: k − 1 cột</text>
        <text x="81" y="227" text-anchor="middle" font-size="10.5" fill="var(--warn-text)">One-hot: k cột</text>

        <!-- Right Panel: Gradient Descent Curve -->
        <rect x="416" y="10" width="394" height="260" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="416" y="10" width="394" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="428" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">B. GRADIENT DESCENT: R_emp(θ) = 2(θ − 3)² + 5</text>

        <!-- Axes -->
        <line x1="462" y1="230" x2="788" y2="230" stroke="var(--text-primary)" stroke-width="1.3"/>
        <polygon points="788,230 781,226 781,234" fill="var(--text-primary)"/>
        <line x1="462" y1="230" x2="462" y2="54" stroke="var(--text-primary)" stroke-width="1.3"/>
        <polygon points="462,54 458,61 466,61" fill="var(--text-primary)"/>
        <text x="792" y="234" font-size="12" font-weight="700" fill="var(--text-primary)">θ</text>
        <text x="430" y="64" font-size="11" font-weight="700" fill="var(--text-primary)">R_emp</text>

        <!-- Parabola: theta in [1, 5.5] mapped to x = 462 + (theta - 0.5) * 62; R in [0, 16] mapped to y = 230 - R * 10 -->
        <!-- Vertex at theta=3 -> x=617, R=5 -> y=180 -->
        <!-- theta=1 -> x=493, R=13 -> y=100; theta=5 -> x=741, R=13 -> y=100 -->
        <!-- Quadratic Bezier control point for exact parabola from (493,100) to (741,100) passing (617,180): control y = 2*180 - 100 = 260 -->
        <path d="M 480,75 Q 617,285 754,75" fill="none" stroke="var(--accent)" stroke-width="2.2"/>

        <!-- Minimum point theta=3 -->
        <line x1="617" y1="180" x2="617" y2="230" stroke="var(--ok-text)" stroke-width="1" stroke-dasharray="3 3"/>
        <circle cx="617" cy="180" r="4.5" fill="var(--ok-text)"/>
        <text x="617" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok-text)">θ̂ = 3</text>
        <text x="617" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok-text)">Cực tiểu (∇ = 0)</text>

        <!-- Starting point theta[0]=5 -> x=741, y=100 -->
        <line x1="741" y1="100" x2="741" y2="230" stroke="var(--err-text)" stroke-width="1" stroke-dasharray="3 3"/>
        <!-- Tangent at theta=5 (slope > 0) -->
        <line x1="706" y1="145" x2="766" y2="68" stroke="var(--err-text)" stroke-width="1.2" stroke-dasharray="4 2"/>
        <circle cx="741" cy="100" r="5" fill="var(--err-text)"/>
        <text x="741" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="var(--err-text)">θ[0] = 5</text>
        <text x="752" y="96" font-size="10.5" font-weight="700" fill="var(--err-text)">∇ = +8</text>

        <!-- Step 1 point theta[1]=3.4 -> x = 462 + 2.9*62 = 641.8, R = 2*(0.4)^2 + 5 = 5.32 -> y=176.8 -->
        <line x1="642" y1="177" x2="642" y2="230" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 3"/>
        <circle cx="642" cy="177" r="4.5" fill="var(--accent)"/>
        <text x="676" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">θ[1] = 3.4</text>

        <!-- Update arrow from theta[0] to theta[1] -->
        <path d="M 735,106 Q 690,124 648,170" fill="none" stroke="var(--warn-text)" stroke-width="1.8"/>
        <polygon points="646,173 649,164 655,169" fill="var(--warn-text)"/>
        <rect x="652" y="114" width="128" height="32" fill="var(--warn-bg)" stroke="var(--warn-border)" stroke-width="1"/>
        <text x="716" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="var(--warn-text)">Bước −α·∇ = −0.2×8</text>
        <text x="716" y="141" text-anchor="middle" font-size="10" fill="var(--warn-text)">5 − 1.6 = 3.4</text>
      </svg>
    `
  },

  2: {
    title: 'Hình 2.1: Phần dư OLS và so sánh L1 (LAD) với L2 (OLS) khi có ngoại lai',
    caption:
      'Bên trái: điểm ngoại lai kéo mạnh đường hồi quy L2 vì sai số bị bình phương, trong khi đường L1 vẫn bám sát phần lớn dữ liệu. Bên phải: L2 tăng rất nhanh theo bậc hai, còn L1 tăng đều nhưng gãy góc tại r = 0.',
    svg: `
      <svg viewBox="0 0 820 270" width="100%" role="img" aria-label="So sánh L1 và L2 trước outlier và đồ thị hàm mất mát">
        <!-- Left Panel -->
        <rect x="10" y="10" width="400" height="250" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="10" y="10" width="400" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="22" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">A. PHẦN DƯ r_i &amp; TÁC ĐỘNG CỦA OUTLIER</text>

        <!-- Axes -->
        <line x1="48" y1="226" x2="386" y2="226" stroke="var(--text-primary)" stroke-width="1.3"/>
        <line x1="48" y1="226" x2="48" y2="54" stroke="var(--text-primary)" stroke-width="1.3"/>
        <text x="392" y="230" font-size="11.5" font-weight="700" fill="var(--text-primary)">x</text>
        <text x="36" y="60" font-size="11.5" font-weight="700" fill="var(--text-primary)">y</text>

        <!-- L1 robust line (passes cleanly through main trend) -->
        <line x1="65" y1="205" x2="365" y2="122" stroke="var(--ok-text)" stroke-width="2.2"/>
        <!-- L2 line pulled upward by outlier -->
        <line x1="65" y1="212" x2="365" y2="85" stroke="var(--err-text)" stroke-width="2" stroke-dasharray="6 3"/>

        <!-- Vertical residual bars to L2 line -->
        <line x1="115" y1="191" x2="115" y2="180" stroke="var(--accent)" stroke-width="1.4"/>
        <line x1="185" y1="161" x2="185" y2="177" stroke="var(--accent)" stroke-width="1.4"/>
        <line x1="255" y1="132" x2="255" y2="152" stroke="var(--accent)" stroke-width="1.4"/>
        <line x1="335" y1="98" x2="335" y2="62" stroke="var(--err-text)" stroke-width="1.6"/>

        <!-- Regular points -->
        <circle cx="90" cy="196" r="4" fill="var(--text-primary)"/>
        <circle cx="115" cy="180" r="4" fill="var(--text-primary)"/>
        <circle cx="150" cy="182" r="4" fill="var(--text-primary)"/>
        <circle cx="185" cy="177" r="4" fill="var(--text-primary)"/>
        <circle cx="220" cy="160" r="4" fill="var(--text-primary)"/>
        <circle cx="255" cy="152" r="4" fill="var(--text-primary)"/>
        <circle cx="295" cy="144" r="4" fill="var(--text-primary)"/>

        <!-- Outlier point -->
        <circle cx="335" cy="62" r="5.5" fill="var(--err-text)"/>
        <text x="278" y="66" font-size="10.5" font-weight="700" fill="var(--err-text)">Outlier (kéo L2)</text>
        <text x="192" y="176" font-size="10" fill="var(--accent)" font-weight="700">r_i = y − ŷ</text>

        <!-- Legend box -->
        <rect x="60" y="52" width="166" height="46" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <line x1="70" y1="68" x2="96" y2="68" stroke="var(--ok-text)" stroke-width="2.2"/>
        <text x="103" y="72" font-size="10.5" fill="var(--ok-text)" font-weight="700">L1 (LAD — bền vững)</text>
        <line x1="70" y1="86" x2="96" y2="86" stroke="var(--err-text)" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="103" y="90" font-size="10.5" fill="var(--err-text)" font-weight="700">L2 (OLS — bị kéo lệch)</text>

        <!-- Right Panel: L1 vs L2 Loss Curve -->
        <rect x="424" y="10" width="386" height="250" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="424" y="10" width="386" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="436" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">B. SO SÁNH MẶT MẤT MÁT L1 VS L2</text>

        <!-- Axes centered at x=617, y=224 -->
        <line x1="458" y1="224" x2="782" y2="224" stroke="var(--text-primary)" stroke-width="1.3"/>
        <line x1="617" y1="232" x2="617" y2="54" stroke="var(--text-primary)" stroke-width="1.3"/>
        <text x="786" y="228" font-size="11" font-weight="700" fill="var(--text-primary)">r</text>
        <text x="625" y="64" font-size="11" font-weight="700" fill="var(--text-primary)">L(r)</text>
        <text x="617" y="246" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">r = y − f(x) = 0</text>

        <!-- L2 curve: parabola y = 224 - 16 * r^2 (r in [-3.1, 3.1], scale 48px/unit) -->
        <path d="M 472,78 Q 617,370 762,78" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
        <!-- L1 curve: V-shape y = 224 - 38 * |r| -->
        <polyline points="473,110 617,224 761,110" fill="none" stroke="var(--ok-text)" stroke-width="2.2"/>

        <!-- Corner annotation at r=0 -->
        <circle cx="617" cy="224" r="4" fill="var(--warn-text)"/>
        <rect x="635" y="182" width="158" height="30" fill="var(--warn-bg)" stroke="var(--warn-border)" stroke-width="1"/>
        <text x="714" y="195" text-anchor="middle" font-size="10" font-weight="700" fill="var(--warn-text)">L1 không khả vi tại r = 0</text>
        <text x="714" y="207" text-anchor="middle" font-size="9.5" fill="var(--warn-text)">(nhưng vẫn LỒI)</text>

        <text x="480" y="72" font-size="11" font-weight="700" fill="var(--accent)">L2 = r² (phạt mạnh)</text>
        <text x="478" y="138" font-size="11" font-weight="700" fill="var(--ok-text)">L1 = |r|</text>
      </svg>
    `
  },

  3: {
    title: 'Hình 3.1: Hàm Sigmoid và ranh giới quyết định của LDA so với QDA',
    caption:
      'Bên trái: Sigmoid nén điểm số θᵀx về xác suất trong khoảng (0, 1), với ngưỡng 0.5 ứng tại θᵀx = 0. Bên phải: LDA dùng chung một ma trận Σ nên ranh giới là đường thẳng, còn QDA ước lượng Σ_k riêng cho từng lớp nên tạo ra ranh giới cong bậc hai.',
    svg: `
      <svg viewBox="0 0 820 270" width="100%" role="img" aria-label="Hàm Sigmoid và so sánh ranh giới LDA vs QDA">
        <!-- Left Panel: Sigmoid -->
        <rect x="10" y="10" width="390" height="250" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="10" y="10" width="390" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="22" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">A. HÀM SIGMOID s(z) = 1 / (1 + e⁻ᶻ)</text>

        <!-- Axes -->
        <line x1="42" y1="226" x2="378" y2="226" stroke="var(--text-primary)" stroke-width="1.3"/>
        <line x1="210" y1="234" x2="210" y2="54" stroke="var(--text-primary)" stroke-width="1.3"/>
        <text x="382" y="230" font-size="11" font-weight="700" fill="var(--text-primary)">z</text>
        <text x="218" y="64" font-size="11" font-weight="700" fill="var(--text-primary)">π(x)</text>

        <!-- Reference lines y=1 (76) and y=0.5 (151) -->
        <line x1="42" y1="76" x2="378" y2="76" stroke="var(--border-default)" stroke-width="1" stroke-dasharray="4 3"/>
        <line x1="42" y1="151" x2="378" y2="151" stroke="var(--err-text)" stroke-width="1" stroke-dasharray="4 3"/>
        <text x="24" y="80" font-size="10.5" fill="var(--text-secondary)">1.0</text>
        <text x="24" y="155" font-size="10.5" font-weight="700" fill="var(--err-text)">0.5</text>
        <text x="24" y="230" font-size="10.5" fill="var(--text-secondary)">0.0</text>

        <!-- Standard Sigmoid -->
        <path d="M 48,223 C 125,222 162,210 210,151 C 258,92 295,80 372,79" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
        <!-- Steep Sigmoid s(3z) -->
        <path d="M 48,225 C 165,225 190,222 210,151 C 230,80 255,77 372,77" fill="none" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="5 3"/>

        <circle cx="210" cy="151" r="4.5" fill="var(--err-text)"/>
        <text x="220" y="168" font-size="10.5" font-weight="700" fill="var(--err-text)">Ranh giới: z = θᵀx = 0</text>
        <text x="268" y="106" font-size="10.5" font-weight="700" fill="var(--accent)">s(z) chuẩn</text>
        <text x="242" y="90" font-size="10" fill="var(--text-secondary)">s(αz), α lớn (dốc hơn)</text>
        <text x="210" y="248" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">z = log(π / (1 − π)) = logit(π)</text>

        <!-- Right Panel: LDA vs QDA Boundaries -->
        <rect x="416" y="10" width="394" height="250" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="416" y="10" width="394" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="428" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">B. RANH GIỚI QUYẾT ĐỊNH: LDA VS QDA</text>

        <!-- Sub-box LDA -->
        <rect x="430" y="50" width="176" height="196" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="518" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">LDA (Chung Σ)</text>
        <!-- Same shape ellipses -->
        <ellipse cx="480" cy="126" rx="28" ry="18" transform="rotate(-25 480 126)" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.4"/>
        <ellipse cx="556" cy="176" rx="28" ry="18" transform="rotate(-25 556 176)" fill="var(--err-bg)" stroke="var(--err-text)" stroke-width="1.4"/>
        <!-- Straight hyperplane boundary -->
        <line x1="452" y1="215" x2="584" y2="85" stroke="var(--text-primary)" stroke-width="2"/>
        <text x="480" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">C1</text>
        <text x="556" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="var(--err-text)">C2</text>
        <text x="518" y="236" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Siêu phẳng · p(p+1)/2 ts</text>

        <!-- Sub-box QDA -->
        <rect x="620" y="50" width="176" height="196" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="708" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">QDA (Riêng Σ_k)</text>
        <!-- Distinct shape ellipses -->
        <ellipse cx="676" cy="146" rx="18" ry="38" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.4"/>
        <ellipse cx="748" cy="148" rx="34" ry="16" transform="rotate(20 748 148)" fill="var(--err-bg)" stroke="var(--err-text)" stroke-width="1.4"/>
        <!-- Curved quadratic boundary -->
        <path d="M 656,82 Q 730,152 670,218" fill="none" stroke="var(--text-primary)" stroke-width="2"/>
        <text x="676" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">C1</text>
        <text x="748" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="var(--err-text)">C2</text>
        <text x="708" y="236" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Đường bậc 2 · g·p(p+1)/2 ts</text>
      </svg>
    `
  },

  4: {
    title: 'Hình 4.1: Đường cong hình chữ U (Underfitting, Overfitting) và đường cong ROC',
    caption:
      'Bên trái: khi mô hình phức tạp hơn, sai số train luôn giảm nhưng sai số test tạo hình chữ U. Bên phải: cách dựng đường cong ROC cho 5 mẫu Đề gốc HUCE (gặp Pos bước lên 1/3, gặp Neg bước sang phải 1/2), cho diện tích AUC = 4/6 = 0.6667.',
    svg: `
      <svg viewBox="0 0 820 285" width="100%" role="img" aria-label="Đường cong Underfitting Overfitting và Đường cong ROC 5 mẫu">
        <!-- Left Panel: Bias-Variance U Curve -->
        <rect x="10" y="10" width="396" height="265" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="10" y="10" width="396" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="22" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">A. UNDERFITTING VS OVERFITTING</text>

        <!-- Optimal zone line -->
        <line x1="205" y1="54" x2="205" y2="232" stroke="var(--ok-text)" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="205" y="247" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok-text)">Tối ưu</text>

        <!-- Axes -->
        <line x1="48" y1="232" x2="386" y2="232" stroke="var(--text-primary)" stroke-width="1.3"/>
        <line x1="48" y1="232" x2="48" y2="54" stroke="var(--text-primary)" stroke-width="1.3"/>
        <text x="330" y="264" font-size="10.5" font-weight="700" fill="var(--text-primary)">Độ phức tạp H →</text>
        <text x="16" y="64" font-size="10.5" font-weight="700" fill="var(--text-primary)">Error</text>

        <!-- Train Error (monotonically decreasing) -->
        <path d="M 62,102 C 130,175 220,210 374,224" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
        <!-- Test Error (U-shape) -->
        <path d="M 62,86 C 120,145 168,162 205,160 C 260,158 318,125 374,64" fill="none" stroke="var(--err-text)" stroke-width="2.4"/>

        <!-- OF gap arrow at x=330 -->
        <line x1="330" y1="108" x2="330" y2="218" stroke="var(--warn-text)" stroke-width="1.6"/>
        <polygon points="330,108 326,115 334,115" fill="var(--warn-text)"/>
        <polygon points="330,218 326,211 334,211" fill="var(--warn-text)"/>
        <rect x="268" y="148" width="58" height="22" fill="var(--warn-bg)" stroke="var(--warn-border)" stroke-width="1"/>
        <text x="297" y="163" text-anchor="middle" font-size="10" font-weight="700" fill="var(--warn-text)">OF gap</text>

        <!-- Region labels -->
        <text x="115" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">UNDERFITTING</text>
        <text x="115" y="86" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Bias cao · Var thấp</text>

        <text x="302" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--err-text)">OVERFITTING</text>
        <text x="302" y="86" text-anchor="middle" font-size="9.5" fill="var(--err-text)">Bias thấp · Var cao</text>

        <text x="342" y="213" font-size="10.5" font-weight="700" fill="var(--accent)">Train</text>
        <text x="346" y="102" font-size="10.5" font-weight="700" fill="var(--err-text)">Test (GE)</text>

        <!-- Right Panel: Exact HUCE 5-sample ROC Curve -->
        <rect x="422" y="10" width="388" height="265" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="422" y="10" width="388" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="434" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">B. ĐƯỜNG CONG ROC &amp; AUC = 4/6 (ĐỀ HUCE)</text>

        <!-- ROC Plot box: x from 484 to 664 (width 180 -> step 90), y from 232 down to 64 (height 168 -> step 56) -->
        <!-- Shaded flat AUC polygon: (484,232)->(484,176)->(574,176)->(574,64)->(664,64)->(664,232) -->
        <polygon points="484,232 484,176 574,176 574,64 664,64 664,232" fill="var(--bg-accent-tint)"/>

        <!-- Grid lines -->
        <rect x="484" y="64" width="180" height="168" fill="none" stroke="var(--border-strong)" stroke-width="1"/>
        <line x1="574" y1="64" x2="574" y2="232" stroke="var(--border-light)" stroke-width="1"/>
        <line x1="484" y1="120" x2="664" y2="120" stroke="var(--border-light)" stroke-width="1"/>
        <line x1="484" y1="176" x2="664" y2="176" stroke="var(--border-light)" stroke-width="1"/>

        <!-- Random diagonal -->
        <line x1="484" y1="232" x2="664" y2="64" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="5 3"/>

        <!-- ROC Staircase -->
        <polyline points="484,232 484,176 574,176 574,120 574,64 664,64" fill="none" stroke="var(--accent)" stroke-width="2.6"/>

        <!-- Vertices -->
        <circle cx="484" cy="232" r="3.5" fill="var(--accent)"/>
        <circle cx="484" cy="176" r="3.5" fill="var(--accent)"/>
        <circle cx="574" cy="176" r="3.5" fill="var(--accent)"/>
        <circle cx="574" cy="120" r="3.5" fill="var(--accent)"/>
        <circle cx="574" cy="64" r="3.5" fill="var(--accent)"/>
        <circle cx="664" cy="64" r="3.5" fill="var(--accent)"/>
        <!-- Ideal point (0,1) -->
        <circle cx="484" cy="64" r="4.5" fill="var(--ok-text)"/>
        <text x="492" y="76" font-size="10" font-weight="700" fill="var(--ok-text)">Lý tưởng (0,1)</text>

        <!-- Axis labels -->
        <text x="484" y="247" text-anchor="middle" font-size="10" fill="var(--text-secondary)">0</text>
        <text x="574" y="247" text-anchor="middle" font-size="10" fill="var(--text-secondary)">0.5</text>
        <text x="664" y="247" text-anchor="middle" font-size="10" fill="var(--text-secondary)">1.0</text>
        <text x="574" y="264" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">FPR (bước +1/n₋)</text>

        <text x="476" y="235" text-anchor="end" font-size="10" fill="var(--text-secondary)">0</text>
        <text x="476" y="180" text-anchor="end" font-size="10" fill="var(--text-secondary)">1/3</text>
        <text x="476" y="124" text-anchor="end" font-size="10" fill="var(--text-secondary)">2/3</text>
        <text x="476" y="68" text-anchor="end" font-size="10" fill="var(--text-secondary)">1</text>
        <text x="444" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)" transform="rotate(-90 444 150)">TPR (+1/n₊)</text>

        <!-- Step list box on far right -->
        <rect x="676" y="64" width="124" height="168" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="738" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-primary)">Thứ tự giảm dần</text>
        <text x="684" y="102" font-size="10" fill="var(--ok-text)" font-weight="700">1. 0.90 Pos ↑</text>
        <text x="684" y="120" font-size="10" fill="var(--err-text)" font-weight="700">2. 0.75 Neg →</text>
        <text x="684" y="138" font-size="10" fill="var(--ok-text)" font-weight="700">3. 0.60 Pos ↑</text>
        <text x="684" y="156" font-size="10" fill="var(--ok-text)" font-weight="700">4. 0.45 Pos ↑</text>
        <text x="684" y="174" font-size="10" fill="var(--err-text)" font-weight="700">5. 0.20 Neg →</text>
        <line x1="684" y1="186" x2="792" y2="186" stroke="var(--border-default)" stroke-width="1"/>
        <text x="738" y="204" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">AUC = 4 / 6</text>
        <text x="738" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">≈ 0.6667</text>
      </svg>
    `,
    extra: {
      title: 'Hình 4.2: Sơ đồ chọn phương pháp tái lấy mẫu (slide Ch.4 trang 68)',
      caption:
        'Cách chọn chiến lược tái lấy mẫu theo cỡ mẫu và độ phức tạp mô hình. Dùng thêm Stratified CV khi lớp mất cân bằng và Grouped CV khi nhiều quan sát thuộc cùng một đối tượng.',
      svg: `
        <svg viewBox="0 0 820 220" width="100%" role="img" aria-label="Sơ đồ chọn chiến lược tái lấy mẫu Resampling Slide 68">
          <rect x="10" y="10" width="800" height="200" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
          <rect x="10" y="10" width="800" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
          <text x="22" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">SƠ ĐỒ CHỌN PHƯƠNG PHÁP TÁI LẤY MẪU (RESAMPLING — SLIDE 68)</text>

          <!-- Node 1: Fast LOO-CV? -->
          <rect x="26" y="64" width="166" height="44" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="109" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">1. Có công thức</text>
          <text x="109" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">Fast LOO-CV?</text>

          <!-- Yes -> LOO-CV -->
          <line x1="109" y1="108" x2="109" y2="148" stroke="var(--ok-text)" stroke-width="1.4"/>
          <polygon points="109,148 105,141 113,141" fill="var(--ok-text)"/>
          <text x="116" y="132" font-size="10" font-weight="700" fill="var(--ok-text)">Có</text>
          <rect x="26" y="150" width="166" height="44" fill="var(--ok-bg)" stroke="var(--ok-text)" stroke-width="1.4"/>
          <text x="109" y="169" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok-text)">Dùng LOO-CV</text>
          <text x="109" y="185" text-anchor="middle" font-size="9.5" fill="var(--ok-text)">(k = n · hầu như không chệch)</text>

          <!-- No -> Node 2 -->
          <line x1="192" y1="86" x2="236" y2="86" stroke="var(--text-primary)" stroke-width="1.4"/>
          <polygon points="236,86 229,82 229,90" fill="var(--text-primary)"/>
          <text x="213" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="var(--err-text)">Không</text>

          <!-- Node 2: Large sample? -->
          <rect x="238" y="64" width="166" height="44" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="321" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">2. Cỡ mẫu n lớn?</text>
          <text x="321" y="99" text-anchor="middle" font-size="10" fill="var(--text-secondary)">(Không bị lớp hiếm)</text>

          <!-- Yes -> Subsampling / k-fold small k -->
          <line x1="321" y1="108" x2="321" y2="148" stroke="var(--ok-text)" stroke-width="1.4"/>
          <polygon points="321,148 317,141 325,141" fill="var(--ok-text)"/>
          <text x="328" y="132" font-size="10" font-weight="700" fill="var(--ok-text)">Có</text>
          <rect x="238" y="150" width="166" height="44" fill="var(--ok-bg)" stroke="var(--ok-text)" stroke-width="1.4"/>
          <text x="321" y="169" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok-text)">Subsampling / k-fold</text>
          <text x="321" y="185" text-anchor="middle" font-size="9.5" fill="var(--ok-text)">(k nhỏ, vd 5-CV hoặc s = 0.8)</text>

          <!-- No -> Node 3 -->
          <line x1="404" y1="86" x2="448" y2="86" stroke="var(--text-primary)" stroke-width="1.4"/>
          <polygon points="448,86 441,82 441,90" fill="var(--text-primary)"/>
          <text x="425" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="var(--err-text)">Nhỏ</text>

          <!-- Node 3: Low complexity? -->
          <rect x="450" y="64" width="166" height="44" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="533" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">3. Độ phức tạp</text>
          <text x="533" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">mô hình thấp?</text>

          <!-- Yes -> B632+ -->
          <line x1="533" y1="108" x2="533" y2="148" stroke="var(--ok-text)" stroke-width="1.4"/>
          <polygon points="533,148 529,141 537,141" fill="var(--ok-text)"/>
          <text x="540" y="132" font-size="10" font-weight="700" fill="var(--ok-text)">Có</text>
          <rect x="450" y="150" width="166" height="44" fill="var(--warn-bg)" stroke="var(--warn-border)" stroke-width="1.4"/>
          <text x="533" y="169" text-anchor="middle" font-size="11" font-weight="700" fill="var(--warn-text)">B632+ Bootstrap</text>
          <text x="533" y="185" text-anchor="middle" font-size="9.5" fill="var(--warn-text)">hoặc Repeated k-fold CV</text>

          <!-- No -> Repeated CV / Subsampling -->
          <line x1="616" y1="86" x2="652" y2="86" stroke="var(--text-primary)" stroke-width="1.4"/>
          <polygon points="652,86 645,82 645,90" fill="var(--text-primary)"/>
          <text x="633" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="var(--err-text)">Cao</text>
          <rect x="654" y="64" width="142" height="130" fill="var(--ok-bg)" stroke="var(--ok-text)" stroke-width="1.4"/>
          <text x="725" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok-text)">Repeated CV</text>
          <text x="725" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok-text)">hoặc Subsampling</text>
          <line x1="666" y1="124" x2="784" y2="124" stroke="var(--ok-border)" stroke-width="1"/>
          <text x="725" y="144" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">n &lt; 200: Repeated CV</text>
          <text x="725" y="161" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Lệch lớp: Stratified</text>
          <text x="725" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Nhóm mẫu: Grouped</text>
        </svg>
      `
    }
  },

  5: {
    title: 'Hình 5.1: Vùng lân cận k-NN và khoảng cách Manhattan so với Euclid',
    caption:
      'Bên trái: với k = 3 có 2 điểm lớp B và 1 điểm lớp A nên mô hình chọn lớp B (67%); tăng k lên 7 làm vùng mở rộng và đổi sang lớp A. Bên phải: từ (1, 1) tới (5, 4), đi theo lưới (Manhattan) dài 4 + 3 = 7, còn đường chim bay (Euclid) dài 5.',
    svg: `
      <svg viewBox="0 0 820 265" width="100%" role="img" aria-label="Tập lân cận k-NN và khoảng cách Manhattan vs Euclid">
        <!-- Left Panel: k-NN neighborhoods -->
        <rect x="10" y="10" width="396" height="245" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="10" y="10" width="396" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="22" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">A. BIỂU QUYẾT ĐA SỐ TRONG N_k(x)</text>

        <!-- Outer k=7 circle -->
        <circle cx="195" cy="146" r="88" fill="var(--bg-surface)" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="5 3"/>
        <!-- Inner k=3 circle -->
        <circle cx="195" cy="146" r="46" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.8"/>

        <!-- Query point x_new -->
        <rect x="190" y="141" width="10" height="10" fill="var(--text-primary)"/>
        <text x="206" y="150" font-size="11" font-weight="700" fill="var(--text-primary)">x_new</text>

        <!-- Inside k=3: 2 Class B (navy circles), 1 Class A (red triangles) -->
        <circle cx="174" cy="126" r="5" fill="var(--accent)"/>
        <circle cx="218" cy="124" r="5" fill="var(--accent)"/>
        <polygon points="178,176 172,186 184,186" fill="var(--err-text)"/>

        <!-- In ring between k=3 and k=7: 3 Class A (red triangles), 1 Class B -->
        <polygon points="134,114 128,124 140,124" fill="var(--err-text)"/>
        <polygon points="130,174 124,184 136,184" fill="var(--err-text)"/>
        <polygon points="246,192 240,202 252,202" fill="var(--err-text)"/>
        <circle cx="264" cy="122" r="5" fill="var(--accent)"/>

        <!-- Outside points -->
        <circle cx="72" cy="88" r="5" fill="var(--accent)"/>
        <polygon points="326,96 320,106 332,106" fill="var(--err-text)"/>
        <polygon points="342,202 336,212 348,212" fill="var(--err-text)"/>

        <!-- Annotations -->
        <rect x="292" y="50" width="104" height="72" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="300" y="68" font-size="10.5" font-weight="700" fill="var(--accent)">k = 3: 2B, 1A</text>
        <text x="300" y="83" font-size="10" fill="var(--accent)">→ Chọn B (67%)</text>
        <line x1="298" y1="90" x2="390" y2="90" stroke="var(--border-light)" stroke-width="1"/>
        <text x="300" y="104" font-size="10.5" font-weight="700" fill="var(--err-text)">k = 7: 3B, 4A</text>
        <text x="300" y="117" font-size="10" fill="var(--err-text)">→ Chọn A (57%)</text>

        <text x="24" y="244" font-size="10" fill="var(--text-secondary)">● Lớp B (Virginica)   ▲ Lớp A (Versicolor)   ■ Điểm cần dự đoán</text>

        <!-- Right Panel: Manhattan vs Euclidean (Slide p.3) -->
        <rect x="422" y="10" width="388" height="245" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="422" y="10" width="388" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="434" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">B. MANHATTAN (q=1) VS EUCLID (q=2) — SLIDE P.3</text>

        <!-- Grid (1..6 x, 1..5 y): origin (470, 224), 48px per x, 36px per y -->
        <line x1="470" y1="224" x2="778" y2="224" stroke="var(--text-primary)" stroke-width="1.3"/>
        <line x1="470" y1="224" x2="470" y2="54" stroke="var(--text-primary)" stroke-width="1.3"/>
        <text x="782" y="228" font-size="11" font-weight="700" fill="var(--text-primary)">x₁</text>
        <text x="454" y="62" font-size="11" font-weight="700" fill="var(--text-primary)">x₂</text>

        <!-- Point A(1,1) -> (518, 188), Point B(5,4) -> (710, 80) -->
        <!-- Manhattan right-angle path -->
        <polyline points="518,188 710,188 710,80" fill="none" stroke="var(--err-text)" stroke-width="2.2" stroke-dasharray="6 3"/>
        <!-- Right angle marker -->
        <polyline points="698,188 698,176 710,176" fill="none" stroke="var(--err-text)" stroke-width="1.2"/>
        <!-- Euclidean straight segment -->
        <line x1="518" y1="188" x2="710" y2="80" stroke="var(--accent)" stroke-width="2.5"/>

        <circle cx="518" cy="188" r="5" fill="var(--text-primary)"/>
        <circle cx="710" cy="80" r="5" fill="var(--text-primary)"/>
        <text x="518" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">x̃ = (1, 1)</text>
        <text x="710" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">x = (5, 4)</text>

        <!-- Distance Labels -->
        <text x="614" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="var(--err-text)">|5 − 1| = 4</text>
        <text x="720" y="138" font-size="11" font-weight="700" fill="var(--err-text)">|4 − 1| = 3</text>
        <rect x="524" y="96" width="124" height="36" fill="var(--bg-accent-tint)" stroke="var(--accent-border)" stroke-width="1"/>
        <text x="586" y="111" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">Euclid (L₂) = √(4²+3²) = 5</text>
        <text x="586" y="125" text-anchor="middle" font-size="10" font-weight="700" fill="var(--err-text)">Manhattan (L₁) = 4+3 = 7</text>
      </svg>
    `
  },

  6: {
    title: 'Hình 6.1: Cây quyết định CART và chia vùng chữ nhật song song trục',
    caption:
      'Bên trái: mỗi nút chỉ kiểm tra một đặc trưng đơn lẻ; nhánh nét đứt minh họa phần bị hậu cắt tỉa CCP khi hệ số phạt α đủ lớn. Bên phải: không gian 2 chiều được cắt thành các hình chữ nhật Q_1, Q_2, Q_3 song song với hai trục tọa độ.',
    svg: `
      <svg viewBox="0 0 820 270" width="100%" role="img" aria-label="Cây quyết định CART và phân hoạch vùng chữ nhật song song trục">
        <!-- Left Panel: CART Binary Tree -->
        <rect x="10" y="10" width="404" height="250" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="10" y="10" width="404" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="22" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">A. CÂY NHỊ PHÂN CART &amp; CẮT TỈA CCP</text>

        <!-- Root Node -->
        <rect x="150" y="52" width="124" height="32" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="212" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">Root: x₁ &lt; 4.0 ?</text>

        <!-- Edges from Root -->
        <line x1="180" y1="84" x2="108" y2="128" stroke="var(--text-primary)" stroke-width="1.4"/>
        <line x1="244" y1="84" x2="310" y2="128" stroke="var(--text-primary)" stroke-width="1.4"/>
        <text x="128" y="106" font-size="10" font-weight="700" fill="var(--ok-text)">Đúng</text>
        <text x="286" y="106" font-size="10" font-weight="700" fill="var(--err-text)">Sai</text>

        <!-- Left Leaf Q1 -->
        <rect x="52" y="128" width="110" height="38" fill="var(--ok-bg)" stroke="var(--ok-text)" stroke-width="1.4"/>
        <text x="107" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok-text)">Lá Q₁</text>
        <text x="107" y="159" text-anchor="middle" font-size="10.5" fill="var(--ok-text)">Dự đoán c₁</text>

        <!-- Right Internal Node -->
        <rect x="248" y="128" width="124" height="32" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="310" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">Nút trong: x₂ &lt; 5.0 ?</text>

        <!-- Edges from Internal Node -->
        <line x1="286" y1="160" x2="230" y2="202" stroke="var(--text-primary)" stroke-width="1.4"/>
        <line x1="334" y1="160" x2="354" y2="202" stroke="var(--err-text)" stroke-width="1.3" stroke-dasharray="4 3"/>

        <!-- Leaf Q2 -->
        <rect x="176" y="202" width="96" height="38" fill="var(--ok-bg)" stroke="var(--ok-text)" stroke-width="1.4"/>
        <text x="224" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok-text)">Lá Q₂</text>
        <text x="224" y="233" text-anchor="middle" font-size="10.5" fill="var(--ok-text)">Dự đoán c₂</text>

        <!-- Leaf Q3 (prunable example) -->
        <rect x="296" y="202" width="104" height="38" fill="var(--warn-bg)" stroke="var(--warn-border)" stroke-width="1.3" stroke-dasharray="4 3"/>
        <text x="348" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="var(--warn-text)">Lá Q₃ (c₃)</text>
        <text x="348" y="233" text-anchor="middle" font-size="9.5" fill="var(--warn-text)">CCP cắt nếu α lớn</text>

        <!-- CCP note -->
        <rect x="24" y="192" width="136" height="48" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="92" y="208" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-primary)">|T| = số nút lá = 3</text>
        <text x="92" y="224" text-anchor="middle" font-size="10" fill="var(--text-secondary)">R_reg(T) = R_emp + α|T|</text>

        <!-- Right Panel: 2D Axis-Aligned Partition -->
        <rect x="430" y="10" width="380" height="250" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="430" y="10" width="380" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="442" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">B. PHÂN HOẠCH SONG SONG TRỤC (AXIS-ALIGNED)</text>

        <!-- Feature space box x: 484..774 (w=290), y: 58..224 (h=166) -->
        <!-- Q1: x1 < 4 (484..604) -->
        <rect x="484" y="58" width="120" height="166" fill="var(--ok-bg)" stroke="var(--text-primary)" stroke-width="1.2"/>
        <!-- Q2: x1 >= 4, x2 < 5 (604..774, y 142..224) -->
        <rect x="604" y="142" width="170" height="82" fill="var(--bg-accent-tint)" stroke="var(--text-primary)" stroke-width="1.2"/>
        <!-- Q3: x1 >= 4, x2 >= 5 (604..774, y 58..142) -->
        <rect x="604" y="58" width="170" height="84" fill="var(--warn-bg)" stroke="var(--text-primary)" stroke-width="1.2"/>

        <!-- Bold split lines -->
        <line x1="604" y1="58" x2="604" y2="224" stroke="var(--accent)" stroke-width="2.4"/>
        <line x1="604" y1="142" x2="774" y2="142" stroke="var(--accent)" stroke-width="2.4"/>

        <!-- Labels -->
        <text x="544" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok-text)">Q₁</text>
        <text x="544" y="155" text-anchor="middle" font-size="10.5" fill="var(--ok-text)">f(x) = c₁</text>

        <text x="689" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent)">Q₂</text>
        <text x="689" y="197" text-anchor="middle" font-size="10.5" fill="var(--accent)">f(x) = c₂</text>

        <text x="689" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn-text)">Q₃</text>
        <text x="689" y="113" text-anchor="middle" font-size="10.5" fill="var(--warn-text)">f(x) = c₃</text>

        <!-- Axis markers -->
        <text x="604" y="241" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">x₁ = 4.0</text>
        <text x="774" y="241" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-primary)">x₁ →</text>
        <text x="476" y="146" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent)">x₂ = 5</text>
        <text x="454" y="72" font-size="11" font-weight="700" fill="var(--text-primary)">x₂ ↑</text>
      </svg>
    `
  },

  7: {
    title: 'Hình 7.1: Kiến trúc Random Forest (Bootstrap, mtry, tổng hợp và OOB)',
    caption:
      'Mỗi cây huấn luyện độc lập trên mẫu bootstrap D[m] (khoảng 63.2% mẫu gốc) và rút ngẫu nhiên mtry đặc trưng ở mỗi nút chia để giảm tương quan ρ. Khoảng 36.8% mẫu ngoài túi OOB[m] dùng để chấm sai số miễn phí mà không bị lạc quan.',
    svg: `
      <svg viewBox="0 0 820 270" width="100%" role="img" aria-label="Kiến trúc Random Forest, Bootstrap OOB và tổng hợp dự đoán">
        <rect x="10" y="10" width="800" height="250" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="10" y="10" width="800" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="22" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">QUY TRÌNH BAGGING + FEATURE SUBSAMPLING (mtry) + ĐÁNH GIÁ OOB</text>

        <!-- Column 1: Original Dataset -->
        <rect x="26" y="96" width="118" height="84" fill="var(--bg-surface)" stroke="var(--text-primary)" stroke-width="1.4"/>
        <text x="85" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Tập dữ liệu D</text>
        <text x="85" y="142" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">n quan sát</text>
        <text x="85" y="158" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">p đặc trưng</text>

        <!-- Arrows to 3 Bootstrap rows -->
        <line x1="144" y1="138" x2="188" y2="74" stroke="var(--text-primary)" stroke-width="1.3"/>
        <line x1="144" y1="138" x2="188" y2="138" stroke="var(--text-primary)" stroke-width="1.3"/>
        <line x1="144" y1="138" x2="188" y2="202" stroke="var(--text-primary)" stroke-width="1.3"/>

        <!-- Column 2: Bootstrap samples (IB / OOB) -->
        <!-- Row 1 -->
        <rect x="190" y="52" width="150" height="44" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="265" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">Bootstrap D[1]</text>
        <text x="265" y="86" text-anchor="middle" font-size="10" fill="var(--text-secondary)">IB ≈ 63.2% · OOB ≈ 36.8%</text>

        <!-- Row 2 -->
        <rect x="190" y="116" width="150" height="44" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="265" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">Bootstrap D[2]</text>
        <text x="265" y="150" text-anchor="middle" font-size="10" fill="var(--text-secondary)">IB ≈ 63.2% · OOB ≈ 36.8%</text>

        <!-- Row 3 -->
        <rect x="190" y="180" width="150" height="44" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="265" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">Bootstrap D[M]</text>
        <text x="265" y="214" text-anchor="middle" font-size="10" fill="var(--text-secondary)">IB ≈ 63.2% · OOB ≈ 36.8%</text>

        <!-- Arrows to Trees -->
        <line x1="340" y1="74" x2="378" y2="74" stroke="var(--text-primary)" stroke-width="1.3"/>
        <polygon points="378,74 371,70 371,78" fill="var(--text-primary)"/>
        <line x1="340" y1="138" x2="378" y2="138" stroke="var(--text-primary)" stroke-width="1.3"/>
        <polygon points="378,138 371,134 371,142" fill="var(--text-primary)"/>
        <line x1="340" y1="202" x2="378" y2="202" stroke="var(--text-primary)" stroke-width="1.3"/>
        <polygon points="378,202 371,198 371,206" fill="var(--text-primary)"/>

        <!-- Column 3: Trees with mtry -->
        <rect x="380" y="52" width="176" height="44" fill="var(--bg-page)" stroke="var(--ok-text)" stroke-width="1.3"/>
        <text x="468" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok-text)">Cây CART b̂[1] (đầy đủ)</text>
        <text x="468" y="86" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Mỗi nút rút mtry ≤ p biến</text>

        <rect x="380" y="116" width="176" height="44" fill="var(--bg-page)" stroke="var(--ok-text)" stroke-width="1.3"/>
        <text x="468" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok-text)">Cây CART b̂[2] (đầy đủ)</text>
        <text x="468" y="150" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Giảm tương quan ρ giữa cây</text>

        <rect x="380" y="180" width="176" height="44" fill="var(--bg-page)" stroke="var(--ok-text)" stroke-width="1.3"/>
        <text x="468" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok-text)">Cây CART b̂[M] (đầy đủ)</text>
        <text x="468" y="214" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Phân loại: ⌊√p⌋ · Hồi quy: ⌊p/3⌋</text>

        <!-- Arrows to Aggregation -->
        <line x1="556" y1="74" x2="598" y2="112" stroke="var(--text-primary)" stroke-width="1.3"/>
        <line x1="556" y1="138" x2="598" y2="122" stroke="var(--text-primary)" stroke-width="1.3"/>
        <line x1="556" y1="202" x2="598" y2="132" stroke="var(--text-primary)" stroke-width="1.3"/>

        <!-- Column 4: Final Prediction & OOB -->
        <rect x="600" y="54" width="194" height="104" fill="var(--ok-bg)" stroke="var(--ok-text)" stroke-width="1.5"/>
        <text x="697" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ok-text)">Tổng hợp dự đoán f̂(x)</text>
        <text x="697" y="94" text-anchor="middle" font-size="10.5" fill="var(--text-primary)">Hồi quy: Trung bình (1/M)∑f̂[m]</text>
        <text x="697" y="112" text-anchor="middle" font-size="10.5" fill="var(--text-primary)">Phân loại: Biểu quyết đa số</text>
        <line x1="612" y1="124" x2="782" y2="124" stroke="var(--ok-border)" stroke-width="1"/>
        <text x="697" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">Var(f̂) = ρσ² + ((1−ρ)/M)σ²</text>

        <!-- OOB Evaluation box -->
        <rect x="600" y="172" width="194" height="66" fill="var(--warn-bg)" stroke="var(--warn-border)" stroke-width="1.3"/>
        <text x="697" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="var(--warn-text)">Đánh giá ngoài túi (OOB)</text>
        <text x="697" y="208" text-anchor="middle" font-size="10" fill="var(--warn-text)">Chỉ tổng hợp cây i ∈ OOB[m]</text>
        <text x="697" y="224" text-anchor="middle" font-size="10" fill="var(--warn-text)">Không chệch lạc quan · PFI</text>

        <!-- Dashed OOB arrow -->
        <line x1="556" y1="204" x2="600" y2="204" stroke="var(--warn-border)" stroke-width="1.3" stroke-dasharray="4 3"/>
        <polygon points="600,204 593,200 593,208" fill="var(--warn-border)"/>
      </svg>
    `
  },

  8: {
    title: 'Hình 8.1: Sơ đồ mạng MLP (Câu 10 Đề mẫu HUCE) và hàm ReLU so với Sigmoid',
    caption:
      'Bên trái: mạng 2 vào, 2 ẩn ReLU và 1 đầu ra theo đúng số liệu Câu 10 Đề gốc HUCE (nhớ nhân từng cột của ma trận W với x). Bên phải: ReLU giữ nguyên đạo hàm bằng 1 khi v > 0, còn đạo hàm Sigmoid tối đa chỉ đạt 0.25.',
    svg: `
      <svg viewBox="0 0 820 275" width="100%" role="img" aria-label="Sơ đồ mạng nơ-ron MLP Câu 10 HUCE và hàm kích hoạt ReLU vs Sigmoid">
        <!-- Left Panel: MLP Forward Pass Diagram -->
        <rect x="10" y="10" width="494" height="255" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="10" y="10" width="494" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="22" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">A. LAN TRUYỀN XUÔI MLP (CÂU 10 ĐỀ GỐC HUCE)</text>

        <!-- Column Headers -->
        <text x="72" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-secondary)">Tầng vào (x)</text>
        <text x="252" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">Tầng ẩn (ReLU)</text>
        <text x="434" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok-text)">Tầng ra (Identity)</text>

        <!-- Edges Input -> Hidden (Col 1: 3, 4 into H1; Col 2: -2, 1 into H2) -->
        <line x1="96" y1="104" x2="212" y2="104" stroke="var(--accent)" stroke-width="1.6"/>
        <line x1="96" y1="192" x2="212" y2="112" stroke="var(--accent)" stroke-width="1.6"/>
        <line x1="96" y1="104" x2="212" y2="184" stroke="var(--text-muted)" stroke-width="1.4" stroke-dasharray="5 3"/>
        <line x1="96" y1="192" x2="212" y2="192" stroke="var(--text-muted)" stroke-width="1.4" stroke-dasharray="5 3"/>

        <!-- Edge weight labels -->
        <rect x="132" y="88" width="40" height="16" fill="var(--bg-page)"/>
        <text x="152" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">w₁₁=3</text>
        <rect x="132" y="196" width="40" height="16" fill="var(--bg-page)"/>
        <text x="152" y="208" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-secondary)">w₂₂=1</text>
        <rect x="116" y="132" width="42" height="15" fill="var(--bg-page)"/>
        <text x="137" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-secondary)">w₁₂=−2</text>
        <rect x="156" y="152" width="38" height="15" fill="var(--bg-page)"/>
        <text x="175" y="163" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent)">w₂₁=4</text>

        <!-- Edges Hidden -> Output -->
        <line x1="292" y1="104" x2="394" y2="144" stroke="var(--ok-text)" stroke-width="1.6"/>
        <line x1="292" y1="192" x2="394" y2="152" stroke="var(--ok-text)" stroke-width="1.6"/>
        <text x="346" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok-text)">u₁ = 2</text>
        <text x="346" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok-text)">u₂ = −3</text>

        <!-- Input Nodes -->
        <rect x="44" y="84" width="52" height="40" fill="var(--bg-surface)" stroke="var(--text-primary)" stroke-width="1.4"/>
        <text x="70" y="101" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">x₁ = 2</text>
        <text x="70" y="116" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">đầu vào 1</text>

        <rect x="44" y="172" width="52" height="40" fill="var(--bg-surface)" stroke="var(--text-primary)" stroke-width="1.4"/>
        <text x="70" y="189" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">x₂ = −1</text>
        <text x="70" y="204" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">đầu vào 2</text>

        <!-- Hidden Nodes -->
        <rect x="212" y="76" width="80" height="58" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="252" y="93" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">Ẩn 1 (b₁=−5)</text>
        <text x="252" y="108" text-anchor="middle" font-size="10" fill="var(--text-primary)">z₁,in = −3</text>
        <text x="252" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="var(--err-text)">ReLU → 0</text>

        <rect x="212" y="164" width="80" height="58" fill="var(--bg-accent-tint)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="252" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">Ẩn 2 (b₂=+1)</text>
        <text x="252" y="196" text-anchor="middle" font-size="10" fill="var(--text-primary)">z₂,in = −4</text>
        <text x="252" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="var(--err-text)">ReLU → 0</text>

        <!-- Output Node -->
        <rect x="394" y="114" width="94" height="68" fill="var(--ok-bg)" stroke="var(--ok-text)" stroke-width="1.6"/>
        <text x="441" y="133" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok-text)">Đầu ra (c = 4)</text>
        <text x="441" y="150" text-anchor="middle" font-size="10" fill="var(--text-primary)">2(0) − 3(0) + 4</text>
        <text x="441" y="170" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ok-text)">f(x) = 4</text>

        <!-- Bottom note -->
        <text x="257" y="250" text-anchor="middle" font-size="10" font-weight="700" fill="var(--warn-text)">Quy tắc cột: Cột 1 của W = (3, 4)ᵀ → Ẩn 1; Cột 2 = (−2, 1)ᵀ → Ẩn 2</text>

        <!-- Right Panel: ReLU vs Sigmoid -->
        <rect x="520" y="10" width="290" height="255" fill="var(--bg-page)" stroke="var(--border-default)" stroke-width="1"/>
        <rect x="520" y="10" width="290" height="28" fill="var(--bg-surface)" stroke="var(--border-default)" stroke-width="1"/>
        <text x="532" y="29" font-size="12" font-weight="700" fill="var(--accent)" font-family="ui-monospace, monospace">B. HÀM KÍCH HOẠT ReLU VS SIGMOID</text>

        <!-- Axes centered at x=665, y=206 -->
        <line x1="544" y1="206" x2="790" y2="206" stroke="var(--text-primary)" stroke-width="1.3"/>
        <line x1="665" y1="226" x2="665" y2="56" stroke="var(--text-primary)" stroke-width="1.3"/>
        <text x="794" y="210" font-size="11" font-weight="700" fill="var(--text-primary)">v</text>
        <text x="673" y="66" font-size="11" font-weight="700" fill="var(--text-primary)">σ(v)</text>

        <!-- Reference y=1 at 142 -->
        <line x1="544" y1="142" x2="790" y2="142" stroke="var(--border-light)" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="658" y="146" text-anchor="end" font-size="10" fill="var(--text-secondary)">1</text>

        <!-- ReLU: flat 0 on left, slope 1 on right -->
        <polyline points="550,206 665,206 778,93" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
        <!-- Sigmoid: 0 -> 0.5 (174) -> 1 (142) -->
        <path d="M 550,204 C 605,203 638,196 665,174 C 692,152 725,145 780,144" fill="none" stroke="var(--err-text)" stroke-width="2" stroke-dasharray="5 3"/>

        <text x="746" y="90" font-size="11" font-weight="700" fill="var(--accent)">ReLU = max(0, v)</text>
        <text x="748" y="136" font-size="10.5" font-weight="700" fill="var(--err-text)">Sigmoid ∈ (0, 1)</text>
        <text x="665" y="248" text-anchor="middle" font-size="10" fill="var(--text-secondary)">ReLU': 1 (v &gt; 0) · Sigmoid': tối đa 0.25</text>
      </svg>
    `
  }
};

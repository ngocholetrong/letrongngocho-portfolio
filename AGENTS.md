# AGENTS.md — Lê Trọng Ngọc Hồ Portfolio (`letrongngocho.cv`)

Hướng dẫn chuẩn dành cho các AI coding agents (**Muse**, **Antigravity / AGY**, v.v.) khi đọc, chỉnh sửa mã nguồn và triển khai website Portfolio cá nhân này.

---

## 1. Tổng quan Dự án (Project Overview)

- **Chủ sở hữu:** Lê Trọng Ngọc Hồ — B2B Personal Company Profile
- **Domain Production:** `https://letrongngocho.cv`
- **Repository:** `ngocholetrong/letrongngocho-portfolio` (branch `main`, tự động deploy qua Vercel)
- **Tech Stack:** Zero-build Static Web — HTML5 + Tailwind CSS CDN (`3.4.17`, `darkMode: 'class'`) + Lucide Icons CDN (`0.460.0`) + Vanilla ES6 JS. Không có `package.json`, không có bundler (`vite`/`webpack`), không cần `npm install` hay bước build.
- **Ngôn ngữ & Giao diện:** Song ngữ **Tiếng Việt / English** (`vi` / `en`) và **Dark / Light Mode**. Luôn mặc định **Dark Mode + English (`en`)** trên mọi phiên truy cập mới nhờ `sessionStorage` (không dùng `localStorage`).
- **3 Hệ sinh thái Dịch vụ:**
  1. `vihat` — **ViHAT Solutions** (Sales Leader: Zalo OA/ZBS/Mini App, Tổng đài AI OMICall, eSMS)
  2. `vgs` — **VGS Digital / VietGlobal Supply** (BD Manager: Digital Marketing, KOC/KOL, UGC, Always-on Content, AI Visualization)
  3. `vcc` — **Viet ColdChain (VCC)** (Export Sales Leader: Nông sản sấy, sữa chua/sầu riêng sấy thăng hoa, chuỗi cung ứng lạnh & xuất khẩu B2B)

---

## 2. Bản đồ File (File Map)

| File / Thư mục | Vai trò & Quy tắc chỉnh sửa |
| :--- | :--- |
| `js/data.js` | **Single Source of Truth (`window.PORTFOLIO_DATA`)**. Sửa toàn bộ nội dung chữ, song ngữ `i18n.vi`/`i18n.en`, thông tin liên hệ `profile`, `trustBar`, 3 `solutions`, **7 `projects`** (7 case VGS Digital thực tế trích từ *VGS Profile.pdf*; đã xóa 4 dự án cũ `sentia-edu`, `vcc-agricultural-export`, `b2b-steel-triumph`, `customer-acquisition-b2b`), `credibility`, `socialProof` (10 logo đối tác + danh sách `events` kèm `images[]`, `time`, `location`, `coverClass`) tại đây. |
| `index.html` | Trang chủ **Bento OS Kinetic Workspace** (nền Carbon `#050507`, Dot Matrix + 3 dải Aurora Orbs + Canvas hạt tương tác `#kineticBgCanvas`, nhấn **Acid Lime `#BEF264` & Electric Violet `#A855F7`**, font `Space Grotesk` + `JetBrains Mono`). Sidebar trái siêu mảnh **`76px` Icon Rail** trên desktop (`xl+`), top bar gọn trên mobile/tablet, 3-band Hero Poster (3 thẻ hệ sinh thái dùng 3 logo tách nền `*-nobg.png`), Interactive Split-Stage `#solutions` (đặt tên theo giải pháp, không theo tên công ty), hàng ngang 12 cột `#case-studies`, Manifesto gõ chữ typewriter + 2×2 kinh nghiệm `#credibility`, 2 sự kiện/hàng `16:10` `#social-proof`, Split-Tone Acid Lime + Carbon Zalo Pass `#contact` + `#eventModal`. |
| `js/app.js` | Controller trang chủ: quản lý `sessionStorage` theme/lang, chuyển tab Interactive Split-Stage `#solutions` (`SOLUTION_TAB_NAMES`), ẩn bộ lọc `#projectFilters` khi chỉ còn 1 danh mục, typewriter cho quote Triết lý, mạng hạt `#kineticBgCanvas`, danh sách 4 sự kiện gần nhất + nút Xem thêm, và `#eventModal`. |
| `solution.html` & `js/solution.js` | Trang chi tiết Proposal đọc `?id=vihat`, `?id=vgs`, hoặc `?id=vcc` (style Bento OS Kinetic). |
| `case-study.html` & `js/case-study.js` | Trang chi tiết Case Study 7 chương đọc `?id=<id>` (7 dự án VGS thực tế: `vgs-orion-koc`, `vgs-guta-viral`, `vgs-hunghau-media`, `vgs-cgv-entertainment`, `vgs-pigeon-jonzac`, `vgs-ntpm-ai`, `vgs-temenos-german`; header 2 cột Bento Split, style Carbon `#0E0E12` + Acid Lime `#BEF264`). |
| `css/styles.css` | Design tokens **Bento OS Kinetic** Light/Dark, `.dot-matrix-bg`, `.bg-aurora-orb`, `.font-display` (`Space Grotesk`), `.font-youthful` (`Quicksand`), `.typewriter-cursor`, marquee ticker, spotlight card, **Hero Orbit animations**. |
| `assets/` | `hero-avatar-goz.jpg` (avatar chính ở Sidebar/Header, Hero center, Khối 4 About, `og:image` và các trang phụ), favicons (`favicon-32.png`, `favicon-64.png`, `apple-touch-icon.png`), ảnh sự kiện (`event-goz-team.jpg`, `event-goz-solo.jpg`, `event-vihat-retreat.jpg`, `event-ciie-2026.jpg`, `event-foodexpo-2026.jpg`, `event-vdca-2026-*.jpg`, `event-zalo-oa-2026.jpg`), `ecosystem-orbit-bg.jpg`. |
| `assets/logos/` | 3 logo hệ sinh thái Hero (`vihat.png`, `vgs.png`, `vcc.png` + 3 bản tách nền PNG trong suốt `vihat-nobg.png`, `vgs-nobg.png`, `vcc-nobg.png`) + 10 logo đối tác Khối 5 (`yhct-hcm.png`, `triumph.svg`, `canon-vn.png`, `giacatloi.png`, `tbsland.png`, `kimhaison.png`, `hanotour.png`, `grassroots.svg`, `aig-group.png`, `rockwaterbay.png`). |
| `assets/solutions/` | 22 ảnh minh họa trích xuất từ Proposal chính thức (`vihat-*`, `vgs-*`, `vcc-*`). |
| `vercel.json` | Cấu hình `cleanUrls: true`, `trailingSlash: false` và HTTP security headers — **KHÔNG sửa `vercel.json` trừ khi có yêu cầu rõ ràng**. |

---

## 3. Quy tắc Chỉnh sửa Bắt buộc (Editing Rules — DO / DON'T)

### Phải làm (DO)
1. **Giữ nguyên cấu trúc 6 khối & kiến trúc static:** Không thêm framework, không thêm bước build.
2. **Luôn đồng bộ song ngữ (`vi` và `en`)** trong `js/data.js` mỗi khi thêm/sửa nội dung.
3. **Luôn giữ mặc định Dark Mode + English (`en`)** bằng `sessionStorage` trong `js/app.js`, `js/solution.js`, `js/case-study.js`, `js/event.js` (không đổi sang `localStorage`).
4. **Kiểm tra Responsive & Theme:** Đảm bảo hiển thị tốt trên cả **Light / Dark mode** và **Mobile (`390px`) / Desktop (`1440px`)** (không tràn ngang, chú ý `min-w-0` và `truncate` ở các thẻ liên hệ).
5. **Hero Orbit (`index.html` + `css/styles.css`):**
   - Hiện có 11 icon chia đều: vòng trong 5 node cách `72°` (`0, 72, 144, 216, 288`), xoay `12s` CW; vòng ngoài 6 node cách `60°` từ `30°` (`30, 90, 150, 210, 270, 330`), xoay `18s` CCW.
   - Giữ `translate(-50%, -50%)` + `width: max-content; height: max-content` trên `.orbit-node-pos-*`, chỉ xoay thuần trên `.orbit-counter-*`, và **luôn giữ `animation-play-state: running !important`** (không bao giờ dừng khi rê chuột vào).
6. **Logo Đối tác (`js/data.js` → `socialProof.brands`):** Mặc định render trên nền trắng. Nếu thêm logo chữ trắng/sáng màu, thêm `darkBg: true` vào object logo đó (ví dụ `TBS Land` đang dùng `darkBg: true` trên nền `#1B1745`).
7. **Sự kiện & Hội thảo (`#eventsList` + `#eventModal`):**
   - Khối `#social-proof` hiển thị danh sách sự kiện với ảnh bìa cao (`aspect-[16/10]`), mặc định **chỉ hiện 4 sự kiện gần nhất** (sắp theo `date` giảm dần) và có nút **"Xem thêm / Thu gọn"** cho các sự kiện còn lại.
   - Bấm vào thẻ sự kiện sẽ mở popup `#eventModal` gồm slider nhiều ảnh (nếu có `images: [...]`, fallback về `[image]`) và thông tin có cấu trúc (`title`, `time`, `location`, `overview`, `highlights`). Có thể thêm `coverClass: 'object-cover object-top'` cho poster dọc.

### Tuyệt đối không làm (DON'T)
- **KHÔNG hiển thị mục "Vai trò của anh Hồ" (`ev_role`)** trong popup sự kiện `#eventModal` hay trang `event.html`.
- **KHÔNG thêm lại mục `#fieldPhotosGrid` ("Hình ảnh thực tế tại sự kiện")** tách rời bên dưới danh sách sự kiện.
- **KHÔNG thêm nút tải hoặc in PDF** (`.print-cv-btn`, `#printSolBtn`, `#printCsBtn`, `window.print()`) ở bất kỳ trang nào.
- **KHÔNG thêm nút Zalo / Gọi nổi** ở góc màn hình (`#floatingCta`).
- **KHÔNG thêm nhãn `Khối 02 ·` – `Khối 06 ·`** (hoặc `Block 02` – `Block 06`) vào tiêu đề các section, và **KHÔNG thêm lại dòng `Chốt Liên hệ Tức thì`** ở `#contact`.
- **KHÔNG ghi `TEAM 1 (PKD WAO)`** trong vai trò `Sales Leader` tại ViHAT Solutions.
- **KHÔNG thêm nút CTA vào cột trái Hero** — vị trí đó dành riêng cho 3 thẻ Trust Bar (`5+ năm`, `3 hệ sinh thái`, `200+ khách hàng`).
- **KHÔNG thêm lại mục "Email Công việc Theo Lĩnh vực" hay "Hệ sinh thái Website Chính thức"** vào `#contact`, và **KHÔNG lặp lại hàng icon MXH ở `<footer>`** (Footer chỉ gồm đúng 2 cụm: trái `© 2026 Lê Trọng Ngọc Hồ`, phải `Personal Company Profile.`).
- **KHÔNG thêm lại câu `"Tốt nghiệp chuyên ngành Quản trị Kinh doanh (ĐH Công nghiệp TP.HCM)"`** hay nhãn bằng cấp/trường học bên dưới đoạn quote Triết lý làm việc.
- **KHÔNG tự bịa số liệu KPI hoặc lời chứng thực (`testimonials`)** khi chưa có xác nhận từ chủ sở hữu.

---

## 4. Quy ước Commit & Quy trình Deploy (Workflow)

- **Commit message rõ ràng theo tiền tố:**
  - `content: ...` (sửa nội dung, thêm dự án, cập nhật logo/ảnh — ví dụ: `content: cập nhật dự án X`)
  - `style: ...` (chỉnh CSS, bố cục, Light/Dark mode)
  - `feat: ...` (thêm tính năng mới)
  - `fix: ...` (sửa lỗi)
  - `docs: ...` (cập nhật `README.md`, `AGENTS.md`)
- **Luồng triển khai chuẩn:**
  1. Đọc kỹ file liên quan (`js/data.js`, `css/styles.css`, `index.html`...) trước khi sửa.
  2. Sửa file, kiểm tra cú pháp JS/HTML không lỗi, đảm bảo giữ nguyên song ngữ `vi`/`en` và hiển thị tốt ở cả Dark/Light mode.
  3. Commit và push thẳng lên nhánh **`main`** của `ngocholetrong/letrongngocho-portfolio`.
  4. **Vercel tự động deploy** sau mỗi commit lên `main` (~30–60 giây) và cập nhật live tại `https://letrongngocho.cv`.
  5. Kiểm tra lại kết quả hiển thị trên `https://letrongngocho.cv`.

- Luồng Muse → GitHub → Vercel đã kiểm tra ngày 2026-12-16: đọc được AGENTS.md, js/data.js, vercel.json và push thử thành công.

# NHẬT QUANG — Giải pháp Điện Mặt Trời & Lưu trữ Năng lượng

> **Lưu ý:** Đây là **trang web mẫu (demo)** thuộc sản phẩm thiết kế và phát triển bởi **[NK làm web](https://nklamweb.com)**, được xuất bản tại địa chỉ [https://nangluong.nklamweb.com](https://nangluong.nklamweb.com). Nội dung, dự án và thông tin liên hệ trên trang mang tính minh họa cho doanh nghiệp lĩnh vực điện mặt trời áp mái và hệ thống lưu trữ năng lượng (BESS).

---

## Tổng quan dự án

Website doanh nghiệp **NHẬT QUANG** được xây dựng theo chuẩn hiện đại với **Next.js (App Router)**, **TypeScript** và **Tailwind CSS v4**, tối ưu hiển thị đồng bộ trên cả Desktop và Mobile, tốc độ tải nhanh và sẵn sàng triển khai dạng trang tĩnh (Static Export) trên **GitHub Pages**.

### Các trang & tính năng chính

- **Trang chủ (`/`):** Banner Hero toàn màn hình, giới thiệu năng lực cốt lõi, giải pháp điện mặt trời gia đình & doanh nghiệp, công trình tiêu biểu (carousel mượt trên mobile), công cụ tính toán tiết kiệm điện, tin tức nổi bật và lời kêu gọi tư vấn khảo sát.
- **Về chúng tôi (`/ve-chung-toi`):** Hồ sơ năng lực, quy trình triển khai 4 bước chuẩn kỹ thuật, hình ảnh đội ngũ kỹ sư, showroom và kho thiết bị (slider tương tác).
- **Giải pháp (`/giai-phap`):** Các gói giải pháp dân dụng, thương mại và lưu trữ BESS, **công cụ tính toán hệ thống điện mặt trời thời gian thực** (công suất kWp, sản lượng ước tính, mức tiết kiệm, thời gian hoàn vốn) và mục Câu hỏi thường gặp (FAQ Accordion).
- **Dự án (`/du-an`):** Danh mục 11 công trình thực tế có bộ lọc theo nhóm hạng mục (Tất cả, Hộ gia đình, Thương mại & Văn phòng, Nhà xưởng & Lưu trữ), tìm kiếm nhanh và phân tích chuyên sâu dự án tiêu biểu tại Tân Uyên.
- **Tin tức (`/tin-tuc` & `/tin-tuc/[slug]`):** Hệ thống bài viết kỹ thuật & tư vấn đầu tư điện mặt trời hỗ trợ lọc danh mục, tìm kiếm, phân trang và trang chi tiết bài viết tĩnh (`generateStaticParams`) kèm bài viết liên quan.
- **Liên hệ (`/lien-he`):** Biểu mẫu đăng ký khảo sát miễn phí với custom selectbox, thông tin văn phòng và khu vực phục vụ 3 miền.
- **Trải nghiệm người dùng (UX):**
  - Thanh thông báo bản quyền demo `.demo-notice` cố định phía trên thanh điều hướng `sticky`.
  - Tìm kiếm toàn trang (Desktop & Mobile), menu điều hướng di động dạng ngăn kéo mượt mà, nút quay về đầu trang.
  - Hiệu ứng chuyển trang và chuyển động tự nhiên bằng `motion/react`.
  - Ảnh tĩnh 3x hiển thị mượt mà với hiệu ứng fade-in, đầy đủ bộ favicon (`favicon.ico`, `icon.png`, `apple-touch-icon.png`) và thẻ SEO Open Graph / Twitter Card.

---

## Công nghệ sử dụng

- **Framework:** Next.js 15 (App Router)
- **Ngôn ngữ:** TypeScript
- **Giao diện & Styling:** Tailwind CSS v4
- **Hiệu ứng & Icon:** Motion (`motion/react`), Lucide React (`lucide-react`)
- **Triển khai tĩnh:** GitHub Actions + GitHub Pages (`output: "export"`)

---

## Hướng dẫn chạy Local

### 1. Cài đặt thư viện

```bash
npm install
```

### 2. Chạy môi trường phát triển (Development)

```bash
npm run dev
```

Mở trình duyệt và truy cập [http://localhost:3000](http://localhost:3000).

### 3. Build chế độ tiêu chuẩn (Standalone)

```bash
npm run build
npm run start
```

### 4. Build xuất tĩnh cho GitHub Pages (`out/`)

```bash
npm run build:gh-pages
```

Lệnh này chạy `GITHUB_PAGES=true next build`, tự động bật `output: "export"`, `trailingSlash: true` cùng custom image loader và xuất toàn bộ tệp tĩnh vào thư mục `out/` (đã bao gồm `out/CNAME` và `out/.nojekyll`).

---

## Hướng dẫn cấu hình GitHub Pages & Cloudflare DNS

Dự án đã tích hợp sẵn workflow `.github/workflows/deploy.yml`, tệp `CNAME` (`nangluong.nklamweb.com`) và `public/.nojekyll`.

### Bước 1: Kích hoạt GitHub Pages trên Repository

1. Đẩy toàn bộ mã nguồn lên nhánh `main` của repository trên GitHub.
2. Vào **Settings → Pages** trong repository:
   - Tại mục **Build and deployment → Source**, chọn **GitHub Actions**.
3. Workflow **Deploy Next.js to GitHub Pages** sẽ tự động chạy mỗi khi có commit mới lên nhánh `main` (hoặc bấm chạy thủ công tại tab **Actions**).

### Bước 2: Cấu hình DNS trên Cloudflare cho `nangluong.nklamweb.com`

1. Đăng nhập **Cloudflare Dashboard**, chọn tên miền `nklamweb.com` → mục **DNS → Records**.
2. Thêm bản ghi **CNAME** mới:
   - **Type:** `CNAME`
   - **Name:** `nangluong`
   - **Target:** `<ten-tai-khoan-github>.github.io` (ví dụ: `ngockiem.github.io`)
   - **Proxy status:** Chọn **DNS only (đám mây xám — TẮT Proxy)** trong lúc xác thực tên miền và cấp chứng chỉ SSL của GitHub Pages.
3. Lưu lại bản ghi DNS và chờ từ 1–10 phút để DNS cập nhật.

### Bước 3: Xác thực tên miền & Bật Enforce HTTPS trên GitHub Pages

1. Quay lại **Settings → Pages** trên GitHub.
2. Kiểm tra mục **Custom domain** đã hiển thị `nangluong.nklamweb.com` (được tự động nhận từ tệp `CNAME`) và trạng thái **DNS check successful**.
3. Sau khi GitHub hoàn tất cấp chứng chỉ TLS/SSL miễn phí (thường mất vài phút sau khi tắt Proxy Cloudflare), tích chọn **Enforce HTTPS**.
4. Khi trang đã hoạt động ổn định với HTTPS tại `https://nangluong.nklamweb.com`, bạn có thể giữ nguyên chế độ **DNS only** (khuyến nghị để gia hạn SSL tự động ổn định) hoặc bật lại Proxy Cloudflare với chế độ SSL **Full (strict)**.

---

## Bản quyền Demo

Sản phẩm website mẫu thuộc bản quyền thiết kế của **[NK làm web](https://nklamweb.com)**.

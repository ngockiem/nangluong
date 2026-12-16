# NHẬT QUANG — Hướng dẫn gắn ảnh 3x Retina vào Website

Tài liệu này dành cho **AI hoặc lập trình viên** khi triển khai code chính thức (Static HTML, Next.js, Astro, WordPress, v.v.), giúp gắn chính xác từng file ảnh **3x Retina** đã tách sẵn vào đúng vị trí, đúng tỷ lệ khung hình trên toàn bộ website **NHẬT QUANG**.

---

## 1. Quy ước chung khi gắn ảnh

- **Kích thước file**: Tất cả ảnh trong `images/homepage-3x/` và `images/subpages-3x/` đã được cắt và xuất theo tỷ lệ **3x** so với kích thước hiển thị CSS trên màn hình Desktop `1280px`.
- **CSS / Tailwind**: Giữ nguyên class `w-full h-full object-cover` (hoặc `object-cover object-center`) trên thẻ `<img>` và giữ đúng class `aspect-[...]` trên thẻ cha để ảnh không bị méo trên mọi kích thước màn hình (Desktop & Mobile).
- **Retina / Responsive (`srcset` hoặc Next.js `<Image>`)**:
  - Có thể dùng trực tiếp file `3x` làm `src` chính (đã tối ưu dung lượng < 1.5 MB), hoặc tạo thêm bản `1x` / `2x` và khai báo `srcset="... 1x, ... 2x, ... 3x"`.
- **Favicon**: Dùng `images/favicon_nhat_quang.jpg` (chuyển sang `.ico` / `.png` 32x32, 180x180 `apple-touch-icon` khi build production).

---

## 2. Bảng ánh xạ ảnh Trang chủ (`images/homepage-3x/`)

Áp dụng cho `screens/homepage-desktop/NovaSolarHomepage.html` và `screens/homepage-mobile/NovaSolarHomepageMobile.html`.

| # | File ảnh (3x) | Kích thước 3x (px) | Kích thước web 1x | Vị trí gắn trên Trang chủ | `alt` gợi ý |
|---|---|---|---|---|---|
| 1 | `images/homepage-3x/home_hero_solar_architecture.jpg` | `3840 × 2400` | `1280 × 800` | **Section 02 — Hero** (`#trang-chu`), ảnh nền toàn màn hình | Hệ thống điện mặt trời áp mái trên công trình kiến trúc hiện đại tại Việt Nam |
| 2 | `images/homepage-3x/home_residential_solar_solution.jpg` | `1776 × 1110` | `592 × 370` | **Section 04 — Solutions** (`#giai-phap`), thẻ trái *Điện mặt trời hộ gia đình* (`aspect-[16/10]`) | Nhà cấp 4 hiện đại tại Việt Nam lắp đặt điện mặt trời áp mái |
| 3 | `images/homepage-3x/home_industrial_solar_solution.jpg` | `1776 × 1110` | `592 × 370` | **Section 04 — Solutions** (`#giai-phap`), thẻ phải *Điện mặt trời doanh nghiệp* (`aspect-[16/10]`) | Hệ thống điện mặt trời áp mái nhà xưởng quy mô vừa tại Việt Nam |
| 4 | `images/homepage-3x/home_high_efficiency_solar_array.jpg` | `3648 × 1563` | `1216 × 521` | **Section 05 — Technology** (`#cong-nghe`), banner ngang `aspect-[21/9]` | Hệ thống tấm pin quang điện hiệu suất cao |
| 5 | `images/homepage-3x/home_solar_installation_process.jpg` | `1464 × 1098` | `488 × 366` | **Section 06 — How It Works**, ảnh cột phải quy trình 5 bước (`aspect-[4/3]`) | Đội ngũ kỹ sư lắp đặt tấm pin mặt trời trên mái |
| 6 | `images/homepage-3x/home_project_garment_factory.jpg` | `2097 × 1170` | `699 × 390` | **Section 07 — Featured Projects** (`#du-an`), thẻ 1 *Xí nghiệp May mặc Tân Bình* (`lg:col-span-7`) | Hệ thống điện mặt trời xí nghiệp may mặc tại TP.HCM |
| 7 | `images/homepage-3x/home_project_thu_duc_townhouse.jpg` | `1479 × 1170` | `493 × 390` | **Section 07 — Featured Projects** (`#du-an`), thẻ 2 *Nhà phố Gia đình Thủ Đức* (`lg:col-span-5`) | Điện mặt trời áp mái nhà phố tại Thủ Đức |
| 8 | `images/homepage-3x/home_project_da_nang_office.jpg` | `1479 × 1566` | `493 × 522` | **Section 07 — Featured Projects** (`#du-an`), thẻ 3 *Văn phòng Công ty Nội thất* (`lg:col-span-5`) | Hệ thống điện mặt trời văn phòng công ty tại Đà Nẵng |
| 9 | `images/homepage-3x/home_project_mechanical_workshop_bess.jpg` | `2097 × 1566` | `699 × 522` | **Section 07 — Featured Projects** (`#du-an`), thẻ 4 *Xưởng Cơ khí Gia công* (`lg:col-span-7`) | Hệ thống điện mặt trời kết hợp lưu trữ tại xưởng cơ khí Bình Dương |
| 10 | `images/homepage-3x/home_energy_calculator_banner.jpg` | `3840 × 1308` | `1280 × 436` | **Section 08 — Energy Calculator Banner** (`#uoc-tinh`), ảnh nền section | Hệ thống điện mặt trời dưới ánh nắng mai |
| 11 | `images/homepage-3x/home_engineering_team.jpg` | `864 × 1152` | `288 × 384` | **Section 09 — Why Choose Us** (`#ve-chung-toi`), ảnh dọc trái (`aspect-[3/4]`) | Đội ngũ kỹ sư điện mặt trời Nhật Quang |
| 12 | `images/homepage-3x/home_residential_rooftop_solar.jpg` | `864 × 1152` | `288 × 384` | **Section 09 — Why Choose Us** (`#ve-chung-toi`), ảnh dọc phải (`aspect-[3/4]`) | Công trình nhà phố lắp đặt điện mặt trời |
| 13 | `images/homepage-3x/home_news_residential_solar_guide.jpg` | `1152 × 864` | `384 × 288` | **Section 10 — Insights & News** (`#tin-tuc`), bài viết 1 (`aspect-[4/3]`) | Lắp đặt điện mặt trời cho hộ gia đình |
| 14 | `images/homepage-3x/home_news_factory_rooftop_solar.jpg` | `1152 × 864` | `384 × 288` | **Section 10 — Insights & News** (`#tin-tuc`), bài viết 2 (`aspect-[4/3]`) | Điện mặt trời áp mái cho nhà xưởng |
| 15 | `images/homepage-3x/home_news_battery_energy_storage.jpg` | `1152 × 864` | `384 × 288` | **Section 10 — Insights & News** (`#tin-tuc`), bài viết 3 (`aspect-[4/3]`) | Hệ thống pin lưu trữ năng lượng BESS |
| 16 | `images/homepage-3x/home_consultation_cta_banner.jpg` | `3840 × 1362` | `1280 × 454` | **Section 11 — Final CTA** (`#tu-van`), ảnh nền banner cuối trang | Công trình điện mặt trời vào giờ vàng |

---

## 3. Bảng ánh xạ ảnh Các trang con (`images/subpages-3x/`)

### 3.1. Trang Về chúng tôi (`VeChungToi.html` & `VeChungToiMobile.html`)

| # | File ảnh (3x) | Kích thước 3x (px) | Kích thước web 1x | Vị trí gắn trên trang |
|---|---|---|---|---|
| 1 | `images/subpages-3x/about_hero_engineers.jpg` | `1530 × 1608` | `510 × 536` | **Hero Section** — Ảnh chính bên phải |
| 2 | `images/subpages-3x/about_office_facade.jpg` | `1770 × 1326` | `590 × 442` | **Cơ sở vật chất** — Tab 1: *Văn phòng & Showroom* |
| 3 | `images/subpages-3x/about_equipment_warehouse.jpg` | `1770 × 1326` | `590 × 442` | **Cơ sở vật chất** — Tab 2: *Kho thiết bị chính hãng* |
| 4 | `images/subpages-3x/about_engineering_team.jpg` | `1770 × 1326` | `590 × 442` | **Cơ sở vật chất** — Tab 3: *Đội ngũ kỹ sư* |
| 5 | `images/subpages-3x/about_step_01_site_survey.jpg` | `1776 × 1110` | `592 × 370` | **Quy trình làm việc** — Bước 01: *Khảo sát mái thực tế* |
| 6 | `images/subpages-3x/about_step_02_system_design.jpg` | `1776 × 1110` | `592 × 370` | **Quy trình làm việc** — Bước 02: *Thiết kế kỹ thuật* |
| 7 | `images/subpages-3x/about_step_03_installation.jpg` | `1776 × 1110` | `592 × 370` | **Quy trình làm việc** — Bước 03: *Thi công lắp đặt* |
| 8 | `images/subpages-3x/about_step_04_testing_handover.jpg` | `1776 × 1110` | `592 × 370` | **Quy trình làm việc** — Bước 04: *Kiểm định & Bàn giao* |

> **Lưu ý**: Các ảnh dùng chung ở phần Gallery & CTA cuối trang Về chúng tôi lấy lại từ bộ `homepage-3x` (ví dụ `home_consultation_cta_banner.jpg`, `home_project_*.jpg`, `home_residential_rooftop_solar.jpg`).

### 3.2. Trang Giải pháp (`GiaiPhap.html` & `GiaiPhapMobile.html`)

| # | File ảnh (3x) | Kích thước 3x (px) | Kích thước web 1x | Vị trí gắn trên trang |
|---|---|---|---|---|
| 1 | `images/subpages-3x/solutions_residential_portrait.jpg` | `858 × 1074` | `286 × 358` | **2 Thẻ Giải pháp cốt lõi** — Thẻ dọc *Hộ gia đình* |
| 2 | `images/subpages-3x/solutions_industrial_portrait.jpg` | `858 × 1074` | `286 × 358` | **2 Thẻ Giải pháp cốt lõi** — Thẻ dọc *Doanh nghiệp & Xưởng* |

### 3.3. Trang Dự án (`DuAn.html` & `DuAnMobile.html`)

| # | File ảnh (3x) | Kích thước 3x (px) | Kích thước web 1x | Vị trí gắn trên trang |
|---|---|---|---|---|
| 1 | `images/subpages-3x/projects_hanoi_furniture_showroom.jpg` | `1146 × 717` | `382 × 239` | **Lưới dự án** — *Showroom Nội thất Long Biên, Hà Nội* |
| 2 | `images/subpages-3x/projects_can_tho_bungalow.jpg` | `1146 × 717` | `382 × 239` | **Lưới dự án** — *Nhà cấp 4 mái Thái, Cần Thơ* |
| 3 | `images/subpages-3x/projects_nha_trang_coastal_hotel.jpg` | `1146 × 717` | `382 × 239` | **Lưới dự án** — *Khách sạn ven biển, Nha Trang* |
| 4 | `images/subpages-3x/projects_bac_ninh_garment_factory.jpg` | `1146 × 717` | `382 × 239` | **Lưới dự án** — *Xưởng may xuất khẩu, Bắc Ninh* |
| 5 | `images/subpages-3x/projects_binh_thanh_townhouse.jpg` | `1146 × 717` | `382 × 239` | **Lưới dự án** — *Nhà phố Bình Thạnh, TP.HCM* |

> **Lưu ý**: 6 thẻ dự án còn lại trên trang Dự án dùng lại các ảnh dự án đã có trong `homepage-3x` (`home_project_thu_duc_townhouse.jpg`, `home_project_garment_factory.jpg`, `home_project_da_nang_office.jpg`, `home_project_mechanical_workshop_bess.jpg`, `home_residential_rooftop_solar.jpg`, `home_industrial_solar_solution.jpg`).

### 3.4. Trang Tin tức, Chi tiết bài viết & Liên hệ

| # | File ảnh (3x) | Kích thước 3x (px) | Kích thước web 1x | Vị trí gắn trên trang |
|---|---|---|---|---|
| 1 | `images/subpages-3x/news_system_maintenance_guide.jpg` | `1770 × 996` | `590 × 332` | **Tin tức (`TinTuc.html`)** — Ảnh bìa bài số 4 (*Quy trình bảo trì định kỳ*) |
| 2 | `images/subpages-3x/article_residential_solar_cover.jpg` | `2490 × 1398` | `830 × 466` | **Chi tiết bài viết (`ChiTietBaiViet.html`)** — Ảnh cover đầu bài (`aspect-[16/9]`) |
| 3 | `images/subpages-3x/contact_office_facade.jpg` | `1458 × 912` | `486 × 304` | **Liên hệ (`LienHe.html`)** — Ảnh văn phòng Nhật Quang bên cạnh form liên hệ |

---

## 4. Checklist kiểm tra nhanh cho AI trước khi bàn giao code

1. Kiểm tra mọi đường dẫn `<img src="...">` không chứa đường dẫn tuyệt đối `/workspace/...`, mà dùng đường dẫn tương đối hoặc `/assets/images/...` theo cấu trúc thư mục build.
2. Tất cả ảnh bài viết trong `TinTuc.html` và `ChiTietBaiViet.html` đều phải giữ tỷ lệ `aspect-[16/9]` với `object-cover`.
3. Kiểm tra thẻ `<link rel="icon">` đã trỏ về favicon được convert từ `images/favicon_nhat_quang.jpg`.

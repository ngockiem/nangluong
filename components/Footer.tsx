import Link from 'next/link';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer
      id="lien-he-footer"
      className="bg-deep-navy text-on-secondary border-t border-outline-dark"
    >
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl pt-section-sm lg:pt-section-md pb-section-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl pb-gutter-xl border-b border-outline-dark">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <Link
              href="/"
              className="inline-flex items-center self-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-energy-blue rounded-sm"
            >
              <BrandLogo />
            </Link>
            <p className="font-body text-body-sm text-on-surface-dark-muted max-w-sm">
              Đơn vị tư vấn, thiết kế và thi công hệ thống điện mặt trời &amp; lưu trữ năng lượng cho hộ gia đình và doanh nghiệp tại Việt Nam.
            </p>
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <Link
                href="/lien-he"
                className="font-label text-label-md text-solar-yellow hover:text-on-secondary transition-colors"
              >
                Zalo
              </Link>
              <Link
                href="/lien-he"
                className="font-label text-label-md text-on-surface-dark-muted hover:text-on-secondary transition-colors"
              >
                Facebook
              </Link>
              <Link
                href="/lien-he"
                className="font-label text-label-md text-on-surface-dark-muted hover:text-on-secondary transition-colors"
              >
                LinkedIn
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h4 className="font-label text-label-md text-on-secondary uppercase mb-1">
              Điều hướng
            </h4>
            <Link
              href="/"
              className="font-body text-body-sm text-on-surface-dark-muted hover:text-on-secondary transition-colors"
            >
              Trang chủ
            </Link>
            <Link
              href="/ve-chung-toi"
              className="font-body text-body-sm text-on-surface-dark-muted hover:text-on-secondary transition-colors"
            >
              Về chúng tôi
            </Link>
            <Link
              href="/giai-phap"
              className="font-body text-body-sm text-on-surface-dark-muted hover:text-on-secondary transition-colors"
            >
              Giải pháp
            </Link>
            <Link
              href="/du-an"
              className="font-body text-body-sm text-on-surface-dark-muted hover:text-on-secondary transition-colors"
            >
              Dự án
            </Link>
            <Link
              href="/tin-tuc"
              className="font-body text-body-sm text-on-surface-dark-muted hover:text-on-secondary transition-colors"
            >
              Tin tức
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h4 className="font-label text-label-md text-on-secondary uppercase mb-1">
              Giải pháp
            </h4>
            <Link
              href="/giai-phap#goi-giai-phap"
              className="font-body text-body-sm text-on-surface-dark-muted hover:text-on-secondary transition-colors"
            >
              Điện mặt trời hộ gia đình
            </Link>
            <Link
              href="/giai-phap#goi-giai-phap"
              className="font-body text-body-sm text-on-surface-dark-muted hover:text-on-secondary transition-colors"
            >
              Điện mặt trời nhà xưởng
            </Link>
            <Link
              href="/giai-phap#mo-hinh-he-thong"
              className="font-body text-body-sm text-on-surface-dark-muted hover:text-on-secondary transition-colors"
            >
              Hệ thống lưu trữ BESS
            </Link>
            <Link
              href="/giai-phap#cong-cu-uoc-tinh"
              className="font-body text-body-sm text-on-surface-dark-muted hover:text-on-secondary transition-colors"
            >
              Ước tính năng lượng
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h4 className="font-label text-label-md text-on-secondary uppercase mb-1">
              Liên hệ
            </h4>
            <p className="font-body text-body-sm text-on-surface-dark-muted">
              Tòa nhà Nhật Quang, TP. Thủ Đức, TP. Hồ Chí Minh
            </p>
            <p className="font-label text-label-md text-on-secondary tabular-nums">
              Hotline: 1900 0000 (Mẫu)
            </p>
            <p className="font-body text-body-sm text-on-surface-dark-muted">
              lienhe@nhatquang.vn
            </p>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm sm:gap-gutter-md font-body text-body-sm text-on-surface-dark-muted">
          <p>© 2026 CÔNG TY ĐIỆN MẶT TRỜI NHẬT QUANG (Tên mẫu). Mọi quyền được bảo lưu.</p>
          <p>GPKD số: 03XXXXXXXX (Thông tin mẫu)</p>
        </div>
      </div>
    </footer>
  );
}

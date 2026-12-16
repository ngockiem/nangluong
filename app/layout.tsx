import type { Metadata } from 'next';
import { Be_Vietnam_Pro, Inter, Manrope } from 'next/font/google';
import './globals.css';
import { DemoNotice } from '@/components/DemoNotice';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';
import { PageTransition } from '@/components/PageTransition';

const manrope = Manrope({
  subsets: ['latin', 'vietnamese'],
  weight: ['600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nangluong.nklamweb.com'),
  title: {
    default: 'NHẬT QUANG — Giải pháp Điện Mặt Trời & Lưu trữ Năng lượng',
    template: '%s | NHẬT QUANG',
  },
  description:
    'Giải pháp điện mặt trời áp mái thông minh, hòa lưới bám tải và lưu trữ năng lượng BESS cho hộ gia đình, văn phòng và nhà xưởng SME tại Việt Nam.',
  keywords: [
    'điện mặt trời',
    'điện mặt trời áp mái',
    'điện mặt trời hộ gia đình',
    'điện mặt trời nhà xưởng',
    'pin lưu trữ BESS',
    'biến tần hybrid',
    'Nhật Quang',
  ],
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://nangluong.nklamweb.com',
    siteName: 'NHẬT QUANG — Giải pháp Điện Mặt Trời',
    title: 'NHẬT QUANG — Giải pháp Điện Mặt Trời & Lưu trữ Năng lượng',
    description:
      'Giải pháp điện mặt trời áp mái thông minh, hòa lưới bám tải và lưu trữ năng lượng BESS cho hộ gia đình, văn phòng và nhà xưởng SME tại Việt Nam.',
    images: [
      {
        url: '/images/home_hero_solar_architecture_3840x2400_3x.webp',
        width: 1920,
        height: 1200,
        alt: 'NHẬT QUANG — Hệ thống điện mặt trời áp mái hiện đại tại Việt Nam',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NHẬT QUANG — Giải pháp Điện Mặt Trời & Lưu trữ Năng lượng',
    description:
      'Giải pháp điện mặt trời áp mái thông minh và lưu trữ năng lượng cho hộ gia đình và doanh nghiệp Việt Nam.',
    images: ['/images/home_hero_solar_architecture_3840x2400_3x.webp'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`scroll-smooth ${manrope.variable} ${beVietnamPro.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased selection:bg-energy-blue selection:text-on-primary overflow-x-clip">
        <DemoNotice />
        <Header />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}

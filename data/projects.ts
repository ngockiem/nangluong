export type ProjectCategory = 'residential' | 'commercial' | 'factory';

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  categoryLabel: string;
  date: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  capacity: string;
  metricLabel: string;
  metricValue: string;
}

export interface HomeFeaturedProject {
  id: string;
  meta: string;
  title: string;
  image: string;
  imageAlt: string;
  colSpanClass: string;
  minHeightClass: string;
}

export const HOME_FEATURED_PROJECTS: HomeFeaturedProject[] = [
  {
    id: 'tan-binh-garment',
    meta: 'TP.HCM · 120 kWp',
    title: 'Xí nghiệp May mặc Tân Bình',
    image: '/images/home_project_tan_binh_garment_factory_2097x1170_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời xí nghiệp may mặc tại TP.HCM',
    colSpanClass: 'lg:col-span-7',
    minHeightClass: 'min-h-[380px]',
  },
  {
    id: 'thu-duc-townhouse',
    meta: 'Thủ Đức, TP.HCM · 8 kWp',
    title: 'Nhà phố Gia đình Thủ Đức',
    image: '/images/home_project_thu_duc_townhouse_1479x1170_3x.webp',
    imageAlt: 'Điện mặt trời áp mái nhà phố tại Thủ Đức',
    colSpanClass: 'lg:col-span-5',
    minHeightClass: 'min-h-[380px]',
  },
  {
    id: 'da-nang-office',
    meta: 'Đà Nẵng · 35 kWp',
    title: 'Văn phòng Công ty Nội thất',
    image: '/images/home_project_da_nang_interior_office_1479x1566_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời văn phòng công ty tại Đà Nẵng',
    colSpanClass: 'lg:col-span-5',
    minHeightClass: 'min-h-[340px]',
  },
  {
    id: 'binh-duong-bess',
    meta: 'Bình Dương · 85 kWp / 50 kWh',
    title: 'Xưởng Cơ khí Gia công',
    image: '/images/home_project_binh_duong_workshop_bess_2097x1566_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời kết hợp lưu trữ tại xưởng cơ khí Bình Dương',
    colSpanClass: 'lg:col-span-7',
    minHeightClass: 'min-h-[340px]',
  },
];

export const PROJECTS_DIRECTORY: ProjectItem[] = [
  {
    id: 'proj-1',
    category: 'residential',
    categoryLabel: 'Hộ gia đình · TP.HCM',
    date: '08/2026',
    title: 'Biệt thự Thảo Điền, TP. Thủ Đức',
    description:
      'Hệ thống áp mái ngói kết hợp pin lưu trữ 10 kWh giúp gia đình chủ động điện sinh hoạt cả ngày lẫn đêm.',
    image: '/images/home_project_thu_duc_townhouse_1479x1170_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời biệt thự Thảo Điền TP.HCM',
    capacity: '12 kWp',
    metricLabel: 'Tiết kiệm',
    metricValue: '~4,6 triệu/tháng',
  },
  {
    id: 'proj-2',
    category: 'factory',
    categoryLabel: 'Nhà xưởng · Bình Dương',
    date: '06/2026',
    title: 'Xưởng cơ khí Tân Uyên',
    description:
      'Cấu hình hòa lưới bám tải 3 pha cung cấp trực tiếp cho dây chuyền CNC và giảm nhiệt mái tôn xưởng sản xuất.',
    image: '/images/home_project_tan_binh_garment_factory_2097x1170_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời xưởng cơ khí Tân Uyên Bình Dương',
    capacity: '120 kWp',
    metricLabel: 'Hiệu quả',
    metricValue: 'Giảm 42% hóa đơn',
  },
  {
    id: 'proj-3',
    category: 'commercial',
    categoryLabel: 'Văn phòng · Đà Nẵng',
    date: '05/2026',
    title: 'Tòa nhà Văn phòng Hải Châu',
    description:
      'Lắp đặt hệ khung nhôm nâng góc trên sân thượng bê tông, cắt giảm tải điều hòa trung tâm giờ cao điểm.',
    image: '/images/home_project_da_nang_interior_office_1479x1566_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời tòa nhà văn phòng Hải Châu Đà Nẵng',
    capacity: '45 kWp',
    metricLabel: 'Sản lượng',
    metricValue: '~5.800 kWh/tháng',
  },
  {
    id: 'proj-4',
    category: 'factory',
    categoryLabel: 'BESS · Long An',
    date: '03/2026',
    title: 'Kho lạnh Bến Lức & BESS 100 kWh',
    description:
      'Tích hợp tủ lưu trữ công nghiệp để giữ nguồn điện liên tục cho hệ thống làm lạnh và tối ưu giá điện giờ cao điểm.',
    image: '/images/home_project_binh_duong_workshop_bess_2097x1566_3x.webp',
    imageAlt: 'Hệ thống lưu trữ BESS kho lạnh Bến Lức Long An',
    capacity: '150 kWp + BESS',
    metricLabel: 'Chuyển mạch',
    metricValue: '< 10ms liên tục',
  },
  {
    id: 'proj-5',
    category: 'residential',
    categoryLabel: 'Hộ gia đình · TP.HCM',
    date: '02/2026',
    title: 'Nhà phố mái ngói Quận 7',
    description:
      'Thi công áp sát mái ngói không khoan cắt thấm dột, đáp ứng nhu cầu điều hòa và sạc xe điện tại nhà ban ngày.',
    image: '/images/home_residential_rooftop_solar_864x1152_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời nhà phố Quận 7 TP.HCM',
    capacity: '8 kWp',
    metricLabel: 'Tiết kiệm',
    metricValue: '~3,1 triệu/tháng',
  },
  {
    id: 'proj-6',
    category: 'factory',
    categoryLabel: 'Nhà xưởng · Đồng Nai',
    date: '01/2026',
    title: 'Xí nghiệp bao bì Nhơn Trạch',
    description:
      'Phủ 620 m² mái tôn seamlock bằng kẹp chuyên dụng, giảm nhiệt độ xưởng 4°C và đạt tiêu chuẩn sản xuất xanh.',
    image: '/images/home_industrial_solar_solution_1776x1110_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời xí nghiệp bao bì Nhơn Trạch Đồng Nai',
    capacity: '95 kWp',
    metricLabel: 'Sản lượng',
    metricValue: '~12.800 kWh/tháng',
  },
  {
    id: 'proj-7',
    category: 'commercial',
    categoryLabel: 'Thương mại · Hà Nội',
    date: '12/2025',
    title: 'Showroom Ô tô Long Biên',
    description:
      'Cung cấp điện trực tiếp cho hệ thống chiếu sáng trưng bày và trạm sạc nhanh nội bộ tại khu vực Hà Nội.',
    image: '/images/projects_hanoi_furniture_showroom_1146x717_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời showroom nội thất Long Biên Hà Nội',
    capacity: '35 kWp',
    metricLabel: 'Sản lượng',
    metricValue: '~4.100 kWh/tháng',
  },
  {
    id: 'proj-8',
    category: 'residential',
    categoryLabel: 'Hộ gia đình · Cần Thơ',
    date: '11/2025',
    title: 'Nhà vườn mái Thái Ninh Kiều',
    description:
      'Thiết kế áp mái ngói đồng bộ với kiến trúc nhà vườn miền Tây, cắt giảm 75% chi phí điện sinh hoạt hàng tháng.',
    image: '/images/projects_can_tho_thai_roof_house_1146x717_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời nhà cấp 4 mái Thái Cần Thơ',
    capacity: '6 kWp',
    metricLabel: 'Tiết kiệm',
    metricValue: '~2,3 triệu/tháng',
  },
  {
    id: 'proj-9',
    category: 'commercial',
    categoryLabel: 'Khách sạn · Nha Trang',
    date: '10/2025',
    title: 'Khách sạn Boutique Trần Phú',
    description:
      'Kết hợp mái che năng lượng mặt trời tầng thượng giúp che nắng khu vực hồ bơi và cấp điện cho hệ thống nước nóng trung tâm.',
    image: '/images/projects_nha_trang_coastal_hotel_1146x717_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời khách sạn ven biển Nha Trang',
    capacity: '30 kWp',
    metricLabel: 'Tiết kiệm',
    metricValue: '~11,5 triệu/tháng',
  },
  {
    id: 'proj-10',
    category: 'factory',
    categoryLabel: 'Nhà xưởng · Bắc Ninh',
    date: '09/2025',
    title: 'Xưởng may xuất khẩu Từ Sơn',
    description:
      'Hệ thống 80 kWp đáp ứng chứng nhận năng lượng tái tạo cho đơn hàng xuất khẩu châu Âu và giảm tải điều hòa xưởng may.',
    image: '/images/projects_bac_ninh_garment_factory_1146x717_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời xưởng may xuất khẩu Bắc Ninh',
    capacity: '80 kWp',
    metricLabel: 'Hiệu quả',
    metricValue: 'Giảm 38% hóa đơn',
  },
  {
    id: 'proj-11',
    category: 'residential',
    categoryLabel: 'Hộ gia đình · TP.HCM',
    date: '08/2025',
    title: 'Nhà ống 3 tầng Bình Thạnh',
    description:
      'Khung giàn thép mạ kẽm trên sân thượng vừa tạo mái che sân phơi, vừa sản xuất điện ổn định cho gia đình 5 người.',
    image: '/images/projects_binh_thanh_townhouse_1146x717_3x.webp',
    imageAlt: 'Hệ thống điện mặt trời nhà phố Bình Thạnh TP.HCM',
    capacity: '10 kWp',
    metricLabel: 'Tiết kiệm',
    metricValue: '~3,9 triệu/tháng',
  },
];

export type PostCategorySlug = 'residential' | 'factory' | 'tech';

export interface ArticleBlock {
  type: 'p' | 'h2' | 'ul';
  text?: string;
  items?: string[];
}

export interface ArticlePost {
  id: string;
  slug: string;
  category: string;
  categorySlug: PostCategorySlug;
  publishedAt: string;
  displayDate: string;
  readTime: string;
  author: string;
  coverImage: string;
  detailCoverImage: string;
  coverAlt: string;
  title: string;
  excerpt: string;
  blocks: ArticleBlock[];
}

export const NEWS_POSTS: ArticlePost[] = [
  {
    id: 'art-1',
    slug: 'cach-chon-cong-suat-dien-mat-troi-gia-dinh-3-6-trieu',
    category: 'Hộ gia đình',
    categorySlug: 'residential',
    publishedAt: '2026-12-12',
    displayDate: '12/12/2026',
    readTime: '4 phút đọc',
    author: 'Kỹ sư Nguyễn Minh Tuấn',
    coverImage: '/images/home_news_residential_solar_guide_1152x864_3x.webp',
    detailCoverImage: '/images/article_residential_solar_cover_2490x1398_3x.webp',
    coverAlt: 'Hệ thống điện mặt trời áp mái cho hộ gia đình Việt Nam',
    title:
      'Cách chọn công suất điện mặt trời phù hợp cho gia đình dùng 3–6 triệu tiền điện/tháng',
    excerpt:
      'Phân tích tỷ lệ tiêu thụ điện ban ngày và buổi tối để quyết định giữa cấu hình hòa lưới bám tải 6–8 kWp hay hệ Hybrid kèm pin lưu trữ 10 kWh, tránh đầu tư dư thừa công suất.',
    blocks: [
      {
        type: 'p',
        text: 'Với mức hóa đơn từ 3 đến 6 triệu đồng mỗi tháng, hộ gia đình tại khu vực đô thị Việt Nam thường tiêu thụ khoảng 1.000 – 1.900 kWh điện, tập trung nhiều vào điều hòa nhiệt độ, máy nước nóng, bếp từ và thiết bị gia dụng. Sai lầm phổ biến nhất khi lắp đặt là chỉ nhìn vào tổng tiền điện mà bỏ qua khung giờ sử dụng thực tế.',
      },
      {
        type: 'h2',
        text: '1. Khi nào nên chọn hệ hòa lưới bám tải?',
      },
      {
        type: 'p',
        text: 'Nếu gia đình có người ở nhà ban ngày, làm việc tại nhà hoặc vận hành điều hòa liên tục từ 9h00 đến 16h00, hệ thống hòa lưới bám tải công suất 6 – 8 kWp là lựa chọn tối ưu chi phí nhất. Lượng điện mặt trời sinh ra được tiêu thụ trực tiếp ngay tại chỗ, giúp giảm 65% – 75% hóa đơn bậc cao mà không cần chi phí đầu tư pin lưu trữ.',
      },
      {
        type: 'h2',
        text: '2. Khi nào cần bổ sung pin lưu trữ Hybrid?',
      },
      {
        type: 'p',
        text: 'Ngược lại, nếu cả nhà đi làm ban ngày và chỉ sử dụng điện nhiều từ 18h00 đến 23h00, bạn nên chọn cấu hình Hybrid 8 – 10 kWp kết hợp bộ pin Lithium LFP dung lượng 10 kWh. Phần điện dư ban ngày sẽ được nạp đầy vào pin để phát lại vào buổi tối, đồng thời đóng vai trò nguồn điện dự phòng tức thời khi lưới điện khu vực gặp sự cố.',
      },
      {
        type: 'h2',
        text: '3. Gợi ý cấu hình tham khảo theo hóa đơn điện',
      },
      {
        type: 'ul',
        items: [
          'Hóa đơn 3 – 4 triệu/tháng: Hệ 6 kWp (hòa lưới bám tải) hoặc 6 kWp + 5–10 kWh (Hybrid).',
          'Hóa đơn 4,5 – 6 triệu/tháng: Hệ 8 – 10 kWp kết hợp bộ lưu trữ 10 – 15 kWh nếu tải tối cao.',
        ],
      },
    ],
  },
  {
    id: 'art-2',
    slug: 'vi-sao-dien-mat-troi-bam-tai-nha-xuong-sme-hoan-von-duoi-4-nam',
    category: 'Doanh nghiệp & Xưởng',
    categorySlug: 'factory',
    publishedAt: '2026-12-05',
    displayDate: '05/12/2026',
    readTime: '5 phút đọc',
    author: 'Kỹ sư Trần Quốc Bảo',
    coverImage: '/images/home_news_factory_rooftop_solar_1152x864_3x.webp',
    detailCoverImage: '/images/home_news_factory_rooftop_solar_1152x864_3x.webp',
    coverAlt: 'Điện mặt trời mái nhà xưởng giúp giảm chi phí sản xuất',
    title:
      'Vì sao điện mặt trời bám tải giúp nhà xưởng SME hoàn vốn nhanh dưới 4 năm?',
    excerpt:
      'Khung giờ sản xuất 7h30–17h00 trùng khớp hoàn toàn với đường cong bức xạ mặt trời, giúp doanh nghiệp thay thế trực tiếp biểu giá điện giờ cao điểm và giảm nhiệt mái tôn 3–5°C.',
    blocks: [
      {
        type: 'p',
        text: 'Đối với các xưởng cơ khí, bao bì, may mặc và chế biến thực phẩm quy mô vừa và nhỏ, chi phí điện năng chiếm từ 12% đến 22% tổng chi phí vận hành hàng tháng. Đặc biệt, khung giờ sản xuất từ 7h30 đến 17h00 trùng khớp hoàn toàn với đường cong phát điện cao nhất của hệ thống điện mặt trời.',
      },
      {
        type: 'h2',
        text: '1. Khớp tải giờ cao điểm ban ngày',
      },
      {
        type: 'p',
        text: 'Khi lắp đặt hệ thống hòa lưới bám tải 3 pha công suất 60 – 150 kWp, nguồn điện mặt trời được ưu tiên cấp thẳng vào thanh cái hạ thế của nhà xưởng thông qua cảm biến dòng (CT) đo đạc theo thời gian thực. Nhờ đó, doanh nghiệp cắt giảm đáng kể sản lượng điện mua vào ở khung giờ bình thường và giờ cao điểm ban ngày.',
      },
      {
        type: 'h2',
        text: '2. Lợi ích kép giảm nhiệt mái tôn',
      },
      {
        type: 'p',
        text: 'Ngoài lợi ích tài chính trực tiếp với thời gian hoàn vốn trung bình 3,5 – 4,2 năm, lớp tấm pin phủ trên mái tôn còn đóng vai trò như một mái che bức xạ nhiệt, giúp hạ nhiệt độ bên trong xưởng sản xuất từ 3°C đến 5°C và giảm tải cho hệ thống quạt, điều hòa công nghiệp.',
      },
      {
        type: 'h2',
        text: '3. Không phát ngược lên lưới, vận hành an toàn',
      },
      {
        type: 'p',
        text: 'Cơ chế bám tải (Zero Export) tự động điều tiết công suất phát theo phụ tải thực tế của nhà máy, đảm bảo không đẩy công suất dư thừa ngược ra lưới điện khu vực và đáp ứng đầy đủ tiêu chuẩn đấu nối kỹ thuật.',
      },
    ],
  },
  {
    id: 'art-3',
    slug: 'pin-luu-tru-lithium-lfp-chuan-an-toan-6000-chu-ky',
    category: 'Kỹ thuật & Lưu trữ',
    categorySlug: 'tech',
    publishedAt: '2026-11-28',
    displayDate: '28/11/2026',
    readTime: '6 phút đọc',
    author: 'Kỹ sư Lê Hoàng Nam',
    coverImage: '/images/home_news_battery_energy_storage_1152x864_3x.webp',
    detailCoverImage: '/images/home_news_battery_energy_storage_1152x864_3x.webp',
    coverAlt: 'Pin lưu trữ Lithium LFP cho hệ thống điện mặt trời',
    title:
      'Pin lưu trữ Lithium LFP: Chuẩn an toàn, tuổi thọ 6.000 chu kỳ và bài toán dự phòng',
    excerpt:
      'So sánh công nghệ cell Lithium sắt phốt phát (LFP) với ắc quy truyền thống về độ ổn định nhiệt, khả năng xả sâu 90% DoD và thời gian chuyển mạch dự phòng dưới 10ms khi mất điện lưới.',
    blocks: [
      {
        type: 'p',
        text: 'Pin lưu trữ Lithium sắt phốt phát (LiFePO4 hay LFP) đã trở thành tiêu chuẩn trong các hệ thống điện mặt trời Hybrid dân dụng và tủ lưu trữ công nghiệp BESS nhờ tính ổn định hóa học cao, không xảy ra hiện tượng thoát nhiệt nguy hiểm như các dòng pin Cobalt truyền thống.',
      },
      {
        type: 'h2',
        text: '1. Tuổi thọ và độ xả sâu vượt trội',
      },
      {
        type: 'p',
        text: 'Với khả năng xả sâu đến 90% dung lượng định danh (DoD) và tuổi thọ thiết kế trên 6.000 chu kỳ sạc – xả ở 25°C, một bộ pin LFP chất lượng cao có thể vận hành bền bỉ trên 12–15 năm. Hệ thống quản lý pin thông minh (BMS) liên tục giám sát điện áp từng cell để cân bằng sạc xả và bảo vệ quá dòng.',
      },
      {
        type: 'h2',
        text: '2. Chuyển mạch dự phòng dưới 10ms',
      },
      {
        type: 'p',
        text: 'Khi kết hợp cùng biến tần Hybrid thế hệ mới, hệ thống có thể chuyển mạch sang chế độ cấp điện dự phòng (UPS) chỉ trong dưới 10 mili-giây khi lưới điện gặp sự cố, đảm bảo máy tính, tủ lạnh, camera an ninh hoặc dây chuyền quan trọng hoạt động liên tục không gián đoạn.',
      },
      {
        type: 'h2',
        text: '3. Mở rộng mô-đun linh hoạt',
      },
      {
        type: 'p',
        text: 'Người dùng có thể bắt đầu với 1 mô-đun 5 kWh hoặc 10 kWh, sau đó ghép song song thêm các mô-đun cùng dòng khi nhu cầu sử dụng điện buổi tối tăng lên mà không cần thay mới biến tần.',
      },
    ],
  },
  {
    id: 'art-4',
    slug: 'quy-trinh-bao-tri-dinh-ky-duy-tri-95-phan-tram-hieu-suat',
    category: 'Kỹ thuật & Lưu trữ',
    categorySlug: 'tech',
    publishedAt: '2026-11-18',
    displayDate: '18/11/2026',
    readTime: '5 phút đọc',
    author: 'Đội ngũ Kỹ thuật Nhật Quang',
    coverImage: '/images/news_system_maintenance_guide_1770x996_3x.webp',
    detailCoverImage: '/images/news_system_maintenance_guide_1770x996_3x.webp',
    coverAlt: 'Kỹ sư Nhật Quang kiểm tra và bảo dưỡng hệ thống điện mặt trời',
    title:
      'Quy trình bảo trì định kỳ giúp giàn pin duy trì trên 95% hiệu suất sau 5 năm',
    excerpt:
      'Bụi mịn đô thị và phân chim có thể làm giảm 8–15% sản lượng nếu không vệ sinh đúng cách. Tìm hiểu lịch kiểm tra camera nhiệt, siết lực đầu nối MC4 và vệ sinh bề mặt kính chuẩn kỹ thuật.',
    blocks: [
      {
        type: 'p',
        text: 'Dù hệ thống điện mặt trời có ít bộ phận chuyển động cơ khí, bụi mịn tại các khu công nghiệp, lá cây và phân chim bám lâu ngày trên bề mặt kính vẫn có thể gây suy giảm 8% – 15% sản lượng điện và tạo điểm nóng cục bộ (hot-spot) làm giảm tuổi thọ tấm pin.',
      },
      {
        type: 'h2',
        text: '1. Lịch vệ sinh bề mặt kính đúng cách',
      },
      {
        type: 'p',
        text: 'Theo khuyến nghị của kỹ sư Nhật Quang, các giàn pin dân dụng nên được vệ sinh bằng nước sạch và chổi mềm chuyên dụng mỗi 4–6 tháng, trong khi mái nhà xưởng gần khu vực nhiều bụi cần vệ sinh định kỳ mỗi 3 tháng. Tuyệt đối không dùng hóa chất tẩy rửa mạnh hoặc vòi xịt áp lực cao sát mặt kính.',
      },
      {
        type: 'h2',
        text: '2. Kiểm tra nhiệt độ và đấu nối định kỳ',
      },
      {
        type: 'p',
        text: 'Bên cạnh việc làm sạch bề mặt, quy trình bảo trì chuẩn kỹ thuật hàng năm còn bao gồm quét camera nhiệt hồng ngoại để phát hiện sớm cell pin hoặc đầu nối MC4 bị phát nhiệt bất thường, kiểm tra lực siết bulong khung giàn và đo điện trở tiếp địa chống sét lan truyền trước mùa mưa bão.',
      },
      {
        type: 'h2',
        text: '3. Đối chiếu dữ liệu sản lượng trên ứng dụng',
      },
      {
        type: 'p',
        text: 'So sánh sản lượng thực tế từng tháng với đường cong bức xạ chuẩn giúp phát hiện sớm các chuỗi pin suy giảm bất thường chỉ qua 1–2% sai lệch.',
      },
    ],
  },
  {
    id: 'art-5',
    slug: 'ky-thuat-lap-dat-ap-mai-ngoi-khong-khoan-cat-chong-tham',
    category: 'Hộ gia đình',
    categorySlug: 'residential',
    publishedAt: '2026-11-08',
    displayDate: '08/11/2026',
    readTime: '4 phút đọc',
    author: 'Kỹ sư Phạm Gia Huy',
    coverImage: '/images/home_project_thu_duc_townhouse_1479x1170_3x.webp',
    detailCoverImage: '/images/home_project_thu_duc_townhouse_1479x1170_3x.webp',
    coverAlt: 'Giải pháp chống thấm mái ngói khi lắp điện mặt trời',
    title:
      'Kỹ thuật lắp đặt áp mái ngói không khoan cắt, đảm bảo chống thấm tuyệt đối',
    excerpt:
      'Sử dụng móc chữ Z inox 304 bắt trực tiếp vào xà gồ bên dưới viên ngói kết hợp gioăng EPDM, giữ nguyên kết cấu mái và chịu gió bão cấp 12.',
    blocks: [
      {
        type: 'p',
        text: 'Mái ngói là kiến trúc phổ biến ở nhà cấp 4, biệt thự và nhà phố Việt Nam. Nếu thi công thiếu kinh nghiệm bằng cách khoan xuyên trực tiếp qua viên ngói, mái nhà rất dễ bị rò rỉ nước khi gặp mưa lớn kéo dài và làm nứt vỡ ngói theo thời gian.',
      },
      {
        type: 'h2',
        text: '1. Hệ móc chữ Z inox 304 chuẩn kỹ thuật',
      },
      {
        type: 'p',
        text: 'Nhật Quang sử dụng móc chữ Z bằng inox 304 chống gỉ bắt trực tiếp vào xà gồ thép hoặc gỗ bên dưới viên ngói, sau đó đặt lại viên ngói khít như ban đầu mà không cần khoan thủng hay cắt gọt bề mặt ngói.',
      },
      {
        type: 'h2',
        text: '2. Khe thoáng tản nhiệt và chống thấm đa lớp',
      },
      {
        type: 'p',
        text: 'Thanh rail nhôm định hình tạo khoảng hở tiêu chuẩn 10–12 cm giữa mặt dưới tấm pin và ngói lợp, giúp đối lưu không khí làm mát tấm pin vào buổi trưa nắng gắt. Các điểm xuyên máng cáp đều được bọc ống ruột gà chống UV và trám kín bằng keo silicon trung tính ngoài trời.',
      },
      {
        type: 'h2',
        text: '3. Kiểm tra chịu tải gió bão',
      },
      {
        type: 'p',
        text: 'Khoảng cách giữa các móc neo được tính toán theo vùng gió địa phương, sử dụng bulong M8 inox 304 và kẹp biên – kẹp giữa đạt lực siết tiêu chuẩn để chịu gió giật mạnh.',
      },
    ],
  },
  {
    id: 'art-6',
    slug: 'giam-sat-cong-suat-theo-tung-chuoi-pin-mppt',
    category: 'Doanh nghiệp & Xưởng',
    categorySlug: 'factory',
    publishedAt: '2026-10-29',
    displayDate: '29/10/2026',
    readTime: '5 phút đọc',
    author: 'Kỹ sư Trần Quốc Bảo',
    coverImage: '/images/home_high_efficiency_solar_array_3648x1563_3x.webp',
    detailCoverImage: '/images/home_high_efficiency_solar_array_3648x1563_3x.webp',
    coverAlt: 'Giám sát sản lượng điện mặt trời nhà xưởng từ xa',
    title:
      'Giám sát công suất theo từng chuỗi pin để phát hiện sớm suy giảm sản lượng',
    excerpt:
      'Ứng dụng giám sát MPPT theo thời gian thực giúp bộ phận kỹ thuật nhà máy nhận cảnh báo ngay khi có bóng che hoặc lệch áp chuỗi DC.',
    blocks: [
      {
        type: 'p',
        text: 'Với hệ thống nhà xưởng quy mô từ 60 kWp trở lên, việc chỉ theo dõi tổng sản lượng cuối tháng không đủ để phát hiện sự cố cục bộ ở một vài tấm pin hoặc chuỗi DC bị che bóng, bám bụi hay lỏng đầu nối.',
      },
      {
        type: 'h2',
        text: '1. Cảnh báo tức thời qua từng kênh MPPT',
      },
      {
        type: 'p',
        text: 'Hệ thống giám sát của Nhật Quang ghi nhận dòng điện (A) và điện áp (V) của từng chuỗi pin theo chu kỳ 5 phút. Khi một chuỗi bị sụt dòng trên 10% so với các chuỗi tương đương cùng hướng mái, phần mềm tự động gửi cảnh báo để kỹ sư khoanh vùng chính xác vị trí kiểm tra.',
      },
      {
        type: 'h2',
        text: '2. Quét đường đặc tuyến I-V từ xa',
      },
      {
        type: 'p',
        text: 'Các dòng biến tần công nghiệp thế hệ mới hỗ trợ quét đường cong I-V thông minh ngay trên giao diện web, giúp phát hiện sớm hiện tượng nứt tế bào quang điện, suy giảm PID hoặc lỗi diode bypass mà chưa cần leo lên mái.',
      },
      {
        type: 'h2',
        text: '3. Báo cáo sản lượng minh bạch cho ban lãnh đạo',
      },
      {
        type: 'p',
        text: 'Dữ liệu tiết kiệm chi phí điện và lượng CO₂ cắt giảm được tổng hợp tự động theo ngày, tháng, năm để phục vụ báo cáo nội bộ và hồ sơ chứng nhận xanh của doanh nghiệp.',
      },
    ],
  },
];

export function getPostBySlug(slug: string): ArticlePost | undefined {
  return NEWS_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, count = 3): ArticlePost[] {
  return NEWS_POSTS.filter((post) => post.slug !== currentSlug).slice(0, count);
}

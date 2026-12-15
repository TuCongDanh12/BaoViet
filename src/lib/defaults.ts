import type { LandingPageData } from "@/types/cms";

export const DEFAULT_LANDING_DATA: LandingPageData = {
  settings: {
    id: 1,
    hero_title:
      "Bảo vệ tài chính vững chắc – Đồng hành trọn đời cùng gia đình Gia Lai",
    hero_subtitle: "Bổ sung sau",
    hero_image_url: "/images/hero-thien-hoang-q1.jpg",
    zalo_link: "Bổ sung sau",
    phone_number: "Bổ sung sau",
    messenger_link: "Bổ sung sau",
    office_address: "Bổ sung sau",
    maps_embed_url: "",
  },
  advisors: [
    {
      id: "00000000-0000-0000-0000-000000000001",
      sort_order: 1,
      full_name: "Bổ sung sau",
      title: "Bổ sung sau",
      agent_code: "Bổ sung sau",
      bio: "Bổ sung sau",
      avatar_url: "",
      phone: "Bổ sung sau",
      zalo_link: "Bổ sung sau",
    },
    {
      id: "00000000-0000-0000-0000-000000000002",
      sort_order: 2,
      full_name: "Bổ sung sau",
      title: "Bổ sung sau",
      agent_code: "Bổ sung sau",
      bio: "Bổ sung sau",
      avatar_url: "",
      phone: "Bổ sung sau",
      zalo_link: "Bổ sung sau",
    },
  ],
  solutions: [
    {
      id: "00000000-0000-0000-0000-000000000101",
      sort_order: 1,
      title: "Bảo vệ thu nhập người trụ cột",
      image_url: "",
      highlights: ["Bổ sung sau", "Bổ sung sau", "Bổ sung sau"],
      is_active: true,
    },
    {
      id: "00000000-0000-0000-0000-000000000102",
      sort_order: 2,
      title: "Quỹ học vấn cho con",
      image_url: "",
      highlights: ["Bổ sung sau", "Bổ sung sau", "Bổ sung sau"],
      is_active: true,
    },
    {
      id: "00000000-0000-0000-0000-000000000103",
      sort_order: 3,
      title: "Chăm sóc sức khỏe & Bệnh hiểm nghèo",
      image_url: "",
      highlights: ["Bổ sung sau", "Bổ sung sau", "Bổ sung sau"],
      is_active: true,
    },
    {
      id: "00000000-0000-0000-0000-000000000104",
      sort_order: 4,
      title: "Hưu trí an nhàn",
      image_url: "",
      highlights: ["Bổ sung sau", "Bổ sung sau", "Bổ sung sau"],
      is_active: true,
    },
  ],
  mediaItems: [
    {
      id: "00000000-0000-0000-0000-000000000201",
      media_type: "image",
      title: "Nhóm Thiên Hoàng hoàn thành xuất sắc KHKD Quý I/2026",
      published_date: "2026-04-01",
      description:
        "Tập thể Nhóm Thiên Hoàng vinh dự nhận bằng khen hoàn thành xuất sắc kế hoạch kinh doanh Quý I/2026 tại Bảo Việt Nhân thọ Gia Lai.",
      media_url: "/images/hero-thien-hoang-q1.jpg",
      thumbnail_url: "",
      sort_order: 1,
    },
    {
      id: "00000000-0000-0000-0000-000000000202",
      media_type: "image",
      title: "Nhóm Thiên Hoàng hoàn thành xuất sắc KHKD Quý III",
      published_date: "2026-10-01",
      description:
        "Ghi nhận nỗ lực đồng hành và phục vụ tận tâm khách hàng tại Gia Lai của đội ngũ tư vấn viên Nhóm Thiên Hoàng.",
      media_url: "/images/activity-q3.jpg",
      thumbnail_url: "",
      sort_order: 2,
    },
    {
      id: "00000000-0000-0000-0000-000000000203",
      media_type: "image",
      title: "Vinh danh Sao Việt Cống Hiến Gắn Bố",
      published_date: "2026-06-15",
      description:
        "Các nữ tư vấn viên tiêu biểu được trao tặng danh hiệu Sao Việt Cống Hiến Gắn Bố vì sự tận tụy phục vụ khách hàng.",
      media_url: "/images/activity-sao-viet.jpg",
      thumbnail_url: "",
      sort_order: 3,
    },
    {
      id: "00000000-0000-0000-0000-000000000204",
      media_type: "image",
      title: "Sinh hoạt CLB Đẳng Cấp & Sao Việt",
      published_date: "2021-07-01",
      description:
        "Kỷ niệm hành trình gắn bó bền bỉ và những thành tích nổi bật cùng Bảo Việt Nhân thọ.",
      media_url: "/images/activity-award-2021.jpg",
      thumbnail_url: "",
      sort_order: 4,
    },
    {
      id: "00000000-0000-0000-0000-000000000205",
      media_type: "image",
      title: "Bảo Việt Nhân thọ dẫn đầu Top 10 Công ty Bảo hiểm Uy tín 2026",
      published_date: "2026-08-01",
      description:
        "Kết quả xếp hạng uy tín năm 2026 khẳng định vị thế vững chắc của Tổng Công ty Bảo Việt Nhân thọ.",
      media_url: "/images/activity-top10-2026.jpg",
      thumbnail_url: "",
      sort_order: 5,
    },
    {
      id: "00000000-0000-0000-0000-000000000206",
      media_type: "image",
      title: "Tự hào 30 năm Thương hiệu Bảo hiểm Nhân thọ Quốc gia (1996–2026)",
      published_date: "2026-08-15",
      description:
        "10 năm liên tiếp dẫn đầu danh sách Top 10 Công ty Bảo hiểm Nhân thọ Uy tín tại Việt Nam.",
      media_url: "/images/activity-30-years.jpg",
      thumbnail_url: "",
      sort_order: 6,
    },
  ],
  faqs: [
    {
      id: "00000000-0000-0000-0000-000000000301",
      question: "Nên tham gia bảo hiểm nhân thọ khi nào là tốt nhất?",
      answer:
        "Thời điểm tốt nhất là khi bạn còn trẻ và sức khỏe ổn định, vì mức phí lúc này thấp và quyền lợi bảo vệ được mở rộng tối đa.",
      sort_order: 1,
    },
    {
      id: "00000000-0000-0000-0000-000000000302",
      question: "Mức đóng bảo hiểm bao nhiêu một năm thì phù hợp?",
      answer:
        "Thông thường nên dành khoảng 10%–15% thu nhập năm cho bảo hiểm để đảm bảo vừa bảo vệ tài chính gia đình vừa duy trì thoải mái dài hạn.",
      sort_order: 2,
    },
    {
      id: "00000000-0000-0000-0000-000000000303",
      question: "Thủ tục chi trả quyền lợi khi nằm viện hoặc sự kiện bảo hiểm như thế nào?",
      answer:
        "Nhóm Thiên Hoàng sẽ trực tiếp hướng dẫn chuẩn bị hồ sơ giấy tờ và theo sát quy trình giải quyết quyền lợi nhanh chóng, minh bạch cho khách hàng.",
      sort_order: 3,
    },
    {
      id: "00000000-0000-0000-0000-000000000304",
      question: "Nhận bảng minh họa quyền lợi miễn phí có ràng buộc phải ký hợp đồng không?",
      answer:
        "Hoàn toàn không. Bảng minh họa giúp bạn xem rõ quyền lợi và dòng tiền dự kiến theo độ tuổi trước khi cân nhắc quyết định.",
      sort_order: 4,
    },
  ],
};

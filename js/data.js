/**
 * ============================================================================
 * PERSONAL COMPANY PROFILE (js/data.js)
 * Single source of truth for index.html and case-study.html
 * Structured into 6 B2B Conversion Blocks:
 *   01. Hero & Trust Bar
 *   02. Solutions (ViHAT Solutions · VGS Digital · VietCold Chain)
 *   03. Case Studies (5 strongest verified projects)
 *   04. Credibility (About · 4 Key Roles · 3 Skill Groups)
 *   05. Social Proof (Verified Organizations · 3 Field Photos · Optional Testimonials)
 *   06. Conversion Footer & Floating CTA (1-tap Call / Zalo / Email)
 * ============================================================================
 */
window.PORTFOLIO_DATA = {
  profile: {
    fullName: 'Lê Trọng Ngọc Hồ',
    fullNameUpper: 'LE TRONG NGOC HO',
    initials: 'NH',
    domain: 'letrongngocho.cv',
    domainUrl: 'https://letrongngocho.cv',
    portraitUrl: 'assets/hero-avatar-goz.jpg',
    speakingAvatarUrl: 'assets/hero-avatar-goz.jpg',
    location: {
      vi: 'TP. Hồ Chí Minh, Việt Nam',
      en: 'Ho Chi Minh City, Vietnam'
    },
    phone: '0868645346',
    phoneDisplay: '0868 645 346',
    zaloUrl: 'https://zalo.me/0868645346',
    whatsappUrl: 'https://wa.me/84868645346?s=p',
    facebookUrl: 'https://www.facebook.com/ltn.ho07',
    linkedinUrl: 'https://www.linkedin.com/in/ltn-ho21',
    primaryEmail: 'Holtn@vihatgroup.com',
    websites: [
      {
        label: 'ViHAT Solutions',
        display: 'vihatsolutions.com',
        url: 'https://vihatsolutions.com/'
      },
      {
        label: 'VietGlobal Supply',
        display: 'vietglobalsupply.vn',
        url: 'https://vietglobalsupply.vn/'
      },
      {
        label: 'VietCold Chain',
        display: 'vietcoldchain.vn',
        url: 'https://www.vietcoldchain.vn/'
      }
    ],
    emails: [
      {
        id: 'vihat',
        label: 'ViHAT Solutions · MarTech & Zalo',
        address: 'Holtn@vihatgroup.com'
      },
      {
        id: 'vgs',
        label: 'VietGlobal Supply · Digital & Supply',
        address: 'holtn@vietglobalsupply.vn'
      },
      {
        id: 'vcc',
        label: 'VietCold Chain · Cold Chain & Export',
        address: 'holtn@vietcoldchain.vn'
      }
    ]
  },

  i18n: {
    vi: {
      // Navigation (5 links)
      brand_greeting: 'Xin chào, mình là Ngọc Hồ',
      nav_solutions: 'Giải pháp',
      nav_cases: 'Dự án tiêu biểu',
      nav_credibility: 'Kinh nghiệm',
      nav_proof: 'Đối tác',
      nav_contact: 'Liên hệ',
      btn_download_cv: 'Tải Hồ sơ (PDF)',

      // Block 1 · Hero
      hero_badge: 'HỒ SƠ NĂNG LỰC CÁ NHÂN · B2B EXECUTIVE PROFILE',
      hero_headline: 'Đồng hành doanh nghiệp tăng trưởng B2B, chuyển đổi số & mở rộng phân phối',
      hero_subheadline:
        'Kết hợp tư vấn giải pháp chăm sóc khách hàng đa kênh (Zalo, OMICall, eSMS), chiến lược Digital Marketing thực chiến và phát triển chuỗi cung ứng lạnh – xuất khẩu.',
      cta_zalo: 'Nhắn Zalo ngay',
      cta_call: 'Gọi 0868 645 346',
      cta_cases: 'Xem dự án tiêu biểu',
      hero_card_role: 'Sales Leader (ViHAT) · BD Manager (VGS & VCC)',

      // Block 2 · Solutions
      sol_kicker: 'Lĩnh vực Hợp tác & Giải pháp',
      sol_title: 'Giải pháp đồng hành cùng doanh nghiệp & đối tác',
      sol_subtitle:
        'Ba nhóm dịch vụ chính thức: Công nghệ quảng bá và CSKH đa kênh, truyền thông số & KOC/KOL, cung cấp nguồn hàng, chuỗi cung ứng xuất khẩu.',
      sol_for_label: 'Dành cho:',
      sol_problem_label: 'Bài toán giải quyết:',
      sol_items_label: 'Hạng mục triển khai:',
      sol_benefit_label: 'Lợi ích mang lại:',
      sol_call_short: 'Gọi',
      sol_detail_btn: 'Xem chi tiết Proposal',
      sol_back: 'Quay lại Giải pháp',
      sol_print: 'In Hồ sơ Giải pháp',
      sol_pillars_title: 'Danh mục Giải pháp & Hạng mục Triển khai',
      sol_highlights_title: 'Điểm mạnh Khác biệt & Tiêu chuẩn',
      sol_cases_title: 'Minh chứng Triển khai Thực tế (Proposal Showcase)',
      sol_gallery_title: 'Tài liệu & Hình ảnh Thực tế từ Proposal',
      sol_gallery_hint: 'Nhấn vào ảnh để phóng to xem chi tiết',
      sol_process_title: 'Quy trình Triển khai & Hợp tác',
      sol_partners_title: 'Khách hàng & Đối tác Tiêu biểu',
      sol_contact_kicker: 'Đầu mối phụ trách trực tiếp',

      // Block 3 · Case Studies
      case_kicker: 'Dự án Tiêu biểu (Case Studies)',
      case_title: 'Các Dự án & Thành tích Đã Triển khai Thực tế',
      case_subtitle:
        'Mỗi dự án tóm tắt rõ Bối cảnh, Vai trò & Giải pháp, và Kết quả định lượng. Nhấn "Đọc chi tiết Case Study" để xem bản đầy đủ.',
      case_filter_all: 'Tất cả ({n})',
      projects_show_more: 'Xem thêm {n} dự án',
      projects_show_less: 'Thu gọn bớt',
      case_filter_martech: 'ViHAT · MarTech',
      case_filter_digital: 'VGS · Digital',
      case_filter_export: 'VCC & B2B',
      case_problem_label: 'Bối cảnh & Bài toán',
      case_solution_label: 'Vai trò & Giải pháp',
      case_result_label: 'Kết quả định lượng',
      case_read_more: 'Đọc chi tiết Case Study',

      // Block 4 · Credibility
      cred_kicker: 'Về tôi, Kinh nghiệm & Kỹ năng',
      cred_title: 'Nền tảng Thực chiến & Phong cách Đồng hành',
      cred_about_title: 'Triết lý Làm việc Với Đối tác',
      cred_exp_title: 'Hành trình Công việc Nổi bật',
      cred_earlier_show: 'Xem thêm các vị trí nền tảng (2021–2024)',
      cred_earlier_hide: 'Thu gọn vị trí nền tảng',
      cred_skills_title: '3 Nhóm Kỹ năng Cốt lõi',

      // Block 5 · Social Proof
      proof_kicker: 'Các đối tác của tôi',
      proof_title: 'Đơn vị Đồng hành & Sự kiện B2B',
      proof_subtitle:
        'Các tổ chức, đối tác doanh nghiệp đã trực tiếp công tác, tư vấn giải pháp và triển khai dự án cùng đội ngũ.',
      proof_photos_title: 'Hình ảnh thực tế tại sự kiện',
      proof_events_title: 'Sự kiện và Hội thảo đã tham gia',
      events_show_more: 'Xem thêm {n} sự kiện',
      events_show_less: 'Thu gọn bớt',
      ev_modal_time: 'Thời gian',
      ev_modal_location: 'Địa điểm tổ chức',
      ev_modal_content: 'Nội dung sự kiện',
      ev_modal_close: 'Đóng',
      ev_photos_unit: 'ảnh',
      proof_zoom_hint: 'Nhấn vào ảnh để xem rõ hơn',
      proof_testimonials_title: 'Nhận xét Từ Đối tác & Khách hàng',

      // Block 6 · Conversion Footer
      conv_kicker: 'Chốt Liên hệ Tức thì',
      conv_headline: 'Trao đổi nhanh 15 phút về nhu cầu hợp tác hoặc giải pháp cho doanh nghiệp của bạn?',
      conv_sub:
        'Không cần điền biểu mẫu phức tạp — chọn kênh kết nối trực tiếp bên dưới để trao đổi ngay về giải pháp ViHAT, chiến dịch VGS Digital hoặc hợp tác VCC.',
      conv_call_title: 'Gọi điện trực tiếp',
      conv_call_sub: 'Trao đổi nhanh qua hotline cá nhân',
      conv_zalo_title: 'Nhắn tin Zalo (Ưu tiên B2B)',
      conv_zalo_sub: 'Phản hồi nhanh tài liệu & lịch hẹn',
      conv_zalo_qr_title: 'Quét mã để thêm bạn Zalo',
      conv_zalo_qr_sub: 'Mở Zalo, quét mã rồi nhắn tin trực tiếp cho Hồ',
      conv_zalo_qr_short: 'Quét mã Zalo',
      conv_email_title: 'Email Công việc Theo Lĩnh vực',
      conv_gmail_btn: 'Soạn Gmail',
      conv_copy_btn: 'Sao chép',
      conv_websites_title: 'Hệ sinh thái Website Chính thức',
      conv_linkedin_btn: 'Kết nối LinkedIn',
      float_call: 'Gọi ngay',
      float_zalo: 'Zalo',
      footer_right: 'Personal Company Profile.',
      toast_copied: 'Đã sao chép:',

      // Case Study Page
      cs_back: 'Quay lại Hồ sơ',
      cs_print: 'In Case Study',
      cs_overview: '01 · Tổng quan dự án (Overview)',
      cs_challenge: '02 · Bài toán đặt ra (Business Challenge)',
      cs_role: '03 · Vai trò của tôi (My Role)',
      cs_strategy: '04 · Phương án thực hiện (Strategy)',
      cs_execution: '05 · Cách triển khai (Execution)',
      cs_results: '06 · Kết quả & Giá trị (Results)',
      cs_takeaways: '07 · Kinh nghiệm rút ra (Key Takeaways)',
      cs_workflow: 'Kiến trúc & Luồng xử lý',
      cs_scope_label: 'Ghi chú phạm vi:',
      ev_back: 'Quay lại Portfolio',
      ev_overview: 'Tổng quan sự kiện',
      ev_role: 'Vai trò của anh Hồ',
      ev_highlights: 'Điểm nổi bật',
      ev_facts: 'Thông tin sự kiện',
      ev_source: 'Xem nguồn gốc sự kiện',
      ev_prev: 'Sự kiện trước',
      ev_next: 'Sự kiện sau',
      ev_cta_title: 'Muốn trao đổi về giải pháp cho doanh nghiệp của bạn?',
      ev_cta_btn: 'Nhắn Zalo ngay',
      ev_cta_contact: 'Xem thông tin liên hệ',
      cs_cta_title: 'Bạn đang có bài toán tương tự cho doanh nghiệp?',
      cs_cta_btn: 'Nhắn Zalo trao đổi ngay',
      cs_cta_contact: 'Xem kênh liên hệ',
      cs_prev: 'Case Study trước',
      cs_next: 'Case Study tiếp theo',
      modal_visit: 'Xem trang dịch vụ'
    },
    en: {
      // Navigation
      brand_greeting: "Hi, I'm Ngoc Ho",
      nav_solutions: 'Solutions',
      nav_cases: 'Case Studies',
      nav_credibility: 'Credibility',
      nav_proof: 'Partners',
      nav_contact: 'Contact',
      btn_download_cv: 'Download Profile (PDF)',

      // Block 1 · Hero
      hero_badge: 'PERSONAL COMPANY PROFILE · B2B EXECUTIVE',
      hero_headline: 'Driving B2B Revenue Growth, Digital CX & Channel Distribution',
      hero_subheadline:
        'Combining omnichannel customer engagement (Zalo, OMICall, eSMS), performance Digital Marketing, and cold-chain export operations.',
      cta_zalo: 'Chat on Zalo',
      cta_call: 'Call 0868 645 346',
      cta_cases: 'View Case Studies',
      hero_card_role: 'Sales Leader (ViHAT) · BD Manager (VGS & VCC)',

      // Block 2 · Solutions
      sol_kicker: 'Solutions & Partnerships',
      sol_title: 'Solutions for Enterprises & Strategic Partners',
      sol_subtitle:
        'Three official service pillars: Omnichannel Promotion & CX Technology, Digital Media & KOC/KOL, and Export Sourcing & Supply Chain.',
      sol_for_label: 'Best for:',
      sol_problem_label: 'Problem Solved:',
      sol_items_label: 'Key Deliverables:',
      sol_benefit_label: 'Business Outcome:',
      sol_call_short: 'Call',
      sol_detail_btn: 'View Proposal Details',
      sol_back: 'Back to Solutions',
      sol_print: 'Print Proposal',
      sol_pillars_title: 'Solution Architecture & Core Capabilities',
      sol_highlights_title: 'Competitive Edge & Standards',
      sol_cases_title: 'Verified Execution Showcase',
      sol_gallery_title: 'Real Proposal Visuals & Proof',
      sol_gallery_hint: 'Click any image to zoom',
      sol_process_title: 'Execution & Collaboration Process',
      sol_partners_title: 'Notable Clients & Partners',
      sol_contact_kicker: 'Direct Account Lead',

      // Block 3 · Case Studies
      case_kicker: 'Proven Case Studies',
      case_title: 'Proven Projects & Commercial Results',
      case_subtitle:
        'Each project breaks down Context & Challenge, Role & Solution, and Quantified Results. Open any card for the full Case Study.',
      case_filter_all: 'All ({n})',
      projects_show_more: 'Show {n} more projects',
      projects_show_less: 'Show fewer projects',
      case_filter_martech: 'ViHAT · MarTech',
      case_filter_digital: 'VGS · Digital',
      case_filter_export: 'VCC & B2B',
      case_problem_label: 'Context & Challenge',
      case_solution_label: 'Role & Solution',
      case_result_label: 'Quantified Result',
      case_read_more: 'Read Full Case Study',

      // Block 4 · Credibility
      cred_kicker: 'About, Experience & Skills',
      cred_title: 'Commercial Background & Execution Approach',
      cred_about_title: 'Partner Collaboration Philosophy',
      cred_exp_title: 'Key Leadership & Commercial Roles',
      cred_earlier_show: 'View foundational roles (2021–2024)',
      cred_earlier_hide: 'Hide foundational roles',
      cred_skills_title: '3 Core Capability Groups',

      // Block 5 · Social Proof
      proof_kicker: 'My Partners & Clients',
      proof_title: 'Organizations & B2B Events',
      proof_subtitle:
        'Companies and public engagements where I have directly led sales, solution consulting, and commercial partnerships.',
      proof_photos_title: 'Field Photos from Events',
      proof_events_title: 'Events and B2B Seminars Attended',
      events_show_more: 'Show {n} more events',
      events_show_less: 'Show fewer events',
      ev_modal_time: 'Date & Time',
      ev_modal_location: 'Venue / Location',
      ev_modal_content: 'Event Details',
      ev_modal_close: 'Close',
      ev_photos_unit: 'photos',
      proof_zoom_hint: 'Click any photo to enlarge',
      proof_testimonials_title: 'Partner & Client Testimonials',

      // Block 6 · Conversion Footer
      conv_kicker: 'Instant Conversion',
      conv_headline: 'Book a quick 15-minute call to discuss your business growth or solution needs?',
      conv_sub:
        'Skip lengthy forms—use the 1-tap channels below to connect directly on ViHAT tech solutions, VGS Digital campaigns, or VCC cold-chain & export.',
      conv_call_title: 'Direct Phone Call',
      conv_call_sub: 'Instant voice discussion',
      conv_zalo_title: 'Zalo Message (Fastest for B2B)',
      conv_zalo_sub: 'Quick proposals & meeting scheduling',
      conv_zalo_qr_title: 'Scan to add me on Zalo',
      conv_zalo_qr_sub: 'Open Zalo, scan the code, then message me directly',
      conv_zalo_qr_short: 'Scan QR',
      conv_email_title: 'Work Emails by Unit',
      conv_gmail_btn: 'Gmail',
      conv_copy_btn: 'Copy',
      conv_websites_title: 'Official Ecosystem Websites',
      conv_linkedin_btn: 'Connect on LinkedIn',
      float_call: 'Call',
      float_zalo: 'Zalo',
      footer_right: 'Personal Company Profile.',
      toast_copied: 'Copied:',

      // Case Study Page
      cs_back: 'Back to Profile',
      cs_print: 'Print Case Study',
      cs_overview: '01 · Overview',
      cs_challenge: '02 · Business Challenge',
      cs_role: '03 · My Role',
      cs_strategy: '04 · Strategy',
      cs_execution: '05 · Execution',
      cs_results: '06 · Results & Impact',
      cs_takeaways: '07 · Key Takeaways',
      cs_workflow: 'Architecture & Workflow',
      cs_scope_label: 'Scope Note:',
      ev_back: 'Back to Portfolio',
      ev_overview: 'Event Overview',
      ev_role: "Ho's Role",
      ev_highlights: 'Highlights',
      ev_facts: 'Event Details',
      ev_source: 'View event source',
      ev_prev: 'Previous event',
      ev_next: 'Next event',
      ev_cta_title: 'Want to discuss a solution for your business?',
      ev_cta_btn: 'Message on Zalo',
      ev_cta_contact: 'View contact info',
      cs_cta_title: 'Facing a similar challenge in your business?',
      cs_cta_btn: 'Message on Zalo Now',
      cs_cta_contact: 'All Contact Channels',
      cs_prev: 'Previous Case Study',
      cs_next: 'Next Case Study',
      modal_visit: 'Visit Service Page'
    }
  },

  trustBar: [
    {
      value: '5+ năm',
      valueEn: '5+ Years',
      accent: 'sky',
      vi: 'Kinh nghiệm Kinh doanh & Giải pháp B2B (2021–2026)',
      en: 'B2B Sales, Marketing & Solution Consulting (2021–2026)'
    },
    {
      value: '3 hệ sinh thái',
      valueEn: '3 Ecosystems',
      accent: 'amber',
      vi: 'Công nghệ ViHAT · Digital VGS · Chuỗi lạnh VCC',
      en: 'ViHAT Tech · VGS Digital · VCC Cold Chain'
    },
    {
      value: '200+ khách hàng',
      valueEn: '200+ Clients',
      accent: 'emerald',
      vi: 'Doanh nghiệp & đối tác B2B đã tư vấn, đồng hành triển khai',
      en: 'B2B enterprises & partners advised and supported'
    }
  ],

  solutions: [
    {
      id: 'vihat',
      num: '01',
      accent: 'sky',
      icon: 'cpu',
      image: 'assets/service-martech.jpg',
      website: 'https://vihatsolutions.com/',
      websiteLabel: 'vihatsolutions.com',
      email: 'Holtn@vihatgroup.com',
      stats: [
        { value: '10.000+', valueEn: '10,000+', vi: 'DN tin dùng', en: 'Enterprises' },
        { value: '200+', valueEn: '200+', vi: 'Đối tác CN', en: 'Tech Partners' },
        { value: "Sao Khuê '23", valueEn: "Sao Khue '23", vi: "& Zalo '25", en: "& Zalo '25" }
      ],
      featureTiles: [
        { icon: 'message-square', vi: 'Zalo OA / ZNS / MiniApp', en: 'Zalo OA / ZNS / MiniApp' },
        { icon: 'shield-check', vi: 'SMS & Voice Brandname', en: 'SMS & Voice Brandname' },
        { icon: 'phone-call', vi: 'OMICall & AI Callbot', en: 'OMICall & AI Callbot' },
        { icon: 'workflow', vi: 'VHTSFlow & MiniCRM', en: 'VHTSFlow & MiniCRM' }
      ],
      vi: {
        shortTitle: 'ViHAT Solutions',
        tag: 'Công nghệ CSKH & AI',
        title: 'Chuyển đổi số CSKH & Hệ sinh thái Zalo / AI',
        tagline: 'Tự động hóa giao tiếp đa kênh, giảm chi phí vận hành tổng đài và giữ chân khách hàng trên Zalo.',
        outcomeChip: 'Chuẩn hóa quy trình CSKH từ Lead đến Mua lại (10+ năm kinh nghiệm).',
        ctaLabel: 'Tư vấn Zalo & AI'
      },
      en: {
        shortTitle: 'ViHAT Solutions',
        tag: 'CX Tech & AI',
        title: 'Digital CX Transformation & Zalo / AI Ecosystem',
        tagline: 'Automate omnichannel engagement, reduce manual call costs, and retain customers on Zalo.',
        outcomeChip: 'Standardized end-to-end CX from Lead to Repeat Purchase (10+ yrs).',
        ctaLabel: 'Consult Zalo & AI'
      },
      detail: {
        vi: {
          roleLabel: 'Sales Leader — ViHAT Solutions',
          officeAddress: '140 – 142 Đường Số 2 (Vạn Phúc City), P. Hiệp Bình Phước, TP. Thủ Đức, TP.HCM',
          heroSummary:
            'Kế thừa nền tảng eSMS từ 2013 và chính thức ra mắt 20/06/2024, ViHAT Solutions tiên phong cung cấp hệ sinh thái giải pháp "đo ni đóng giày" giúp hơn 10.000 doanh nghiệp tự động hóa giao tiếp, chăm sóc khách hàng đa kênh và tối ưu doanh thu bền vững.',
          kpis: [
            { value: '10.000+', label: 'Doanh nghiệp tin dùng', icon: 'building-2' },
            { value: '200+', label: 'Đối tác công nghệ & CRM', icon: 'network' },
            { value: '10+ năm', label: 'Kinh nghiệm nền tảng từ 2013', icon: 'award' },
            { value: '4 Trụ cột', label: 'Hệ sinh thái Giải pháp Toàn diện', icon: 'layers' }
          ],
          pillars: [
            {
              icon: 'message-circle',
              title: '01 · Giao tiếp Khách hàng Đa kênh',
              items: ['SMS Brandname', 'Zalo OA / ZNS', 'Omni Channel Contact Center', 'Viber Business', 'Zalo Cloud Connect (ZCC)', 'Voice Brandname']
            },
            {
              icon: 'megaphone',
              title: '02 · Marketing & Thương hiệu',
              items: ['Marketing Automation (VHTSFlow)', 'Giải pháp Zalo OA 5 Sao', 'Giải pháp QR Lead', 'AI Chatbot', 'Callbot / Autocall', 'Zalo Mini App']
            },
            {
              icon: 'bar-chart-3',
              title: '03 · Quản trị Trải nghiệm Khách hàng',
              items: ['MiniCRM', 'AI Chấm điểm cuộc gọi', 'Quản lý vận hành chiến dịch MKT', 'Hệ thống Ticket CSKH']
            },
            {
              icon: 'plug-zap',
              title: '04 · Dịch vụ & Giải pháp Tích hợp',
              items: ['API (SMS OTP / Voice OTP / Zalo OTP)', 'Gamification', 'Modeli', 'Topup (Trao thưởng tự động)']
            }
          ],
          highlights: [
            { badge: '2021', title: 'eSMS Best Solutions Awards', desc: 'Vượt qua hàng nghìn doanh nghiệp nhận giải thưởng Best Solutions Awards 2021.' },
            { badge: '2023', title: 'Giải thưởng Sao Khuê', desc: 'Hệ thống SMS Quảng cáo & CSKH đạt giải thưởng danh giá do VINASA công nhận.' },
            { badge: '2023', title: 'eSMS Prime Solutions', desc: 'Ghi nhận cam kết đổi mới liên tục trong lĩnh vực truyền thông và tiếp thị số.' },
            { badge: '2025', title: 'Zalo Outstanding Growth Partner', desc: 'Đối tác tăng trưởng xuất sắc do Zalo Business Solutions vinh danh tại Z Connect Night.' }
          ],
          showcases: [
            {
              brand: 'California Fitness & Yoga',
              image: 'assets/solutions/vihat-case-california.jpg',
              challenge: 'Thông báo lịch tập, thanh toán và kích cầu hội viên mới nhanh chóng theo thời gian thực.',
              solution: 'Ứng dụng ZNS hành trình tự động: Đặt lịch tập → Đăng ký thành viên → Nhắc thanh toán → Tăng lịch tập.'
            },
            {
              brand: 'ROUTINE & 5S Fashion',
              image: 'assets/solutions/vihat-case-routine.jpg',
              challenge: 'Tăng tỷ lệ quan tâm Zalo OA, remarketing định kỳ và thu thập đánh giá khách hàng tại từng chi nhánh.',
              solution: 'Kết hợp Quảng cáo Zalo OA, ZNS ưu đãi sinh nhật/nâng hạng thành viên, SMS & ZNS khảo sát chất lượng.'
            },
            {
              brand: 'SCTV & Hoàng Phúc International',
              image: 'assets/solutions/vihat-case-sctv.jpg',
              challenge: 'Gửi thông báo cước định kỳ, tối ưu thanh toán trực tuyến và mở rộng tệp khách hàng sale.',
              solution: 'ZNS thông báo cước tích hợp ZNS Payment (ZaloPay, MoMo, Vietcombank) và tin nhắn QC SMS/MMS.'
            }
          ],
          clients: [
            'Vinamilk', 'Unilever', 'PepsiCo', 'Heineken', 'MoMo', 'MB Bank', 'Sacombank', 'SSI',
            'Ahamove', 'Giao Hàng Nhanh', 'Be', 'Futa Group', 'California Fitness', 'Hasaki', 'Yody', 'Coolmate', 'ROUTINE', '5S Fashion', 'SCTV', 'Hoàng Phúc'
          ],
          gallery: [
            { src: 'assets/solutions/vihat-diagram.jpg', tag: 'Sơ đồ Giải pháp', title: 'Kiến trúc 4 Trụ cột ViHAT Solutions', caption: 'Giao tiếp khách hàng, Marketing & Thương hiệu, Quản trị trải nghiệm và Giải pháp tích hợp API/MiniApp.' },
            { src: 'assets/solutions/vihat-awards.jpg', tag: 'Thành tựu', title: '4 Giải thưởng Uy tín 2021–2025', caption: 'Best Solutions 2021, Sao Khuê 2023, Prime Solutions 2023 và Zalo Outstanding Growth Partner 2025.' },
            { src: 'assets/solutions/vihat-clients.jpg', tag: 'Khách hàng', title: 'Hơn 10.000+ Doanh nghiệp Tin dùng', caption: 'Phủ rộng các ngành Logistics, Sức khỏe – Làm đẹp, Bán lẻ, FMCG và Tài chính.' },
            { src: 'assets/solutions/vihat-case-california.jpg', tag: 'Case Study', title: 'California Fitness & Yoga · ZNS Hành trình', caption: 'Tự động hóa nhắc lịch tập, xác nhận hợp đồng và kích cầu dịch vụ qua Zalo ZNS.' },
            { src: 'assets/solutions/vihat-case-routine.jpg', tag: 'Case Study', title: 'ROUTINE · Zalo OA & ZNS Chăm sóc Thành viên', caption: 'Kết nối MiniApp, nâng hạng thành viên và gửi ưu đãi sinh nhật tự động.' },
            { src: 'assets/solutions/vihat-case-sctv.jpg', tag: 'Case Study', title: 'SCTV · ZNS Thông báo & Thanh toán', caption: 'Gửi thông báo gia hạn đóng trước kèm nút Thanh toán ngay qua ZaloPay, MoMo và ngân hàng.' }
          ]
        },
        en: {
          roleLabel: 'Sales Leader — ViHAT Solutions',
          officeAddress: '140–142 Street No. 2 (Van Phuc City), Thu Duc City, Ho Chi Minh City',
          heroSummary:
            'Originating from eSMS in 2013 and officially launched on June 20, 2024, ViHAT Solutions delivers tailor-made omnichannel CX and automation platforms trusted by over 10,000 enterprises.',
          kpis: [
            { value: '10,000+', label: 'Enterprise Clients', icon: 'building-2' },
            { value: '200+', label: 'Tech & CRM Partners', icon: 'network' },
            { value: '10+ Years', label: 'Foundation Since 2013', icon: 'award' },
            { value: '4 Pillars', label: 'Integrated CX Ecosystem', icon: 'layers' }
          ],
          pillars: [
            {
              icon: 'message-circle',
              title: '01 · Customer Communication',
              items: ['SMS Brandname', 'Zalo OA / ZNS', 'Omni Channel Contact Center', 'Viber Business', 'Zalo Cloud Connect (ZCC)', 'Voice Brandname']
            },
            {
              icon: 'megaphone',
              title: '02 · Marketing & Branding',
              items: ['Marketing Automation (VHTSFlow)', '5-Star Zalo OA Setup', 'QR Lead Capture', 'AI Chatbot', 'Callbot / Autocall', 'Zalo Mini App']
            },
            {
              icon: 'bar-chart-3',
              title: '03 · Customer Experience Management',
              items: ['MiniCRM', 'AI Call Scoring', 'Marketing Campaign Ops', 'CSKH Ticket System']
            },
            {
              icon: 'plug-zap',
              title: '04 · Integrated Services & APIs',
              items: ['API (SMS OTP / Voice OTP / Zalo OTP)', 'Gamification', 'Modeli', 'Automated Topup Rewards']
            }
          ],
          highlights: [
            { badge: '2021', title: 'eSMS Best Solutions Awards', desc: 'Recognized among thousands of tech providers for customer messaging excellence.' },
            { badge: '2023', title: 'Sao Khue Award', desc: 'Prestigious Vietnam IT award by VINASA for enterprise SMS & CX automation.' },
            { badge: '2023', title: 'eSMS Prime Solutions', desc: 'Honored for continuous innovation in digital marketing and communication.' },
            { badge: '2025', title: 'Zalo Outstanding Growth Partner', desc: 'Awarded by Zalo Business Solutions for top enterprise ZNS & OA rollout.' }
          ],
          showcases: [
            {
              brand: 'California Fitness & Yoga',
              image: 'assets/solutions/vihat-case-california.jpg',
              challenge: 'Real-time class reminders, billing notices, and member activation across clubs.',
              solution: 'Automated ZNS lifecycle: Class booking → Membership confirmation → Payment reminder → Upsell.'
            },
            {
              brand: 'ROUTINE & 5S Fashion',
              image: 'assets/solutions/vihat-case-routine.jpg',
              challenge: 'Grow Zalo OA followers, run periodic remarketing, and collect store-level CSAT.',
              solution: 'Combined Zalo OA Ads, birthday/tier-upgrade ZNS, and automated SMS/ZNS satisfaction surveys.'
            },
            {
              brand: 'SCTV & Hoang Phuc International',
              image: 'assets/solutions/vihat-case-sctv.jpg',
              challenge: 'Automate recurring billing notices with instant payment links and promotional reach.',
              solution: 'ZNS billing alerts with in-message ZNS Payment (ZaloPay, MoMo, bank transfer) and SMS/MMS promos.'
            }
          ],
          clients: [
            'Vinamilk', 'Unilever', 'PepsiCo', 'Heineken', 'MoMo', 'MB Bank', 'Sacombank', 'SSI',
            'Ahamove', 'Giao Hang Nhanh', 'Be', 'Futa Group', 'California Fitness', 'Hasaki', 'Yody', 'Coolmate', 'ROUTINE', '5S Fashion', 'SCTV', 'Hoang Phuc'
          ],
          gallery: [
            { src: 'assets/solutions/vihat-diagram.jpg', tag: 'Architecture', title: 'ViHAT 4-Pillar Solution Map', caption: 'Customer communication, Marketing Automation, CX Management, and API/MiniApp integration.' },
            { src: 'assets/solutions/vihat-awards.jpg', tag: 'Awards', title: 'Industry Recognition (2021–2025)', caption: 'Best Solutions 2021, Sao Khue 2023, Prime Solutions 2023, and Zalo Growth Partner 2025.' },
            { src: 'assets/solutions/vihat-clients.jpg', tag: 'Clients', title: '10,000+ Enterprises Served', caption: 'Trusted across Logistics, Wellness, Retail, FMCG, and Finance.' },
            { src: 'assets/solutions/vihat-case-california.jpg', tag: 'Case Study', title: 'California Fitness · ZNS Journey', caption: 'Automated class booking, membership onboarding, and renewal alerts.' },
            { src: 'assets/solutions/vihat-case-routine.jpg', tag: 'Case Study', title: 'ROUTINE · Zalo OA & Loyalty ZNS', caption: 'Loyalty tier upgrades and birthday vouchers delivered directly on Zalo.' },
            { src: 'assets/solutions/vihat-case-sctv.jpg', tag: 'Case Study', title: 'SCTV · ZNS Billing & Payment', caption: 'Direct payment buttons inside ZNS billing notifications.' }
          ]
        }
      }
    },
    {
      id: 'vgs',
      num: '02',
      accent: 'amber',
      icon: 'megaphone',
      image: 'assets/solutions/vgs-studio.jpg',
      website: 'https://vietglobalsupply.vn/',
      websiteLabel: 'vietglobalsupply.vn',
      secondaryWebsite: 'https://digital.vietglobalsupply.vn/services',
      secondaryWebsiteLabel: 'digital.vietglobalsupply.vn',
      email: 'holtn@vietglobalsupply.vn',
      stats: [
        { value: '10+ năm', valueEn: '10+ Years', vi: 'Kinh nghiệm', en: 'Senior Team' },
        { value: '20+', valueEn: '20+', vi: 'Đối tác lớn', en: 'Major Brands' },
        { value: '12+ ĐV', valueEn: '12+ Units', vi: 'Hùng Hậu', en: 'Hung Hau' }
      ],
      featureTiles: [
        { icon: 'users', vi: 'KOC & Hot Fanpage', en: 'KOC & Hot Fanpages' },
        { icon: 'sparkles', vi: 'Always-on & AI Visual', en: 'Always-on & AI Visual' },
        { icon: 'trending-up', vi: 'Media Performance', en: 'Media Performance' },
        { icon: 'shopping-bag', vi: 'UGC & TikTok Shop', en: 'UGC & TikTok Shop' }
      ],
      vi: {
        shortTitle: 'VGS Digital',
        tag: 'Truyền thông & KOC',
        title: 'Digital Marketing & Tăng trưởng Thương hiệu Số',
        tagline: 'Boutique Agency tinh gọn dẫn dắt bởi 2 động cơ: Social Outreach (KOC/UGC) & Always-on Content.',
        outcomeChip: 'Phủ nhận diện F&B/FMCG, giảm chi phí Ads và thúc đẩy đơn TikTok Shop.',
        ctaLabel: 'Nhận Proposal VGS'
      },
      en: {
        shortTitle: 'VGS Digital',
        tag: 'Digital & KOC',
        title: 'Digital Marketing & Brand Growth Agency',
        tagline: 'Lean boutique agency powered by two growth engines: Social Outreach (KOC/UGC) & Always-on Content.',
        outcomeChip: 'Drives F&B/FMCG reach, lowers ad spend, and converts on TikTok Shop.',
        ctaLabel: 'Get VGS Proposal'
      },
      detail: {
        vi: {
          roleLabel: 'Business Development Manager — VGS Digital',
          officeAddress: '99 Cộng Hòa, P. Tân Sơn Nhất, TP. Hồ Chí Minh (Văn phòng đại diện tại Selangor, Malaysia)',
          heroSummary:
            'VGS Digital (thành viên Viet Global Supply Corp.) là Digital Communication Agency tinh gọn được dẫn dắt bởi đội ngũ chuyên gia 10+ năm kinh nghiệm, kết hợp mạng lưới Social Outreach chi phí tối ưu, Always-on Content bắt trend và AI Visualization.',
          kpis: [
            { value: '10+ năm', label: 'Kinh nghiệm đội ngũ sáng lập', icon: 'award' },
            { value: '20+', label: 'Đối tác lớn (CGV, Orion, Pigeon...)', icon: 'briefcase' },
            { value: '12+ ĐV', label: 'Vận hành cho Hùng Hậu Holding', icon: 'building-2' },
            { value: '6 Dịch vụ', label: 'Hệ sinh thái Tăng trưởng Khép kín', icon: 'layers' }
          ],
          pillars: [
            {
              icon: 'users',
              title: '01 · Social Media & Influencer (Thế mạnh F&B/FMCG)',
              items: ['Booking KOL/KOC & Hot Fanpage', 'UGC Marketing số lượng lớn video', 'Quản trị cộng đồng', 'Sự kiện KOC/KOL công chiếu']
            },
            {
              icon: 'sparkles',
              title: '02 · Content Production & AI Visualization',
              items: ['Social Always-on Content bắt trend', 'Sản xuất chuỗi video ngắn trọn gói', 'Dựng ảnh & Motion từ mockup bao bì bằng AI']
            },
            {
              icon: 'trending-up',
              title: '03 · Media Performance Đa nền tảng',
              items: ['Facebook, TikTok, LinkedIn, Google Search', 'Tối ưu Impressions, CTR, Engagement', 'Chiến dịch ngắn hạn 1 tuần & Retained dài hạn']
            },
            {
              icon: 'shopping-bag',
              title: '04 · Brand, SEO & Ecommerce TikTok Shop',
              items: ['Chiến lược thương hiệu & Hội thảo B2B', 'SEO & Data Analytics thời gian thực', 'Video KOC/UGC gắn giỏ hàng TikTok Shop']
            }
          ],
          highlights: [
            { badge: 'BƯỚC 01', title: 'Khám phá & Định hướng', desc: 'Phân tích ngành hàng, ngân sách và mục tiêu (phủ nhận diện UGC hay tối ưu chuyển đổi).' },
            { badge: 'BƯỚC 02', title: 'Đề xuất & Triển khai', desc: 'Chốt danh sách KOC/Hot Fanpage, lịch Always-on Content bắt trend và cấu trúc A/B Ads.' },
            { badge: 'BƯỚC 03', title: 'Đo lường & Tối ưu', desc: 'Theo dõi sát hiệu suất từng video, cắt giảm chi phí kém hiệu quả và nhân rộng nội dung thắng.' },
            { badge: 'AI LAB', title: 'AI Visualization từ Bao bì', desc: 'Tái tạo bối cảnh studio cao cấp từ mockup bao bì (NTPM, Orion), rút ngắn thời gian & chi phí chụp.' }
          ],
          showcases: [
            {
              brand: 'Hung Hau Holding (12+ Đơn vị)',
              image: 'assets/solutions/vgs-hunghau.jpg',
              challenge: 'Vận hành Media Performance đồng bộ cho hơn 12 công ty thành viên với chi phí tối ưu.',
              solution: 'Retained Agency đa kênh: Facebook đạt +4.9K% tương tác, LinkedIn 33.54K Reach, Google Search CTR 7.78%–18.34%.'
            },
            {
              brand: 'Guta Café · Series "Guta vui vẻ"',
              image: 'assets/solutions/vgs-guta.jpg',
              challenge: 'Tiếp cận tự nhiên khách hàng trẻ trên TikTok mà không phụ thuộc hoàn toàn vào ngân sách Ads.',
              solution: 'Sản xuất trọn gói (kịch bản, talent, quay dựng) đạt 56.1K – 133.7K tim và 7.4K – 21.7K chia sẻ/video.'
            },
            {
              brand: 'Orion Food Vina & CJ CGV Việt Nam',
              image: 'assets/solutions/vgs-orion.jpg',
              challenge: 'Tạo độ phủ sản phẩm FMCG (ChocoPie, C\'est Bon) và phim chiếu rạp (Hoppers, Send Help).',
              solution: 'Video KOC Orion đạt 306.1K – 906.1K+ views (51.2K tim); CGV đạt 24.7K tim TikTok & sự kiện KOC tại rạp.'
            },
            {
              brand: 'NTPM Premier, Pigeon & Temenos',
              image: 'assets/solutions/vgs-ntpm-ai.jpg',
              challenge: 'Tối ưu chi phí studio từ bao bì (NTPM), đẩy đơn TikTok Shop (Pigeon) và sự kiện B2B (Temenos).',
              solution: 'Always-on AI Mockup cho NTPM; KOC Mẹ & Bé 1.67K+ tim gắn giỏ hàng Pigeon; Hội thảo Temenos 60+ RSVP.'
            }
          ],
          clients: [
            'CJ CGV Việt Nam', 'Orion Food Vina', 'Hung Hau Holding', 'Guta Café', 'NTPM (Premier / VinaTissue)',
            'Pigeon Việt Nam', 'Jonzac Baby Care', 'Tổng Lãnh sự quán Đức', 'Temenos (Campuchia)'
          ],
          gallery: [
            { src: 'assets/solutions/vgs-studio.jpg', tag: 'Agency', title: 'Đội ngũ Sản xuất Nội dung VGS Digital', caption: 'Mô hình boutique tinh gọn kết hợp quay dựng thực tế và AI Visualization.' },
            { src: 'assets/solutions/vgs-hunghau.jpg', tag: 'Performance', title: 'Hung Hau Holding · +4.9K% FB & 18.34% CTR', caption: 'Báo cáo hiệu suất đa kênh Facebook, LinkedIn (33.54K Reach) và Google Search.' },
            { src: 'assets/solutions/vgs-guta.jpg', tag: 'Short Video', title: 'Guta Café · 56.1K – 133.7K Tim Tự nhiên', caption: 'Chuỗi video giải trí bắt trend sản xuất trọn gói trên TikTok.' },
            { src: 'assets/solutions/vgs-orion.jpg', tag: 'Social Outreach', title: 'Orion Food Vina · 306.1K – 906.1K+ Views', caption: 'Mạng lưới KOC review ChocoPie, C\'est Bon đạt 51.2K tim và 16.7K chia sẻ.' },
            { src: 'assets/solutions/vgs-cgv.jpg', tag: 'Event & KOL', title: 'CJ CGV · Sự kiện Công chiếu Hoppers', caption: 'Điều phối check-in, phỏng vấn KOL/KOC và phủ sóng Hot Fanpage phim.' },
            { src: 'assets/solutions/vgs-ntpm-ai.jpg', tag: 'AI Mockup', title: 'NTPM Premier · AI Visualization từ Bao bì', caption: 'Dựng hình ảnh studio từ file bao bì, tiết kiệm chi phí chụp ảnh truyền thống.' },
            { src: 'assets/solutions/vgs-pigeon.jpg', tag: 'TikTok Shop', title: 'Pigeon Việt Nam · UGC Mẹ & Bé', caption: 'Video trải nghiệm bình sữa & sữa tắm gắn giỏ hàng chính hãng TikTok Shop.' },
            { src: 'assets/solutions/vgs-temenos.jpg', tag: 'B2B Event', title: 'Temenos · Hội thảo Banks of Tomorrow', caption: 'Tổ chức trọn gói hội thảo B2B tại Campuchia với hơn 60 khách mời cấp cao.' }
          ]
        },
        en: {
          roleLabel: 'Business Development Manager — VGS Digital',
          officeAddress: '99 Cong Hoa, Tan Son Nhat Ward, Ho Chi Minh City (Branch in Selangor, Malaysia)',
          heroSummary:
            'VGS Digital (part of Viet Global Supply Corp.) is a lean boutique agency led by 10+ year senior practitioners, combining cost-efficient KOC/UGC Social Outreach, trend-ready Always-on Content, and AI Visualization.',
          kpis: [
            { value: '10+ Years', label: 'Senior Leadership Experience', icon: 'award' },
            { value: '20+ Brands', label: 'CGV, Orion, Pigeon & More', icon: 'briefcase' },
            { value: '12+ Units', label: 'Hung Hau Retained Ops', icon: 'building-2' },
            { value: '6 Services', label: 'Full-Funnel Digital Growth', icon: 'layers' }
          ],
          pillars: [
            {
              icon: 'users',
              title: '01 · Social Media & Influencer (F&B/FMCG)',
              items: ['KOL/KOC & Hot Fanpage Booking', 'High-volume UGC Video', 'Community Management', 'Premiere & Brand Events']
            },
            {
              icon: 'sparkles',
              title: '02 · Content Production & AI Visuals',
              items: ['Trend-ready Always-on Content', 'Turnkey Short-form Video Series', 'AI Visualization from Packaging Mockups']
            },
            {
              icon: 'trending-up',
              title: '03 · Multi-Platform Media Performance',
              items: ['Facebook, TikTok, LinkedIn, Google Search', 'Impressions, CTR & Engagement Optimization', '1-Week Sprints & Long-term Retainers']
            },
            {
              icon: 'shopping-bag',
              title: '04 · Brand Strategy, SEO & TikTok Shop',
              items: ['Brand Positioning & B2B Seminars', 'SEO & Real-Time Data Analytics', 'Shoppable KOC/UGC Videos']
            }
          ],
          highlights: [
            { badge: 'STEP 01', title: 'Discovery & Direction', desc: 'Align on category, budget, and goal (UGC awareness or performance conversion).' },
            { badge: 'STEP 02', title: 'Proposal & Execution', desc: 'Lock KOC/Fanpage roster, Always-on content calendar, and A/B ad structure.' },
            { badge: 'STEP 03', title: 'Measure & Scale', desc: 'Track per-video metrics, cut wasted spend, and double down on winning creatives.' },
            { badge: 'AI LAB', title: 'AI Packaging Visualization', desc: 'Generate studio-grade visuals directly from packaging files (NTPM, Orion).' }
          ],
          showcases: [
            {
              brand: 'Hung Hau Holding (12+ Units)',
              image: 'assets/solutions/vgs-hunghau.jpg',
              challenge: 'Run consistent, cost-efficient media performance across 12+ member companies.',
              solution: 'Retained multi-channel ops: +4.9K% FB Engagement, 33.54K LinkedIn Reach, 7.78%–18.34% Search CTR.'
            },
            {
              brand: 'Guta Café · Short Video Series',
              image: 'assets/solutions/vgs-guta.jpg',
              challenge: 'Build organic TikTok reach among young consumers without relying solely on paid ads.',
              solution: 'Full-package entertainment series hitting 56.1K–133.7K likes and 7.4K–21.7K shares per video.'
            },
            {
              brand: 'Orion Food Vina & CJ CGV',
              image: 'assets/solutions/vgs-orion.jpg',
              challenge: 'Drive FMCG product trials (ChocoPie, C\'est Bon) and theatrical launches (Hoppers, Send Help).',
              solution: 'Orion KOC videos hit 306.1K–906.1K+ views (51.2K likes); CGV reached 24.7K TikTok likes & cinema events.'
            },
            {
              brand: 'NTPM Premier, Pigeon & Temenos',
              image: 'assets/solutions/vgs-ntpm-ai.jpg',
              challenge: 'Cut studio costs (NTPM), drive TikTok Shop orders (Pigeon), and run B2B events (Temenos).',
              solution: 'AI Packaging Visuals for NTPM; 1.67K+ like KOC reviews for Pigeon; 60+ executive RSVPs for Temenos.'
            }
          ],
          clients: [
            'CJ CGV Vietnam', 'Orion Food Vina', 'Hung Hau Holding', 'Guta Café', 'NTPM (Premier / VinaTissue)',
            'Pigeon Vietnam', 'Jonzac Baby Care', 'German Consulate HCMC', 'Temenos (Cambodia)'
          ],
          gallery: [
            { src: 'assets/solutions/vgs-studio.jpg', tag: 'Agency', title: 'VGS Digital Creative Studio', caption: 'Lean boutique model combining real production and AI visualization.' },
            { src: 'assets/solutions/vgs-hunghau.jpg', tag: 'Performance', title: 'Hung Hau Holding · +4.9K% FB & 18.34% CTR', caption: 'Cross-channel reporting across Facebook, LinkedIn, and Google Search.' },
            { src: 'assets/solutions/vgs-guta.jpg', tag: 'Short Video', title: 'Guta Café · 56.1K–133.7K Organic Likes', caption: 'End-to-end TikTok comedy & trend series.' },
            { src: 'assets/solutions/vgs-orion.jpg', tag: 'Social Outreach', title: 'Orion Food Vina · 306.1K–906.1K+ Views', caption: 'KOC network driving 51.2K likes and 16.7K shares.' },
            { src: 'assets/solutions/vgs-cgv.jpg', tag: 'Event & KOL', title: 'CJ CGV · Hoppers Premiere Event', caption: 'On-site KOL/KOC coordination and Hot Fanpage amplification.' },
            { src: 'assets/solutions/vgs-ntpm-ai.jpg', tag: 'AI Mockup', title: 'NTPM Premier · AI Packaging Visuals', caption: 'Studio-grade imagery generated directly from packaging artwork.' },
            { src: 'assets/solutions/vgs-pigeon.jpg', tag: 'TikTok Shop', title: 'Pigeon Vietnam · Baby Care UGC', caption: 'Shoppable KOC product reviews linked directly to TikTok Shop.' },
            { src: 'assets/solutions/vgs-temenos.jpg', tag: 'B2B Event', title: 'Temenos · Banks of Tomorrow Seminar', caption: 'Turnkey B2B executive event in Cambodia with 60+ RSVPs.' }
          ]
        }
      }
    },
    {
      id: 'vcc',
      num: '03',
      accent: 'emerald',
      icon: 'snowflake',
      image: 'assets/solutions/vcc-mango-hero.jpg',
      website: 'https://www.vietcoldchain.vn/',
      websiteLabel: 'vietcoldchain.vn',
      email: 'holtn@vietcoldchain.vn',
      stats: [
        { value: '4 Chuẩn', valueEn: '4 Standards', vi: 'HACCP·FDA·GACC·ISO', en: 'HACCP·FDA·GACC·ISO' },
        { value: '26 SKU', valueEn: '26 SKUs', vi: 'Sấy dẻo·Giòn·FD', en: 'Soft·Crispy·FD' },
        { value: "CIIE '26", valueEn: "CIIE '26", vi: '& Foodexpo', en: '& Foodexpo' }
      ],
      featureTiles: [
        { icon: 'sun', vi: '8 SKU Sấy dẻo xuất khẩu', en: '8 Soft-Dried SKUs' },
        { icon: 'package-check', vi: '6 SKU Sấy giòn & OEM', en: '6 Crispy Chips & OEM' },
        { icon: 'snowflake', vi: 'Sầu riêng & Sữa chua FD', en: 'FD Durian & Yogurt' },
        { icon: 'globe', vi: 'Xuất khẩu & NPP / Quà tặng', en: 'Export, NPP & Gifting' }
      ],
      vi: {
        shortTitle: 'VietColdChain',
        tag: 'Nông sản Sấy & Xuất khẩu',
        title: 'Nguồn hàng Nông sản Sấy, Phân phối B2B & Xuất khẩu',
        tagline: 'Nhà máy chuỗi cung ứng lạnh tại KCN Hải Sơn (Tây Ninh) cung ứng 4 dòng nông sản sấy & gia công OEM.',
        outcomeChip: '4 chuẩn HACCP/FDA/GACC/ISO, cách cảng Cát Lái 50 phút, sẵn sàng xuất khẩu & NPP.',
        ctaLabel: 'Nhận Catalogue VCC'
      },
      en: {
        shortTitle: 'VietColdChain',
        tag: 'Dried Produce & Export',
        title: 'Export Dried Produce, B2B Supply & OEM/Private Label',
        tagline: 'Integrated cold-chain & dehydration facility in Hai Son IP supplying 4 export-ready dried product lines.',
        outcomeChip: 'HACCP, FDA, GACC & ISO certified · 50 mins from Cat Lai Port · Ready for OEM & Export.',
        ctaLabel: 'Get VCC Catalogue'
      },
      detail: {
        vi: {
          roleLabel: 'Export Sales Leader — Viet ColdChain (VCC)',
          officeAddress: 'Lô K1-K2-K3, Đường Số 10, KCN Hải Sơn – Đức Hòa Đông, Xã Mỹ Hạnh, Tỉnh Tây Ninh (Long An cũ)',
          heroSummary:
            'Hoạt động từ năm 2022, Viet ColdChain (VCC) vận hành nền tảng chuỗi cung ứng lạnh & chế biến nông sản khép kín từ vùng nguyên liệu ĐBSCL đến dây chuyền sấy nhiệt độ thấp, sấy chân không và sấy thăng hoa (Freeze-Dried) đạt chuẩn xuất khẩu toàn cầu.',
          kpis: [
            { value: 'Từ 2022', label: 'Chuỗi cung ứng lạnh khép kín', icon: 'calendar' },
            { value: '4 Dòng · 26 SKU', label: 'Sấy dẻo · Giòn · Thăng hoa · Yogurt', icon: 'package' },
            { value: '4 Chuẩn QT', label: 'HACCP · ISO · FDA · GACC', icon: 'shield-check' },
            { value: '50 phút', label: 'Kết nối Cảng Cát Lái (40p TSN)', icon: 'truck' }
          ],
          pillars: [
            {
              icon: 'sun',
              title: '3.1 · Trái cây Sấy dẻo (8 SKUs)',
              items: ['Xoài sấy dẻo (Cát Chu / Keaw / Úc)', 'Xoài sấy dẻo Muối Ớt', 'Xoài nhúng Socola & Matcha', 'Thanh long Đỏ & Trắng', 'Dứa Queen & Chanh dây']
            },
            {
              icon: 'package-check',
              title: '3.2 · Trái cây & Rau củ Sấy giòn (6 SKUs)',
              items: ['Mít sấy giòn', 'Xoài sấy giòn & Xoài vị Phô mai', 'Chuối sấy giòn', 'Khoai môn sấy giòn', 'Khoai lang vàng sấy giòn']
            },
            {
              icon: 'snowflake',
              title: '3.3 · Sấy thăng hoa & Phủ Socola (4 SKUs)',
              items: ['Sầu riêng Ri6 / Monthong / Musang King sấy thăng hoa', 'Kem Sầu riêng sấy thăng hoa (40g)', 'Dâu tây sấy thăng hoa phủ Socola Trắng', 'Dâu tây phủ Socola Đen & Sữa']
            },
            {
              icon: 'sparkles',
              title: '3.4 · Sữa chua Sấy thăng hoa (8 Hương vị) & OEM',
              items: ['Mixed Fruit, Original, Việt quất, Dâu', 'Dưa lưới, Kiwi, Đào, Chanh dây', 'Túi Zip bán lẻ 40g–250g / Bulk 1–5kg / Gia công OEM']
            }
          ],
          highlights: [
            { badge: 'LOGISTICS', title: 'Vị trí Cửa ngõ Xuất khẩu', desc: 'Cách Cao tốc Trung Lương–Mỹ Thuận 20 phút, Vành đai 3 (25 phút), Sân bay Tân Sơn Nhất & ICD Phước Long 40 phút, Cảng Cát Lái 50 phút.' },
            { badge: '6 BƯỚC QC', title: 'Quy trình Nhà máy Khép kín', desc: 'Tiếp nhận & phân loại Brix → Rửa & gọt tự động → Cắt lát → Sấy & kiểm soát ẩm → Đóng gói phòng sạch → Kho lạnh xuất khẩu.' },
            { badge: 'CIIE 2026', title: 'China International Import Expo', desc: 'Tháng 11/2026 tại Thượng Hải (Gian hàng Zone 8.1C4-01, Khu Thương mại Việt Nam 1.000 m²).' },
            { badge: 'FOODEXPO', title: 'Vietnam Foodexpo 2026', desc: 'Ngày 11–14/11/2026 tại SECC Quận 7, TP.HCM (Gian hàng ANV 15 – ANV 17) kết nối 700+ gian hàng.' }
          ],
          showcases: [
            {
              brand: 'Nhà máy & Kho lạnh Chuẩn Quốc tế',
              image: 'assets/solutions/vcc-facility.jpg',
              challenge: 'Đảm bảo nguồn nguyên liệu ổn định quanh năm và giữ nguyên hương vị tự nhiên khi xuất khẩu.',
              solution: 'Thu mua trực tiếp tại vườn ĐBSCL, dây chuyền sấy inox công nghiệp và hệ thống kho lạnh công suất lớn đạt HACCP, ISO, FDA, GACC.'
            },
            {
              brand: 'Dòng Bao bì Bán lẻ Mới (100g – 250g)',
              image: 'assets/solutions/vcc-retail-1.jpg',
              challenge: 'Nhà phân phối và siêu thị cần bao bì bắt mắt, đủ thông tin dinh dưỡng và bảo quản 12 tháng.',
              solution: 'Túi đứng khóa zip chống ẩm cho Xoài Keaw (250g), Xoài Úc Muối Ớt (250g), Chuối Giòn (100g) sẵn sàng lên kệ.'
            },
            {
              brand: 'Dòng Sấy thăng hoa Cao cấp (40g)',
              image: 'assets/solutions/vcc-retail-2.jpg',
              challenge: 'Đáp ứng phân khúc quà tặng cao cấp và thị trường xuất khẩu ưa chuộng snack giòn tan tự nhiên.',
              solution: 'Sầu riêng Ri6 nguyên múi, Kem Sầu riêng Musang King và Sữa chua sấy thăng hoa Mix 7 vị tiện lợi.'
            },
            {
              brand: 'Triển lãm Quốc tế & Hợp tác OEM/NPP',
              image: 'assets/solutions/vcc-exhibitions.jpg',
              challenge: 'Mở rộng mạng lưới nhập khẩu B2B và đại lý nội địa với chính sách chiết khấu linh hoạt.',
              solution: 'Hiện diện tại CIIE 2026 (Thượng Hải) & Vietnam Foodexpo 2026; hỗ trợ gia công Private Label (OEM) và báo giá FOB/CIF.'
            }
          ],
          clients: [
            'HACCP Certified', 'FDA Compliant', 'GACC Approved', 'ISO Certified',
            'CIIE 2026 Shanghai', 'Vietnam Foodexpo 2026', 'OEM / Private Label', 'NPP & Quà tặng Doanh nghiệp'
          ],
          gallery: [
            { src: 'assets/solutions/vcc-facility.jpg', tag: 'Nhà máy', title: 'Cơ sở Chế biến & Kho lạnh VietColdChain', caption: 'Thu mua tại vườn, dây chuyền sấy khép kín và kho lạnh bảo quản quanh năm.' },
            { src: 'assets/solutions/vcc-portfolio.jpg', tag: 'Danh mục', title: '4 Dòng Sản phẩm Sấy Chuẩn Xuất khẩu', caption: 'Soft-Dried (8 SKUs), Crispy Chips (6 SKUs), Freeze-Dried (4 SKUs) & Yogurt Bites (8 vị).' },
            { src: 'assets/solutions/vcc-process-certs.jpg', tag: 'Chứng nhận', title: 'Quy trình 6 Bước & 4 Chứng nhận Quốc tế', caption: 'Kiểm soát chất lượng nghiêm ngặt đạt HACCP, FDA, GACC và ISO.' },
            { src: 'assets/solutions/vcc-retail-1.jpg', tag: 'Bao bì Mới', title: 'Dòng Túi Zip Bán lẻ 100g – 250g', caption: 'Xoài Keaw sấy dẻo, Xoài Úc muối ớt và Chuối sấy giòn hạn dùng 12 tháng.' },
            { src: 'assets/solutions/vcc-retail-2.jpg', tag: 'Sấy Thăng Hoa', title: 'Sầu riêng Ri6, Musang King & Sữa chua 7 Vị', caption: 'Công nghệ thăng hoa giữ trọn 100% hương vị và cấu trúc tự nhiên.' },
            { src: 'assets/solutions/vcc-exhibitions.jpg', tag: 'Hội chợ 2026', title: 'CIIE 2026 Thượng Hải & Vietnam Foodexpo 2026', caption: 'Kết nối trực tiếp đối tác nhập khẩu B2B và gia công OEM toàn cầu.' }
          ]
        },
        en: {
          roleLabel: 'Export Sales Leader — Viet ColdChain (VCC)',
          officeAddress: 'Lot K1-K2-K3, Road No. 10, Hai Son – Duc Hoa Dong IP, Tay Ninh Province, Vietnam',
          heroSummary:
            'Operating since 2022, Viet ColdChain (VCC) runs an integrated cold-chain and agricultural processing platform uniting Mekong Delta orchard sourcing with modern dehydration, vacuum-crisping, and freeze-drying lines.',
          kpis: [
            { value: 'Since 2022', label: 'Integrated Cold-Chain Platform', icon: 'calendar' },
            { value: '4 Lines · 26 SKUs', label: 'Soft · Crispy · FD · Yogurt', icon: 'package' },
            { value: '4 Standards', label: 'HACCP · ISO · FDA · GACC', icon: 'shield-check' },
            { value: '50 mins', label: 'To Cat Lai Port (40m TSN Airport)', icon: 'truck' }
          ],
          pillars: [
            {
              icon: 'sun',
              title: '3.1 · Soft-Dried Fruits (8 SKUs)',
              items: ['Soft-Dried Mango (Cat Chu / Keaw / Aus)', 'Chili Salt Mango', 'Chocolate & Matcha-Dipped Mango', 'Red & White Dragon Fruit', 'Pineapple & Passion Fruit']
            },
            {
              icon: 'package-check',
              title: '3.2 · Crispy Fruits & Root Chips (6 SKUs)',
              items: ['Crispy Jackfruit', 'Crispy Mango & Cheese-Flavored Mango', 'Crispy Banana', 'Crispy Taro', 'Crispy Yellow Sweet Potato']
            },
            {
              icon: 'snowflake',
              title: '3.3 · Freeze-Dried & Coated (4 SKUs)',
              items: ['Freeze-Dried Durian (Ri6 / Monthong / Musang King)', 'Freeze-Dried Durian Cream (40g)', 'White Chocolate-Coated Strawberries', 'Dark & Milk Chocolate Strawberries']
            },
            {
              icon: 'sparkles',
              title: '3.4 · Freeze-Dried Yogurt Bites (8 Flavors) & OEM',
              items: ['Mixed Fruit, Original, Blueberry, Strawberry', 'Cantaloupe, Kiwi, Peach, Passion Fruit', '40g–250g Retail Pouches / 1–5kg Bulk / Private Label OEM']
            }
          ],
          highlights: [
            { badge: 'LOGISTICS', title: 'Southern Export Gateway', desc: '20m to Trung Luong–My Thuan Expy, 25m to Ring Road 3, 40m to Tan Son Nhat Airport & Phuoc Long ICD, 50m to Cat Lai Port.' },
            { badge: '6-STEP QC', title: 'End-to-End Factory Workflow', desc: 'Orchard Brix Grading → Automated Washing → Uniform Slicing → Controlled Dehydration → Cleanroom Sealing → Cold Dispatch.' },
            { badge: 'CIIE 2026', title: 'China International Import Expo', desc: 'Nov 5–10, 2026 in Shanghai (Booth Zone 8.1C4-01, Vietnam National Trade Pavilion).' },
            { badge: 'FOODEXPO', title: 'Vietnam Foodexpo 2026', desc: 'Nov 11–14, 2026 at SECC District 7, HCMC (Booth ANV 15 – ANV 17) connecting global F&B buyers.' }
          ],
          showcases: [
            {
              brand: 'Modern Facility & Cold Storage',
              image: 'assets/solutions/vcc-facility.jpg',
              challenge: 'Maintain year-round raw material supply and preserve natural tropical aroma for export.',
              solution: 'Direct Mekong Delta sourcing, stainless-steel dehydration lines, and high-bay cold storage certified HACCP, ISO, FDA & GACC.'
            },
            {
              brand: 'New Retail Stand-up Zipper Pouches',
              image: 'assets/solutions/vcc-retail-1.jpg',
              challenge: 'Retailers and distributors need shelf-ready packaging with 12-month barrier protection.',
              solution: '250g Keaw Mango, 250g Chili Salt Australian Mango, and 100g Crispy Banana resealable pouches.'
            },
            {
              brand: 'Premium Freeze-Dried Range (40g)',
              image: 'assets/solutions/vcc-retail-2.jpg',
              challenge: 'Serve premium gifting and global healthy-snack buyers seeking 100% pure fruit texture.',
              solution: 'Freeze-Dried Ri6 Durian Segments, Musang King Durian Cream, and 7-Flavor Yogurt Bites Mix.'
            },
            {
              brand: 'Global Trade Shows & OEM Export',
              image: 'assets/solutions/vcc-exhibitions.jpg',
              challenge: 'Scale international B2B import partnerships and custom private-label programs.',
              solution: 'Exhibiting at CIIE 2026 (Shanghai) & Vietnam Foodexpo 2026 with full FOB/CIF & OEM support.'
            }
          ],
          clients: [
            'HACCP Certified', 'FDA Compliant', 'GACC Approved', 'ISO Certified',
            'CIIE 2026 Shanghai', 'Vietnam Foodexpo 2026', 'OEM / Private Label', 'B2B Distribution & Gifting'
          ],
          gallery: [
            { src: 'assets/solutions/vcc-facility.jpg', tag: 'Facility', title: 'VietColdChain Processing & Cold Storage', caption: 'Direct orchard sourcing, modern dehydration lines, and climate-controlled warehousing.' },
            { src: 'assets/solutions/vcc-portfolio.jpg', tag: 'Portfolio', title: '4 Export-Ready Dried Product Ranges', caption: 'Soft-Dried (8 SKUs), Crispy Chips (6 SKUs), Freeze-Dried (4 SKUs) & Yogurt Bites (8 Flavors).' },
            { src: 'assets/solutions/vcc-process-certs.jpg', tag: 'Quality', title: '6-Step Production & 4 Global Certifications', caption: 'Full traceability certified under HACCP, FDA, GACC, and ISO.' },
            { src: 'assets/solutions/vcc-retail-1.jpg', tag: 'Retail Line', title: 'Stand-up Zipper Pouches (100g–250g)', caption: 'Soft-Dried Keaw Mango, Chili Salt Mango, and Crispy Banana with 12-month shelf life.' },
            { src: 'assets/solutions/vcc-retail-2.jpg', tag: 'Freeze-Dried', title: 'Ri6 Durian, Musang King & 7-Flavor Yogurt', caption: 'Sublimation freeze-drying locking in 100% authentic flavor and crispness.' },
            { src: 'assets/solutions/vcc-exhibitions.jpg', tag: 'Trade Shows', title: 'CIIE 2026 Shanghai & Vietnam Foodexpo 2026', caption: 'Connecting directly with global B2B importers and private-label buyers.' }
          ]
        }
      }
    }
  ],

  projects: [
    {
      id: 'vgs-orion-koc',
      category: 'digital',
      accent: 'amber',
      image: 'assets/solutions/vgs-orion.jpg',
      imgClass: 'object-contain bg-[#0B1120] p-1.5',
      badge: 'VGS · 906K+ Views',
      org: 'Orion Food Vina · VGS Digital',
      topic: 'digital',
      link: 'https://digital.vietglobalsupply.vn/services',
      vi: {
        title: 'Orion Food Vina – KOCs Viral 906K+ Views, TikTok Ads & AI Visualization',
        summary: 'Phủ sóng ChocoPie, C’est Bon & Bống Bang với 306.1K–906.1K+ views/video KOC và tối ưu TikTok Ads chỉ trong 1 tuần.',
        problem: 'Nhãn hàng FMCG hàng đầu cần tạo độ phủ tự nhiên bùng nổ trên TikTok cho nhiều dòng sản phẩm cùng lúc mà vẫn kiểm soát chặt chi phí quảng cáo và tiến độ sáng tạo hình ảnh.',
        solution: 'Triển khai đồng bộ chiến dịch KOCs & trải nghiệm sản phẩm (ChocoPie, C’est Bon), tối ưu giao điểm Cost vs Impressions trên TikTok Ads và ứng dụng AI Visualization cho ấn phẩm Bống Bang.',
        resultMetrics: '306.1K–906.1K+ views/video KOC tự nhiên · 51.2K tim & 16.7K shares trên TikTok · Tối ưu TikTok Ads trong 1 tuần.',
        overview: 'Chiến dịch truyền thông tích hợp FMCG do VGS Digital triển khai cho Orion Food Vina, kết hợp sức lan tỏa tự nhiên của mạng lưới KOCs, tối ưu hóa hiệu suất quảng cáo TikTok Ads và sản xuất hình ảnh ứng dụng AI Visualization.',
        challenge: 'Tạo làn sóng thử nghiệm và lan tỏa mạnh mẽ cho ChocoPie, C’est Bon và Bống Bang trong môi trường nội dung ngắn cạnh tranh gay gắt, đồng thời giảm chi phí trên mỗi lượt hiển thị.',
        role: 'Business Development Manager — định hướng giải pháp kết hợp Social Outreach (KOC/UGC), Performance Ads và AI Creative.',
        strategy: 'Lấy nội dung review/vlog ẩm thực tự nhiên làm “nguyên liệu thắng thế”, sau đó khuếch đại bằng TikTok Ads tối ưu chi phí và hình ảnh Facebook bắt mắt dựng từ AI Visualization.',
        workflow: ['KOC Casting', 'UGC Viral Videos', 'TikTok Ads Optimization', 'AI Visualization', 'Performance Report'],
        execution: [
          'Điều phối mạng lưới KOCs thực hiện video trải nghiệm tự nhiên cho ChocoPie, C’est Bon và tuyến vlog ẩm thực.',
          'Theo dõi sát giao điểm Cost và Impressions trên TikTok Ads, tối ưu ngân sách trong chiến dịch ngắn hạn 1 tuần.',
          'Sản xuất loạt hình ảnh Performance Facebook ứng dụng AI Visualization theo concept mùa thi cử cho sản phẩm Bống Bang.'
        ],
        results: [
          'Các video KOC tự nhiên đạt từ 306.1K đến 906.1K+ lượt xem/video.',
          'Nội dung ẩm thực/sản phẩm ghi nhận 51.2K lượt tim và 16.7K lượt chia sẻ trên TikTok.',
          'Tối ưu hiệu quả TikTok Ads chỉ trong 1 tuần: gia tăng lượt hiển thị ở mức chi phí thấp hơn.'
        ],
        takeaways: [
          'Nội dung KOC tự nhiên thắng thế giúp kéo giảm đáng kể chi phí CPM/CPC khi đẩy sang quảng cáo hiệu suất.',
          'AI Visualization giúp thương hiệu FMCG tung concept bắt mùa nhanh chóng mà không tốn chi phí studio lớn.'
        ]
      },
      en: {
        title: 'Orion Food Vina – 906K+ KOC Views, TikTok Ads & AI Visualization',
        summary: 'Scaled ChocoPie, C’est Bon & Bống Bang with 306.1K–906.1K+ organic KOC views/video and 1-week TikTok Ads optimization.',
        problem: 'A leading FMCG brand needed explosive organic TikTok reach across multiple product lines while keeping ad spend efficient and accelerating seasonal visual production.',
        solution: 'Executed coordinated KOC/UGC campaigns (ChocoPie, C’est Bon), optimized TikTok Ads Cost-vs-Impressions in 1 week, and produced AI Visualization creatives for Bống Bang.',
        resultMetrics: '306.1K–906.1K+ organic views/KOC video · 51.2K likes & 16.7K shares · 1-week TikTok Ads optimization.',
        overview: 'An integrated FMCG campaign delivered by VGS Digital for Orion Food Vina, combining KOC storytelling, performance TikTok Ads optimization, and AI-assisted Facebook creative production.',
        challenge: 'Driving fast trial and buzz across ChocoPie, C’est Bon, and Bống Bang in a crowded short-video feed while lowering cost per impression.',
        role: 'Business Development Manager — scoped the integrated Social Outreach, Media Performance, and AI Creative solution.',
        strategy: 'Used high-performing organic KOC videos as creative fuel, amplified via cost-tuned TikTok Ads and fast-turnaround AI Visualization key visuals.',
        workflow: ['KOC Casting', 'UGC Viral Videos', 'TikTok Ads Optimization', 'AI Visualization', 'Performance Report'],
        execution: [
          'Managed KOC creators producing authentic tasting and food-vlog videos for ChocoPie and C’est Bon.',
          'Monitored Cost vs. Impressions curves to optimize short-term TikTok Ads within 1 week.',
          'Created exam-season Facebook performance visuals using AI Visualization for Bống Bang.'
        ],
        results: [
          'Organic KOC videos achieved 306.1K to 906.1K+ views per video.',
          'Generated 51.2K likes and 16.7K shares on TikTok.',
          'Boosted TikTok Ads impressions at lower cost within just 1 week.'
        ],
        takeaways: [
          'Winning organic UGC significantly lowers paid media costs when scaled via performance ads.',
          'AI Visualization unlocks rapid seasonal campaign assets without traditional studio overhead.'
        ]
      },
      tags: ['906.1K+ Views', '51.2K Likes', 'AI Visualization']
    },
    {
      id: 'vgs-guta-viral',
      category: 'digital',
      accent: 'amber',
      image: 'assets/solutions/vgs-guta.jpg',
      imgClass: 'object-contain bg-[#0B1120] p-1.5',
      badge: 'VGS · 133.7K Tim',
      org: 'Guta Café · VGS Digital',
      topic: 'digital',
      link: 'https://digital.vietglobalsupply.vn/services',
      vi: {
        title: 'Guta Café – Chuỗi Video Ngắn Bắt Trend “Guta Vui Vẻ” Bùng Nổ Tự Nhiên',
        summary: 'Sản xuất 100% trọn gói từ kịch bản, talent đến quay dựng — đạt 56.1K–133.7K tim tự nhiên và tới 21.7K shares/video.',
        problem: 'Chuỗi F&B cần duy trì độ nhận diện trẻ trung mỗi ngày trên TikTok nhưng tránh phụ thuộc hoàn toàn vào ngân sách chạy quảng cáo trả phí.',
        solution: 'Đảm nhận 100% trọn gói (Kịch bản · Talent · Quay dựng) series giải trí bắt trend “Guta vui vẻ”, bám sát hành vi hài hước của khách hàng trẻ.',
        resultMetrics: '56.1K–133.7K tim tự nhiên/video TikTok · 7.4K–21.7K lượt chia sẻ/video · 100% sản xuất trọn gói.',
        overview: 'Chuỗi nội dung ngắn Always-on Content trên TikTok cho thương hiệu F&B Guta Café, do đội ngũ VGS Digital lên ý tưởng, biên kịch, tuyển talent và sản xuất trọn gói.',
        challenge: 'Xây dựng kênh TikTok thương hiệu có lượng tương tác và chia sẻ tự nhiên cao mà không mang cảm giác quảng cáo cứng nhắc.',
        role: 'Business Development Manager — tư vấn mô hình sản xuất video ngắn trọn gói tối ưu chi phí theo chuỗi.',
        strategy: 'Khai thác góc nhìn đời thường hài hước tại quán cà phê để biến mỗi tập phát sóng thành nội dung giải trí dễ chia sẻ rộng rãi.',
        workflow: ['Trend Research', 'Scriptwriting', 'Talent & Filming', 'Editing', 'Organic Viral'],
        execution: [
          'Phát triển format series “Guta vui vẻ” nhất quán, bắt nhanh các âm thanh và tình huống xu hướng.',
          'Tổ chức quay dựng trọn gói tại điểm bán, tối ưu chi phí sản xuất trên từng tập.',
          'Tối ưu nhịp cắt và hook 3 giây đầu giúp kéo dài thời lượng xem và lượt chia sẻ.'
        ],
        results: [
          'Các tập nổi bật đạt 133.7K tim (21.7K shares), 56.1K tim (7.422 shares) và 32.4K tim (3.292 shares).',
          'Đưa thương hiệu tiếp cận tự nhiên hàng trăm nghìn khách hàng trẻ với hiệu suất chia sẻ vượt trội.'
        ],
        takeaways: [
          'Với ngành F&B, video giải trí đúng insight khách hàng tạo hiệu ứng truyền miệng (shares) mạnh hơn TVC quảng cáo.',
          'Sản xuất theo format series cố định giúp giữ nhịp đăng đều đặn và giảm chi phí từng tập.'
        ]
      },
      en: {
        title: 'Guta Café – Full-Service Viral TikTok Series (“Guta Vui Vẻ”)',
        summary: '100% end-to-end scripting, talent, and production generating 56.1K–133.7K organic likes and up to 21.7K shares/video.',
        problem: 'The F&B chain needed daily youth-focused awareness on TikTok without relying solely on escalating paid media budgets.',
        solution: 'Delivered 100% end-to-end production (Scripting · Talent · Filming · Editing) for the trend-driven comedy series “Guta vui vẻ”.',
        resultMetrics: '56.1K–133.7K organic likes/video · 7.4K–21.7K shares/video · 100% turnkey production.',
        overview: 'An Always-on TikTok short-form video series created and produced end-to-end by VGS Digital for Vietnamese coffee chain Guta Café.',
        challenge: 'Building a branded TikTok channel with strong organic reach and shareability without feeling like traditional ads.',
        role: 'Business Development Manager — packaged the turnkey series production model for consistent F&B brand growth.',
        strategy: 'Used relatable, humorous café moments to turn every episode into highly shareable entertainment.',
        workflow: ['Trend Research', 'Scriptwriting', 'Talent & Filming', 'Editing', 'Organic Viral'],
        execution: [
          'Created the repeatable “Guta vui vẻ” series format tuned to trending sounds and youth humor.',
          'Managed turnkey on-site filming and editing to maximize output per production shoot.',
          'Engineered tight 3-second hooks to boost completion rate and organic shares.'
        ],
        results: [
          'Top episodes achieved 133.7K likes (21.7K shares), 56.1K likes (7,422 shares), and 32.4K likes (3,292 shares).',
          'Reached hundreds of thousands of young consumers organically with minimal ad dependency.'
        ],
        takeaways: [
          'Relatable entertainment outperforms hard-sell promos in F&B short-form video.',
          'Series formats lower unit production cost while sustaining consistent weekly reach.'
        ]
      },
      tags: ['133.7K Likes', '21.7K Shares', '100% Turnkey']
    },
    {
      id: 'vgs-hunghau-media',
      category: 'digital',
      accent: 'amber',
      image: 'assets/solutions/vgs-hunghau.jpg',
      imgClass: 'object-contain bg-[#0B1120] p-1.5',
      badge: 'VGS · +4.9K% Tương tác',
      org: 'Hung Hau Holding · VGS Digital',
      topic: 'digital',
      link: 'https://digital.vietglobalsupply.vn/services',
      vi: {
        title: 'Hung Hau Holding – Retained Agency Vận hành Media Đa nền tảng cho 12+ Đơn vị',
        summary: 'Tăng +4.9K% tương tác Facebook, 33.54K Reach LinkedIn và CTR Google Search tới 18.34% cho tập đoàn đa ngành.',
        problem: 'Tập đoàn đa ngành sở hữu hơn 12 công ty thành viên cần vận hành Media Performance ổn định trên Facebook, LinkedIn và Google Search nhưng phải kiểm soát chặt chi phí và minh bạch số liệu.',
        solution: 'Đảm nhận vai trò Retained Agency tinh gọn, chuẩn hóa tối ưu quảng cáo đa kênh theo dữ liệu thực tế và tối ưu nhóm từ khóa chủ lực Google Search.',
        resultMetrics: '+4.9K% tương tác Facebook · 33.54K Reach & 3.41K Clicks LinkedIn · CTR Google Search 7.78%–18.34%.',
        overview: 'Dự án hợp tác dài hạn (Retained Agency) giữa VGS Digital và Tập đoàn Hùng Hậu (Hung Hau Holding), vận hành đồng thời hoạt động Media Performance và tối ưu tìm kiếm cho hơn 12 đơn vị thành viên.',
        challenge: 'Quản trị song song nhiều ngành hàng, tệp khách hàng B2B/B2C khác nhau trên cả Facebook, LinkedIn và Google Search trong khi vẫn đảm bảo tối ưu chi phí liên tục.',
        role: 'Business Development Manager — đồng hành tư vấn mô hình vận hành đa đơn vị theo KPI thực tế.',
        strategy: 'Thiết lập khung theo dõi minh bạch theo Impressions, Reach, Clicks, CTR và tái phân bổ ngân sách liên tục vào các nhóm nội dung và từ khóa thắng thế.',
        workflow: ['Multi-Unit Audit', 'Meta / LinkedIn Ads', 'Google Search SEO/SEM', 'Real-time Tracking', 'ROI Scaling'],
        execution: [
          'Vận hành chiến dịch Media Performance đồng bộ cho hơn 12 công ty thành viên.',
          'Đẩy mạnh độ phủ thương hiệu B2B trên LinkedIn (Reach & Clicks) song hành cùng tối ưu tương tác Facebook.',
          'Phân tích và tối ưu 5 nhóm từ khóa chủ lực trên Google Search để tối đa hóa tỷ lệ nhấp chuột (CTR).'
        ],
        results: [
          'Tăng trưởng +4.9K% tương tác bài viết trên Facebook (Post Engagements).',
          'Đạt 33.54K Reach và 3.41K Clicks trên nền tảng B2B LinkedIn.',
          'Tối ưu 5 nhóm từ khóa chủ lực Google Search đạt CTR thực tế từ 7.78% đến 18.34% (cao nhất 18.34%).'
        ],
        takeaways: [
          'Mô hình boutique agency tinh gọn đặc biệt phù hợp với tập đoàn đa đơn vị cần tốc độ xử lý nhanh và minh bạch số liệu.',
          'Bám sát CTR từng nhóm từ khóa giúp tối ưu chi phí tìm kiếm rõ rệt hơn chạy dàn trải.'
        ]
      },
      en: {
        title: 'Hung Hau Holding – Retained Media Agency for 12+ Business Units',
        summary: 'Delivered +4.9K% Facebook engagement, 33.54K LinkedIn reach, and up to 18.34% Google Search CTR across 12+ subsidiaries.',
        problem: 'A multi-sector holding group with 12+ member companies needed stable, cost-disciplined Media Performance across Facebook, LinkedIn, and Google Search with transparent reporting.',
        solution: 'Acted as a lean Retained Agency managing cross-platform paid media and optimizing 5 core Google Search keyword clusters using live performance metrics.',
        resultMetrics: '+4.9K% Facebook engagement · 33.54K Reach & 3.41K Clicks (LinkedIn) · 7.78%–18.34% Google Search CTR.',
        overview: 'A long-term Retained Agency engagement for Hung Hau Holding, running continuous Media Performance and Search optimization across 12+ separate subsidiaries.',
        challenge: 'Coordinating distinct B2B and B2C audiences simultaneously across Facebook, LinkedIn, and Google Search while maintaining strict cost efficiency.',
        role: 'Business Development Manager — advised on the multi-unit retained KPI governance model.',
        strategy: 'Tracked real-time Reach, Clicks, Engagement, and CTR to continuously reallocate budget toward winning creatives and high-intent search clusters.',
        workflow: ['Multi-Unit Audit', 'Meta / LinkedIn Ads', 'Google Search SEO/SEM', 'Real-time Tracking', 'ROI Scaling'],
        execution: [
          'Operated unified Media Performance workflows across 12+ subsidiary accounts.',
          'Scaled B2B executive visibility on LinkedIn alongside high-growth Facebook engagement campaigns.',
          'Refined 5 flagship Google Search keyword clusters to maximize click-through rates.'
        ],
        results: [
          'Achieved +4.9K% growth in Facebook Post Engagements.',
          'Generated 33.54K Reach and 3.41K Clicks on LinkedIn.',
          'Drove 7.78%–18.34% actual CTR across the 5 core Google Search keyword groups.'
        ],
        takeaways: [
          'Lean senior-led agency teams excel at multi-subsidiary governance and transparent cost control.',
          'Keyword-cluster optimization significantly outperforms broad unfocused search spend.'
        ]
      },
      tags: ['12+ Subsidiaries', '+4.9K% Engagements', '18.34% CTR']
    },
    {
      id: 'vgs-cgv-entertainment',
      category: 'digital',
      accent: 'amber',
      image: 'assets/solutions/vgs-cgv.jpg',
      imgClass: 'object-contain bg-[#0B1120] p-1.5',
      badge: 'VGS · CJ CGV',
      org: 'CJ CGV Việt Nam · VGS Digital',
      topic: 'digital',
      link: 'https://digital.vietglobalsupply.vn/services',
      vi: {
        title: 'CJ CGV Việt Nam – Community, KOL/KOC Review & Sự kiện Công chiếu Phim',
        summary: 'Đạt 24.7K tim video KOC TikTok, 1.9K+ tương tác/bài trên Hot Fanpage phim và điều phối sự kiện công chiếu tại rạp CGV.',
        problem: 'Mỗi bom tấn ra rạp chỉ có “cửa sổ vàng” rất ngắn để tạo hiệu ứng thảo luận cộng đồng, kéo khán giả mua vé ngay tuần đầu công chiếu.',
        solution: 'Phối hợp đồng bộ tuyến bài Hot Fanpage phim (Rạp Phim, Ra Rạp Xem Gì?), booking KOL/KOC review (Hoppers, Send Help) và tổ chức check-in, phỏng vấn trực tiếp tại rạp CGV.',
        resultMetrics: '24.7K tim & 1.374 shares video KOC TikTok · 1.9K+ tương tác/bài Hot Fanpage · Điều phối KOL/KOC tại rạp.',
        overview: 'Chuỗi hoạt động Social Outreach, Community Seeding và tổ chức sự kiện ra mắt phim cho CJ CGV Việt Nam, tiêu biểu với các tựa phim Hoppers và Send Help.',
        challenge: 'Tạo độ phủ đa kênh đồng loạt đúng thời điểm mở bán vé và duy trì không khí thảo luận tích cực của cộng đồng yêu phim.',
        role: 'Business Development Manager — kết nối giải pháp Social Outreach & điều phối sự kiện KOL/KOC thực chiến.',
        strategy: 'Kết hợp sức nặng cộng đồng từ các Hot Fanpage phim lớn với video review chân thực của KOC và tư liệu reaction nóng tại thảm đỏ CGV.',
        workflow: ['Hot Fanpage Push', 'KOL/KOC Booking', 'Premiere Event Ops', 'Reaction Reels', 'Ticket Buzz'],
        execution: [
          'Triển khai tuyến bài tạo thảo luận trên hệ thống Hot Fanpage phim (Rạp Phim, Ra Rạp Xem Gì?).',
          'Booking KOL/KOC sản xuất video review ngắn trên TikTok cho phim Hoppers và Send Help.',
          'Trực tiếp tổ chức khu vực đón tiếp, check-in, chụp ảnh và quay reaction KOL/KOC tại rạp công chiếu CGV.'
        ],
        results: [
          'Video KOC TikTok đạt 24.7K lượt tim và 1.374 lượt chia sẻ.',
          'Tuyến bài cộng đồng trên Hot Fanpage phim đạt 1.9K+ tương tác/bài viết.',
          'Vận hành mượt mà khu vực sự kiện KOL/KOC ra mắt phim Hoppers tại rạp CGV.'
        ],
        takeaways: [
          'Sự kết hợp giữa Hot Fanpage cộng đồng + KOC review + tư liệu reaction tại rạp giúp bùng nổ thảo luận ngay giờ vàng.',
          'Nội dung chân thực sau suất chiếu đầu luôn là đòn bẩy mua vé mạnh nhất.'
        ]
      },
      en: {
        title: 'CJ CGV Vietnam – Movie Community, KOL/KOC Reviews & Premiere Events',
        summary: 'Generated 24.7K likes on KOC TikTok reviews, 1.9K+ engagements/Hot Fanpage post, and full on-site premiere event ops.',
        problem: 'Theatrical releases have a narrow launch window to spark massive community buzz and drive opening-week ticket sales.',
        solution: 'Combined movie Hot Fanpages (Rạp Phim, Ra Rạp Xem Gì?), KOL/KOC review bookings (Hoppers, Send Help), and on-site red-carpet check-in/interview operations at CGV cinemas.',
        resultMetrics: '24.7K likes & 1,374 shares (KOC TikTok) · 1.9K+ engagements/Fanpage post · On-site KOL/KOC premiere ops.',
        overview: 'Integrated movie launch buzz, Social Outreach, and premiere event coordination delivered for CJ CGV Vietnam (Hoppers, Send Help).',
        challenge: 'Concentrating multi-channel community buzz right at ticket launch while generating authentic post-screening word of mouth.',
        role: 'Business Development Manager — aligned Social Outreach packages and on-site KOL/KOC event execution.',
        strategy: 'Paired large movie community Fanpages with authentic KOC TikTok reviews and real-time red-carpet reaction content.',
        workflow: ['Hot Fanpage Push', 'KOL/KOC Booking', 'Premiere Event Ops', 'Reaction Reels', 'Ticket Buzz'],
        execution: [
          'Seeded discussion threads across leading movie Hot Fanpages (Rạp Phim, Ra Rạp Xem Gì?).',
          'Booked KOLs/KOCs for short TikTok movie reviews covering Hoppers and Send Help.',
          'Executed guest reception, photo check-in, and reaction video shoots directly at CGV premieres.'
        ],
        results: [
          'KOC TikTok review videos hit 24.7K likes and 1,374 shares.',
          'Movie Hot Fanpage posts averaged 1.9K+ engagements each.',
          'Delivered smooth on-site KOL/KOC event coordination for the Hoppers premiere.'
        ],
        takeaways: [
          'Synchronizing Hot Fanpages, KOC reviews, and live premiere reactions maximizes opening-week velocity.',
          'Authentic audience reactions remain the highest-converting trigger for cinema tickets.'
        ]
      },
      tags: ['24.7K Likes', '1.9K+ Engagements', 'KOL/KOC Event']
    },
    {
      id: 'sentia-edu',
      hidden: true,
      category: 'martech',
      accent: 'sky',
      image: 'assets/event-goz-team.jpg',
      badge: 'ViHAT · EdTech',
      org: 'SENTIA EDU · ViHAT Solutions',
      topic: 'martech',
      link: 'https://vihatsolutions.com/',
      vi: {
        title: 'SENTIA EDU – Tự động hóa Tiếp nhận & Chăm sóc ~100 Lead/tháng trên Zalo',
        summary: 'Xây dựng luồng tự động từ Quảng cáo Zalo → Zalo OA → Chatbot sàng lọc → ZBS xác nhận lịch hẹn.',
        problem: 'Tiếp nhận ~100 Lead mới/tháng từ quảng cáo Zalo nhưng xử lý thủ công khiến phản hồi chậm và dễ bỏ sót phụ huynh quan tâm.',
        solution: 'Trực tiếp khảo sát, thiết kế kiến trúc Quảng cáo Zalo → Zalo OA → Chatbot sàng lọc → ZBS xác nhận lịch hẹn và lập báo giá chi tiết.',
        resultMetrics: 'Chuẩn hóa 100% luồng xử lý ~100 Lead/tháng, rút ngắn độ trễ phản hồi đầu tiên xuống tức thì.',
        overview: 'Dự án tư vấn giải pháp công nghệ giáo dục nhằm tự động hóa khâu tiếp nhận, sàng lọc và chăm sóc phụ huynh/học viên từ quảng cáo Zalo.',
        challenge: 'Khách hàng có nguồn ~100 Lead mới/tháng từ quảng cáo Zalo nhưng xử lý thủ công dễ bỏ sót cơ hội và phản hồi chậm.',
        role: 'Solutions Sales / Consultant — phân tích nhu cầu, thiết kế hành trình và xây dựng đề xuất báo giá.',
        strategy: 'Kết nối liền mạch Quảng cáo Zalo → Zalo OA → Chatbot sàng lọc tự động → ZBS xác nhận lịch hẹn tư vấn.',
        workflow: ['Zalo Ads', 'Zalo OA', 'AI Chatbot', 'ZBS Confirm', 'CRM'],
        execution: [
          'Phân tích quy trình tiếp nhận ~100 Lead/tháng và các điểm rơi thông tin.',
          'Thiết kế kịch bản tương tác tự động kết hợp Zalo OA, ZBS và Chatbot.',
          'Chuẩn bị tài liệu giới thiệu giải pháp và báo giá chi tiết.'
        ],
        results: [
          'Hoàn thiện phương án kiến trúc giải pháp phù hợp quy mô ~100 Lead/tháng của SENTIA EDU.',
          'Giúp khách hàng hình dung rõ luồng chuyển đổi từ quảng cáo sang lịch hẹn thực tế.'
        ],
        takeaways: [
          'Trong ngành Giáo dục, tốc độ phản hồi đầu tiên quyết định lớn đến tỷ lệ đặt lịch tư vấn.',
          'Cần kết hợp Chatbot sàng lọc với ZBS xác nhận để giữ trải nghiệm chuyên nghiệp.'
        ]
      },
      en: {
        title: 'SENTIA EDU – Automated Zalo Lead Intake & Nurturing',
        summary: 'Built an automated intake workflow for ~100 monthly Zalo Ads leads.',
        problem: 'Handling ~100 new Zalo Ads leads/month manually caused slow first responses and missed parent inquiries.',
        solution: 'Designed the end-to-end architecture connecting Zalo Ads → Zalo OA → AI Chatbot triage → ZBS appointment confirmation.',
        resultMetrics: 'Standardized 100% of the ~100 leads/month intake pipeline with instant automated triage.',
        overview: 'Technology consulting engagement optimizing admissions lead intake and parent communication.',
        challenge: 'With ~100 new leads/month from Zalo Ads, manual handling risked slow responses and dropped prospects.',
        role: 'Solutions Consultant — analyzed needs, mapped the customer journey, and prepared the proposal.',
        strategy: 'Unified Zalo Ads → Zalo OA → AI Chatbot qualification → ZBS appointment confirmation.',
        workflow: ['Zalo Ads', 'Zalo OA', 'AI Chatbot', 'ZBS Confirm', 'CRM'],
        execution: [
          'Audited the ~100 leads/month intake workflow and response gaps.',
          'Designed an integrated Zalo OA + ZBS + Chatbot interaction flow.',
          'Delivered tailored education solution documentation and pricing.'
        ],
        results: [
          'Delivered a complete, scoped architecture aligned with SENTIA EDU’s ~100 leads/month volume.',
          'Clarified the path from ad click to booked consultation.'
        ],
        takeaways: [
          'Speed-to-lead is critical in Education admissions.',
          'Combining Chatbot triage with ZBS confirmations elevates brand trust.'
        ]
      },
      tags: ['Zalo OA + ZBS', 'Chatbot', '~100 Leads/mo']
    },
    {
      id: 'vcc-agricultural-export',
      hidden: true,
      category: 'export',
      accent: 'emerald',
      image: 'assets/event-foodexpo-2026.jpg',
      badge: 'VCC · Export 15 SKUs',
      org: 'VCC – VietCold Chain',
      topic: 'export',
      link: 'https://www.vietcoldchain.vn/',
      vi: {
        title: 'VietCold Chain – Xuất khẩu 15 SKU (CIIE 2026 · Foodexpo) & Chuỗi Lạnh 32.000 Tấn',
        summary: 'Chuẩn hóa Catalogue xuất khẩu 16 trang, gian hàng triển lãm quốc tế và chính sách giá NPP/Đại lý nội địa.',
        problem: 'Cần chuẩn hóa hình ảnh thực tế đạt chuẩn quốc tế (HACCP, GACC, ISO, FDA) để chào hàng nhà nhập khẩu đồng thời mở rộng kênh NPP/Đại lý nội địa.',
        solution: 'Quản lý danh mục 15 SKU nông sản sấy & 2 hộp quà Tết 2027; hoàn thiện Catalogue tiếng Anh 16 trang và hiện diện tại Vietnam Foodexpo 2026 & CIIE 2026 (Thượng Hải).',
        resultMetrics: '15 SKU đạt chuẩn xuất khẩu (HACCP · GACC · ISO · FDA) · Hiện diện tại CIIE 2026 & Foodexpo 2026 · Kho lạnh 32.000 tấn.',
        overview: 'Mở rộng kênh thương mại xuất khẩu và hệ thống phân phối nội địa (NPP, Đại lý, CTV) song hành cùng hạ tầng kho lạnh 32.000 tấn của VietCold Chain.',
        challenge: 'Cần chuẩn hóa hình ảnh sản phẩm thực tế cho đối tác xuất khẩu quốc tế đồng thời thiết lập chính sách chiết khấu minh bạch theo sản lượng cho kênh nội địa.',
        role: 'BD Manager & Export Sales Leader — quản lý danh mục 15 SKU, xây dựng ấn phẩm xuất khẩu và chính sách kênh bán.',
        strategy: 'Sử dụng 100% ảnh sản phẩm/nhà máy thực tế trong Catalogue A4 16 trang, bảng giá bậc thang và kết nối trực tiếp tại hội chợ quốc tế.',
        execution: [
          'Hoàn thiện Catalogue xuất khẩu tiếng Anh 16 trang cho 15 SKU (trái cây sấy, sữa chua sấy thăng hoa, Đẳng Sâm Ngọc Linh).',
          'Đóng gói danh mục 2 hộp quà Tết An Khang & Phú Quý 2027 phục vụ khách hàng doanh nghiệp.',
          'Triển khai gian hàng tại Vietnam Foodexpo 2026 (ANV15, 17) và CIIE 2026 Thượng Hải (Hall 8.1H, Zone 8.1C4-01).'
        ],
        results: [
          'Chuẩn hóa hoàn chỉnh bộ công cụ bán hàng B2B cho cả thị trường xuất khẩu và Phase 1 nội địa.',
          'Tạo nền tảng minh bạch để làm việc trực tiếp với nhà nhập khẩu và hệ thống phân phối.'
        ],
        takeaways: [
          'Hình ảnh nhà máy và sản phẩm thực tế tạo niềm tin lớn hơn ảnh minh họa khi chào hàng xuất khẩu.',
          'Cấu trúc giá theo bậc sản lượng giúp đẩy nhanh quá trình đàm phán với đại lý.'
        ]
      },
      en: {
        title: 'VietCold Chain – 15-SKU Export (CIIE 2026 · Foodexpo) & 32,000-Ton Cold Chain',
        summary: 'Standardized 16-page English export catalogue, global trade show booths, and tiered distributor pricing.',
        problem: 'Needed authentic export-grade presentation (HACCP, GACC, ISO, FDA) for global importers paired with transparent margins for domestic distributors.',
        solution: 'Managed 15 dried produce SKUs & Tết 2027 gift boxes; delivered a 16-page English catalogue and exhibited at Vietnam Foodexpo 2026 & CIIE 2026 Shanghai.',
        resultMetrics: '15 export-certified SKUs (HACCP · GACC · ISO · FDA) · CIIE 2026 & Foodexpo 2026 booths · 32,000-ton cold storage.',
        overview: 'Developing export partnerships and Phase 1 domestic distributor networks alongside VietCold Chain’s 32,000-ton cold storage hub.',
        challenge: 'Needed authentic export-grade product presentation paired with transparent volume-tiered pricing for domestic partners.',
        role: 'BD Manager & Export Sales Leader — managed the 15-SKU portfolio, export collateral, and channel pricing.',
        strategy: 'Featured 100% authentic factory/product photography in a 16-page A4 catalogue backed by tiered pricing models and international trade shows.',
        execution: [
          'Completed the 16-page English Export Catalogue covering 15 SKUs (dried fruits, freeze-dried yogurt, Ngoc Linh ginseng).',
          'Packaged An Khang & Phú Quý Tết 2027 corporate gift box offerings.',
          'Exhibited at Vietnam Foodexpo 2026 (Booth ANV15, 17) and CIIE 2026 Shanghai (Hall 8.1H, Zone 8.1C4-01).'
        ],
        results: [
          'Standardized end-to-end B2B sales collateral for export and domestic channels.',
          'Accelerated importer and distributor onboarding with clear quality certifications and margin tiers.'
        ],
        takeaways: [
          'Real factory and booth presence outperforms generic renders in B2B export pitching.',
          'Clear volume tiers remove friction in distributor negotiations.'
        ]
      },
      tags: ['15 SKUs', 'CIIE & Foodexpo', 'Cold Chain']
    },
    {
      id: 'vgs-pigeon-jonzac',
      category: 'digital',
      accent: 'amber',
      image: 'assets/solutions/vgs-pigeon.jpg',
      imgClass: 'object-contain bg-[#0B1120] p-1.5',
      badge: 'VGS · TikTok Shop',
      org: 'Pigeon Việt Nam & Jonzac · VGS Digital',
      topic: 'digital',
      link: 'https://digital.vietglobalsupply.vn/services',
      vi: {
        title: 'Pigeon Việt Nam & Jonzac Baby Care – KOCs Mẹ & Bé & UGC Gắn Giỏ Hàng TikTok Shop',
        summary: 'Mạng lưới KOC/UGC review thực tế sữa tắm gội, bình sữa SoftTouch & dung dịch vệ sinh chống hăm gắn giỏ hàng chính hãng.',
        problem: 'Nhóm khách hàng mẹ bỉm rất thận trọng với quảng cáo trực tiếp — cần bằng chứng trải nghiệm thực tế đáng tin cậy để chốt đơn ngay trên TikTok Shop.',
        solution: 'Triển khai chuỗi KOCs & UGC Marketing ngành hàng Mẹ & Bé chia sẻ tình huống chăm sóc bé tại nhà, gắn trực tiếp giỏ hàng chính hãng TikTok Shop.',
        resultMetrics: '1.67K+ tim tự nhiên/video review KOC Mẹ & Bé · Gắn giỏ hàng chính hãng TikTok Shop thúc đẩy đơn hàng trực tiếp.',
        overview: 'Chiến dịch Content-to-Commerce ngành hàng Mẹ & Bé do VGS Digital triển khai cho hai thương hiệu uy tín Pigeon Việt Nam và Jonzac Baby Care.',
        challenge: 'Xây dựng niềm tin cao với các bà mẹ trẻ và rút ngắn hành trình từ xem review đến đặt mua sản phẩm chính hãng.',
        role: 'Business Development Manager — đóng gói giải pháp KOC/UGC gắn giỏ hàng TMĐT.',
        strategy: 'Tập trung vào ngữ cảnh chăm sóc bé thực tế tại nhà và giải đáp thắc mắc mẹ bỉm để tạo chuyển đổi tự nhiên.',
        workflow: ['Mom KOC Casting', 'Home-Care UGC', 'TikTok Shop Cart', 'Trust Building', 'Direct Orders'],
        execution: [
          'Chuẩn bị chuỗi video KOCs giải đáp thắc mắc mẹ bỉm và giới thiệu ưu đãi bình sữa SoftTouch, sữa tắm gội Pigeon.',
          'Sản xuất UGC tự nhiên cho dung dịch vệ sinh chống hăm tã Jonzac Baby Care trong bối cảnh gia đình thực tế.',
          'Gắn giỏ hàng chính hãng trực tiếp trên video để biến lượt xem thành đơn hàng.'
        ],
        results: [
          'Đạt 1.67K+ lượt tim tự nhiên/video review KOC ngành hàng Mẹ & Bé.',
          'Thúc đẩy trực tiếp lượng truy cập và đơn hàng vào gian hàng chính hãng TikTok Shop.'
        ],
        takeaways: [
          'Trong ngành Mẹ & Bé, sự chân thực tại nhà của KOC tạo tỷ lệ tin tưởng và chuyển đổi cao vượt trội.',
          'Gắn giỏ hàng trực tiếp trên video giúp loại bỏ tối đa bước rơi rớt khách hàng.'
        ]
      },
      en: {
        title: 'Pigeon Vietnam & Jonzac Baby Care – Mom KOCs & TikTok Shop UGC',
        summary: 'Authentic mother-and-baby KOC reviews driving direct TikTok Shop cart conversions.',
        problem: 'New parents are skeptical of polished ads and rely heavily on authentic peer reviews before buying baby-care essentials.',
        solution: 'Activated a network of mom KOCs and home-care UGC creators reviewing Pigeon SoftTouch and Jonzac Baby Care with direct TikTok Shop carts.',
        resultMetrics: '1.67K+ organic likes/KOC review video · Direct official TikTok Shop cart conversion.',
        overview: 'A Content-to-Commerce campaign delivered by VGS Digital for Pigeon Vietnam and Jonzac Baby Care.',
        challenge: 'Earning high parental trust while shortening the path from product discovery to official-store checkout.',
        role: 'Business Development Manager — packaged the KOC/UGC Ecommerce Marketing model.',
        strategy: 'Focused on genuine at-home baby care routines and Q&A storytelling linked directly to verified TikTok Shop listings.',
        workflow: ['Mom KOC Casting', 'Home-Care UGC', 'TikTok Shop Cart', 'Trust Building', 'Direct Orders'],
        execution: [
          'Produced mom KOC videos answering real parenting questions around Pigeon SoftTouch bottles and bath care.',
          'Launched natural UGC content featuring Jonzac Baby Care in everyday home environments.',
          'Linked official TikTok Shop carts directly inside creator videos.'
        ],
        results: [
          'Achieved 1.67K+ organic likes per mom-and-baby KOC review video.',
          'Drove direct official-store traffic and TikTok Shop orders.'
        ],
        takeaways: [
          'Relatable home-setting UGC converts parents far better than studio commercials.',
          'Direct in-video shopping carts eliminate drop-offs along the buying journey.'
        ]
      },
      tags: ['1.67K+ Likes', 'TikTok Shop', 'Mom & Baby UGC']
    },
    {
      id: 'vgs-ntpm-ai',
      category: 'digital',
      accent: 'amber',
      image: 'assets/solutions/vgs-ntpm-ai.jpg',
      imgClass: 'object-contain bg-[#0B1120] p-1.5',
      badge: 'VGS · AI Visualization',
      org: 'NTPM (Premier & VinaTissue) · VGS Digital',
      topic: 'digital',
      link: 'https://digital.vietglobalsupply.vn/services',
      vi: {
        title: 'NTPM (Premier & VinaTissue) – Facebook Always-on & AI từ Mockup Bao bì',
        summary: 'Tái tạo bối cảnh studio cao cấp trực tiếp từ file bao bì sản phẩm, kết hợp AI Motion Graphic tiết kiệm chi phí.',
        problem: 'Nhãn hàng FMCG cần sản xuất hình ảnh đồng nhất và tươi mới thường xuyên trên Facebook nhưng chi phí chụp studio truyền thống rất cao và tốn thời gian.',
        solution: 'Triển khai tuyến nội dung Always-on Content kết hợp AI Motion Graphic và AI Visualization dựng trực tiếp từ file mockup bao bì.',
        resultMetrics: 'Sản xuất nhanh tuyến Always-on đồng bộ · Tái tạo bối cảnh studio bằng AI Mockup, tối ưu đáng kể chi phí chụp truyền thống.',
        overview: 'Giải pháp Content Marketing & AI Production do VGS Digital thực hiện cho hai dòng sản phẩm khăn giấy Premier và VinaTissue của NTPM.',
        challenge: 'Duy trì sự hiện diện mỗi ngày với hình ảnh chuẩn studio cao cấp cho nhiều dòng bao bì mà không đội ngân sách sản xuất.',
        role: 'Business Development Manager — tư vấn quy trình kết hợp Always-on Content và AI Visualization.',
        strategy: 'Khai thác tình huống gia đình gần gũi song song với công nghệ AI tái tạo ánh sáng, bối cảnh studio trực tiếp từ file bao bì gốc.',
        workflow: ['Packaging Mockup', 'AI Studio Render', 'Motion Graphic', 'Always-on Feed', 'Cost Saving'],
        execution: [
          'Sản xuất tuyến bài Facebook Always-on khai thác tình huống gia đình và hướng dẫn sử dụng sản phẩm.',
          'Ứng dụng AI Motion Graphic gia tăng sức hút thị giác cho dòng khăn giấy treo tường VinaTissue.',
          'Dựng hình ảnh AI Visualization trực tiếp từ file thiết kế bao bì Premier chuẩn thương hiệu.'
        ],
        results: [
          'Hình ảnh thương hiệu đồng nhất, chất lượng studio cao cấp xuyên suốt các tuyến bài.',
          'Rút ngắn thời gian lên sóng và tiết kiệm đáng kể chi phí chụp ảnh studio truyền thống.'
        ],
        takeaways: [
          'AI Visualization từ bao bì là lợi thế cạnh tranh lớn giúp nhãn hàng FMCG tăng tốc ra mắt nội dung.',
          'Giữ sự cân bằng giữa hình ảnh studio sắc nét và tình huống gia đình gần gũi giúp tối ưu tương tác.'
        ]
      },
      en: {
        title: 'NTPM (Premier & VinaTissue) – Always-on Facebook & AI Packaging Mockups',
        summary: 'Generated studio-grade scenes directly from packaging files with AI Motion Graphics to cut shoot overhead.',
        problem: 'The FMCG brand needed fresh, consistent daily Facebook visuals without the high cost and long lead times of repeated studio shoots.',
        solution: 'Combined Always-on Facebook Content with AI Motion Graphics and AI Visualization rendered directly from packaging mockups.',
        resultMetrics: 'Consistent Always-on cadence · Studio-grade AI Mockup visuals cutting traditional photography costs.',
        overview: 'Content Marketing & AI Production delivered by VGS Digital for NTPM’s Premier and VinaTissue brands.',
        challenge: 'Maintaining high-craft visual consistency across product lines while keeping recurring content budgets lean.',
        role: 'Business Development Manager — scoped the hybrid Always-on Content and AI Visualization workflow.',
        strategy: 'Blended relatable family storytelling with AI-generated studio environments straight from original packaging designs.',
        workflow: ['Packaging Mockup', 'AI Studio Render', 'Motion Graphic', 'Always-on Feed', 'Cost Saving'],
        execution: [
          'Produced daily Always-on Facebook posts featuring practical family moments.',
          'Delivered AI Motion Graphics showcasing VinaTissue wall-mounted tissue benefits.',
          'Rendered brand-consistent studio scenes directly from Premier packaging files.'
        ],
        results: [
          'Achieved unified, studio-grade brand visuals across ongoing social feeds.',
          'Accelerated production turnaround and significantly lowered studio photography costs.'
        ],
        takeaways: [
          'Packaging-to-scene AI Visualization creates a major speed and cost advantage for FMCG marketers.',
          'Pairing studio-grade hero assets with everyday family context keeps engagement authentic.'
        ]
      },
      tags: ['AI Mockup', 'Always-on', 'Motion Graphic']
    },
    {
      id: 'vgs-temenos-german',
      category: 'digital',
      accent: 'amber',
      image: 'assets/solutions/vgs-temenos.jpg',
      imgClass: 'object-contain bg-[#0B1120] p-1.5',
      badge: 'VGS · 60+ VIP RSVP',
      org: 'Tổng Lãnh sự quán Đức & Temenos · VGS Digital',
      topic: 'digital',
      link: 'https://digital.vietglobalsupply.vn/services',
      vi: {
        title: 'Tổng Lãnh sự quán Đức & Temenos – Overseas KOCs & Hội thảo B2B 60+ VIP',
        summary: 'Điều phối KOC quốc tế tại Đức (Make it in Germany) & tổ chức trọn gói hội thảo ngân hàng “Banks of Tomorrow” tại Campuchia.',
        problem: 'Đáp ứng tiêu chuẩn ngoại giao/quốc tế khắt khe cho cả chiến dịch truyền thông xuyên biên giới lẫn sự kiện B2B cấp lãnh đạo ngân hàng.',
        solution: 'Quản lý mạng lưới Overseas KOCs tại Đức với thông điệp chính thống và tổ chức trọn gói hội thảo “Banks of Tomorrow” (mời khách, RSVP, vận hành & báo cáo).',
        resultMetrics: 'Overseas KOCs tại Đức (Make it in Germany) · 60+ khách mời cấp cao (RSVP) tại hội thảo Temenos Campuchia.',
        overview: 'Hai dự án tiêu biểu khẳng định năng lực quốc tế của VGS Digital: điều phối KOC tại Đức cho Tổng Lãnh sự quán Đức tại TP.HCM và tổ chức hội thảo B2B cho tập đoàn công nghệ ngân hàng Temenos.',
        challenge: 'Kiểm soát tính chính xác tuyệt đối của thông điệp đối ngoại và đảm bảo trải nghiệm chuyên nghiệp cho hơn 60 lãnh đạo cấp cao tham dự hội thảo.',
        role: 'Business Development Manager — định vị năng lực triển khai dự án quốc tế & B2B Event trọn gói.',
        strategy: 'Quy trình quản lý nội dung chặt chẽ với KOC bản địa tại Đức kết hợp kịch bản vận hành hội thảo B2B chuẩn mực từ khâu mời khách đến báo cáo hậu sự kiện.',
        workflow: ['Overseas KOC Ops', 'Policy Compliance', 'VIP Invitation', 'Event Execution', 'Post-Event Report'],
        execution: [
          'Điều phối mạng lưới KOCs đang sống tại Đức chia sẻ thông tin chính thống về học tập và làm việc (Make it in Germany).',
          'Mời khách, quản lý danh sách 60+ RSVP cấp cao và thiết kế hoạt động cho hội thảo “Banks of Tomorrow” tại Campuchia.',
          'Tổng hợp tư liệu và bàn giao báo cáo hậu sự kiện chuyên nghiệp cho đối tác Temenos.'
        ],
        results: [
          'Triển khai mượt mà mạng lưới Overseas KOCs chuẩn thông tin chính thống cho Tổng Lãnh sự quán Đức.',
          'Thu hút và đón tiếp thành công hơn 60 khách mời cấp cao (RSVP) tại hội thảo B2B Temenos.'
        ],
        takeaways: [
          'Kinh nghiệm phối hợp cùng cơ quan ngoại giao và tập đoàn tài chính toàn cầu là bảo chứng uy tín mạnh mẽ nhất cho B2B.',
          'Vận hành sự kiện cấp cao đòi hỏi kỷ luật chặt chẽ ở cả khâu trước, trong và sau sự kiện.'
        ]
      },
      en: {
        title: 'German Consulate & Temenos – Overseas KOCs & 60+ VIP B2B Seminar',
        summary: 'Managed Germany-based KOCs (Make it in Germany) & turnkey “Banks of Tomorrow” seminar in Cambodia (60+ senior RSVPs).',
        problem: 'Meeting strict diplomatic and enterprise banking standards across both cross-border creator messaging and C-level B2B events.',
        solution: 'Coordinated overseas KOCs in Germany with vetted messaging and ran end-to-end event ops for Temenos’s “Banks of Tomorrow” seminar.',
        resultMetrics: 'Overseas KOC network in Germany · 60+ senior executive RSVPs at Temenos Cambodia.',
        overview: 'Two flagship international engagements demonstrating VGS Digital’s cross-border reach: Germany-based KOC management for the German Consulate General in HCMC and turnkey B2B event execution for banking tech leader Temenos.',
        challenge: 'Ensuring strict message accuracy for official diplomatic programs and executive-grade hospitality for 60+ banking leaders.',
        role: 'Business Development Manager — positioned cross-border KOC management and turnkey B2B event capabilities.',
        strategy: 'Paired rigorous content vetting with overseas creators alongside structured executive RSVP and event operations.',
        workflow: ['Overseas KOC Ops', 'Policy Compliance', 'VIP Invitation', 'Event Execution', 'Post-Event Report'],
        execution: [
          'Managed creators based in Germany delivering official study-and-work guidance for Make it in Germany.',
          'Handled executive invitations, 60+ RSVP tracking, and agenda logistics for “Banks of Tomorrow” in Cambodia.',
          'Delivered comprehensive post-event reporting and documentation for Temenos.'
        ],
        results: [
          'Successfully executed vetted overseas KOC communications for the German Consulate General.',
          'Hosted 60+ senior B2B guests (RSVPs) smoothly at the Temenos Cambodia seminar.'
        ],
        takeaways: [
          'Delivering for diplomatic missions and global fintech leaders proves enterprise-grade reliability.',
          'Disciplined pre-, on-site, and post-event workflows define executive B2B seminar quality.'
        ]
      },
      tags: ['Overseas KOCs', '60+ VIP RSVP', 'B2B Seminar']
    },
    {
      id: 'b2b-steel-triumph',
      category: 'martech',
      accent: 'indigo',
      image: 'assets/event-goz-solo.jpg',
      badge: 'ViHAT · CRM & ZBS',
      org: 'B2B STEEL & TRIUMPH · ViHAT',
      topic: 'martech',
      link: 'https://vihatsolutions.com/',
      vi: {
        title: 'B2B STEEL & TRIUMPH – Quản trị Key Account (80/20) & ZBS Retention',
        summary: 'Tư vấn CRM tập trung nhóm khách hàng trọng điểm và kịch bản kích hoạt mua lại qua ZBS.',
        problem: 'Dữ liệu ~100 khách hàng trọng điểm (20% tạo ~80% doanh thu) phân tán giữa 4 nhân sự, hoặc kênh Zalo chỉ gửi tin khuyến mãi một chiều.',
        solution: 'Phân tầng Pareto 80/20 vào quy trình CRM tập trung cho B2B STEEL và thiết kế phân nhóm + kịch bản chăm sóc sau mua ZBS cho TRIUMPH.',
        resultMetrics: 'Chuẩn hóa quản trị 100% tệp ~100 Key Account (80/20) và lộ trình chuyển đổi sang ZBS Lifecycle.',
        overview: 'Hai dự án tư vấn tiêu biểu về quản trị khách hàng trọng điểm B2B (CRM) và tối ưu giữ chân khách hàng bán lẻ trên Zalo (ZBS).',
        challenge: 'Doanh nghiệp gặp tình trạng dữ liệu tương tác rời rạc giữa các bộ phận hoặc gửi tin khuyến mãi đại trà thiếu cá nhân hóa.',
        role: 'Business Analyst & Solution Consultant — khảo sát quy trình, phân tầng tệp khách hàng và đề xuất giải pháp.',
        strategy: 'Áp dụng quy tắc Pareto 80/20 cho CRM B2B và phân nhóm hành vi mua lại cho kịch bản ZBS.',
        execution: [
          'Phân tích cơ cấu ~100 khách hàng trọng điểm và phối hợp giữa 3 CSKH + 1 trưởng MKT tại B2B STEEL.',
          'Thiết kế phân nhóm khách hàng và luồng chăm sóc tự động sau mua qua ZBS cho TRIUMPH.'
        ],
        results: [
          'Xây dựng khung quản trị Key Account tập trung giảm rủi ro thất thoát thông tin.',
          'Định hình lộ trình chăm sóc tự động theo vòng đời khách hàng trên Zalo.'
        ],
        takeaways: [
          'CRM B2B hiệu quả nhất khi bám sát nhóm 20% khách hàng tạo 80% doanh thu.',
          'Tin nhắn ZBS đúng ngữ cảnh mang lại tương tác vượt trội tin khuyến mãi đại trà.'
        ]
      },
      en: {
        title: 'B2B STEEL & TRIUMPH – 80/20 Key-Account CRM & ZBS Retention',
        summary: 'Centralized key-account CRM architecture and segmented ZBS retention workflows.',
        problem: 'Tracking for ~100 key accounts (top 20% driving ~80% revenue) was fragmented across 4 staff, or Zalo was limited to generic promo blasts.',
        solution: 'Applied Pareto 80/20 tiering to B2B STEEL’s CRM workflow and built behavioral ZBS post-purchase triggers for TRIUMPH.',
        resultMetrics: 'Structured governance for ~100 key B2B accounts (80/20) and a segmented ZBS lifecycle roadmap.',
        overview: 'Two representative consulting engagements covering B2B key-account CRM and retail Zalo lifecycle retention.',
        challenge: 'Fragmented interaction logs across service/marketing teams and unsegmented one-way promotional messaging.',
        role: 'Business Analyst & Solution Consultant — audited workflows, segmented cohorts, and architected solutions.',
        strategy: 'Combined Pareto 80/20 account prioritization in CRM with behavioral ZBS messaging.',
        execution: [
          'Mapped the 100-account structure and 4-person coordination workflow for B2B STEEL.',
          'Designed segmented post-purchase ZBS triggers for TRIUMPH.'
        ],
        results: [
          'Delivered a centralized Key Account CRM blueprint protecting customer knowledge.',
          'Established a clear transition from mass promos to automated ZBS retention.'
        ],
        takeaways: [
          'Lean B2B teams adopt CRM fastest when centered on the top 20% revenue accounts.',
          'Contextual lifecycle messaging consistently outperforms generic discount blasts.'
        ]
      },
      tags: ['CRM 80/20', 'ZBS Retention', 'Key Account']
    },
    {
      id: 'customer-acquisition-b2b',
      category: 'export',
      accent: 'sky',
      image: 'assets/case-b2b-growth.jpg',
      badge: 'Sapo · Alibaba.com',
      org: 'Sapo Technology · Alibaba.com Vietnam',
      topic: 'other',
      vi: {
        title: 'Tăng trưởng Doanh số B2B (Top 10 Sapo TP.HCM & Alibaba.com)',
        summary: 'Thành tích bán hàng SaaS đa kênh và phát triển tài khoản doanh nghiệp xuất khẩu B2B.',
        problem: 'Chủ doanh nghiệp SME và nhà sản xuất ngại chi phí chuyển đổi đa sàn TMĐT hoặc thiếu dữ liệu ngành để tiếp cận người mua quốc tế.',
        solution: 'Tư vấn dựa trên dữ liệu ngành hàng, chứng minh ROI bán hàng đa kênh (Sapo) và tối ưu gian hàng xuất khẩu B2B (Alibaba.com).',
        resultMetrics: 'Top 10 Sales TP.HCM 2022 tại Sapo (1,1 tỷ VNĐ · 9% CVR data) & ký 02 hợp đồng DN Long An tại Alibaba.com.',
        overview: 'Tổng hợp năng lực khai thác khách hàng mới, tư vấn giải pháp Omnichannel SaaS nội địa và phát triển tài khoản xuất khẩu B2B xuyên biên giới.',
        challenge: 'Chủ cửa hàng và doanh nghiệp sản xuất thường e ngại chi phí chuyển đổi lên đa sàn TMĐT hoặc thiếu dữ liệu ngành để tiếp cận người mua quốc tế.',
        role: 'Software Sales Executive (Sapo) & Account Manager (Alibaba.com Vietnam).',
        strategy: 'Áp dụng tư vấn dựa trên dữ liệu ngành hàng, minh họa ROI thực tế của bán hàng đa kênh và bám sát kỷ luật phễu chuyển đổi.',
        execution: [
          'Khai thác khách hàng qua kênh thị trường, đối tác và giới thiệu; duy trì tỷ lệ chuyển đổi data 9% tại Sapo.',
          'Tư vấn giải pháp Omnichannel (Shopee, TikTok, Lazada, Fanpage) & Website TMĐT.',
          'Nghiên cứu dữ liệu ngành hàng, tối ưu gian hàng Alibaba.com và đàm phán ký mới hợp đồng khu vực.'
        ],
        results: [
          'Đạt Top 10 nhân viên kinh doanh xuất sắc năm 2022 khu vực TP.HCM tại Sapo (doanh số 1,1 tỷ VNĐ).',
          'Ký kết thành công 02 hợp đồng doanh nghiệp tại thị trường Long An khi phụ trách Alibaba.com.'
        ],
        takeaways: [
          'Tỷ lệ chuyển đổi bền vững đến từ khâu sàng lọc nhu cầu (Discovery) chuẩn xác ngay từ cuộc gọi đầu.',
          'Dữ liệu ngành là công cụ thuyết phục mạnh nhất với chủ doanh nghiệp sản xuất.'
        ]
      },
      en: {
        title: 'B2B Sales Growth (Top 10 Sapo HCMC & Alibaba.com)',
        summary: 'Verified Omnichannel SaaS sales performance and cross-border B2B account growth.',
        problem: 'SMEs and manufacturers hesitated on multi-marketplace adoption or lacked industry data to reach global buyers.',
        solution: 'Led with vertical industry benchmarks, clear Omnichannel ROI (Sapo), and storefront data optimization (Alibaba.com).',
        resultMetrics: 'Top 10 HCMC Sales 2022 at Sapo (1.1B VND · 9% data CVR) & 02 enterprise contracts in Long An at Alibaba.com.',
        overview: 'Proven track record in outbound/partner prospecting, SaaS Omnichannel consulting, and cross-border B2B account acquisition.',
        challenge: 'SMEs and manufacturers hesitated to adopt multi-marketplace tools or lacked industry data to reach global buyers.',
        role: 'Software Sales Executive (Sapo) & Account Manager (Alibaba.com Vietnam).',
        strategy: 'Led with industry data benchmarks, clear Omnichannel ROI, and disciplined funnel follow-up.',
        execution: [
          'Prospected SMEs via market channels, partners, and referrals with a 9% data conversion rate at Sapo.',
          'Consulted on Omnichannel retail systems (Shopee, TikTok, Lazada, Fanpage) and e-commerce websites.',
          'Researched industry data to optimize Alibaba.com storefronts and close regional contracts.'
        ],
        results: [
          'Ranked Top 10 Sales Executive 2022 in Ho Chi Minh City at Sapo (1.1B VND revenue).',
          'Signed 02 enterprise contracts in the Long An market at Alibaba.com Vietnam.'
        ],
        takeaways: [
          'Consistent conversion starts with disciplined discovery qualification on the very first call.',
          'Industry data is the strongest persuasion lever with traditional manufacturers.'
        ]
      },
      tags: ['Top 10 · 1.1B VND', '9% Data CVR', 'Alibaba.com B2B']
    }
  ],

  credibility: {
    about: {
      vi: 'Với hơn 5 năm thực chiến qua cả 3 mảng: Công nghệ B2B, Digital Marketing và Xuất khẩu/Chuỗi cung ứng. Tôi làm việc theo nguyên tắc lấy số liệu phễu làm thước đo, chẩn đoán đúng bài toán trước khi đề xuất giải pháp và cam kết đồng hành xuyên suốt từ giai đoạn tư vấn đến triển khai thực tế.',
      en: 'With 5+ years of hands-on execution across B2B Technology, Digital Marketing, and Export Supply Chains, I work by measurable funnel metrics, diagnose real operational bottlenecks before proposing solutions, and stay committed from consultation through execution.'
    },
    experience: [
      {
        role: 'Sales Leader',
        company: 'ViHAT Solutions (ViHAT Group)',
        period: { vi: '05/2025 – Hiện tại', en: '05/2025 – Present' },
        accent: 'sky',
        bullets: {
          vi: [
            'Thăng tiến từ Solutions Sales Executive lên Sales Leader (03/2026), dẫn dắt đội ngũ tư vấn hệ sinh thái Zalo OA/ZBS/Mini App, OMICall AI & eSMS.',
            'Xây dựng Framework tư vấn Zalo OA 5 tầng cho Webinar 2026 và chuẩn hóa bộ Sales Kit theo 7+ ngành (Giáo dục, Bán lẻ, F&B, B2B...).',
            'Áp dụng quản trị phễu 6 chặng (Leads → SQL → Meeting → Deal → PU → DTCS) kết hợp Coaching 1:1 và nghiên cứu AI Lead Hunter.'
          ],
          en: [
            'Promoted from Solutions Sales Executive to Sales Leader (03/2026), leading the sales team across Zalo OA/ZBS/Mini App, OMICall AI & eSMS.',
            'Authored the 5-layer Zalo OA 2026 Webinar Framework and verticalized Sales Kits across 7+ industries.',
            'Implemented 6-stage funnel governance (Leads → SQL → Meeting → Deal → PU → Revenue) paired with 1:1 rep coaching.'
          ]
        }
      },
      {
        role: 'Business Development Manager & Export Sales Leader',
        company: 'VietGlobal Supply (VGS) & VietCold Chain (VCC)',
        period: { vi: 'Đang đồng hành', en: 'Active Partnership' },
        accent: 'amber',
        bullets: {
          vi: [
            'Chủ trì bộ Hồ sơ năng lực Digital Marketing 18 trang song ngữ (VGS Digital) tích hợp Social Outreach (KOL/KOC/UGC) và phễu Zalo/SMS.',
            'Hoàn thiện Catalogue xuất khẩu tiếng Anh 16 trang cho 15 SKU nông sản sấy (VCC), bộ quà Tết B2B 2027 và bảng giá bậc thang NPP/Đại lý.',
            'Phát triển đối tác thuê kho lạnh 32.000 tấn tại Long An, vận tải lạnh và xúc tiến thương mại xuyên biên giới.'
          ],
          en: [
            'Spearheaded the 18-page bilingual VGS Digital capability deck uniting KOL/KOC/UGC outreach with Zalo/SMS funnels.',
            'Delivered the 16-page English export catalogue for 15 dried produce SKUs (VCC), Tết 2027 gift boxes, and tiered NPP pricing.',
            'Expanding partnerships across 32,000-ton cold storage leasing, cold transport, and cross-border supply.'
          ]
        }
      },
      {
        role: 'Account Manager',
        company: 'Alibaba.com (Vietnam)',
        period: { vi: '08/2024 – 05/2025', en: '08/2024 – 05/2025' },
        accent: 'emerald',
        bullets: {
          vi: [
            'Ký kết thành công 02 hợp đồng doanh nghiệp xuất khẩu B2B tại thị trường Long An.',
            'Nghiên cứu dữ liệu ngành hàng để tối ưu gian hàng B2B quốc tế và tư vấn giải pháp tiếp cận người mua toàn cầu.'
          ],
          en: [
            'Closed 02 B2B exporter enterprise contracts in the Long An region.',
            'Analyzed vertical trade data to optimize international B2B storefronts and global buyer outreach.'
          ]
        }
      },
      {
        role: 'Software Sales Executive',
        company: 'Sapo Technology JSC',
        period: { vi: '11/2021 – 02/2024', en: '11/2021 – 02/2024' },
        accent: 'indigo',
        bullets: {
          vi: [
            'Đạt Top 10 nhân viên kinh doanh xuất sắc nhất năm 2022 khu vực TP.HCM với doanh số 1,1 tỷ VNĐ.',
            'Duy trì tỷ lệ chuyển đổi data 9% khi tư vấn phần mềm bán hàng đa kênh Omnichannel và Website TMĐT.'
          ],
          en: [
            'Ranked Top 10 Sales Executive 2022 in Ho Chi Minh City with 1.1B VND revenue.',
            'Maintained a 9% data conversion rate consulting SMEs on Omnichannel SaaS and e-commerce websites.'
          ]
        }
      }
    ],
    earlierRoles: [
      {
        role: 'Operations Manager',
        company: 'Nguyen Gia Co., Ltd',
        period: '03/2024 – 08/2024',
        vi: 'Quản lý vận hành đa sàn TMĐT (TikTok, Shopee, Lazada, Website), kiểm soát tồn kho và tối ưu chi phí.',
        en: 'Managed multi-marketplace operations (TikTok, Shopee, Lazada, Web), inventory, and operating costs.'
      },
      {
        role: 'Real Estate Sales Executive',
        company: 'Hung Vuong Corporation',
        period: '07/2021 – 10/2021',
        vi: 'Chốt thành công 02 hợp đồng đất nền tại Bình Phước từ nguồn khách hàng trực tuyến.',
        en: 'Closed 02 land plot contracts in Binh Phuoc via digital lead generation.'
      },
      {
        role: 'SEO Marketing Intern',
        company: 'Quoc Duy Woodworking Machine',
        period: '02/2021 – 05/2021',
        vi: 'Nghiên cứu từ khóa ngành máy chế biến gỗ, triển khai SEO website và nội dung fanpage.',
        en: 'Executed keyword research, on-page SEO, and fanpage content for industrial machinery.'
      }
    ],
    skillGroups: [
      {
        id: 'bd',
        icon: 'briefcase',
        accent: 'sky',
        vi: {
          title: 'Kinh doanh & Phát triển Đối tác',
          skills: [
            'Tư vấn giải pháp B2B (Solution Selling)',
            'Phát triển đối tác & Kênh NPP / Đại lý',
            'Đàm phán & Chốt hợp đồng doanh nghiệp',
            'Quản trị Key Account (Mô hình 80/20)',
            'Phát triển thị trường & Xuất khẩu B2B'
          ]
        },
        en: {
          title: 'Business & Partnership Development',
          skills: [
            'B2B Solution Consulting',
            'Partner & Distributor Channel Growth',
            'Enterprise Negotiation & Closing',
            'Key Account Governance (80/20)',
            'Market Entry & B2B Export Sales'
          ]
        }
      },
      {
        id: 'digital',
        icon: 'cpu',
        accent: 'amber',
        vi: {
          title: 'Công cụ & Nền tảng Số',
          skills: [
            'Zalo OA 5 sao, ZBS/ZNS & Zalo Mini App',
            'Tổng đài AI OMICall, OmiFlow & eSMS OTP',
            'CRM Đa kênh & Sàn TMĐT (Shopee, TikTok)',
            'Meta / Google / TikTok Ads & KOL/KOC',
            'Google Sheets BI, Apps Script & AI Workflow'
          ]
        },
        en: {
          title: 'Digital Platforms & Tools',
          skills: [
            '5-Star Zalo OA, ZBS/ZNS & Mini App',
            'OMICall AI, OmiFlow & eSMS OTP',
            'Omnichannel CRM & Marketplaces',
            'Meta / Google / TikTok Ads & KOL/KOC',
            'Google Sheets BI, Apps Script & AI Workflows'
          ]
        }
      },
      {
        id: 'ops',
        icon: 'users',
        accent: 'emerald',
        vi: {
          title: 'Quản trị Dự án & Đội ngũ',
          skills: [
            'Quản trị KPI phễu 6 chặng & Dự báo doanh thu',
            'Coaching 1:1 & Kèm cặp Meeting thực chiến',
            'Chuẩn hóa Sales Playbook & Báo giá đa ngành',
            'Thiết kế Proposal & Catalogue song ngữ',
            'Điều phối chuỗi cung ứng lạnh & Đóng gói XK'
          ]
        },
        en: {
          title: 'Project & Team Management',
          skills: [
            '6-Stage Funnel KPI & Revenue Forecasting',
            '1:1 Rep Coaching & Live Meeting Shadowing',
            'Industry Sales Playbooks & Pricing Sheets',
            'Bilingual Proposals & Export Catalogues',
            'Cold-Chain Logistics & Export Coordination'
          ]
        }
      }
    ]
  },

  socialProof: {
    brands: [
      { name: 'Bệnh viện Y học Cổ truyền TP.HCM', role: 'Y tế & Chăm sóc Sức khỏe', logo: 'assets/logos/yhct-hcm.png' },
      { name: 'Nội y Triumph Sài Gòn', role: 'Thời trang & Bán lẻ', logo: 'assets/logos/triumph.svg' },
      { name: 'Canon VN', role: 'Công nghệ & Thiết bị Ảnh', logo: 'assets/logos/canon-vn.png' },
      { name: 'Gia Cát Lợi', role: 'Giao dịch & Đầu tư Hàng hóa', logo: 'assets/logos/giacatloi.png' },
      { name: 'TBS Land', role: 'Bất động sản & Đô thị', logo: 'assets/logos/tbsland.png', darkBg: true },
      { name: 'Giải trí Kim Hải Sơn', role: 'Giải trí & Truyền thông', logo: 'assets/logos/kimhaison.png' },
      { name: 'Hano Tour', role: 'Du lịch & Lữ hành Quốc tế', logo: 'assets/logos/hanotour.png' },
      { name: 'GrassRoot', role: 'Y tế Thẩm mỹ & Sức khỏe', logo: 'assets/logos/grassroots.svg' },
      { name: 'AIG Group', role: 'Nguyên liệu & Thực phẩm', logo: 'assets/logos/aig-group.png' },
      { name: 'Rock Water Bay', role: 'Nghỉ dưỡng & Khách sạn', logo: 'assets/logos/rockwaterbay.png' }
    ],
    fieldPhotos: [
      {
        id: 'gal-goz-team',
        image: 'assets/event-goz-team.jpg',
        span: 'lg:col-span-6',
        imgClass: 'object-cover object-center',
        vi: {
          tag: 'ViHAT Solutions · GOZ 2026',
          title: 'Đội ngũ ViHAT Solutions & eSMS tại Growth On Zalo 2026',
          caption: 'Đồng hành cùng ban tổ chức và đối tác tại sự kiện Kích hoạt Tăng trưởng Toàn diện trên Zalo.'
        },
        en: {
          tag: 'ViHAT Solutions · GOZ 2026',
          title: 'ViHAT Solutions & eSMS Team at Growth On Zalo 2026',
          caption: 'Collaborating with partners and organizers at the Growth On Zalo summit in Ho Chi Minh City.'
        }
      },
      {
        id: 'gal-goz-solo',
        image: 'assets/event-goz-solo.jpg',
        span: 'lg:col-span-3',
        imgClass: 'object-cover object-top',
        vi: {
          tag: 'Executive Presence',
          title: 'Capella Parkview — GOZ 2026',
          caption: 'Kết nối khách hàng doanh nghiệp và đối tác giải pháp Zalo Business Solutions.'
        },
        en: {
          tag: 'Executive Presence',
          title: 'Capella Parkview — GOZ 2026',
          caption: 'Connecting with enterprise clients and Zalo Business Solutions partners.'
        }
      },
      {
        id: 'gal-vihat-retreat',
        image: 'assets/event-vihat-retreat.jpg',
        span: 'lg:col-span-3',
        imgClass: 'object-cover object-top',
        vi: {
          tag: 'ViHAT Group · 2026',
          title: 'Văn hóa Đội ngũ ViHAT Group',
          caption: 'Ride Together Go Farther — Gắn kết tập thể hướng tới mục tiêu tăng trưởng bền vững.'
        },
        en: {
          tag: 'ViHAT Group · 2026',
          title: 'ViHAT Group Team Culture',
          caption: 'Ride Together Go Farther — Team alignment for sustainable growth.'
        }
      }
    ],

    events: [
      {
        id: 'evt-vdca-2026',
        date: '2026-12-17',
        image: 'assets/event-vdca-2026-team.jpg',
        coverClass: 'object-cover object-top',
        images: [
          'assets/event-vdca-2026-team.jpg',
          'assets/event-vdca-2026-stage.jpg',
          'https://w.ladicdn.com/5fa25c83e93b1c29f89c6278/banner-vdca-26-20261115081623-5te6h.jpeg'
        ],
        link: 'https://svdca.org.vn/vdca-conference-2026/',
        vi: {
          tag: 'VDCA · AI-First Vietnam',
          title: 'VDCA Conference 2026',
          caption: 'Việt Nam trong kỷ nguyên AI, từ chuyển đổi số đến tăng trưởng thông minh. ViHAT Solutions tham gia gian hàng.',
          time: '17/12/2026 · 08:30–16:00',
          location: 'Kim Đô Royal Hotel, 133 Nguyễn Huệ, TP.HCM',
          meta: '17/12/2026 · 08:30-16:00 · Kim Đô Royal Hotel, 133 Nguyễn Huệ, TP.HCM',
          role: 'ViHAT Solutions tham gia gian hàng, kết nối doanh nghiệp',
          overview: 'Hội nghị AI-First Vietnam 2026 do VDCA tổ chức, với 9 keytalk và 2 executive panel. Phiên sáng bàn về AI-First Economy, phiên chiều về AI-Driven Business Growth, cùng tiệc trưa networking và triển lãm.',
          highlights: [
            'Phiên sáng AI-First Economy, từ chính sách, nguồn lực đến mô hình doanh nghiệp AI-First',
            'Phiên chiều AI-Driven Business Growth, tăng trưởng doanh nghiệp trong kỷ nguyên AI',
            '3 chủ đề chiều: AI-Powered Enterprise, AI-Driven Marketing, AI-Powered Revenue Engine',
            'Executive Panel AI-First Vietnam 2030, từ chính sách đến thực tiễn',
            'VIP Networking Lunch, Business Networking và tham quan triển lãm',
            'ViHAT Solutions tham gia gian hàng, mời doanh nghiệp ghé thăm và trao đổi'
          ]
        },
        en: {
          tag: 'VDCA · AI-First Vietnam',
          title: 'VDCA Conference 2026',
          caption: 'AI-First Vietnam, from digital transformation to intelligent growth. ViHAT Solutions joined with a booth.',
          time: '17 Dec 2026 · 08:30–16:00',
          location: 'Kim Do Royal Hotel, 133 Nguyen Hue, Ho Chi Minh City',
          meta: '17 Dec 2026 · 08:30-16:00 · Kim Do Royal Hotel, 133 Nguyen Hue, Ho Chi Minh City',
          role: 'ViHAT Solutions joined with a booth, connecting with businesses',
          overview: 'The AI-First Vietnam 2026 conference by VDCA, with 9 keytalks and 2 executive panels. The morning session covered the AI-First Economy, the afternoon session covered AI-Driven Business Growth, plus a networking lunch and exhibition.',
          highlights: [
            'Morning session, AI-First Economy, from policy and resources to AI-First business models',
            'Afternoon session, AI-Driven Business Growth, growing businesses in the AI era',
            'Three afternoon themes: AI-Powered Enterprise, AI-Driven Marketing, AI-Powered Revenue Engine',
            'Executive Panel, AI-First Vietnam 2030, from policy to practice',
            'VIP Networking Lunch, business networking and exhibition visits',
            'ViHAT Solutions joined with a booth, inviting businesses to visit and talk'
          ]
        }
      },
      {
        id: 'evt-foodexpo-2026',
        date: '2026-11-11',
        image: 'assets/event-foodexpo-2026.jpg',
        link: 'https://foodexpo.vn/',
        vi: {
          tag: 'Viet ColdChain · Foodexpo Vietnam',
          title: 'Vietnam Foodexpo 2026',
          caption: 'Triển lãm Quốc tế Công nghiệp Thực phẩm Việt Nam 2026. Viet ColdChain JSC trưng bày nông sản chế biến sâu, trái cây sấy, IQF & dịch vụ kho lạnh tại gian hàng ANV15, 17.',
          time: '11–14/11/2026 · 09:00–17:00',
          location: 'SECC, 799 Nguyễn Văn Linh, Q.7, TP.HCM · Gian hàng ANV15, 17',
          meta: '11-14/11/2026 · SECC, 799 Nguyễn Văn Linh, Q.7, TP.HCM · Gian hàng ANV15, 17',
          overview: 'Triển lãm Quốc tế Công nghiệp Thực phẩm Việt Nam (Vietnam Foodexpo 2026) do Cục Xúc tiến Thương mại (VIETRADE – Bộ Công Thương) tổ chức tại SECC TP.HCM. Viet ColdChain JSC tham gia gian hàng ANV15, 17 giới thiệu hệ sinh thái nông sản xuất khẩu và chuỗi cung ứng lạnh.',
          highlights: [
            'Gian hàng Viet ColdChain JSC (ANV15, 17) tại SECC, Quận 7, TP.HCM',
            'Trưng bày Fruit Puree Concentrate, Tropical Fruit Products, Premium Dried Fruit và IQF Frozen Fruit',
            'Giới thiệu dịch vụ Cold Storage & Packaging, vùng nguyên liệu chọn lọc và quy trình chế biến chuẩn xuất khẩu',
            'Hệ thống chứng nhận quốc tế đạt chuẩn xuất khẩu: HACCP, GACC, ISO, FDA'
          ]
        },
        en: {
          tag: 'Viet ColdChain · Foodexpo Vietnam',
          title: 'Vietnam Foodexpo 2026',
          caption: 'Vietnam International Food Industry Exhibition 2026. Viet ColdChain JSC showcased processed tropical fruits, dried & IQF products, and cold-chain services at Booth ANV15, 17.',
          time: '11–14 Nov 2026 · 09:00–17:00',
          location: 'SECC, 799 Nguyen Van Linh, District 7, Ho Chi Minh City · Booth ANV15, 17',
          meta: '11-14 Nov 2026 · SECC, 799 Nguyen Van Linh, District 7, Ho Chi Minh City · Booth ANV15, 17',
          overview: 'Vietnam Foodexpo 2026 organized by VIETRADE (Ministry of Industry and Trade) at SECC Ho Chi Minh City. Viet ColdChain JSC exhibited at Booth ANV15, 17 presenting export-ready agricultural products and cold-chain logistics.',
          highlights: [
            'Viet ColdChain JSC Booth (ANV15, 17) at SECC, District 7, Ho Chi Minh City',
            'Showcased Fruit Puree Concentrate, Tropical Fruit Products, Premium Dried Fruit, and IQF Frozen Fruit',
            'Presented Cold Storage & Packaging, selected growing regions, and quality-driven processing',
            'Export-grade certifications: HACCP, GACC, ISO, FDA'
          ]
        }
      },
      {
        id: 'evt-ciie-2026',
        date: '2026-11-05',
        image: 'assets/event-ciie-2026.jpg',
        coverClass: 'object-cover object-left',
        link: 'https://www.ciie.org/',
        vi: {
          tag: 'CIIE · Thượng Hải',
          title: 'CIIE 2026',
          caption: 'Hội chợ Nhập khẩu Quốc tế Trung Quốc lần 9. Viet ColdChain tham gia gian hàng Hall 8.1H, Zone 8.1C4-01, kết nối nhà mua hàng B2B toàn cầu.',
          time: '05–10/11/2026',
          location: 'Hall 8.1H · Zone 8.1C4-01, NECC, Thượng Hải',
          meta: '05-10/11/2026 · Hall 8.1H · Zone 8.1C4-01, NECC, Thượng Hải',
          role: 'Tham gia tìm hiểu thị trường xuất khẩu, kết nối nhà mua hàng B2B',
          overview: 'Hội chợ Nhập khẩu Quốc tế Trung Quốc lần 9 tại Trung tâm Triển lãm Quốc gia Thượng Hải. Khách tham quan chuyên ngành từ 06-10/11/2026, quy tụ nhà mua hàng B2B toàn cầu.',
          highlights: [
            'Gian hàng Viet ColdChain tại Hall 8.1H, Zone 8.1C4-01 trưng bày trái cây sấy & sữa chua sấy thăng hoa',
            'Hội chợ lần 9, 05-10/11/2026, NECC Thượng Hải, 333 Songze Avenue',
            'Quy tụ nhà mua hàng B2B toàn cầu, cơ hội xuất khẩu cho doanh nghiệp Việt',
            'Tìm hiểu xu hướng tiêu dùng và kênh phân phối tại thị trường Trung Quốc'
          ]
        },
        en: {
          tag: 'CIIE · Shanghai',
          title: 'CIIE 2026',
          caption: 'The 9th China International Import Expo. Viet ColdChain exhibited at Hall 8.1H, Zone 8.1C4-01, connecting with global B2B buyers.',
          time: '5–10 Nov 2026',
          location: 'Hall 8.1H · Zone 8.1C4-01, NECC, Shanghai',
          meta: '5-10 Nov 2026 · Hall 8.1H · Zone 8.1C4-01, NECC, Shanghai',
          role: 'Joined to explore export markets and connect with global B2B buyers',
          overview: 'The 9th China International Import Expo at the National Exhibition and Convention Center in Shanghai. Professional visitors from 6-10 Nov 2026, gathering global B2B buyers.',
          highlights: [
            'Viet ColdChain booth at Hall 8.1H, Zone 8.1C4-01 showcasing dried tropical fruits & freeze-dried yogurt',
            'The 9th expo, 5-10 Nov 2026, NECC Shanghai, 333 Songze Avenue',
            'Global B2B buyers gathered, export opportunities for Vietnamese businesses',
            'Exploring consumer trends and distribution channels in the Chinese market'
          ]
        }
      },
      {
        id: 'evt-goz-2026',
        date: '2026-07-24',
        image: 'https://growthonzalo.com/assets/og-cover-goz.jpg',
        images: [
          'https://growthonzalo.com/assets/og-cover-goz.jpg',
          'assets/event-goz-team.jpg',
          'assets/event-goz-solo.jpg'
        ],
        link: 'https://growthonzalo.com/?ref=LETRONGN9215',
        vi: {
          tag: 'ViHAT Solutions · GOZ 2026',
          title: 'Growth on Zalo 2026',
          caption: 'Master Key, kích hoạt tăng trưởng toàn diện trên Zalo. Đội ngũ ViHAT Solutions và eSMS tham gia cùng ban tổ chức và đối tác.',
          time: '24/07/2026 · 08:30–17:15',
          location: 'Capella Parkview, TP.HCM',
          meta: '24/07/2026 · Capella Parkview, TP.HCM',
          role: 'Đội ngũ ViHAT Solutions và eSMS, đồng hành cùng ban tổ chức',
          overview: 'Growth on Zalo 2026 với chủ đề Master Key, kích hoạt tăng trưởng toàn diện trên Zalo. Sự kiện do ViHAT Solutions tổ chức và triển khai, Zalo Business Solutions đồng hành, diễn ra 08:30-17:15 tại Capella Parkview.',
          highlights: [
            '8 trụ cột tăng trưởng và 12+ nền tảng công nghệ trong hệ sinh thái Zalo',
            'Đối thoại trực tiếp cùng đại diện Zalo về định hướng nền tảng và ứng dụng cho doanh nghiệp',
            'Case study doanh nghiệp ứng dụng Zalo thành công và live demo công nghệ trên Zalo',
            'Panel Talk phiên sáng và chiều, thu hút lead và tự động hóa chuyển đổi',
            'Khu vực tư vấn 1:1 cho khách VIP, networking và teabreak',
            'Diễn giả: Đinh Thái Hà, Trang Nguyễn (Zalo Business Solutions), Cai Ngọc Luân và 12 chuyên gia'
          ]
        },
        en: {
          tag: 'ViHAT Solutions · GOZ 2026',
          title: 'Growth on Zalo 2026',
          caption: 'Master Key, unlocking full growth on Zalo. The ViHAT Solutions and eSMS team joined organizers and partners.',
          time: '24 Jul 2026 · 08:30–17:15',
          location: 'Capella Parkview, Ho Chi Minh City',
          meta: '24 Jul 2026 · Capella Parkview, Ho Chi Minh City',
          role: 'ViHAT Solutions and eSMS team, alongside the organizers',
          overview: 'Growth on Zalo 2026, themed Master Key, unlocking full growth on Zalo. Organized and delivered by ViHAT Solutions, with Zalo Business Solutions, 08:30-17:15 at Capella Parkview.',
          highlights: [
            '8 growth pillars and 12+ technology platforms in the Zalo ecosystem',
            'Direct dialogue with Zalo representatives on platform direction and business applications',
            'Case studies of businesses succeeding on Zalo, plus live technology demos',
            'Morning and afternoon Panel Talks, on lead generation and conversion automation',
            '1:1 consulting area for VIP guests, networking and tea breaks',
            'Speakers: Dinh Thai Ha, Trang Nguyen (Zalo Business Solutions), Cai Ngoc Luan and 12 experts'
          ]
        }
      },
      {
        id: 'evt-zalo-oa-2026',
        date: '2026-01-15',
        image: 'assets/event-zalo-oa-2026.jpg',
        coverClass: 'object-cover object-top',
        link: 'https://vihatsolutions.com/cap-nhat-chinh-sach-zalo-oa-2026/',
        vi: {
          tag: 'ViHAT Solutions · Webinar',
          title: 'Webinar Cập nhật chính sách Zalo OA 2026',
          caption: 'Cập nhật toàn diện chính sách mới nhất từ Zalo, giúp doanh nghiệp xây dựng chiến lược kinh doanh cho năm 2026.',
          time: '15/01/2026 · 09:00–12:00',
          location: 'Trực tuyến · Live Zoom',
          meta: '15/01/2026 · 09:00-12:00 · Live Zoom',
          role: 'Tham gia cùng đội ngũ ViHAT Solutions',
          overview: 'Webinar miễn phí duy nhất của ViHAT Solutions, cập nhật toàn diện chính sách mới nhất từ Zalo, kết hợp giải pháp thích nghi thực tế để doanh nghiệp xây dựng chiến lược kinh doanh đột phá cho năm 2026.',
          highlights: [
            'Diễn giả: Mr. Đinh Thái Hà (Founder & CEO ViHAT Group) và Mr. Lê Trọng Ngọc Hồ (ZBS Consultant ViHAT Solutions)',
            'Cập nhật toàn diện chính sách mới nhất từ Zalo',
            'Chuẩn hóa quy trình gửi tin và chăm sóc khách hàng, tránh rủi ro bị hạn chế',
            'Chinh phục khách hàng với quy trình CSKH hoàn toàn tự động bằng Zalo OA',
            'Miễn phí 100%, Live Zoom 09:00-12:00 ngày 15/01/2026'
          ]
        },
        en: {
          tag: 'ViHAT Solutions · Webinar',
          title: 'Webinar: Zalo OA Policy Update 2026',
          caption: 'A full update on the latest Zalo policies, helping businesses build their 2026 strategy.',
          time: '15 Jan 2026 · 09:00–12:00',
          location: 'Online · Live on Zoom',
          meta: '15 Jan 2026 · 09:00-12:00 · Live on Zoom',
          role: 'Joined with the ViHAT Solutions team',
          overview: 'A free webinar by ViHAT Solutions, a full update on the latest Zalo policies, with practical adaptation solutions to help businesses build a breakthrough 2026 strategy.',
          highlights: [
            'Speakers: Mr. Dinh Thai Ha (Founder & CEO, ViHAT Group) and Mr. Le Trong Ngoc Ho (ZBS Consultant, ViHAT Solutions)',
            'A full update on the latest Zalo policies',
            'Standardizing messaging and customer care workflows, avoiding restriction risks',
            'Winning customers with a fully automated Zalo OA customer care process',
            '100% free, live on Zoom 09:00-12:00 on 15 Jan 2026'
          ]
        }
      },
      {
        id: 'evt-vltech-2025',
        date: '2025-11-29',
        image: 'https://vluwebmedia.s3.ap-southeast-1.amazonaws.com/vlu_Sinh_vien_kham_pha_hang_ngan_co_hoi_viec_lam_khoi_nganh_cong_nghe_ky_thuat_tai_VL_Tech_Career_Day_2025_b_f6ac274104.jpg',
        link: 'https://www.facebook.com/truongdaihocvanlang/posts/-vltech-career-day-2025-h%C6%A1n-40-doanh-nghi%E1%BB%87p-h%C3%A0ng-ng%C3%A0n-c%C6%A1-h%E1%BB%99i-vi%E1%BB%87c-l%C3%A0m-cho-sinh-v/887022247174307/',
        vi: {
          tag: 'Đại học Văn Lang',
          title: 'VLTECH Career Day 2025',
          caption: 'Ngày hội việc làm khối Công nghệ và Kỹ thuật, hơn 40 doanh nghiệp, hàng ngàn cơ hội việc làm cho sinh viên. ViHAT Solutions tham gia.',
          time: '29/11/2025 · 07:00–17:30',
          location: 'Đại học Văn Lang (Sảnh Tòa A & Hội trường Trịnh Công Sơn), TP.HCM',
          meta: '29/11/2025 · 07:00-17:30 · Đại học Văn Lang, TP.HCM',
          role: 'ViHAT Solutions tham gia tuyển dụng và kết nối sinh viên',
          overview: 'Ngày hội việc làm VLTECH Career Day 2025 tại Đại học Văn Lang, dành cho sinh viên khối Công nghệ và Kỹ thuật. Hơn 40 doanh nghiệp tham gia, hàng ngàn cơ hội việc làm, diễn ra tại Sảnh Tòa A và Hội trường Trịnh Công Sơn.',
          highlights: [
            'Hơn 40 doanh nghiệp công nghệ và kỹ thuật, hàng ngàn cơ hội việc làm',
            'Sảnh Tòa A và Hội trường Trịnh Công Sơn, cơ sở chính Đại học Văn Lang',
            'Kết nối sinh viên khối Công nghệ, Kỹ thuật với doanh nghiệp',
            'ViHAT Solutions giới thiệu môi trường làm việc và cơ hội nghề nghiệp'
          ]
        },
        en: {
          tag: 'Van Lang University',
          title: 'VLTECH Career Day 2025',
          caption: 'A career fair for Technology and Engineering students, with 40+ companies and thousands of job opportunities. ViHAT Solutions joined.',
          time: '29 Nov 2025 · 07:00–17:30',
          location: 'Van Lang University (Hall A & Trinh Cong Son Hall), Ho Chi Minh City',
          meta: '29 Nov 2025 · 07:00-17:30 · Van Lang University, Ho Chi Minh City',
          role: 'ViHAT Solutions joined for recruitment and student networking',
          overview: 'VLTECH Career Day 2025 at Van Lang University, for Technology and Engineering students. Over 40 companies joined, with thousands of job opportunities, at Hall A and Trinh Cong Son Hall.',
          highlights: [
            'Over 40 technology and engineering companies, thousands of job opportunities',
            'Hall A and Trinh Cong Son Hall, Van Lang University main campus',
            'Connecting Technology and Engineering students with employers',
            'ViHAT Solutions introduced its workplace and career opportunities'
          ]
        }
      },
      {
        id: 'evt-zalo-qa-2025',
        date: '2025-10-09',
        image: 'https://w.ladicdn.com/622f18c9fe570c002c648a8b/1920x1080-20251001050803-snq0b.jpg',
        link: 'https://vihatsolutions.com/giai-dap-cau-hoi-zalo/',
        vi: {
          tag: 'ViHAT Solutions x ZAFAGO · Webinar',
          title: 'Webinar Hỏi đáp kinh doanh trên Zalo',
          caption: 'Hỏi đáp tất tần tật về kinh doanh trên Zalo. Anh diễn giả 20:00-20:15 về Zalo ZNS, cầu nối thông minh giữa doanh nghiệp và khách hàng.',
          time: '09/10/2025 · 19:30–21:45',
          location: 'Trực tuyến (ViHAT Solutions x ZAFAGO)',
          meta: '09/10/2025 · 19:30 · Trực tuyến',
          role: 'Diễn giả 20:00-20:15, chủ đề Zalo ZNS',
          overview: 'Webinar ViHAT Solutions x ZAFAGO, hỏi đáp tất tần tật về kinh doanh trên Zalo. Zalo có 75+ triệu người dùng hoạt động mỗi tháng, tỷ lệ mở tin nhắn trên 90%. Anh Hồ diễn giả 20:00-20:15 về Zalo ZNS.',
          highlights: [
            'Anh Hồ diễn giả 20:00-20:15, Zalo ZNS, cầu nối thông minh giữa doanh nghiệp và khách hàng',
            'Đinh Thái Hà: bí quyết biến Zalo OA thành cỗ máy chăm sóc khách hàng',
            'Đỗ Thị Thảo Ngân: Mini App, giữ trọn lợi nhuận và nuôi dưỡng khách hàng',
            'Huỳnh Đức Duy (ZAFAGO): giải mã Zalo Ads, chiến lược và vận hành hiệu quả',
            'Q&A 1:1 21:00-21:45, giải đáp trực tiếp theo nhu cầu riêng của doanh nghiệp',
            'Tài liệu triển khai gửi sau buổi webinar cho doanh nghiệp tham dự'
          ]
        },
        en: {
          tag: 'ViHAT Solutions x ZAFAGO · Webinar',
          title: 'Webinar: Doing Business on Zalo, Q&A',
          caption: 'A full Q&A on doing business on Zalo. Ho spoke 20:00-20:15 on Zalo ZNS, the smart bridge between businesses and customers.',
          time: '9 Oct 2025 · 19:30–21:45',
          location: 'Online (ViHAT Solutions x ZAFAGO)',
          meta: '9 Oct 2025 · 19:30 · Online',
          role: 'Speaker 20:00-20:15, on Zalo ZNS',
          overview: 'A ViHAT Solutions x ZAFAGO webinar, a full Q&A on doing business on Zalo. Zalo has 75+ million monthly active users, with message open rates above 90%. Ho spoke 20:00-20:15 on Zalo ZNS.',
          highlights: [
            'Ho spoke 20:00-20:15 on Zalo ZNS, the smart bridge between businesses and customers',
            'Dinh Thai Ha: turning Zalo OA into a customer care machine',
            'Do Thi Thao Ngan: Mini App, keeping full profit and nurturing customers',
            'Huynh Duc Duy (ZAFAGO): decoding Zalo Ads, strategy and effective operations',
            '1:1 Q&A 21:00-21:45, answering each business directly',
            'Implementation materials sent after the webinar to attending businesses'
          ]
        }
      },
      {
        id: 'evt-dsc-day-2025',
        date: '2025-09-11',
        image: 'https://sepay.vn/blog/wp-content/uploads/2026/08/dsc-1204.jpg',
        link: 'https://znews.vn/su-kien-dsc-day-2025-goc-nhin-moi-ve-xu-huong-marketing-da-kenh-post1591614.html',
        vi: {
          tag: '2D Digital x ViHAT Solutions',
          title: 'DSC Day 2025',
          caption: 'Unlock tăng trưởng đa kênh, gần 300 khách tham dự, gần 30 nhà tài trợ và đối tác. ViHAT Solutions đồng tổ chức cùng 2D Digital.',
          time: '11/09/2025',
          location: 'Tòa nhà MobiFone, TP.HCM',
          meta: '11/09/2025 · Tòa nhà MobiFone, TP.HCM',
          role: 'ViHAT Solutions đồng tổ chức cùng 2D Digital',
          overview: 'DSC Day 2025, sự kiện đầu tiên với chủ đề Unlock tăng trưởng đa kênh, góc nhìn mới về xu hướng marketing đa kênh. Gần 300 khách tham dự, gần 30 nhà tài trợ và đối tác, tại tòa nhà MobiFone, TP.HCM.',
          highlights: [
            'Gần 300 khách tham dự, gần 30 nhà tài trợ và đối tác, lần đầu tổ chức',
            'Chủ đề Unlock tăng trưởng đa kênh, góc nhìn mới về marketing đa kênh',
            'Đinh Thái Hà, CEO ViHAT Group, chia sẻ tối ưu CSKH qua Zalo OA 5 sao và tự động hóa',
            'Kết nối cộng đồng Digital Marketing, thương mại điện tử và công nghệ'
          ]
        },
        en: {
          tag: '2D Digital x ViHAT Solutions',
          title: 'DSC Day 2025',
          caption: 'Unlocking multi-channel growth, with nearly 300 attendees and nearly 30 sponsors and partners. ViHAT Solutions co-organized with 2D Digital.',
          time: '11 Sep 2025',
          location: 'MobiFone Building, Ho Chi Minh City',
          meta: '11 Sep 2025 · MobiFone Building, Ho Chi Minh City',
          role: 'ViHAT Solutions co-organized with 2D Digital',
          overview: 'DSC Day 2025, the first edition, themed Unlock multi-channel growth, a fresh look at multi-channel marketing trends. Nearly 300 attendees, nearly 30 sponsors and partners, at the MobiFone Building in Ho Chi Minh City.',
          highlights: [
            'Nearly 300 attendees, nearly 30 sponsors and partners, first edition',
            'Theme: Unlock multi-channel growth, a fresh look at multi-channel marketing',
            'Dinh Thai Ha, CEO of ViHAT Group, shared optimizing customer care via 5-star Zalo OA and automation',
            'Connecting the Digital Marketing, e-commerce and technology community'
          ]
        }
      },
      {
        id: 'evt-vietfish-2025',
        date: '2025-08-20',
        image: 'assets/event-vietfish-2025.jpg',
        link: '',
        vi: {
          tag: 'Viet ColdChain · VCC',
          title: 'Vietfish 2025, Thư mời tham quan Kho lạnh dịch vụ',
          caption: 'Viet ColdChain giới thiệu kho lạnh dịch vụ, kho lạnh hàng đầu Việt Nam, tại hội chợ Vietfish.',
          time: '20–22/08/2025',
          location: 'SECC, 799 Nguyễn Văn Linh, Q.7, TP.HCM · Gian hàng 1602–1702',
          meta: '20-22/08/2025 · SECC, 799 Nguyễn Văn Linh, Q7 · Gian hàng 1602-1702',
          role: 'Viet ColdChain giới thiệu kho lạnh dịch vụ tại gian hàng',
          overview: 'Vietfish 2025 tại SECC, 799 Nguyễn Văn Linh, Q7. Viet ColdChain mời tham quan kho lạnh dịch vụ tại gian hàng 1602-1702, hotline 0968 508 816.',
          highlights: [
            'Hội chợ Vietfish, SECC 799 Nguyễn Văn Linh, Q7, 20-22/08/2025',
            'Gian hàng VCC 1602-1702, giới thiệu kho lạnh dịch vụ',
            'Kho lạnh hàng đầu Việt Nam, chuỗi cung ứng lạnh cho thủy sản xuất khẩu',
            'Kết nối doanh nghiệp thủy sản, nhà mua hàng và đối tác logistics lạnh'
          ]
        },
        en: {
          tag: 'Viet ColdChain · VCC',
          title: 'Vietfish 2025, Cold Storage Service Tour Invitation',
          caption: 'Viet ColdChain presented its cold storage service at Vietfish.',
          time: '20–22 Aug 2025',
          location: 'SECC, 799 Nguyen Van Linh, District 7 · Booth 1602–1702',
          meta: '20-22 Aug 2025 · SECC, 799 Nguyen Van Linh, District 7 · Booth 1602-1702',
          role: 'Viet ColdChain presented its cold storage service at the booth',
          overview: 'Vietfish 2025 at SECC, 799 Nguyen Van Linh, District 7. Viet ColdChain invited visitors to tour its cold storage service at booth 1602-1702, hotline 0968 508 816.',
          highlights: [
            'Vietfish expo, SECC 799 Nguyen Van Linh, District 7, 20-22 Aug 2025',
            'VCC booth 1602-1702, presenting the cold storage service',
            'A leading cold storage provider in Vietnam, cold supply chains for seafood exports',
            'Connecting seafood businesses, buyers and cold logistics partners'
          ]
        }
      },
      {
        id: 'evt-alibaba-2025',
        date: '2025-03-13',
        image: 'assets/event-alibaba-2025.jpg',
        coverClass: 'object-cover object-top',
        link: '',
        vi: {
          tag: 'Alibaba.com',
          title: 'Hội thảo chuyên đề Alibaba.com',
          caption: 'Giải pháp xuất khẩu thông minh trong kỷ nguyên đổi số. Diễn giả Ms. Nguyễn Như Quỳnh, chuyên gia Marketing xuất khẩu.',
          time: '13/03/2025 · 14:00–16:00',
          location: 'Văn phòng Alibaba.com, Tầng 19 Saigon Centre, 67 Lê Lợi, Q.1, TP.HCM',
          meta: '13/03/2025 · 14:00-16:00 · Văn phòng Alibaba.com, Tầng 19 Saigon Centre, 67 Lê Lợi, Q1',
          role: 'Tham gia hội thảo, kết nối xuất khẩu qua Alibaba.com',
          overview: 'Hội thảo chuyên đề Alibaba.com với chủ đề Giải pháp xuất khẩu thông minh trong kỷ nguyên đổi số, 14:00-16:00 tại văn phòng Alibaba.com, Tầng 19 Saigon Centre, 67 Lê Lợi, Q1. Diễn giả Ms. Nguyễn Như Quỳnh, chuyên gia Marketing xuất khẩu.',
          highlights: [
            'Giải pháp xuất khẩu thông minh trong kỷ nguyên đổi số',
            'Diễn giả Ms. Nguyễn Như Quỳnh, chuyên gia Marketing xuất khẩu, Công ty TNHH SX&TM Trang Sức PNJ',
            '6 năm kinh doanh quốc tế, 5 năm Marketing quốc tế, 10 năm vận hành tài chính kế toán GGS',
            'Kinh nghiệm diễn giả: mở rộng thị trường xuất khẩu từ 2 lên 13 quốc gia, 4 châu lục'
          ]
        },
        en: {
          tag: 'Alibaba.com',
          title: 'Alibaba.com Seminar',
          caption: 'Smart export solutions in the digital era. Speaker Ms. Nguyen Nhu Quynh, export marketing specialist.',
          time: '13 Mar 2025 · 14:00–16:00',
          location: 'Alibaba.com Office, 19th Floor, Saigon Centre, 67 Le Loi, District 1',
          meta: '13 Mar 2025 · 14:00-16:00 · Alibaba.com Office, 19th Floor, Saigon Centre, 67 Le Loi, District 1',
          role: 'Joined the seminar, connecting exports via Alibaba.com',
          overview: 'An Alibaba.com seminar on smart export solutions in the digital era, 14:00-16:00 at the Alibaba.com office, 19th Floor, Saigon Centre, 67 Le Loi, District 1. Speaker Ms. Nguyen Nhu Quynh, export marketing specialist.',
          highlights: [
            'Smart export solutions in the digital era',
            'Speaker Ms. Nguyen Nhu Quynh, export marketing specialist, PNJ Jewelry Manufacturing and Trading',
            '6 years in international business, 5 years in international marketing, 10 years running GGS finance and accounting',
            'Speaker experience: expanding export markets from 2 to 13 countries across 4 continents'
          ]
        }
      },
      {
        id: 'evt-vietnam-pavilion',
        date: '2024-12-13',
        image: 'https://doanhnghiephoinhap.vn/stores/news_dataimages/2024/122024/13/17/z6126735354683-753c3fc7e41c9f766fc3c349c12839ce20241213171111.jpg',
        link: 'https://event.vietrade.gov.vn/vietnampavilion-phase2launching',
        vi: {
          tag: 'Vietrade x Alibaba.com',
          title: 'Hội Nghị Xúc Tiến Xuất Khẩu Trực Tuyến, Vietnam Pavilion 2025-2026',
          caption: 'Công bố bộ tiêu chí tuyển chọn doanh nghiệp tiêu biểu Gian hàng Quốc gia Việt Nam giai đoạn 2025-2026.',
          time: '13/12/2024 · 13:30–17:00',
          location: 'TP.HCM (Vietrade x Alibaba.com)',
          meta: '13/12/2024 · 13:30-17:00 · TP.HCM',
          role: 'Tham gia cùng cộng đồng xuất khẩu, Vietrade x Alibaba.com',
          overview: 'Hội nghị Xúc tiến Xuất khẩu Trực tuyến Thường niên, công bố bộ tiêu chí tuyển chọn doanh nghiệp tiêu biểu Gian hàng Quốc gia Việt Nam trên Alibaba.com giai đoạn 2025-2026, 13:30-17:00 tại TP.HCM.',
          highlights: [
            'Công bố bộ tiêu chí tuyển chọn doanh nghiệp tiêu biểu Gian hàng Quốc gia Việt Nam 2025-2026',
            'Diễn giả: Vũ Bá Phú, Cục trưởng Cục Xúc tiến Thương mại, Bộ Công Thương',
            'Diễn giả: Young Liu, Giám đốc Quốc gia Alibaba.com Việt Nam',
            'Hỗ trợ doanh nghiệp Việt lên sàn Alibaba.com, mở rộng thị trường xuất khẩu'
          ]
        },
        en: {
          tag: 'Vietrade x Alibaba.com',
          title: 'Online Export Promotion Conference, Vietnam Pavilion 2025-2026',
          caption: 'Announcing the selection criteria for outstanding Vietnamese businesses in the Vietnam National Pavilion 2025-2026.',
          time: '13 Dec 2024 · 13:30–17:00',
          location: 'Ho Chi Minh City (Vietrade x Alibaba.com)',
          meta: '13 Dec 2024 · 13:30-17:00 · Ho Chi Minh City',
          role: 'Joined the export community, Vietrade x Alibaba.com',
          overview: 'The annual Online Export Promotion Conference, announcing the selection criteria for outstanding Vietnamese businesses in the Vietnam National Pavilion on Alibaba.com for 2025-2026, 13:30-17:00 in Ho Chi Minh City.',
          highlights: [
            'Announcing the selection criteria for outstanding Vietnamese businesses in the Vietnam National Pavilion 2025-2026',
            'Speaker: Vu Ba Phu, Director General of Vietrade, Ministry of Industry and Trade',
            'Speaker: Young Liu, Country Director of Alibaba.com Vietnam',
            'Supporting Vietnamese businesses on Alibaba.com, expanding export markets'
          ]
        }
      }
    ],
    // Add verified client/partner/manager quotes here when available; hidden automatically when empty:
    // Example: { quote: '...', author: 'Nguyễn Văn A', role: 'Giám đốc', company: 'Công ty ABC' }
    testimonials: []
  }
};

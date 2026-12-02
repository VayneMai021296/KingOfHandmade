/**
 * ============================================================================
 * FILE DỮ LIỆU DANH MỤC & SẢN PHẨM
 * - Muốn thêm danh mục mới: thêm 1 dòng vào mảng CATEGORIES.
 * - Muốn thêm sản phẩm mới: copy 1 khối { ... } trong mảng PRODUCTS và sửa nội dung.
 * ============================================================================
 */

/* 1. DANH SÁCH DANH MỤC HIỂN THỊ TRÊN THANH MENU */
const CATEGORIES = [
  { id: "all",          label: "Store" },              // "all" luôn hiển thị tất cả sản phẩm
  { id: "bottom-panel", label: "Bottom Panel" },
  { id: "keycap-laser", label: "Keycap Khắc Laser" },
  { id: "macro-keyboard", label: "Macro Keyboard" },
  { id: "plate-keyboard", label: "Plate Keyboard" },
  {
    id: "dat-hang",
    label: "Đặt Hàng",
    url: "https://www.facebook.com/kingofhandmade3009" // <-- Dán link Facebook của bạn vào đây
  }
];
    // -------------------------------------------------------- BOTTOM PANEL --------------------------------------------------------

/* 2. DANH SÁCH SẢN PHẨM HIỂN THỊ DƯỚI DẠNG THẺ */
const PRODUCTS = [
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: " Saber Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_Saber_001",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/bt1.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: " Fan Art Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_Fan_Art_001",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/bt2.jpeg",
    ]
  },
  //-------------------------------------------------------- REZE BOTTOM PANEL --------------------------------------------------------
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Reze Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_Reze_001",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/reze1.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Reze Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_Reze_002",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/reze2.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Reze Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_Reze_003",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/reze3.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Reze Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_Reze_004",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/reze4.jpeg",
    ]
  },
   {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Reze Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_Reze_005",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/reze5.jpeg",
    ]
  },
  // -------------------------------------------------------- SEELE VOLLEREI BOTTOM PANEL --------------------------------------------------------
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Seele Vollerei Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_ SeeleVollerei_001",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/SeeleVollerei1.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Seele Vollerei Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_ SeeleVollerei_002",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/SeeleVollerei2.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Kanji Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_ SeeleVollerei_002",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/kanji1.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Yuki Aim Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_ SeeleVollerei_002",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/yukiaim1.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Venti Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_Venti_001",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/venti1.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Violet Evergaden Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_Violetevergaden_001",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/violetevergaden1.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Anime Eye Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_AnimeEye_001",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/animeeye1.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Katana Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_Katana_001",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/katana1.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Sasuke & Naruto Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_SasukeNaruto_001",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/sasukenaruto1.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Zero Two Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_ZeroTwo_001",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/zerotwo1.jpeg",
    ]
  },
  {
    category: "bottom-panel",                          // Khớp với "id" trong CATEGORIES ở trên
    author: "Sage Bottom Panel",                            // Tên tiêu đề nhỏ cạnh avatar
    handle: "@Bottom_Panel_Sage_001",                       // Mã định danh / dòng mô tả phụ
    verified: true,                                    // true: hiện tích xanh | false: ẩn tích xanh
    level: 22,                                         // Số trên huy hiệu dưới avatar (để "" nếu muốn ẩn)
    avatar: "./images/avatar.png",                   // Ảnh đại diện tròn
    price: "225.900 vnd",                              // Giá bán (nhãn màu xanh)
    discount: "",                                      // Nhãn giảm giá màu đỏ (ví dụ "-20%", để "" nếu không giảm)
    title: "Bottom Panel Bằng Mica Trong 2mm Dán Hình In UV-DTF", // Tên sản phẩm dưới khung ảnh
    link: "#",                                         // Link chi tiết hoặc link đặt mua (Shopee/Facebook/Zalo)
    images: [                                          // Danh sách ảnh để cuộn ngang
      "./images/bottompanel/sage1.jpeg",
    ]
  },
  // -------------------------------------------------------- Dành cho Keycap Khắc Laser --------------------------------------------------------
  {
    category: "keycap-laser",
    author: "Keycap Đỏ Khắc",
    handle: "@Keycap_Engraving_AutoTranformer_001",
    verified: false,
    level: 7,
    avatar: "./images/avatar.png",
    price: "125.900 vnd",
    discount: "",
    title: "Keycap R4 Profile Khắc AutoTranformer",
    link: "#",
    images: [
      "./images/keycap/kc1.jpeg",
    ]
  },
  {
    category: "keycap-laser",
    author: "Keycap Đỏ Khắc",
    handle: "@Keycap_Engraving_EightTrigrams_001",
    verified: false,
    level: 7,
    avatar: "./images/avatar.png",
    price: "125.900 vnd",
    discount: "",
    title: "Keycap R4 Profile Khắc Hình Bát Quái",
    link: "#",
    images: [
      "./images/keycap/kc2.jpeg",
    ]
  },
  // --------------------------------------------------------Dành cho Keycap Không Khắc --------------------------------------------------------
    {
    category: "keycap-laser",
    author: "Keycap Vàng 2.25U R2 Profile",
    handle: "@Keycap_yellow_001",
    verified: false,
    level: 7,
    avatar: "./images/avatar.png",
    price: "165.900 vnd",
    discount: "",
    title: "Keycap R2 2.25U Profile Không Khắc" ,
    link: "#",
    images: [
      "./images/keycap/kcv1.jpeg",
      "./images/keycap/kcv2.jpeg",
        "./images/keycap/kcv3.jpeg"
    ]
  },
  {
    category: "keycap-laser",
    author: "Keycap Xanh 2.25U R2 Profile",
    handle: "@Keycap_blue_001",
    verified: false,
    level: 7,
    avatar: "./images/avatar.png",
    price: "165.900 vnd",
    discount: "",
    title: "Keycap R2 2.25U Profile Không Khắc" ,
    link: "#",
    images: [
      "./images/keycap/kcx1.jpeg",
      "./images/keycap/kcx2.jpeg",
      "./images/keycap/kcx3.jpeg"
    ]
  },
  {
    category: "keycap-laser",
    author: "Keycap Bạc 2.25U R2 Profile",
    handle: "@Keycap_silver_001",
    verified: false,
    level: 7,
    avatar: "./images/avatar.png",
    price: "165.900 vnd",
    discount: "",
    title: "Keycap R2 2.25U Profile Không Khắc" ,
    link: "#",
    images: [
      "./images/keycap/kct1.jpeg",
      "./images/keycap/kct2.jpeg",
        "./images/keycap/kct3.jpeg"
    ]
  },
    // -------------------------------------------------------- Macro Keyboard --------------------------------------------------------
    {
    category: "macro-keyboard",
    author: "Macro Keyboard 6 Phím",
    handle: "@Macro_Keyboard_001",
    verified: false,
    level: 7,
    avatar: "./images/avatar.png",
    price: "210.900 vnd",
    discount: "",
    title: "Macro Keyboard 6 Phím, chỉ dùng được type C, không có pin sạc, chỉ dùng được khi cắm dây" ,
    link: "#",
    images: [
      "./images/macrokeyboard/macrokeyboard1.jpeg",
      "./images/macrokeyboard/macrokeyboard2.jpeg",
      "./images/macrokeyboard/macrokeyboard3.jpeg"
    ]
  },
   // -------------------------------------------------------- Plate Keyboard --------------------------------------------------------
    {
    category: "plate-keyboard",
    author: "LEOBOG HI75, HI75C Plate Keyboard ",
    handle: "@Plate_Keyboard_leobog_001",
    verified: false,
    level: 7,
    avatar: "./images/avatar.png",
    price: "195.900 vnd",
    discount: "",
    title: "LEOBOG HI75, HI75C Plate Keyboard, nhựa PLA Plus 1.5mm" ,
    link: "#",
    images: [
      "./images/LEOBOG HI75, HI75C Plate/1.jpeg",
      "./images/LEOBOG HI75, HI75C Plate/3.jpeg",
      "./images/LEOBOG HI75, HI75C Plate/4.jpeg"
    ]
  },
   {
    category: "plate-keyboard",
    author: "LEOBOG HI75, HI75C Plate Keyboard ",
    handle: "@Plate_Keyboard_leobog_002",
    verified: false,
    level: 7,
    avatar: "./images/avatar.png",
    price: "245.900 vnd",
    discount: "",
    title: "LEOBOG HI75, HI75C Plate Keyboard, nhựa PLA Plus 2mm (MOD)" ,
    link: "#",
    images: [
      "./images/LEOBOG HI75, HI75C Plate/3.jpeg",
      "./images/LEOBOG HI75, HI75C Plate/1.jpeg"
    ]
  },
  // AE64 Pro, AE64 MAX
  {
    category: "plate-keyboard",
    author: "AE64 Pro Plate Keyboard ",
    handle: "@Plate_Keyboard_ae64_001",
    verified: false,
    level: 7,
    avatar: "./images/avatar.png",
    price: "245.900 vnd",
    discount: "",
    title: "AE64 Max Plate Keyboard, nhựa PLA Plus 1.5mm" ,
    link: "#",
    images: [
      "./images/ae64proplate/1.jpeg",
      "./images/ae64proplate/2.jpeg",
      "./images/ae64proplate/3.jpeg",
      "./images/ae64proplate/4.jpeg"
    ]
  }
];
/**
 * SEED DATA - Khởi tạo dữ liệu mẫu vào DB
 */
function seedData() {
  // ---- TÀI KHOẢN ----
  DB.TAI_KHOAN = [
    {
      ma_tai_khoan: 1,
      ho_ten: "Admin Lumière Fashion",
      email: "admin@lumiere.vn",
      mat_khau: "admin123",
      so_dien_thoai: "0901234567",
      dia_chi: "88 Đồng Khởi, Quận 1, TP.HCM",
      vai_tro: "ADMIN",
      ngay_tao: new Date("2024-01-01"),
    },
    {
      ma_tai_khoan: 2,
      ho_ten: "Trần Minh Anh",
      email: "member@lumiere.vn",
      mat_khau: "user123",
      so_dien_thoai: "0912345678",
      dia_chi: "216 Võ Văn Tần, Quận 3, TP.HCM",
      vai_tro: "USER",
      ngay_tao: new Date("2024-01-15"),
    },
  ];

  // ---- DANH MỤC ----
  DB.DANH_MUC = [
    {
      ma_danh_muc: 1,
      ten_danh_muc: "Đầm",
      mo_ta: "Đầm thanh lịch cho công sở, dạo phố và tiệc nhẹ",
    },
    {
      ma_danh_muc: 2,
      ten_danh_muc: "Áo kiểu",
      mo_ta: "Áo sơ mi, áo len và các thiết kế dễ phối mỗi ngày",
    },
    {
      ma_danh_muc: 3,
      ten_danh_muc: "Áo khoác",
      mo_ta: "Blazer, trench coat và lớp khoác hoàn thiện outfit",
    },
    {
      ma_danh_muc: 4,
      ten_danh_muc: "Quần",
      mo_ta: "Quần ống suông và quần may đo hiện đại",
    },
    {
      ma_danh_muc: 5,
      ten_danh_muc: "Phụ kiện",
      mo_ta: "Túi xách và điểm nhấn thời trang tinh tế",
    },
  ];

  // ---- SẢN PHẨM ----
  DB.SAN_PHAM = [
    {
      ma_san_pham: 1,
      ten_san_pham: "Đầm lụa midi Audrey",
      ma_danh_muc: 1,
      mo_ta:
        "Thiết kế midi nữ tính, chất lụa mềm nhẹ, phù hợp tiệc tối và hẹn hò cuối tuần.",
      hinh_anh:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400",
    },
    {
      ma_san_pham: 2,
      ten_san_pham: "Đầm blazer Charlotte",
      ma_danh_muc: 1,
      mo_ta:
        "Phom dáng structured sang trọng, dễ diện trong những dịp cần vẻ ngoài chỉn chu và nổi bật.",
      hinh_anh:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400",
    },
    {
      ma_san_pham: 3,
      ten_san_pham: "Áo sơ mi lụa Elise",
      ma_danh_muc: 2,
      mo_ta:
        "Áo sơ mi chất lụa rũ, cổ mềm, dễ phối cùng quần tây hoặc chân váy cho phong cách thanh lịch.",
      hinh_anh:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400",
    },
    {
      ma_san_pham: 4,
      ten_san_pham: "Áo len gân Monique",
      ma_danh_muc: 2,
      mo_ta:
        "Áo len mỏng ôm nhẹ, đường gân dọc tôn dáng, thích hợp layering trong ngày se lạnh.",
      hinh_anh:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400",
    },
    {
      ma_san_pham: 5,
      ten_san_pham: "Blazer tweed Paris",
      ma_danh_muc: 3,
      mo_ta:
        "Blazer tweed cao cấp với phom đứng, tăng điểm nhấn cho set đồ công sở hoặc brunch cuối tuần.",
      hinh_anh:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400",
    },
    {
      ma_san_pham: 6,
      ten_san_pham: "Áo khoác trench Nora",
      ma_danh_muc: 3,
      mo_ta:
        "Trench coat dáng dài với bảng màu trung tính, phù hợp đi làm và di chuyển hằng ngày.",
      hinh_anh:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
    },
    {
      ma_san_pham: 7,
      ten_san_pham: "Quần ống suông Harper",
      ma_danh_muc: 4,
      mo_ta:
        "Quần suông cạp cao, chất vải đứng nhẹ, tạo cảm giác thoải mái nhưng vẫn chỉn chu.",
      hinh_anh:
        "https://images.unsplash.com/photo-1506629905607-d405b7a2c5f8?w=400",
    },
    {
      ma_san_pham: 8,
      ten_san_pham: "Túi đeo vai Camille",
      ma_danh_muc: 5,
      mo_ta:
        "Túi đeo vai nhỏ gọn với phom hiện đại, đủ dùng cho những buổi dạo phố và hẹn gặp bạn bè.",
      hinh_anh:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    },
  ];

  // ---- PHIÊN BẢN SẢN PHẨM (SKU) ----
  DB.PHIEN_BAN_SP = [
    {
      ma_phien_ban: 101,
      ma_san_pham: 1,
      ma_sku: "AUDREY-S-KEM",
      ten_bien_the: "Size S - Kem",
      gia_ban: 890000,
      ton_kho: 15,
    },
    {
      ma_phien_ban: 102,
      ma_san_pham: 1,
      ma_sku: "AUDREY-M-KEM",
      ten_bien_the: "Size M - Kem",
      gia_ban: 890000,
      ton_kho: 12,
    },
    {
      ma_phien_ban: 103,
      ma_san_pham: 1,
      ma_sku: "AUDREY-L-DEN",
      ten_bien_the: "Size L - Đen",
      gia_ban: 920000,
      ton_kho: 8,
    },
    {
      ma_phien_ban: 104,
      ma_san_pham: 2,
      ma_sku: "CHARLOTTE-S-BE",
      ten_bien_the: "Size S - Be",
      gia_ban: 1290000,
      ton_kho: 10,
    },
    {
      ma_phien_ban: 105,
      ma_san_pham: 2,
      ma_sku: "CHARLOTTE-M-BE",
      ten_bien_the: "Size M - Be",
      gia_ban: 1290000,
      ton_kho: 8,
    },
    {
      ma_phien_ban: 106,
      ma_san_pham: 3,
      ma_sku: "ELISE-S-TRANGNGA",
      ten_bien_the: "Size S - Trắng ngà",
      gia_ban: 620000,
      ton_kho: 16,
    },
    {
      ma_phien_ban: 107,
      ma_san_pham: 3,
      ma_sku: "ELISE-M-XANHPASTEL",
      ten_bien_the: "Size M - Xanh pastel",
      gia_ban: 620000,
      ton_kho: 14,
    },
    {
      ma_phien_ban: 108,
      ma_san_pham: 4,
      ma_sku: "MONIQUE-FS-KEM",
      ten_bien_the: "Free size - Kem",
      gia_ban: 540000,
      ton_kho: 11,
    },
    {
      ma_phien_ban: 109,
      ma_san_pham: 4,
      ma_sku: "MONIQUE-FS-DEN",
      ten_bien_the: "Free size - Đen",
      gia_ban: 540000,
      ton_kho: 9,
    },
    {
      ma_phien_ban: 110,
      ma_san_pham: 5,
      ma_sku: "PARIS-M-HONGPHAN",
      ten_bien_the: "Size M - Hồng phấn",
      gia_ban: 1490000,
      ton_kho: 6,
    },
    {
      ma_phien_ban: 111,
      ma_san_pham: 5,
      ma_sku: "PARIS-L-XAMNHAT",
      ten_bien_the: "Size L - Xám nhạt",
      gia_ban: 1490000,
      ton_kho: 5,
    },
    {
      ma_phien_ban: 112,
      ma_san_pham: 6,
      ma_sku: "NORA-M-BE",
      ten_bien_the: "Size M - Be",
      gia_ban: 1690000,
      ton_kho: 7,
    },
    {
      ma_phien_ban: 113,
      ma_san_pham: 6,
      ma_sku: "NORA-L-CAMEL",
      ten_bien_the: "Size L - Nâu camel",
      gia_ban: 1690000,
      ton_kho: 5,
    },
    {
      ma_phien_ban: 114,
      ma_san_pham: 7,
      ma_sku: "HARPER-S-DEN",
      ten_bien_the: "Size S - Đen",
      gia_ban: 690000,
      ton_kho: 13,
    },
    {
      ma_phien_ban: 115,
      ma_san_pham: 7,
      ma_sku: "HARPER-M-KEM",
      ten_bien_the: "Size M - Kem",
      gia_ban: 690000,
      ton_kho: 10,
    },
    {
      ma_phien_ban: 116,
      ma_san_pham: 7,
      ma_sku: "HARPER-L-XAMKHOI",
      ten_bien_the: "Size L - Xám khói",
      gia_ban: 720000,
      ton_kho: 7,
    },
    {
      ma_phien_ban: 117,
      ma_san_pham: 8,
      ma_sku: "CAMILLE-MINI-DEN",
      ten_bien_the: "Mini - Đen",
      gia_ban: 790000,
      ton_kho: 12,
    },
    {
      ma_phien_ban: 118,
      ma_san_pham: 8,
      ma_sku: "CAMILLE-MINI-BURGUNDY",
      ten_bien_the: "Mini - Burgundy",
      gia_ban: 790000,
      ton_kho: 8,
    },
  ];

  // ---- KHUYẾN MÃI ----
  DB.KHUYEN_MAI = [
    {
      ma_khuyen_mai: 1,
      ma_code: "LUMIERE10",
      ten: "Giảm 10% cho bộ sưu tập mới",
      loai: "PHAN_TRAM",
      gia_tri: 10,
      gia_tri_giam_toi_da: 300000,
      don_hang_toi_thieu: 0,
      ngay_het_han: new Date("2026-12-31"),
      so_luong: 100,
      da_dung: 0,
      trang_thai: "HOAT_DONG",
    },
    {
      ma_khuyen_mai: 2,
      ma_code: "FREESHIP50",
      ten: "Ưu đãi 50.000đ cho đơn từ 500K",
      loai: "CO_DINH",
      gia_tri: 50000,
      gia_tri_giam_toi_da: 50000,
      don_hang_toi_thieu: 500000,
      ngay_het_han: new Date("2026-12-31"),
      so_luong: 200,
      da_dung: 0,
      trang_thai: "HOAT_DONG",
    },
    {
      ma_khuyen_mai: 3,
      ma_code: "NEWSEASON15",
      ten: "Giảm 15% chào mùa mới",
      loai: "PHAN_TRAM",
      gia_tri: 15,
      gia_tri_giam_toi_da: 250000,
      don_hang_toi_thieu: 700000,
      ngay_het_han: new Date("2026-06-30"),
      so_luong: 50,
      da_dung: 0,
      trang_thai: "HOAT_DONG",
    },
    {
      ma_khuyen_mai: 4,
      ma_code: "STYLE120K",
      ten: "Giảm 120.000đ cho đơn từ 1.200.000đ",
      loai: "CO_DINH",
      gia_tri: 120000,
      gia_tri_giam_toi_da: 120000,
      don_hang_toi_thieu: 1200000,
      ngay_het_han: new Date("2026-09-30"),
      so_luong: 30,
      da_dung: 0,
      trang_thai: "HOAT_DONG",
    },
  ];

  // Lưu dữ liệu seed vào localStorage
  saveDB();
}

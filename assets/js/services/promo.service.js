/**
 * PROMO SERVICE - Quản lý mã khuyến mãi
 */
const PromoService = {
  getAll() {
    return [...DB.KHUYEN_MAI];
  },

  getActive() {
    const now = new Date();
    return DB.KHUYEN_MAI.filter(
      (km) =>
        km.trang_thai === "HOAT_DONG" &&
        new Date(km.ngay_het_han) >= now &&
        km.da_dung < km.so_luong
    );
  },

  validate(code, orderTotal) {
    const code_upper = code.trim().toUpperCase();
    const now = new Date();
    const km = DB.KHUYEN_MAI.find(
      (k) => k.ma_code.toUpperCase() === code_upper
    );

    if (!km) throw new Error("Mã khuyến mãi không tồn tại");
    if (km.trang_thai !== "HOAT_DONG")
      throw new Error("Mã khuyến mãi đã hết hiệu lực");
    if (new Date(km.ngay_het_han) < now)
      throw new Error("Mã khuyến mãi đã hết hạn");
    if (km.da_dung >= km.so_luong)
      throw new Error("Mã khuyến mãi đã hết lượt sử dụng");
    if (orderTotal < km.don_hang_toi_thieu) {
      throw new Error(
        `Đơn hàng tối thiểu ${new Intl.NumberFormat("vi-VN", {
          style: "currency",
          currency: "VND",
        }).format(km.don_hang_toi_thieu)} để dùng mã này`
      );
    }
    return km;
  },

  apply(code, orderTotal) {
    const km = this.validate(code, orderTotal);
    let giam = 0;
    if (km.loai === "PHAN_TRAM") {
      giam = Math.round((orderTotal * km.gia_tri) / 100);
    } else {
      giam = km.gia_tri;
    }
    // Áp dụng giới hạn tối đa
    giam = Math.min(giam, km.gia_tri_giam_toi_da);
    giam = Math.min(giam, orderTotal); // Không giảm quá tổng tiền
    return {
      km,
      so_tien_giam: giam,
      tong_sau_giam: orderTotal - giam,
    };
  },

  useCode(code) {
    const km = DB.KHUYEN_MAI.find(
      (k) => k.ma_code.toUpperCase() === code.trim().toUpperCase()
    );
    if (km) {
      km.da_dung = (km.da_dung || 0) + 1;
      saveDB();
    }
  },

  formatLoai(loai) {
    return loai === "PHAN_TRAM" ? "Giảm %" : "Giảm tiền cố định";
  },

  formatGiaTri(km) {
    if (km.loai === "PHAN_TRAM") return `${km.gia_tri}%`;
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(km.gia_tri);
  },

  /** Thêm mã khuyến mãi mới */
  add(data) {
    const code = (data.ma_code || "").trim().toUpperCase();
    if (!code) throw new Error("Mã code không được để trống");
    if (DB.KHUYEN_MAI.find((k) => k.ma_code.toUpperCase() === code))
      throw new Error("Mã code đã tồn tại");
    const newId = DB.KHUYEN_MAI.length
      ? Math.max(...DB.KHUYEN_MAI.map((k) => k.ma_khuyen_mai)) + 1
      : 1;
    const km = {
      ma_khuyen_mai: newId,
      ma_code: code,
      ten: data.ten || code,
      loai: data.loai || "PHAN_TRAM",
      gia_tri: Number(data.gia_tri) || 0,
      gia_tri_giam_toi_da: Number(data.gia_tri_giam_toi_da) || 999999999,
      don_hang_toi_thieu: Number(data.don_hang_toi_thieu) || 0,
      ngay_het_han: new Date(data.ngay_het_han),
      so_luong: Number(data.so_luong) || 1,
      da_dung: 0,
      trang_thai: "HOAT_DONG",
    };
    DB.KHUYEN_MAI.push(km);
    saveDB();
    return km;
  },

  /** Cập nhật mã khuyến mãi */
  update(id, data) {
    const km = DB.KHUYEN_MAI.find((k) => k.ma_khuyen_mai === id);
    if (!km) throw new Error("Không tìm thấy mã khuyến mãi");
    const code = (data.ma_code || "").trim().toUpperCase();
    if (code && code !== km.ma_code) {
      if (
        DB.KHUYEN_MAI.find(
          (k) => k.ma_khuyen_mai !== id && k.ma_code.toUpperCase() === code
        )
      )
        throw new Error("Mã code đã tồn tại");
      km.ma_code = code;
    }
    if (data.ten !== undefined) km.ten = data.ten;
    if (data.loai !== undefined) km.loai = data.loai;
    if (data.gia_tri !== undefined) km.gia_tri = Number(data.gia_tri);
    if (data.gia_tri_giam_toi_da !== undefined)
      km.gia_tri_giam_toi_da = Number(data.gia_tri_giam_toi_da);
    if (data.don_hang_toi_thieu !== undefined)
      km.don_hang_toi_thieu = Number(data.don_hang_toi_thieu);
    if (data.ngay_het_han !== undefined)
      km.ngay_het_han = new Date(data.ngay_het_han);
    if (data.so_luong !== undefined) km.so_luong = Number(data.so_luong);
    saveDB();
    return km;
  },

  /** Xóa mã khuyến mãi */
  delete(id) {
    const idx = DB.KHUYEN_MAI.findIndex((k) => k.ma_khuyen_mai === id);
    if (idx === -1) throw new Error("Không tìm thấy mã khuyến mãi");
    DB.KHUYEN_MAI.splice(idx, 1);
    saveDB();
  },

  /** Bật/tắt trạng thái */
  toggleStatus(id) {
    const km = DB.KHUYEN_MAI.find((k) => k.ma_khuyen_mai === id);
    if (!km) throw new Error("Không tìm thấy mã khuyến mãi");
    km.trang_thai =
      km.trang_thai === "HOAT_DONG" ? "KHONG_HOAT_DONG" : "HOAT_DONG";
    saveDB();
    return km;
  },

  getById(id) {
    return DB.KHUYEN_MAI.find((k) => k.ma_khuyen_mai === id) || null;
  },
};

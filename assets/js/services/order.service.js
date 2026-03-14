/**
 * ORDER SERVICE
 */
const OrderService = {
  getAll() {
    return DB.DON_HANG.map((dh) => {
      const tk = DB.TAI_KHOAN.find((t) => t.ma_tai_khoan == dh.ma_tai_khoan);
      const tt = DB.THANH_TOAN.find((t) => t.ma_don_hang == dh.ma_don_hang);
      return { ...dh, ten_khach: tk ? tk.ho_ten : "—", thanh_toan: tt || null };
    }).sort((a, b) => b.ma_don_hang - a.ma_don_hang);
  },

  getById(orderId) {
    const dh = DB.DON_HANG.find((d) => d.ma_don_hang == orderId);
    if (!dh) return null;
    const tk = DB.TAI_KHOAN.find((t) => t.ma_tai_khoan == dh.ma_tai_khoan);
    const tt = DB.THANH_TOAN.find((t) => t.ma_don_hang == orderId);
    const items = DB.CHI_TIET_DON.filter((ct) => ct.ma_don_hang == orderId).map(
      (ct) => {
        const pb = DB.PHIEN_BAN_SP.find(
          (p) => p.ma_phien_ban == ct.ma_phien_ban
        );
        const sp = DB.SAN_PHAM.find((s) => s.ma_san_pham == pb.ma_san_pham);
        return {
          ...ct,
          ten_san_pham: sp.ten_san_pham,
          ten_bien_the: pb.ten_bien_the,
          hinh_anh: sp.hinh_anh,
          thanh_tien: ct.gia_ban * ct.so_luong,
        };
      }
    );
    return {
      ...dh,
      ten_khach: tk ? tk.ho_ten : "—",
      thanh_toan: tt || null,
      chi_tiet: items,
    };
  },

  getByUser(userId) {
    return DB.DON_HANG.filter((dh) => dh.ma_tai_khoan == userId)
      .map((dh) => {
        const tt = DB.THANH_TOAN.find((t) => t.ma_don_hang == dh.ma_don_hang);
        return { ...dh, thanh_toan: tt || null };
      })
      .sort((a, b) => b.ma_don_hang - a.ma_don_hang);
  },

  create(userId, cartItems, shippingInfo, paymentMethod = "COD") {
    if (!cartItems.length) throw new Error("Giỏ hàng trống");
    const tongTien = cartItems.reduce((sum, item) => sum + item.thanh_tien, 0);
    const orderId = Date.now();
    DB.DON_HANG.push({
      ma_don_hang: orderId,
      ma_tai_khoan: userId,
      ngay_dat: new Date(),
      trang_thai: "CHO_XU_LY",
      tong_tien: tongTien,
      ho_ten: shippingInfo.ho_ten,
      so_dien_thoai: shippingInfo.so_dien_thoai,
      dia_chi: shippingInfo.dia_chi,
      ghi_chu: shippingInfo.ghi_chu || "",
    });
    cartItems.forEach((item, idx) => {
      DB.CHI_TIET_DON.push({
        ma_ct_don: orderId + idx + 1,
        ma_don_hang: orderId,
        ma_phien_ban: item.ma_phien_ban,
        so_luong: item.so_luong,
        gia_ban: item.gia_ban,
      });
      const variant = DB.PHIEN_BAN_SP.find(
        (v) => v.ma_phien_ban == item.ma_phien_ban
      );
      if (variant) variant.ton_kho -= item.so_luong;
    });
    DB.THANH_TOAN.push({
      ma_thanh_toan: orderId + 9999,
      ma_don_hang: orderId,
      phuong_thuc: paymentMethod,
      trang_thai: "CHUA_THANH_TOAN",
      ngay_thanh_toan: null,
    });
    saveDB();
    return orderId;
  },

  updateStatus(orderId, newStatus) {
    const dh = DB.DON_HANG.find((d) => d.ma_don_hang == orderId);
    if (!dh) throw new Error("Không tìm thấy đơn hàng");
    dh.trang_thai = newStatus;
    if (newStatus === "HOAN_THANH") {
      const tt = DB.THANH_TOAN.find((t) => t.ma_don_hang == orderId);
      if (tt) {
        tt.trang_thai = "DA_THANH_TOAN";
        tt.ngay_thanh_toan = new Date();
      }
    }
    saveDB();
  },
};

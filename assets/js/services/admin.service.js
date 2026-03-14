/**
 * ADMIN SERVICE - Thống kê & Dashboard
 */
const AdminService = {
  getDashboardStats() {
    const totalRevenue = DB.DON_HANG
      .filter(o => o.trang_thai === "HOAN_THANH")
      .reduce((sum, o) => sum + o.tong_tien, 0);

    const ordersByStatus = {
      CHO_XU_LY: DB.DON_HANG.filter(o => o.trang_thai === "CHO_XU_LY").length,
      DANG_GIAO: DB.DON_HANG.filter(o => o.trang_thai === "DANG_GIAO").length,
      HOAN_THANH: DB.DON_HANG.filter(o => o.trang_thai === "HOAN_THANH").length,
      DA_HUY: DB.DON_HANG.filter(o => o.trang_thai === "DA_HUY").length
    };

    const lowStock = DB.PHIEN_BAN_SP.filter(pb => pb.ton_kho <= 5).length;

    return {
      totalProducts: DB.SAN_PHAM.length,
      totalVariants: DB.PHIEN_BAN_SP.length,
      totalCategories: DB.DANH_MUC.length,
      totalOrders: DB.DON_HANG.length,
      totalRevenue,
      ordersByStatus,
      lowStock
    };
  },

  getRecentOrders(limit = 5) {
    return OrderService.getAll().slice(0, limit);
  },

  getAdminProducts() {
    return DB.SAN_PHAM.map(sp => {
      const variants = DB.PHIEN_BAN_SP.filter(pb => pb.ma_san_pham == sp.ma_san_pham);
      const dm = DB.DANH_MUC.find(d => d.ma_danh_muc == sp.ma_danh_muc);
      return {
        ...sp,
        ten_danh_muc: dm ? dm.ten_danh_muc : "—",
        so_phien_ban: variants.length,
        gia_thap_nhat: variants.length ? Math.min(...variants.map(v => v.gia_ban)) : 0
      };
    });
  }
};


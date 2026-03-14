/**
 * PAYMENT SERVICE
 */
const PaymentService = {
  getByOrder(orderId) {
    return DB.THANH_TOAN.find((t) => t.ma_don_hang == orderId) || null;
  },

  markPaid(orderId) {
    const tt = DB.THANH_TOAN.find((t) => t.ma_don_hang == orderId);
    if (!tt) throw new Error("Không tìm thấy thông tin thanh toán");
    tt.trang_thai = "DA_THANH_TOAN";
    tt.ngay_thanh_toan = new Date();
    saveDB();
  },

  getStats() {
    const paid = DB.THANH_TOAN.filter((t) => t.trang_thai === "DA_THANH_TOAN");
    const unpaid = DB.THANH_TOAN.filter(
      (t) => t.trang_thai === "CHUA_THANH_TOAN"
    );
    const totalRevenue = DB.DON_HANG.filter(
      (o) => o.trang_thai === "HOAN_THANH"
    ).reduce((sum, o) => sum + o.tong_tien, 0);
    return { paid: paid.length, unpaid: unpaid.length, totalRevenue };
  },
};

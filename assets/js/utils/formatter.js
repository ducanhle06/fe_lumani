/**
 * FORMATTER UTILS - Định dạng hiển thị
 */
const Formatter = {
  currency(amount) {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(amount);
  },

  date(dateInput) {
    if (!dateInput) return "—";
    const d = new Date(dateInput);
    return d.toLocaleDateString("vi-VN", {
      day: "2-digit", month: "2-digit", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    });
  },

  orderStatus(status) {
    const map = {
      CHO_XU_LY: { label: "Chờ xử lý", cls: "badge-warning" },
      DANG_GIAO: { label: "Đang giao", cls: "badge-info" },
      HOAN_THANH: { label: "Hoàn thành", cls: "badge-success" },
      DA_HUY: { label: "Đã hủy", cls: "badge-danger" }
    };
    return map[status] || { label: status, cls: "badge-secondary" };
  },

  paymentStatus(status) {
    const map = {
      CHUA_THANH_TOAN: { label: "Chưa thanh toán", cls: "badge-warning" },
      DA_THANH_TOAN: { label: "Đã thanh toán", cls: "badge-success" }
    };
    return map[status] || { label: status, cls: "badge-secondary" };
  },

  paymentMethod(method) {
    const map = { COD: "Thanh toán khi nhận hàng", BANK: "Chuyển khoản ngân hàng", MOMO: "Ví MoMo" };
    return map[method] || method;
  }
};


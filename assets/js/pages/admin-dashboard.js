/**
 * ADMIN DASHBOARD JS
 */
(function () {
  function renderStats() {
    const stats = AdminService.getDashboardStats();
    document.getElementById("stat-products").textContent = stats.totalProducts;
    document.getElementById("stat-categories").textContent = stats.totalCategories;
    document.getElementById("stat-orders").textContent = stats.totalOrders;
    document.getElementById("stat-revenue").textContent = Formatter.currency(stats.totalRevenue);
    document.getElementById("stat-low-stock").textContent = stats.lowStock;

    const byStatus = stats.ordersByStatus;
    document.getElementById("stat-pending").textContent = byStatus.CHO_XU_LY;
    document.getElementById("stat-shipping").textContent = byStatus.DANG_GIAO;
    document.getElementById("stat-done").textContent = byStatus.HOAN_THANH;
    document.getElementById("stat-cancelled").textContent = byStatus.DA_HUY;
  }

  function renderRecentOrders() {
    const orders = AdminService.getRecentOrders(5);
    const tbody = document.getElementById("recent-orders-body");
    if (!orders.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--secondary);padding:2rem">Chưa có đơn hàng</td></tr>`;
      return;
    }
    const s = Formatter.orderStatus;
    tbody.innerHTML = orders.map(o => `
      <tr>
        <td><a href="admin-order-detail.html?id=${o.ma_don_hang}" style="color:var(--primary);font-weight:600">#${o.ma_don_hang}</a></td>
        <td>${o.ten_khach}</td>
        <td>${Formatter.date(o.ngay_dat)}</td>
        <td><span class="badge ${s(o.trang_thai).cls}">${s(o.trang_thai).label}</span></td>
        <td style="font-weight:700">${Formatter.currency(o.tong_tien)}</td>
      </tr>`).join("");
  }

  function renderLowStockItems() {
    const lowStock = DB.PHIEN_BAN_SP.filter(pb => pb.ton_kho <= 5);
    const container = document.getElementById("low-stock-list");
    if (!lowStock.length) { container.innerHTML = `<p style="color:var(--success);font-size:.875rem">✅ Tất cả sản phẩm đủ hàng</p>`; return; }
    container.innerHTML = lowStock.map(pb => {
      const sp = DB.SAN_PHAM.find(s => s.ma_san_pham === pb.ma_san_pham);
      return `<div style="display:flex;align-items:center;justify-content:space-between;padding:.6rem 0;border-bottom:1px solid var(--border);font-size:.83rem">
        <div>
          <div style="font-weight:600">${sp ? sp.ten_san_pham : '—'}</div>
          <div style="color:var(--secondary)">${pb.ma_sku}</div>
        </div>
        <span class="${pb.ton_kho === 0 ? 'badge badge-danger' : 'badge badge-warning'}">${pb.ton_kho === 0 ? 'Hết hàng' : `Còn ${pb.ton_kho}`}</span>
      </div>`;
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderStats();
    renderRecentOrders();
    renderLowStockItems();
  });
})();


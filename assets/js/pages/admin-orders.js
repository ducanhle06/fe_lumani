/**
 * ADMIN ORDERS JS
 */
(function () {
  let filterStatus = "";
  let filterKw = "";

  function render() {
    let orders = OrderService.getAll();
    if (filterStatus) orders = orders.filter(o => o.trang_thai === filterStatus);
    if (filterKw) {
      const kw = filterKw.toLowerCase();
      orders = orders.filter(o => String(o.ma_don_hang).includes(kw) || o.ten_khach.toLowerCase().includes(kw));
    }
    document.getElementById("filter-count").textContent = `${orders.length} đơn hàng`;
    const tbody = document.getElementById("orders-table-body");
    if (!orders.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--secondary)">Không có đơn hàng</td></tr>`;
      return;
    }
    const s = Formatter.orderStatus;
    const p = Formatter.paymentStatus;
    tbody.innerHTML = orders.map(o => `
      <tr>
        <td><a href="admin-order-detail.html?id=${o.ma_don_hang}" style="color:var(--primary);font-weight:700">#${o.ma_don_hang}</a></td>
        <td>${o.ten_khach}</td>
        <td style="font-size:.82rem;color:var(--secondary)">${Formatter.date(o.ngay_dat)}</td>
        <td><span class="badge ${s(o.trang_thai).cls}">${s(o.trang_thai).label}</span></td>
        <td>${o.thanh_toan ? `<span class="badge ${p(o.thanh_toan.trang_thai).cls}">${p(o.thanh_toan.trang_thai).label}</span>` : '—'}</td>
        <td style="font-weight:700">${Formatter.currency(o.tong_tien)}</td>
        <td>
          <div style="display:flex;gap:.4rem;flex-wrap:wrap">
            <a href="admin-order-detail.html?id=${o.ma_don_hang}" class="btn btn-outline btn-sm">👁 Chi tiết</a>
            ${o.trang_thai === 'CHO_XU_LY' ? `<button class="btn btn-primary btn-sm" onclick="updateStatus(${o.ma_don_hang},'DANG_GIAO')">🚚 Giao hàng</button>` : ''}
            ${o.trang_thai === 'DANG_GIAO' ? `<button class="btn btn-success btn-sm" onclick="updateStatus(${o.ma_don_hang},'HOAN_THANH')">✅ Hoàn thành</button>` : ''}
            ${o.trang_thai === 'CHO_XU_LY' ? `<button class="btn btn-danger btn-sm" onclick="updateStatus(${o.ma_don_hang},'DA_HUY')">❌ Hủy</button>` : ''}
          </div>
        </td>
      </tr>`).join("");
  }

  window.updateStatus = function (orderId, newStatus) {
    const labels = { DANG_GIAO: "Giao hàng", HOAN_THANH: "Hoàn thành", DA_HUY: "Hủy đơn" };
    if (!confirmAction(`Xác nhận: ${labels[newStatus]} đơn hàng #${orderId}?`)) return;
    try {
      OrderService.updateStatus(orderId, newStatus);
      const statusLabel = Formatter.orderStatus(newStatus).label;
      showToast(`Đơn hàng #${orderId} → ${statusLabel}`);
      render();
    } catch (e) { showToast(e.message, "error"); }
  };

  document.addEventListener("DOMContentLoaded", () => {
    render();
    document.getElementById("filter-search").addEventListener("input", e => { filterKw = e.target.value; render(); });
    document.getElementById("filter-status").addEventListener("change", e => { filterStatus = e.target.value; render(); });
  });
})();


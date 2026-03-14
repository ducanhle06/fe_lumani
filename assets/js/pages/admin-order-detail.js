/**
 * ADMIN ORDER DETAIL JS
 */
(function () {
  let orderId = null;

  function render() {
    orderId = getParam("id");
    if (!orderId) {
      location.href = "admin-orders.html";
      return;
    }
    const order = OrderService.getById(orderId);
    if (!order) {
      document.getElementById(
        "order-detail-wrap"
      ).innerHTML = `<div class="empty-state"><div class="icon">😕</div><h3>Không tìm thấy đơn hàng</h3><a href="admin-orders.html" class="btn btn-primary" style="margin-top:1rem">Quay lại</a></div>`;
      return;
    }

    document.title = `Đơn hàng #${order.ma_don_hang} - Admin`;
    const s = Formatter.orderStatus(order.trang_thai);
    const pt = order.thanh_toan
      ? Formatter.paymentStatus(order.thanh_toan.trang_thai)
      : null;

    document.getElementById(
      "order-id-title"
    ).textContent = `#${order.ma_don_hang}`;
    document.getElementById(
      "order-status-badge"
    ).innerHTML = `<span class="badge ${s.cls}">${s.label}</span>`;

    document.getElementById("order-info").innerHTML = `
      <div class="info-row"><span class="label">Mã đơn hàng</span><span class="value">#${
        order.ma_don_hang
      }</span></div>
      <div class="info-row"><span class="label">Ngày đặt</span><span class="value">${Formatter.date(
        order.ngay_dat
      )}</span></div>
      <div class="info-row"><span class="label">Trạng thái</span><span class="value"><span class="badge ${
        s.cls
      }">${s.label}</span></span></div>
      ${
        pt
          ? `<div class="info-row"><span class="label">Thanh toán</span><span class="value"><span class="badge ${pt.cls}">${pt.label}</span></span></div>`
          : ""
      }
      ${
        order.thanh_toan
          ? `<div class="info-row"><span class="label">Hình thức TT</span><span class="value">${Formatter.paymentMethod(
              order.thanh_toan.phuong_thuc
            )}</span></div>`
          : ""
      }`;

    document.getElementById("customer-info").innerHTML = `
      <div class="info-row"><span class="label">Khách hàng</span><span class="value">${
        order.ten_khach
      }</span></div>
      <div class="info-row"><span class="label">Họ tên</span><span class="value">${
        order.ho_ten || "—"
      }</span></div>
      <div class="info-row"><span class="label">Điện thoại</span><span class="value">${
        order.so_dien_thoai || "—"
      }</span></div>
      <div class="info-row"><span class="label">Địa chỉ</span><span class="value">${
        order.dia_chi || "—"
      }</span></div>
      ${
        order.ghi_chu
          ? `<div class="info-row"><span class="label">Ghi chú</span><span class="value">${order.ghi_chu}</span></div>`
          : ""
      }`;

    document.getElementById("order-items").innerHTML = order.chi_tiet
      .map(
        (item) => `
      <div class="review-item">
        <div class="review-item-img"><img src="${
          item.hinh_anh || "https://via.placeholder.com/52"
        }" onerror="this.src='https://via.placeholder.com/52'"></div>
        <div class="review-item-info"><div class="name">${
          item.ten_san_pham
        }</div><div class="variant">${item.ten_bien_the} × ${
          item.so_luong
        } · ${Formatter.currency(item.gia_ban)}/sp</div></div>
        <div class="review-item-price">${Formatter.currency(
          item.thanh_tien
        )}</div>
      </div>`
      )
      .join("");

    document.getElementById("order-total").textContent = Formatter.currency(
      order.tong_tien
    );
    renderStatusActions(order);
  }

  function renderStatusActions(order) {
    const wrap = document.getElementById("status-actions");
    const btns = [];
    if (order.trang_thai === "CHO_XU_LY") {
      btns.push(
        `<button class="btn btn-primary" onclick="changeStatus('DANG_GIAO')">🚚 Xác nhận giao hàng</button>`
      );
      btns.push(
        `<button class="btn btn-danger" onclick="changeStatus('DA_HUY')">❌ Hủy đơn</button>`
      );
    } else if (order.trang_thai === "DANG_GIAO") {
      btns.push(
        `<button class="btn btn-success" onclick="changeStatus('HOAN_THANH')">✅ Xác nhận hoàn thành</button>`
      );
    }
    wrap.innerHTML = btns.join("");
  }

  window.changeStatus = function (newStatus) {
    const labels = {
      DANG_GIAO: "Giao hàng",
      HOAN_THANH: "Hoàn thành",
      DA_HUY: "Hủy đơn",
    };
    if (!confirmAction(`Xác nhận: ${labels[newStatus]}?`)) return;
    try {
      OrderService.updateStatus(orderId, newStatus);
      showToast(`Cập nhật trạng thái thành công`);
      render();
    } catch (e) {
      showToast(e.message, "error");
    }
  };

  document.addEventListener("DOMContentLoaded", render);
})();

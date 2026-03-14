/**
 * PROFILE PAGE JS
 */
(function () {
  let currentUser = null;

  // ---- Guard: chưa login → về auth ----
  function requireLogin() {
    currentUser = Storage.getCurrentUser();
    if (!currentUser) {
      location.href = "auth.html?redirect=profile.html";
      return false;
    }
    return true;
  }

  // ---- Populate sidebar ----
  function renderSidebar() {
    const initials = currentUser.ho_ten ? currentUser.ho_ten.charAt(0).toUpperCase() : "U";
    document.getElementById("profile-avatar").textContent = initials;
    document.getElementById("profile-name").textContent = currentUser.ho_ten;
    document.getElementById("profile-email").textContent = currentUser.email;
    const roleEl = document.getElementById("profile-role");
    roleEl.textContent = currentUser.vai_tro === "ADMIN" ? "Quản trị viên" : "Thành viên";
    if (currentUser.vai_tro === "ADMIN") roleEl.className = "badge badge-warning";
  }

  // ---- Fill profile form ----
  function fillProfileForm() {
    document.getElementById("prf-name").value = currentUser.ho_ten || "";
    document.getElementById("prf-email").value = currentUser.email || "";
    document.getElementById("prf-phone").value = currentUser.so_dien_thoai || "";
    document.getElementById("prf-address").value = currentUser.dia_chi || "";
  }

  // ---- Tab navigation ----
  function initTabs() {
    const tabParam = new URLSearchParams(window.location.search).get("tab");

    document.querySelectorAll(".profile-nav a").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        switchSection(link.dataset.section);
        document.querySelectorAll(".profile-nav a").forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      });
    });

    if (tabParam) {
      const target = document.querySelector(`.profile-nav a[data-section="${tabParam}"]`);
      if (target) target.click();
    }
  }

  function switchSection(name) {
    ["info", "password", "orders"].forEach((s) => {
      document.getElementById("section-" + s).style.display = s === name ? "block" : "none";
    });
    if (name === "orders") renderOrderHistory();
  }

  // ---- Profile update form ----
  function initProfileForm() {
    document.getElementById("form-profile").addEventListener("submit", (e) => {
      e.preventDefault();
      const data = {
        ho_ten: document.getElementById("prf-name").value.trim(),
        so_dien_thoai: document.getElementById("prf-phone").value.trim(),
        dia_chi: document.getElementById("prf-address").value.trim(),
      };
      const errors = Validator.profileForm(data);
      if (errors.length) { showToast(errors[0], "error"); return; }

      try {
        currentUser = AuthService.updateProfile(currentUser.ma_tai_khoan, data);
        renderSidebar();
        renderUserHeader();
        showToast("Đã cập nhật thông tin thành công! ✅", "success");
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  }

  // ---- Change password form ----
  function initPasswordForm() {
    document.getElementById("form-password").addEventListener("submit", (e) => {
      e.preventDefault();
      const matKhauCu = document.getElementById("pwd-current").value;
      const matKhauMoi = document.getElementById("pwd-new").value;
      const matKhauXacNhan = document.getElementById("pwd-confirm").value;

      if (matKhauMoi.length < 6) { showToast("Mật khẩu mới phải có ít nhất 6 ký tự", "error"); return; }
      if (matKhauMoi !== matKhauXacNhan) { showToast("Mật khẩu xác nhận không khớp", "error"); return; }

      try {
        AuthService.changePassword(currentUser.ma_tai_khoan, matKhauCu, matKhauMoi);
        document.getElementById("form-password").reset();
        showToast("Đổi mật khẩu thành công! 🔑", "success");
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  }

  // ---- Order history ----
  function renderOrderHistory() {
    const container = document.getElementById("order-history-list");
    const orders = AuthService.getOrderHistory(currentUser.ma_tai_khoan);

    if (!orders.length) {
      container.innerHTML = `<div class="empty-state"><div class="icon">📦</div><h3>Chưa có đơn hàng nào</h3><p>Hãy mua sắm ngay!</p><a href="index.html" class="btn btn-primary" style="margin-top:1rem">🛍 Mua sắm ngay</a></div>`;
      return;
    }

    container.innerHTML = orders.map((dh) => {
      const date = dh.ngay_dat ? new Date(dh.ngay_dat).toLocaleDateString("vi-VN") : "—";
      const statusMap = { CHO_XAC_NHAN: "🟡 Chờ xác nhận", DA_XAC_NHAN: "🔵 Đã xác nhận", DANG_GIAO: "🚚 Đang giao", DA_GIAO: "✅ Đã giao", DA_HUY: "❌ Đã hủy" };
      const status = statusMap[dh.trang_thai] || dh.trang_thai;
      return `
        <div class="order-history-item">
          <div class="order-history-header">
            <span class="order-history-id">Đơn #${dh.ma_don_hang}</span>
            <span class="badge">${status}</span>
          </div>
          <div class="order-history-meta">📅 ${date} · ${dh.so_san_pham} sản phẩm · 💰 ${Formatter.currency(dh.tong_tien)}</div>
          ${dh.thanh_toan ? `<div style="font-size:.78rem;color:var(--secondary);margin-top:.3rem">💳 ${Formatter.paymentMethod(dh.thanh_toan.phuong_thuc)}</div>` : ""}
        </div>`;
    }).join("");
  }

  // ---- Init ----
  document.addEventListener("DOMContentLoaded", () => {
    if (!requireLogin()) return;
    renderSidebar();
    fillProfileForm();
    initTabs();
    initProfileForm();
    initPasswordForm();
  });
})();


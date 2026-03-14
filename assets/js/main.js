/**
 * MAIN.JS - Khởi tạo app, toast, helpers dùng chung
 */

// ---- TOAST ----
function showToast(message, type = "success", duration = 3000) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  const icons = { success: "✅", error: "❌", info: "ℹ️", warning: "⚠️" };
  toast.innerHTML = `${icons[type] || ""} ${message}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = "slideIn .3s ease reverse";
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ---- AUTH GUARDS ----
function redirectToLogin(
  redirectTarget = "cart.html",
  message = "Bạn chưa đăng nhập"
) {
  showToast(message, "warning", 1200);
  setTimeout(() => {
    location.href = `auth.html?redirect=${encodeURIComponent(redirectTarget)}`;
  }, 700);
  return null;
}

function requireCurrentUser(
  redirectTarget = "cart.html",
  message = "Bạn chưa đăng nhập"
) {
  const user = Storage.getCurrentUser();
  if (user) return user;
  return redirectToLogin(redirectTarget, message);
}

// ---- CART BADGE ----
function updateCartBadge() {
  const badges = document.querySelectorAll(".cart-badge");
  const user = Storage.getCurrentUser();
  if (!user) {
    badges.forEach((el) => {
      el.textContent = 0;
      el.style.display = "none";
    });
    return;
  }
  const count = CartService.getCount(user.ma_tai_khoan);
  badges.forEach((el) => {
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}

function bindCartLinkGuard() {
  document.querySelectorAll('a[href="cart.html"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      if (Storage.getCurrentUser()) return;
      e.preventDefault();
      redirectToLogin("cart.html");
    });
  });
}

// ---- USER HEADER ----
function renderUserHeader() {
  const container = document.getElementById("user-nav");
  if (!container) return;

  const user = Storage.getCurrentUser();
  if (!user) {
    container.innerHTML = `
      <a href="auth.html" class="nav-icon-btn">
        <span class="icon">👤</span>
        <span>Đăng nhập</span>
      </a>`;
    return;
  }

  const initials = user.ho_ten ? user.ho_ten.charAt(0).toUpperCase() : "U";
  container.innerHTML = `
    <div class="user-nav-wrap" id="user-nav-wrap">
      <button class="user-btn" id="user-btn" onclick="toggleUserDropdown()">
        <span class="icon" style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--primary),#7c3aed);display:flex;align-items:center;justify-content:center;color:#fff;font-size:.85rem;font-weight:700">${initials}</span>
        <span style="max-width:70px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${user.ho_ten
          .split(" ")
          .pop()}</span>
      </button>
      <div class="user-dropdown" id="user-dropdown">
        <div class="user-dropdown-header">
          <div class="name">${user.ho_ten}</div>
          <div class="email">${user.email}</div>
        </div>
        <a href="profile.html">👤 Tài khoản của tôi</a>
        <a href="profile.html?tab=orders">📦 Đơn hàng</a>
        ${
          user.vai_tro === "ADMIN" ? '<a href="admin.html">⚙️ Quản trị</a>' : ""
        }
        <div class="divider"></div>
        <button class="logout-btn" onclick="handleLogout()">🚪 Đăng xuất</button>
      </div>
    </div>`;
}

function toggleUserDropdown() {
  document.getElementById("user-dropdown")?.classList.toggle("show");
}

function handleLogout() {
  AuthService.logout();
  showToast("Đã đăng xuất!", "info", 1500);
  setTimeout(() => {
    location.href = "index.html";
  }, 1000);
}

// Đóng dropdown khi click ngoài
document.addEventListener("click", (e) => {
  if (!e.target.closest("#user-nav-wrap")) {
    document.getElementById("user-dropdown")?.classList.remove("show");
  }
});

// ---- RENDER HEADER CATEGORIES ----
function renderCategoryNav() {
  const nav = document.getElementById("cat-nav-list");
  if (!nav) return;
  const cats = CategoryService.getAll();
  nav.innerHTML =
    `<a href="index.html" class="active">Tất cả</a>` +
    cats
      .map(
        (c) =>
          `<a href="index.html?category=${c.ma_danh_muc}">${c.ten_danh_muc}</a>`
      )
      .join("");
}

// ---- URL PARAMS ----
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// ---- CONFIRM DIALOG ----
function confirmAction(message) {
  return window.confirm(message);
}

// ---- INIT ----
document.addEventListener("DOMContentLoaded", () => {
  // Tải DB từ localStorage; nếu chưa có thì seed lần đầu
  const loaded = loadDB();
  if (!loaded) {
    // Xóa current_user cũ để tránh xung đột schema
    localStorage.removeItem("current_user");
    seedData();
  }

  renderCategoryNav();
  renderUserHeader();
  updateCartBadge();
  bindCartLinkGuard();
});

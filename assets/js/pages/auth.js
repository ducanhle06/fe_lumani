/**
 * AUTH PAGE JS - Xử lý đăng nhập / đăng ký
 */
(function () {
  // ---- Tab switching ----
  function initTabs() {
    document.querySelectorAll(".auth-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".auth-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById("panel-" + target).classList.add("active");
      });
    });

    // Nếu URL có ?tab=register thì chuyển tab ngay
    const tabParam = new URLSearchParams(window.location.search).get("tab");
    if (tabParam === "register") {
      document.querySelector('[data-tab="register"]')?.click();
    }
  }

  // ---- Redirect nếu đã đăng nhập ----
  function checkAlreadyLoggedIn() {
    if (Storage.isLoggedIn()) {
      const redirect = new URLSearchParams(window.location.search).get("redirect") || "index.html";
      location.href = redirect;
    }
  }

  // ---- Login form ----
  function initLoginForm() {
    const form = document.getElementById("form-login");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const mat_khau = document.getElementById("login-password").value;

      const errors = Validator.loginForm({ email, mat_khau });
      if (errors.length) { showToast(errors[0], "error"); return; }

      try {
        const user = AuthService.login(email, mat_khau);
        showToast(`Chào mừng, ${user.ho_ten}! 👋`, "success");
        setTimeout(() => {
          const redirect = new URLSearchParams(window.location.search).get("redirect") || "index.html";
          location.href = redirect;
        }, 1000);
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  }

  // ---- Register form ----
  function initRegisterForm() {
    const form = document.getElementById("form-register");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = {
        ho_ten: document.getElementById("reg-name").value.trim(),
        email: document.getElementById("reg-email").value.trim(),
        so_dien_thoai: document.getElementById("reg-phone").value.trim(),
        mat_khau: document.getElementById("reg-password").value,
        mat_khau_xac_nhan: document.getElementById("reg-confirm").value,
      };

      const errors = Validator.registerForm(data);
      if (errors.length) { showToast(errors[0], "error"); return; }

      try {
        const user = AuthService.register(data);
        showToast(`Tài khoản đã được tạo! Chào ${user.ho_ten} 🎉`, "success");
        setTimeout(() => { location.href = "index.html"; }, 1200);
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  }

  // ---- Demo fill (exposed globally for onclick) ----
  window.fillDemo = function (email, password) {
    document.getElementById("login-email").value = email;
    document.getElementById("login-password").value = password;
    showToast("Đã điền thông tin demo!", "info", 1500);
  };

  // ---- Init ----
  document.addEventListener("DOMContentLoaded", () => {
    checkAlreadyLoggedIn();
    initTabs();
    initLoginForm();
    initRegisterForm();
  });
})();


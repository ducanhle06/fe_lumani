/**
 * CHECKOUT PAGE JS
 */
(function () {
  let selectedPayment = "COD";
  let appliedPromo = null; // { km, so_tien_giam, tong_sau_giam }

  function getSubtotalAndShip(userId) {
    const subtotal = CartService.getTotal(userId);
    const ship = subtotal < 500000 ? 30000 : 0;
    return { subtotal, ship };
  }

  function updateTotals(userId) {
    const { subtotal, ship } = getSubtotalAndShip(userId);
    const discount = appliedPromo ? appliedPromo.so_tien_giam : 0;
    const total = subtotal + ship - discount;

    document.getElementById("rev-subtotal").textContent =
      Formatter.currency(subtotal);
    document.getElementById("rev-shipping").textContent =
      ship === 0 ? "Miễn phí" : Formatter.currency(ship);

    const discountRow = document.getElementById("rev-discount-row");
    if (discount > 0) {
      discountRow.style.display = "flex";
      document.getElementById(
        "rev-discount"
      ).textContent = `-${Formatter.currency(discount)}`;
    } else {
      discountRow.style.display = "none";
    }
    document.getElementById("rev-total").textContent =
      Formatter.currency(total);
  }

  function renderOrderReview() {
    const user = Storage.getCurrentUser();
    if (!user) {
      location.href = "auth.html?redirect=checkout.html";
      return;
    }
    const items = CartService.getByUser(user.ma_tai_khoan);
    if (!items.length) {
      location.href = "cart.html";
      return;
    }

    const itemsContainer = document.getElementById("review-items");
    itemsContainer.innerHTML = items
      .map(
        (item) => `
      <div class="review-item">
        <div class="review-item-img">
          <img src="${
            item.hinh_anh || "https://via.placeholder.com/52"
          }" alt="${
          item.ten_san_pham
        }" onerror="this.src='https://via.placeholder.com/52'">
        </div>
        <div class="review-item-info">
          <div class="name">${item.ten_san_pham}</div>
          <div class="variant">${item.ten_bien_the} × ${item.so_luong}</div>
        </div>
        <div class="review-item-price">${Formatter.currency(
          item.thanh_tien
        )}</div>
      </div>`
      )
      .join("");

    // Pre-fill form nếu user có thông tin
    if (user.ho_ten) document.getElementById("inp-name").value = user.ho_ten;
    if (user.so_dien_thoai)
      document.getElementById("inp-phone").value = user.so_dien_thoai;
    if (user.dia_chi)
      document.getElementById("inp-address").value = user.dia_chi;

    updateTotals(user.ma_tai_khoan);
    return { items };
  }

  function initPromoCode() {
    const btn = document.getElementById("btn-apply-promo");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const code = document.getElementById("inp-promo").value.trim();
      const resultEl = document.getElementById("promo-result");
      if (!code) {
        resultEl.innerHTML = "";
        appliedPromo = null;
        return;
      }

      const user = Storage.getCurrentUser();
      const { subtotal } = getSubtotalAndShip(user.ma_tai_khoan);
      try {
        const result = PromoService.apply(code, subtotal);
        appliedPromo = result;
        resultEl.innerHTML = `<div class="promo-result success">✅ ${
          result.km.ten
        } — Giảm ${Formatter.currency(result.so_tien_giam)}</div>`;
        updateTotals(user.ma_tai_khoan);
      } catch (err) {
        appliedPromo = null;
        resultEl.innerHTML = `<div class="promo-result error">❌ ${err.message}</div>`;
        updateTotals(user.ma_tai_khoan);
      }
    });
  }

  function initPaymentMethods() {
    document.querySelectorAll(".payment-option").forEach((opt) => {
      opt.addEventListener("click", () => {
        document
          .querySelectorAll(".payment-option")
          .forEach((o) => o.classList.remove("selected"));
        opt.classList.add("selected");
        selectedPayment = opt.dataset.method;
        opt.querySelector("input[type=radio]").checked = true;
      });
    });
    const defaultOpt = document.querySelector(
      '.payment-option[data-method="COD"]'
    );
    if (defaultOpt) defaultOpt.click();
  }

  function initForm() {
    document.getElementById("checkout-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const data = {
        ho_ten: document.getElementById("inp-name").value,
        so_dien_thoai: document.getElementById("inp-phone").value,
        dia_chi: document.getElementById("inp-address").value,
        ghi_chu: document.getElementById("inp-note")?.value || "",
      };

      // Clear previous errors
      document
        .querySelectorAll(".form-error")
        .forEach((el) => (el.textContent = ""));

      const errors = Validator.checkoutForm(data);
      if (errors.length) {
        errors.forEach((err) => showToast(err, "error"));
        return;
      }

      const user = Storage.getCurrentUser();
      const items = CartService.getByUser(user.ma_tai_khoan);
      if (!items.length) {
        showToast("Giỏ hàng trống", "error");
        return;
      }

      try {
        const { subtotal, ship } = getSubtotalAndShip(user.ma_tai_khoan);
        const discount = appliedPromo ? appliedPromo.so_tien_giam : 0;
        const extraData = {
          ...data,
          ma_khuyen_mai: appliedPromo ? appliedPromo.km.ma_khuyen_mai : null,
          ma_code_khuyen_mai: appliedPromo ? appliedPromo.km.ma_code : null,
          so_tien_giam: discount,
          phi_van_chuyen: ship,
          tong_tien: subtotal + ship - discount,
        };
        const orderId = OrderService.create(
          user.ma_tai_khoan,
          items,
          extraData,
          selectedPayment
        );
        // Đánh dấu mã khuyến mãi đã dùng
        if (appliedPromo) PromoService.useCode(appliedPromo.km.ma_code);
        CartService.clearCart(user.ma_tai_khoan);
        updateCartBadge();
        showSuccess(orderId, discount);
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  }

  function showSuccess(orderId, discount = 0) {
    document.getElementById("checkout-steps-wrap").innerHTML = "";
    document.getElementById("checkout-main").innerHTML = `
      <div class="order-success">
        <div class="success-icon">✅</div>
        <h2>Đặt hàng thành công!</h2>
        <p>Cảm ơn bạn đã mua hàng. Chúng tôi sẽ liên hệ sớm để xác nhận đơn hàng.</p>
        <div class="order-number">Mã đơn hàng: #${orderId}</div>
        <p style="font-size:.85rem;color:var(--secondary);margin-bottom:1.5rem">
          Phương thức thanh toán: <strong>${Formatter.paymentMethod(
            selectedPayment
          )}</strong>
        </p>
        <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
          <a href="index.html" class="btn btn-primary">🏠 Tiếp tục mua sắm</a>
        </div>
      </div>`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderOrderReview();
    initPromoCode();
    initPaymentMethods();
    initForm();
  });
})();

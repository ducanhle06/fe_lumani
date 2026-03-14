/**
 * CART PAGE JS
 */
(function () {
  function render() {
    const user = requireCurrentUser("cart.html");
    if (!user) return;
    const items = CartService.getByUser(user.ma_tai_khoan);
    const list = document.getElementById("cart-list");
    const emptyMsg = document.getElementById("cart-empty");
    const cartContent = document.getElementById("cart-content");

    if (!items.length) {
      emptyMsg.style.display = "block";
      cartContent.style.display = "none";
      updateSummary(0, 0);
      updateCartBadge();
      return;
    }
    emptyMsg.style.display = "none";
    cartContent.style.display = "grid";

    list.innerHTML = items
      .map(
        (item) => `
      <div class="cart-item" data-variant="${item.ma_phien_ban}">
        <div class="cart-item-img">
          <img src="${
            item.hinh_anh || "https://via.placeholder.com/90"
          }" alt="${
          item.ten_san_pham
        }" onerror="this.src='https://via.placeholder.com/90'">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">
            <a href="product-detail.html?id=${
              DB.PHIEN_BAN_SP.find((p) => p.ma_phien_ban == item.ma_phien_ban)
                ?.ma_san_pham
            }">${item.ten_san_pham}</a>
          </div>
          <div class="cart-item-variant">${item.ten_bien_the} · SKU: ${
          item.ma_sku
        }</div>
          <div class="cart-item-price">${Formatter.currency(item.gia_ban)}</div>
        </div>
        <div class="cart-item-right">
          <div class="cart-item-total">${Formatter.currency(
            item.thanh_tien
          )}</div>
          <div class="qty-control">
            <button class="qty-btn" data-action="minus" data-variant="${
              item.ma_phien_ban
            }">−</button>
            <input class="qty-input" type="number" value="${
              item.so_luong
            }" min="1" max="${item.ton_kho}" data-variant="${
          item.ma_phien_ban
        }" readonly>
            <button class="qty-btn" data-action="plus" data-variant="${
              item.ma_phien_ban
            }">+</button>
          </div>
          <button class="btn-remove-item" data-variant="${
            item.ma_phien_ban
          }">🗑 Xóa</button>
        </div>
      </div>`
      )
      .join("");

    const total = CartService.getTotal(user.ma_tai_khoan);
    updateSummary(items.length, total);
    updateCartBadge();
    bindEvents(user);
  }

  function updateSummary(count, total) {
    document.getElementById("summary-count").textContent = `${count} sản phẩm`;
    document.getElementById("summary-subtotal").textContent =
      Formatter.currency(total);
    document.getElementById("summary-shipping").textContent =
      total >= 500000 || total === 0 ? "Miễn phí" : Formatter.currency(30000);
    const ship = total > 0 && total < 500000 ? 30000 : 0;
    document.getElementById("summary-total").textContent = Formatter.currency(
      total + ship
    );
    document.getElementById("item-count").textContent = count;
    const shippingNote = document.getElementById("shipping-note");
    if (shippingNote) {
      shippingNote.innerHTML =
        total >= 500000 || total === 0
          ? `<span class="free-shipping">✅ Miễn phí vận chuyển</span>`
          : `Mua thêm ${Formatter.currency(
              500000 - total
            )} để <span class="free-shipping">miễn phí vận chuyển</span>`;
    }
  }

  function bindEvents(user) {
    document.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const variantId = Number(btn.dataset.variant);
        const input = document.querySelector(
          `.qty-input[data-variant="${variantId}"]`
        );
        let qty = Number(input.value);
        try {
          if (btn.dataset.action === "minus") qty = Math.max(1, qty - 1);
          else qty = qty + 1;
          CartService.updateQuantity(user.ma_tai_khoan, variantId, qty);
          render();
        } catch (e) {
          showToast(e.message, "error");
        }
      });
    });

    document.querySelectorAll(".btn-remove-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!confirmAction("Xóa sản phẩm này khỏi giỏ hàng?")) return;
        CartService.removeItem(user.ma_tai_khoan, Number(btn.dataset.variant));
        showToast("Đã xóa sản phẩm", "info");
        render();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    render();
    document.getElementById("btn-clear-cart")?.addEventListener("click", () => {
      if (!confirmAction("Xóa tất cả sản phẩm trong giỏ hàng?")) return;
      const u = requireCurrentUser("cart.html");
      if (!u) return;
      CartService.clearCart(u.ma_tai_khoan);
      showToast("Đã xóa giỏ hàng", "info");
      render();
    });
    document.getElementById("btn-checkout")?.addEventListener("click", () => {
      const user = requireCurrentUser("cart.html");
      if (!user) return;
      if (!CartService.getByUser(user.ma_tai_khoan).length) {
        showToast("Giỏ hàng trống", "warning");
        return;
      }
      location.href = "checkout.html";
    });
  });
})();

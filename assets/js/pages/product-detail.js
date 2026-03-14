/**
 * PRODUCT DETAIL PAGE JS
 */
(function () {
  let selectedVariant = null;
  let quantity = 1;
  let product = null;

  function getCurrentPageRedirect() {
    const page = location.pathname.split("/").pop() || "product-detail.html";
    return `${page}${location.search}`;
  }

  function renderDetail(p) {
    product = p;
    document.title = `${p.ten_san_pham} - Lumière Fashion`;
    document.getElementById("product-category-tag").textContent =
      p.ten_danh_muc;
    document.getElementById("product-name").textContent = p.ten_san_pham;
    document.getElementById("product-desc").textContent =
      p.mo_ta || "Không có mô tả";
    document.getElementById(
      "price-from"
    ).innerHTML = `Từ <strong>${Formatter.currency(p.gia_thap_nhat)}</strong>`;
    const mainImg = document.getElementById("main-product-img");
    mainImg.src = p.hinh_anh || "https://via.placeholder.com/600";
    mainImg.alt = p.ten_san_pham;
    document.getElementById("breadcrumb-product").textContent = p.ten_san_pham;
    renderVariants(p.variants);
  }

  function renderVariants(variants) {
    const container = document.getElementById("variant-options");
    container.innerHTML = variants
      .map(
        (v) => `
      <button class="variant-btn ${
        v.ton_kho === 0 ? "out-of-stock" : ""
      }" data-id="${v.ma_phien_ban}"
        ${v.ton_kho === 0 ? "disabled" : ""}>
        ${v.ten_bien_the}${v.ton_kho === 0 ? " (Hết)" : ""}
      </button>`
      )
      .join("");
    container
      .querySelectorAll(".variant-btn:not([disabled])")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          container
            .querySelectorAll(".variant-btn")
            .forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          selectedVariant = variants.find(
            (v) => v.ma_phien_ban == btn.dataset.id
          );
          updateVariantInfo();
        });
      });
    // Auto-select first available
    const firstAvail = container.querySelector(".variant-btn:not([disabled])");
    if (firstAvail) firstAvail.click();
  }

  function updateVariantInfo() {
    if (!selectedVariant) return;
    document.getElementById("selected-price").textContent = Formatter.currency(
      selectedVariant.gia_ban
    );
    const stockEl = document.getElementById("stock-info");
    stockEl.innerHTML =
      selectedVariant.ton_kho > 0
        ? `<span class="in-stock">✅ Còn hàng</span> (${selectedVariant.ton_kho} sản phẩm)`
        : `<span class="out-stock">❌ Hết hàng</span>`;
    document.getElementById(
      "selected-sku"
    ).textContent = `Mã biến thể: ${selectedVariant.ma_sku}`;
    const maxQty = selectedVariant.ton_kho;
    const qtyInput = document.getElementById("qty-input");
    if (qtyInput) {
      qtyInput.max = maxQty;
      if (quantity > maxQty) {
        quantity = maxQty;
        qtyInput.value = quantity;
      }
    }
  }

  function initQtyControl() {
    const qtyInput = document.getElementById("qty-input");
    document.getElementById("qty-minus").addEventListener("click", () => {
      if (quantity > 1) {
        quantity--;
        qtyInput.value = quantity;
      }
    });
    document.getElementById("qty-plus").addEventListener("click", () => {
      const max = selectedVariant ? selectedVariant.ton_kho : 1;
      if (quantity < max) {
        quantity++;
        qtyInput.value = quantity;
      }
    });
    qtyInput.addEventListener("change", () => {
      const max = selectedVariant ? selectedVariant.ton_kho : 1;
      quantity = Math.max(1, Math.min(Number(qtyInput.value), max));
      qtyInput.value = quantity;
    });
  }

  function initAddToCart() {
    document.getElementById("btn-add-to-cart").addEventListener("click", () => {
      if (!selectedVariant) {
        showToast("Vui lòng chọn size / màu sản phẩm", "warning");
        return;
      }
      const user = requireCurrentUser(getCurrentPageRedirect());
      if (!user) return;
      try {
        CartService.addItem(
          user.ma_tai_khoan,
          selectedVariant.ma_phien_ban,
          quantity
        );
        showToast(`Đã thêm ${quantity} sản phẩm vào giỏ hàng`);
        updateCartBadge();
      } catch (e) {
        showToast(e.message, "error");
      }
    });
    document.getElementById("btn-buy-now").addEventListener("click", () => {
      if (!selectedVariant) {
        showToast("Vui lòng chọn size / màu sản phẩm", "warning");
        return;
      }
      const user = requireCurrentUser(getCurrentPageRedirect());
      if (!user) return;
      try {
        CartService.addItem(
          user.ma_tai_khoan,
          selectedVariant.ma_phien_ban,
          quantity
        );
        updateCartBadge();
        location.href = "cart.html";
      } catch (e) {
        showToast(e.message, "error");
      }
    });
  }

  function initTabs() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".tab-btn")
          .forEach((b) => b.classList.remove("active"));
        document
          .querySelectorAll(".tab-content")
          .forEach((c) => c.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
      });
    });
  }

  function init() {
    const id = getParam("id");
    if (!id) {
      location.href = "index.html";
      return;
    }
    const p = ProductService.getById(id);
    if (!p) {
      document.getElementById(
        "product-detail-wrap"
      ).innerHTML = `<div class="empty-state"><div class="icon">😕</div><h3>Không tìm thấy sản phẩm</h3></div>`;
      return;
    }
    renderDetail(p);
    initQtyControl();
    initAddToCart();
    initTabs();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

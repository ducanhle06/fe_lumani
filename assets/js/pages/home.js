/**
 * HOME PAGE JS
 */
(function () {
  let currentCategory = null;
  let currentSort = "default";

  function getCurrentPageRedirect() {
    const page = location.pathname.split("/").pop() || "index.html";
    return `${page}${location.search}`;
  }

  function renderProducts(products) {
    const grid = document.getElementById("product-grid");
    const countEl = document.getElementById("product-count");
    if (!products.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="icon">🔍</div><h3>Không tìm thấy sản phẩm</h3><p>Thử danh mục khác hoặc từ khóa khác</p></div>`;
      if (countEl) countEl.textContent = "0 sản phẩm";
      return;
    }
    if (countEl) countEl.textContent = `${products.length} sản phẩm`;
    grid.innerHTML = products
      .map(
        (p) => `
      <div class="product-card" onclick="location.href='product-detail.html?id=${
        p.ma_san_pham
      }'">
        <div class="product-img">
          <img src="${p.hinh_anh || "https://via.placeholder.com/400"}" alt="${
          p.ten_san_pham
        }" loading="lazy" onerror="this.src='https://via.placeholder.com/400'">
        </div>
        <div class="product-info">
          <div class="product-category">${p.ten_danh_muc}</div>
          <div class="product-name">${p.ten_san_pham}</div>
          <div class="product-price">${Formatter.currency(
            p.gia_thap_nhat
          )}</div>
        </div>
        <div class="product-actions">
          <button class="btn btn-primary btn-sm" style="flex:1" onclick="event.stopPropagation();quickAddToCart(${
            p.ma_san_pham
          })">🛒 Thêm vào giỏ</button>
        </div>
      </div>`
      )
      .join("");
  }

  function sortProducts(products, sort) {
    const arr = [...products];
    if (sort === "price-asc")
      arr.sort((a, b) => a.gia_thap_nhat - b.gia_thap_nhat);
    else if (sort === "price-desc")
      arr.sort((a, b) => b.gia_thap_nhat - a.gia_thap_nhat);
    else if (sort === "name-asc")
      arr.sort((a, b) => a.ten_san_pham.localeCompare(b.ten_san_pham));
    return arr;
  }

  function loadProducts() {
    let products = currentCategory
      ? ProductService.getByCategory(currentCategory)
      : ProductService.getAll();
    products = sortProducts(products, currentSort);
    renderProducts(products);
  }

  function renderCategoryChips() {
    const chips = document.getElementById("cat-chips");
    if (!chips) return;
    const cats = CategoryService.getAll();
    chips.innerHTML =
      `<button class="cat-chip active" data-id="">Tất cả</button>` +
      cats
        .map(
          (c) =>
            `<button class="cat-chip" data-id="${c.ma_danh_muc}">${c.ten_danh_muc}</button>`
        )
        .join("");
    chips.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-chip");
      if (!btn) return;
      chips
        .querySelectorAll(".cat-chip")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.id ? Number(btn.dataset.id) : null;
      loadProducts();
    });
  }

  window.quickAddToCart = function (productId) {
    const detail = ProductService.getById(productId);
    if (!detail || !detail.variants.length) {
      showToast("Sản phẩm chưa có phiên bản", "error");
      return;
    }
    const user = requireCurrentUser(getCurrentPageRedirect());
    if (!user) return;
    const firstVariant = detail.variants.find((v) => v.ton_kho > 0);
    if (!firstVariant) {
      showToast("Sản phẩm đã hết hàng", "error");
      return;
    }
    try {
      CartService.addItem(user.ma_tai_khoan, firstVariant.ma_phien_ban, 1);
      showToast(`Đã thêm "${detail.ten_san_pham}" vào giỏ hàng`);
      updateCartBadge();
    } catch (e) {
      showToast(e.message, "error");
    }
  };

  function initSearch() {
    const heroForm = document.getElementById("hero-search-form");
    const headerSearch = document.getElementById("header-search");
    const doSearch = (kw) => {
      if (!kw.trim()) {
        loadProducts();
        return;
      }
      const results = ProductService.search(kw);
      renderProducts(results);
    };
    if (heroForm)
      heroForm.addEventListener("submit", (e) => {
        e.preventDefault();
        doSearch(e.target.querySelector("input").value);
      });
    if (headerSearch)
      headerSearch.addEventListener("input", (e) => doSearch(e.target.value));
  }

  function initSort() {
    document.querySelectorAll(".sort-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".sort-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentSort = btn.dataset.sort;
        loadProducts();
      });
    });
  }

  function init() {
    const catFromUrl = getParam("category");
    if (catFromUrl) currentCategory = Number(catFromUrl);
    renderCategoryChips();
    loadProducts();
    initSearch();
    initSort();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

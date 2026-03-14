/**
 * ADMIN PRODUCTS JS - CRUD Sản phẩm
 */
(function () {
  let editingId = null;
  let filterCat = "";
  let filterKw = "";

  function render() {
    let products = AdminService.getAdminProducts();
    if (filterCat) products = products.filter(p => p.ma_danh_muc == filterCat);
    if (filterKw) products = products.filter(p => p.ten_san_pham.toLowerCase().includes(filterKw.toLowerCase()));
    document.getElementById("filter-count").textContent = `${products.length} sản phẩm`;
    const tbody = document.getElementById("products-table-body");
    if (!products.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--secondary)">Không có sản phẩm</td></tr>`;
      return;
    }
    tbody.innerHTML = products.map(p => `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:.75rem">
            <img src="${p.hinh_anh || 'https://via.placeholder.com/40'}" style="width:40px;height:40px;border-radius:6px;object-fit:cover" onerror="this.src='https://via.placeholder.com/40'">
            <div>
              <div style="font-weight:600">${p.ten_san_pham}</div>
              <div style="font-size:.75rem;color:var(--secondary)">#${p.ma_san_pham}</div>
            </div>
          </div>
        </td>
        <td><span class="badge badge-secondary">${p.ten_danh_muc}</span></td>
        <td><span class="badge badge-info">${p.so_phien_ban} SKU</span></td>
        <td style="font-weight:700;color:var(--primary)">${p.so_phien_ban ? Formatter.currency(p.gia_thap_nhat) : '—'}</td>
        <td>
          <div style="display:flex;gap:.4rem;flex-wrap:wrap">
            <a href="admin-skus.html?product=${p.ma_san_pham}" class="btn btn-secondary btn-sm">📦 SKUs</a>
            <button class="btn btn-outline btn-sm" onclick="editProduct(${p.ma_san_pham})">✏️ Sửa</button>
            <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.ma_san_pham})">🗑 Xóa</button>
          </div>
        </td>
      </tr>`).join("");
  }

  function populateCategorySelects() {
    const cats = CategoryService.getAll();
    const filterSel = document.getElementById("filter-cat");
    const formSel = document.getElementById("inp-product-cat");
    const options = cats.map(c => `<option value="${c.ma_danh_muc}">${c.ten_danh_muc}</option>`).join("");
    if (filterSel) filterSel.innerHTML = `<option value="">Tất cả danh mục</option>${options}`;
    if (formSel) formSel.innerHTML = `<option value="">-- Chọn danh mục --</option>${options}`;
  }

  function openModal(sp = null) {
    editingId = sp ? sp.ma_san_pham : null;
    document.getElementById("modal-title").textContent = sp ? "Cập nhật sản phẩm" : "Thêm sản phẩm";
    document.getElementById("inp-product-name").value = sp ? sp.ten_san_pham : "";
    document.getElementById("inp-product-cat").value = sp ? sp.ma_danh_muc : "";
    document.getElementById("inp-product-desc").value = sp ? (sp.mo_ta || "") : "";
    document.getElementById("inp-product-img").value = sp ? (sp.hinh_anh || "") : "";
    document.getElementById("product-modal").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("product-modal").classList.add("hidden");
    editingId = null;
  }

  window.editProduct = function (id) {
    const sp = DB.SAN_PHAM.find(p => p.ma_san_pham === id);
    if (sp) openModal(sp);
  };

  window.deleteProduct = function (id) {
    const sp = DB.SAN_PHAM.find(p => p.ma_san_pham === id);
    if (!confirmAction(`Xóa sản phẩm "${sp.ten_san_pham}"?`)) return;
    try { ProductService.delete(id); showToast("Đã xóa sản phẩm", "info"); render(); }
    catch (e) { showToast(e.message, "error"); }
  };

  document.addEventListener("DOMContentLoaded", () => {
    populateCategorySelects();
    render();

    document.getElementById("btn-add-product").addEventListener("click", () => openModal());
    document.getElementById("btn-close-modal").addEventListener("click", closeModal);
    document.getElementById("btn-cancel").addEventListener("click", closeModal);

    document.getElementById("product-form").addEventListener("submit", e => {
      e.preventDefault();
      const data = {
        ten_san_pham: document.getElementById("inp-product-name").value,
        ma_danh_muc: document.getElementById("inp-product-cat").value,
        mo_ta: document.getElementById("inp-product-desc").value,
        hinh_anh: document.getElementById("inp-product-img").value
      };
      const errors = Validator.productForm(data);
      if (errors.length) { errors.forEach(e => showToast(e, "error")); return; }
      try {
        if (editingId) { ProductService.update(editingId, data); showToast("Cập nhật sản phẩm thành công"); }
        else { ProductService.add(data); showToast("Thêm sản phẩm thành công"); }
        closeModal(); render();
      } catch (err) { showToast(err.message, "error"); }
    });

    document.getElementById("filter-search").addEventListener("input", e => { filterKw = e.target.value; render(); });
    document.getElementById("filter-cat").addEventListener("change", e => { filterCat = e.target.value; render(); });
    document.getElementById("product-modal").addEventListener("click", e => { if (e.target === document.getElementById("product-modal")) closeModal(); });
  });
})();


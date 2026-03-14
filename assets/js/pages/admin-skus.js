/**
 * ADMIN SKUS JS - Quản lý phiên bản sản phẩm
 */
(function () {
  let editingId = null;
  let filterProduct = getParam ? getParam("product") : null;

  function render() {
    let skus = SkuService.getAll();
    const filterProd = document.getElementById("filter-product")?.value || filterProduct || "";
    const filterKw = document.getElementById("filter-search")?.value || "";
    if (filterProd) skus = skus.filter(s => s.ma_san_pham == filterProd);
    if (filterKw) skus = skus.filter(s => s.ten_san_pham.toLowerCase().includes(filterKw.toLowerCase()) || s.ma_sku.toLowerCase().includes(filterKw.toLowerCase()));
    document.getElementById("filter-count").textContent = `${skus.length} phiên bản`;
    const tbody = document.getElementById("skus-table-body");
    if (!skus.length) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:2rem;color:var(--secondary)">Không có phiên bản nào</td></tr>`;
      return;
    }
    tbody.innerHTML = skus.map(s => `
      <tr>
        <td style="font-weight:600;font-family:monospace">${s.ma_sku}</td>
        <td>${s.ten_san_pham}</td>
        <td>${s.ten_bien_the}</td>
        <td style="font-weight:700;color:var(--primary)">${Formatter.currency(s.gia_ban)}</td>
        <td><span class="${s.ton_kho === 0 ? 'badge badge-danger' : s.ton_kho <= 5 ? 'badge badge-warning' : 'badge badge-success'}">${s.ton_kho === 0 ? 'Hết hàng' : s.ton_kho}</span></td>
        <td>
          <div style="display:flex;gap:.4rem">
            <button class="btn btn-outline btn-sm" onclick="editSku(${s.ma_phien_ban})">✏️ Sửa</button>
            <button class="btn btn-danger btn-sm" onclick="deleteSku(${s.ma_phien_ban})">🗑 Xóa</button>
          </div>
        </td>
      </tr>`).join("");
  }

  function populateProductSelect() {
    const products = DB.SAN_PHAM;
    const filterSel = document.getElementById("filter-product");
    const formSel = document.getElementById("inp-sku-product");
    const opts = products.map(p => `<option value="${p.ma_san_pham}">${p.ten_san_pham}</option>`).join("");
    if (filterSel) { filterSel.innerHTML = `<option value="">Tất cả sản phẩm</option>${opts}`; if (filterProduct) { filterSel.value = filterProduct; } }
    if (formSel) formSel.innerHTML = `<option value="">-- Chọn sản phẩm --</option>${opts}`;
  }

  function openModal(sku = null) {
    editingId = sku ? sku.ma_phien_ban : null;
    document.getElementById("modal-title").textContent = sku ? "Cập nhật SKU" : "Thêm SKU";
    document.getElementById("inp-sku-product").value = sku ? sku.ma_san_pham : (filterProduct || "");
    document.getElementById("inp-sku-code").value = sku ? sku.ma_sku : "";
    document.getElementById("inp-sku-code").disabled = !!sku;
    document.getElementById("inp-sku-name").value = sku ? sku.ten_bien_the : "";
    document.getElementById("inp-sku-price").value = sku ? sku.gia_ban : "";
    document.getElementById("inp-sku-stock").value = sku ? sku.ton_kho : "";
    document.getElementById("sku-modal").classList.remove("hidden");
  }

  function closeModal() { document.getElementById("sku-modal").classList.add("hidden"); editingId = null; }

  window.editSku = function (id) { const s = SkuService.getById(id); if (s) openModal(s); };
  window.deleteSku = function (id) {
    if (!confirmAction("Xóa phiên bản SKU này?")) return;
    try { SkuService.delete(id); showToast("Đã xóa SKU", "info"); render(); }
    catch (e) { showToast(e.message, "error"); }
  };

  document.addEventListener("DOMContentLoaded", () => {
    populateProductSelect();
    render();

    document.getElementById("btn-add-sku").addEventListener("click", () => openModal());
    document.getElementById("btn-close-modal").addEventListener("click", closeModal);
    document.getElementById("btn-cancel").addEventListener("click", closeModal);

    document.getElementById("sku-form").addEventListener("submit", e => {
      e.preventDefault();
      const data = {
        ma_san_pham: document.getElementById("inp-sku-product").value,
        ma_sku: document.getElementById("inp-sku-code").value,
        ten_bien_the: document.getElementById("inp-sku-name").value,
        gia_ban: document.getElementById("inp-sku-price").value,
        ton_kho: document.getElementById("inp-sku-stock").value
      };
      const errors = Validator.skuForm(data);
      if (!data.ma_san_pham) errors.push("Vui lòng chọn sản phẩm");
      if (errors.length) { errors.forEach(e => showToast(e, "error")); return; }
      try {
        if (editingId) { SkuService.update(editingId, data); showToast("Cập nhật SKU thành công"); }
        else { SkuService.add(data); showToast("Thêm SKU thành công"); }
        closeModal(); render();
      } catch (err) { showToast(err.message, "error"); }
    });

    document.getElementById("filter-search").addEventListener("input", render);
    document.getElementById("filter-product").addEventListener("change", render);
    document.getElementById("sku-modal").addEventListener("click", e => { if (e.target === document.getElementById("sku-modal")) closeModal(); });
  });
})();


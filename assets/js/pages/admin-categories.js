/**
 * ADMIN CATEGORIES JS - CRUD Danh mục
 */
(function () {
  let editingId = null;

  function render(filter = "") {
    let cats = CategoryService.getAll();
    if (filter) cats = cats.filter(c => c.ten_danh_muc.toLowerCase().includes(filter.toLowerCase()));
    document.getElementById("filter-count").textContent = `${cats.length} danh mục`;
    const tbody = document.getElementById("cat-table-body");
    if (!cats.length) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:2rem;color:var(--secondary)">Không có danh mục nào</td></tr>`;
      return;
    }
    tbody.innerHTML = cats.map(c => {
      const productCount = DB.SAN_PHAM.filter(sp => sp.ma_danh_muc === c.ma_danh_muc).length;
      return `<tr>
        <td style="font-weight:600">${c.ma_danh_muc}</td>
        <td><span style="font-weight:600">${c.ten_danh_muc}</span></td>
        <td>${c.mo_ta || "—"}</td>
        <td><span class="badge badge-primary">${productCount} SP</span></td>
        <td>
          <div style="display:flex;gap:.4rem">
            <button class="btn btn-outline btn-sm" onclick="editCategory(${c.ma_danh_muc})">✏️ Sửa</button>
            <button class="btn btn-danger btn-sm" onclick="deleteCategory(${c.ma_danh_muc})">🗑 Xóa</button>
          </div>
        </td>
      </tr>`;
    }).join("");
  }

  function openModal(cat = null) {
    editingId = cat ? cat.ma_danh_muc : null;
    document.getElementById("modal-title").textContent = cat ? "Cập nhật danh mục" : "Thêm danh mục";
    document.getElementById("inp-cat-name").value = cat ? cat.ten_danh_muc : "";
    document.getElementById("inp-cat-desc").value = cat ? (cat.mo_ta || "") : "";
    document.getElementById("cat-modal").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("cat-modal").classList.add("hidden");
    editingId = null;
  }

  window.editCategory = function (id) {
    const cat = CategoryService.getById(id);
    if (cat) openModal(cat);
  };

  window.deleteCategory = function (id) {
    const cat = CategoryService.getById(id);
    if (!confirmAction(`Xóa danh mục "${cat.ten_danh_muc}"? Hành động này không thể hoàn tác.`)) return;
    try {
      CategoryService.delete(id);
      showToast("Đã xóa danh mục", "info");
      render();
    } catch (e) { showToast(e.message, "error"); }
  };

  document.addEventListener("DOMContentLoaded", () => {
    render();

    document.getElementById("btn-add-cat").addEventListener("click", () => openModal());
    document.getElementById("btn-close-modal").addEventListener("click", closeModal);
    document.getElementById("btn-cancel").addEventListener("click", closeModal);

    document.getElementById("cat-form").addEventListener("submit", e => {
      e.preventDefault();
      const data = {
        ten_danh_muc: document.getElementById("inp-cat-name").value,
        mo_ta: document.getElementById("inp-cat-desc").value
      };
      const err = Validator.required(data.ten_danh_muc, "Tên danh mục");
      if (err) { showToast(err, "error"); return; }
      try {
        if (editingId) { CategoryService.update(editingId, data); showToast("Cập nhật danh mục thành công"); }
        else { CategoryService.add(data); showToast("Thêm danh mục thành công"); }
        closeModal();
        render();
      } catch (err) { showToast(err.message, "error"); }
    });

    document.getElementById("filter-search").addEventListener("input", e => render(e.target.value));

    document.getElementById("cat-modal").addEventListener("click", e => {
      if (e.target === document.getElementById("cat-modal")) closeModal();
    });
  });
})();


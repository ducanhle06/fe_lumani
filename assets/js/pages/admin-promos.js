/**
 * ADMIN PROMOS JS - CRUD Mã khuyến mãi
 */
(function () {
  let editingId = null;
  let filterKw = "";
  let filterStatus = "";

  function toDateInputValue(val) {
    if (!val) return "";
    const d = new Date(val);
    if (isNaN(d)) return "";
    return d.toISOString().slice(0, 10);
  }

  function render() {
    let promos = PromoService.getAll();
    if (filterKw) {
      const kw = filterKw.toLowerCase();
      promos = promos.filter(
        (k) =>
          k.ma_code.toLowerCase().includes(kw) ||
          k.ten.toLowerCase().includes(kw)
      );
    }
    if (filterStatus) promos = promos.filter((k) => k.trang_thai === filterStatus);
    document.getElementById("filter-count").textContent = `${promos.length} mã`;

    const now = new Date();
    const tbody = document.getElementById("promos-table-body");
    if (!promos.length) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:2rem;color:var(--secondary)">Không có mã khuyến mãi nào</td></tr>`;
      return;
    }
    tbody.innerHTML = promos
      .map((k) => {
        const expired = new Date(k.ngay_het_han) < now;
        const used = k.da_dung >= k.so_luong;
        const isActive = k.trang_thai === "HOAT_DONG" && !expired && !used;
        const statusBadge = isActive
          ? `<span class="badge badge-success">Hoạt động</span>`
          : expired
          ? `<span class="badge badge-danger">Hết hạn</span>`
          : used
          ? `<span class="badge badge-secondary">Hết lượt</span>`
          : `<span class="badge badge-secondary">Tắt</span>`;

        return `<tr>
          <td><code style="font-weight:700;font-size:.9rem;background:#f1f5f9;padding:.2rem .5rem;border-radius:4px">${k.ma_code}</code></td>
          <td>${k.ten}</td>
          <td>
            <span class="badge ${k.loai === "PHAN_TRAM" ? "badge-primary" : "badge-info"}">${PromoService.formatLoai(k.loai)}</span>
            <div style="font-weight:700;margin-top:.25rem">${PromoService.formatGiaTri(k)}</div>
            ${k.gia_tri_giam_toi_da < 999999999 ? `<div style="font-size:.75rem;color:var(--secondary)">tối đa ${Formatter.currency(k.gia_tri_giam_toi_da)}</div>` : ""}
          </td>
          <td>${k.don_hang_toi_thieu > 0 ? Formatter.currency(k.don_hang_toi_thieu) : "—"}</td>
          <td>
            <span style="font-weight:600">${k.da_dung}</span>
            <span style="color:var(--secondary)"> / ${k.so_luong}</span>
          </td>
          <td>${Formatter.date(k.ngay_het_han)}</td>
          <td>${statusBadge}</td>
          <td>
            <div style="display:flex;gap:.4rem;flex-wrap:wrap">
              <button class="btn btn-outline btn-sm" onclick="editPromo(${k.ma_khuyen_mai})">✏️ Sửa</button>
              <button class="btn ${k.trang_thai === "HOAT_DONG" ? "btn-warning" : "btn-success"} btn-sm" onclick="togglePromo(${k.ma_khuyen_mai})">${k.trang_thai === "HOAT_DONG" ? "⏸ Tắt" : "▶ Bật"}</button>
              <button class="btn btn-danger btn-sm" onclick="deletePromo(${k.ma_khuyen_mai})">🗑</button>
            </div>
          </td>
        </tr>`;
      })
      .join("");
  }

  function openModal(km = null) {
    editingId = km ? km.ma_khuyen_mai : null;
    document.getElementById("modal-title").textContent = km ? "Cập nhật mã khuyến mãi" : "Thêm mã khuyến mãi";
    document.getElementById("inp-code").value = km ? km.ma_code : "";
    document.getElementById("inp-ten").value = km ? km.ten : "";
    document.getElementById("inp-loai").value = km ? km.loai : "PHAN_TRAM";
    document.getElementById("inp-gia-tri").value = km ? km.gia_tri : "";
    document.getElementById("inp-toi-da").value = km ? (km.gia_tri_giam_toi_da < 999999999 ? km.gia_tri_giam_toi_da : "") : "";
    document.getElementById("inp-toi-thieu").value = km ? km.don_hang_toi_thieu : "";
    document.getElementById("inp-so-luong").value = km ? km.so_luong : "";
    document.getElementById("inp-het-han").value = km ? toDateInputValue(km.ngay_het_han) : "";
    updateGiaTriLabel();
    document.getElementById("promo-modal").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("promo-modal").classList.add("hidden");
    editingId = null;
  }

  function updateGiaTriLabel() {
    const loai = document.getElementById("inp-loai").value;
    document.getElementById("lbl-gia-tri").innerHTML =
      loai === "PHAN_TRAM"
        ? 'Giá trị giảm (%) <span class="required">*</span>'
        : 'Số tiền giảm (đ) <span class="required">*</span>';
  }

  window.editPromo = function (id) {
    const km = PromoService.getById(id);
    if (km) openModal(km);
  };

  window.deletePromo = function (id) {
    const km = PromoService.getById(id);
    if (!km) return;
    if (!confirmAction(`Xóa mã "${km.ma_code}"? Hành động này không thể hoàn tác.`)) return;
    try {
      PromoService.delete(id);
      showToast("Đã xóa mã khuyến mãi", "info");
      render();
    } catch (e) { showToast(e.message, "error"); }
  };

  window.togglePromo = function (id) {
    try {
      const km = PromoService.toggleStatus(id);
      showToast(km.trang_thai === "HOAT_DONG" ? "Đã bật mã khuyến mãi" : "Đã tắt mã khuyến mãi");
      render();
    } catch (e) { showToast(e.message, "error"); }
  };

  document.addEventListener("DOMContentLoaded", () => {
    render();

    document.getElementById("btn-add-promo").addEventListener("click", () => openModal());
    document.getElementById("btn-close-modal").addEventListener("click", closeModal);
    document.getElementById("btn-cancel").addEventListener("click", closeModal);
    document.getElementById("inp-loai").addEventListener("change", updateGiaTriLabel);

    document.getElementById("promo-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const toiDaVal = document.getElementById("inp-toi-da").value;
      const data = {
        ma_code: document.getElementById("inp-code").value,
        ten: document.getElementById("inp-ten").value,
        loai: document.getElementById("inp-loai").value,
        gia_tri: document.getElementById("inp-gia-tri").value,
        gia_tri_giam_toi_da: toiDaVal ? toiDaVal : 999999999,
        don_hang_toi_thieu: document.getElementById("inp-toi-thieu").value || 0,
        so_luong: document.getElementById("inp-so-luong").value,
        ngay_het_han: document.getElementById("inp-het-han").value,
      };
      if (!data.ma_code.trim()) { showToast("Vui lòng nhập mã code", "error"); return; }
      if (!data.ten.trim()) { showToast("Vui lòng nhập tên chương trình", "error"); return; }
      if (!data.gia_tri || Number(data.gia_tri) <= 0) { showToast("Giá trị giảm phải lớn hơn 0", "error"); return; }
      if (!data.ngay_het_han) { showToast("Vui lòng chọn ngày hết hạn", "error"); return; }
      try {
        if (editingId) { PromoService.update(editingId, data); showToast("Cập nhật mã khuyến mãi thành công"); }
        else { PromoService.add(data); showToast("Thêm mã khuyến mãi thành công"); }
        closeModal();
        render();
      } catch (err) { showToast(err.message, "error"); }
    });

    document.getElementById("filter-search").addEventListener("input", (e) => { filterKw = e.target.value; render(); });
    document.getElementById("filter-status").addEventListener("change", (e) => { filterStatus = e.target.value; render(); });
    document.getElementById("promo-modal").addEventListener("click", (e) => {
      if (e.target === document.getElementById("promo-modal")) closeModal();
    });
  });
})();


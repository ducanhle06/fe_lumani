/**
 * CATEGORY SERVICE
 */
const CategoryService = {
  getAll() {
    return [...DB.DANH_MUC];
  },

  getById(id) {
    return DB.DANH_MUC.find((d) => d.ma_danh_muc == id);
  },

  add(data) {
    const id = DB.DANH_MUC.length
      ? Math.max(...DB.DANH_MUC.map((d) => d.ma_danh_muc)) + 1
      : 1;
    const newCat = {
      ma_danh_muc: id,
      ten_danh_muc: data.ten_danh_muc.trim(),
      mo_ta: data.mo_ta || "",
    };
    DB.DANH_MUC.push(newCat);
    saveDB();
    return newCat;
  },

  update(id, data) {
    const cat = DB.DANH_MUC.find((d) => d.ma_danh_muc == id);
    if (!cat) throw new Error("Không tìm thấy danh mục");
    cat.ten_danh_muc = data.ten_danh_muc.trim();
    cat.mo_ta = data.mo_ta || "";
    saveDB();
    return cat;
  },

  delete(id) {
    const used = DB.SAN_PHAM.some((sp) => sp.ma_danh_muc == id);
    if (used) throw new Error("Không thể xóa: Danh mục đang có sản phẩm");
    const idx = DB.DANH_MUC.findIndex((d) => d.ma_danh_muc == id);
    if (idx === -1) throw new Error("Không tìm thấy danh mục");
    DB.DANH_MUC.splice(idx, 1);
    saveDB();
  },
};

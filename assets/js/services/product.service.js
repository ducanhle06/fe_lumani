/**
 * PRODUCT SERVICE
 */
const ProductService = {
  _withMinPrice(sp) {
    const variants = DB.PHIEN_BAN_SP.filter(
      (pb) => pb.ma_san_pham === sp.ma_san_pham
    );
    const gia_thap_nhat = variants.length
      ? Math.min(...variants.map((v) => v.gia_ban))
      : 0;
    const dm = DB.DANH_MUC.find((d) => d.ma_danh_muc === sp.ma_danh_muc);
    return {
      ...sp,
      gia_thap_nhat,
      ten_danh_muc: dm ? dm.ten_danh_muc : "—",
      so_phien_ban: variants.length,
    };
  },

  getAll() {
    return DB.SAN_PHAM.map((sp) => this._withMinPrice(sp));
  },

  getById(id) {
    const sp = DB.SAN_PHAM.find((p) => p.ma_san_pham == id);
    if (!sp) return null;
    const variants = DB.PHIEN_BAN_SP.filter((pb) => pb.ma_san_pham == id);
    const dm = DB.DANH_MUC.find((d) => d.ma_danh_muc == sp.ma_danh_muc);
    return {
      ...sp,
      ten_danh_muc: dm ? dm.ten_danh_muc : "—",
      variants,
      gia_thap_nhat: variants.length
        ? Math.min(...variants.map((v) => v.gia_ban))
        : 0,
    };
  },

  getByCategory(categoryId) {
    return DB.SAN_PHAM.filter((sp) => sp.ma_danh_muc == categoryId).map((sp) =>
      this._withMinPrice(sp)
    );
  },

  search(keyword) {
    const kw = keyword.toLowerCase();
    return DB.SAN_PHAM.filter((sp) =>
      sp.ten_san_pham.toLowerCase().includes(kw)
    ).map((sp) => this._withMinPrice(sp));
  },

  add(data) {
    const id = DB.SAN_PHAM.length
      ? Math.max(...DB.SAN_PHAM.map((p) => p.ma_san_pham)) + 1
      : 1;
    const newSp = {
      ma_san_pham: id,
      ten_san_pham: data.ten_san_pham.trim(),
      ma_danh_muc: Number(data.ma_danh_muc),
      mo_ta: data.mo_ta || "",
      hinh_anh: data.hinh_anh || "",
    };
    DB.SAN_PHAM.push(newSp);
    saveDB();
    return newSp;
  },

  update(id, data) {
    const sp = DB.SAN_PHAM.find((p) => p.ma_san_pham == id);
    if (!sp) throw new Error("Không tìm thấy sản phẩm");
    sp.ten_san_pham = data.ten_san_pham.trim();
    sp.ma_danh_muc = Number(data.ma_danh_muc);
    sp.mo_ta = data.mo_ta || "";
    sp.hinh_anh = data.hinh_anh || sp.hinh_anh;
    saveDB();
    return sp;
  },

  delete(id) {
    const hasVariant = DB.PHIEN_BAN_SP.some((pb) => pb.ma_san_pham == id);
    if (hasVariant)
      throw new Error("Không thể xóa: Sản phẩm đang có phiên bản SKU");
    const idx = DB.SAN_PHAM.findIndex((p) => p.ma_san_pham == id);
    if (idx === -1) throw new Error("Không tìm thấy sản phẩm");
    DB.SAN_PHAM.splice(idx, 1);
    saveDB();
  },
};

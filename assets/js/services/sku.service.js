/**
 * SKU SERVICE - Quản lý phiên bản sản phẩm
 */
const SkuService = {
  getByProduct(productId) {
    return DB.PHIEN_BAN_SP.filter((pb) => pb.ma_san_pham == productId);
  },

  getById(id) {
    return DB.PHIEN_BAN_SP.find((pb) => pb.ma_phien_ban == id);
  },

  getAll() {
    return DB.PHIEN_BAN_SP.map((pb) => {
      const sp = DB.SAN_PHAM.find((s) => s.ma_san_pham === pb.ma_san_pham);
      return { ...pb, ten_san_pham: sp ? sp.ten_san_pham : "—" };
    });
  },

  add(data) {
    const exists = DB.PHIEN_BAN_SP.some(
      (pb) => pb.ma_sku === data.ma_sku.trim()
    );
    if (exists) throw new Error("Mã SKU đã tồn tại");
    const id = DB.PHIEN_BAN_SP.length
      ? Math.max(...DB.PHIEN_BAN_SP.map((p) => p.ma_phien_ban)) + 1
      : 101;
    const newSku = {
      ma_phien_ban: id,
      ma_san_pham: Number(data.ma_san_pham),
      ma_sku: data.ma_sku.trim(),
      ten_bien_the: data.ten_bien_the.trim(),
      gia_ban: Number(data.gia_ban),
      ton_kho: Number(data.ton_kho),
    };
    DB.PHIEN_BAN_SP.push(newSku);
    saveDB();
    return newSku;
  },

  update(id, data) {
    const sku = DB.PHIEN_BAN_SP.find((pb) => pb.ma_phien_ban == id);
    if (!sku) throw new Error("Không tìm thấy phiên bản");
    sku.ten_bien_the = data.ten_bien_the.trim();
    sku.gia_ban = Number(data.gia_ban);
    sku.ton_kho = Number(data.ton_kho);
    saveDB();
    return sku;
  },

  delete(id) {
    const inOrder = DB.CHI_TIET_DON.some((ct) => ct.ma_phien_ban == id);
    if (inOrder) throw new Error("Không thể xóa: SKU đã có trong đơn hàng");
    const idx = DB.PHIEN_BAN_SP.findIndex((pb) => pb.ma_phien_ban == id);
    if (idx === -1) throw new Error("Không tìm thấy phiên bản");
    DB.PHIEN_BAN_SP.splice(idx, 1);
    saveDB();
  },

  updateStock(id, delta) {
    const sku = DB.PHIEN_BAN_SP.find((pb) => pb.ma_phien_ban == id);
    if (!sku) throw new Error("Không tìm thấy SKU");
    sku.ton_kho += delta;
    if (sku.ton_kho < 0) sku.ton_kho = 0;
    saveDB();
  },
};

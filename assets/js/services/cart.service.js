/**
 * CART SERVICE
 */
const CartService = {
  _getOrCreateCart(userId) {
    let cart = DB.GIO_HANG.find((g) => g.ma_tai_khoan == userId);
    if (!cart) {
      cart = {
        ma_gio_hang: Date.now(),
        ma_tai_khoan: userId,
        ngay_tao: new Date(),
      };
      DB.GIO_HANG.push(cart);
    }
    return cart;
  },

  getByUser(userId) {
    const cart = DB.GIO_HANG.find((g) => g.ma_tai_khoan == userId);
    if (!cart) return [];
    return DB.CHI_TIET_GIO.filter(
      (ct) => ct.ma_gio_hang == cart.ma_gio_hang
    ).map((ct) => {
      const pb = DB.PHIEN_BAN_SP.find((p) => p.ma_phien_ban == ct.ma_phien_ban);
      const sp = DB.SAN_PHAM.find((s) => s.ma_san_pham == pb.ma_san_pham);
      return {
        ma_ct_gio: ct.ma_ct_gio,
        ma_phien_ban: pb.ma_phien_ban,
        ten_san_pham: sp.ten_san_pham,
        hinh_anh: sp.hinh_anh,
        ma_sku: pb.ma_sku,
        ten_bien_the: pb.ten_bien_the,
        gia_ban: pb.gia_ban,
        so_luong: ct.so_luong,
        ton_kho: pb.ton_kho,
        thanh_tien: pb.gia_ban * ct.so_luong,
      };
    });
  },

  addItem(userId, variantId, quantity = 1) {
    const variant = DB.PHIEN_BAN_SP.find((v) => v.ma_phien_ban == variantId);
    if (!variant) throw new Error("Không tìm thấy sản phẩm");
    if (variant.ton_kho < quantity) throw new Error("Không đủ tồn kho");
    const cart = this._getOrCreateCart(userId);
    const existing = DB.CHI_TIET_GIO.find(
      (ct) => ct.ma_gio_hang == cart.ma_gio_hang && ct.ma_phien_ban == variantId
    );
    if (existing) {
      if (variant.ton_kho < existing.so_luong + quantity)
        throw new Error("Không đủ tồn kho");
      existing.so_luong += quantity;
    } else {
      DB.CHI_TIET_GIO.push({
        ma_ct_gio: Date.now(),
        ma_gio_hang: cart.ma_gio_hang,
        ma_phien_ban: variantId,
        so_luong: quantity,
      });
    }
    saveDB();
  },

  updateQuantity(userId, variantId, quantity) {
    const cart = DB.GIO_HANG.find((g) => g.ma_tai_khoan == userId);
    if (!cart) return;
    const item = DB.CHI_TIET_GIO.find(
      (ct) => ct.ma_gio_hang == cart.ma_gio_hang && ct.ma_phien_ban == variantId
    );
    if (!item) return;
    if (quantity <= 0) {
      this.removeItem(userId, variantId);
    } else {
      const variant = DB.PHIEN_BAN_SP.find((v) => v.ma_phien_ban == variantId);
      if (variant.ton_kho < quantity) throw new Error("Không đủ tồn kho");
      item.so_luong = quantity;
      saveDB();
    }
  },

  removeItem(userId, variantId) {
    const cart = DB.GIO_HANG.find((g) => g.ma_tai_khoan == userId);
    if (!cart) return;
    const idx = DB.CHI_TIET_GIO.findIndex(
      (ct) => ct.ma_gio_hang == cart.ma_gio_hang && ct.ma_phien_ban == variantId
    );
    if (idx !== -1) DB.CHI_TIET_GIO.splice(idx, 1);
    saveDB();
  },

  clearCart(userId) {
    const cart = DB.GIO_HANG.find((g) => g.ma_tai_khoan == userId);
    if (!cart) return;
    const indices = [];
    DB.CHI_TIET_GIO.forEach((ct, i) => {
      if (ct.ma_gio_hang == cart.ma_gio_hang) indices.push(i);
    });
    for (let i = indices.length - 1; i >= 0; i--)
      DB.CHI_TIET_GIO.splice(indices[i], 1);
    saveDB();
  },

  getCount(userId) {
    const cart = DB.GIO_HANG.find((g) => g.ma_tai_khoan == userId);
    if (!cart) return 0;
    return DB.CHI_TIET_GIO.filter(
      (ct) => ct.ma_gio_hang == cart.ma_gio_hang
    ).reduce((sum, ct) => sum + ct.so_luong, 0);
  },

  getTotal(userId) {
    return this.getByUser(userId).reduce(
      (sum, item) => sum + item.thanh_tien,
      0
    );
  },
};

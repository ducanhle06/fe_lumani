/**
 * MOCK DATABASE - Phản ánh đúng schema hệ thống bán hàng
 */
const DB = {
  TAI_KHOAN: [],
  DANH_MUC: [],
  SAN_PHAM: [],
  PHIEN_BAN_SP: [],
  GIO_HANG: [],
  CHI_TIET_GIO: [],
  DON_HANG: [],
  CHI_TIET_DON: [],
  THANH_TOAN: [],
  KHUYEN_MAI: [],
};

const DB_KEY = "lumiere_fashion_db_v1";

/** Lưu toàn bộ DB vào localStorage */
function saveDB() {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(DB));
  } catch (e) {
    console.warn("saveDB error", e);
  }
}

/** Tải DB từ localStorage. Trả về true nếu tải thành công, false nếu chưa có. */
function loadDB() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    Object.keys(DB).forEach((key) => {
      if (Array.isArray(parsed[key])) DB[key] = parsed[key];
    });
    return DB.DANH_MUC.length > 0;
  } catch (e) {
    return false;
  }
}

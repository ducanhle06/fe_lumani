/**
 * STORAGE UTILS - Quản lý localStorage
 */
const Storage = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(key);
  },
  clear() {
    localStorage.clear();
  },

  // Người dùng đang đăng nhập (null nếu chưa login)
  getCurrentUser() {
    const stored = this.get("current_user");
    if (!stored) return null;
    // Sync với DB để lấy dữ liệu mới nhất
    const fresh = DB.TAI_KHOAN.find(
      (u) => u.ma_tai_khoan === stored.ma_tai_khoan
    );
    return fresh || stored;
  },
  setCurrentUser(user) {
    this.set("current_user", user);
  },
  clearCurrentUser() {
    this.remove("current_user");
  },
  isLoggedIn() {
    return !!this.get("current_user");
  },
};

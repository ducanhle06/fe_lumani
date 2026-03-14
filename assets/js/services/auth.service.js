/**
 * AUTH SERVICE - Đăng nhập / Đăng ký / Đăng xuất
 */
const AuthService = {
  login(email, matKhau) {
    const email_trim = email.trim().toLowerCase();
    const user = DB.TAI_KHOAN.find(
      (u) => u.email.toLowerCase() === email_trim && u.mat_khau === matKhau
    );
    if (!user) throw new Error("Email hoặc mật khẩu không đúng");
    Storage.setCurrentUser(user);
    return user;
  },

  register(data) {
    const email_trim = data.email.trim().toLowerCase();
    const exists = DB.TAI_KHOAN.some(
      (u) => u.email.toLowerCase() === email_trim
    );
    if (exists) throw new Error("Email này đã được sử dụng");

    const id =
      DB.TAI_KHOAN.length
        ? Math.max(...DB.TAI_KHOAN.map((u) => u.ma_tai_khoan)) + 1
        : 1;

    const newUser = {
      ma_tai_khoan: id,
      ho_ten: data.ho_ten.trim(),
      email: email_trim,
      mat_khau: data.mat_khau,
      so_dien_thoai: data.so_dien_thoai || "",
      dia_chi: "",
      vai_tro: "USER",
      ngay_tao: new Date(),
    };
    DB.TAI_KHOAN.push(newUser);
    saveDB();
    Storage.setCurrentUser(newUser);
    return newUser;
  },

  logout() {
    Storage.clearCurrentUser();
  },

  updateProfile(userId, data) {
    const user = DB.TAI_KHOAN.find((u) => u.ma_tai_khoan == userId);
    if (!user) throw new Error("Không tìm thấy tài khoản");

    if (data.ho_ten !== undefined) user.ho_ten = data.ho_ten.trim();
    if (data.so_dien_thoai !== undefined) user.so_dien_thoai = data.so_dien_thoai.trim();
    if (data.dia_chi !== undefined) user.dia_chi = data.dia_chi.trim();

    saveDB();
    Storage.setCurrentUser(user);
    return user;
  },

  changePassword(userId, matKhauCu, matKhauMoi) {
    const user = DB.TAI_KHOAN.find((u) => u.ma_tai_khoan == userId);
    if (!user) throw new Error("Không tìm thấy tài khoản");
    if (user.mat_khau !== matKhauCu) throw new Error("Mật khẩu hiện tại không đúng");
    if (matKhauMoi.length < 6) throw new Error("Mật khẩu mới phải có ít nhất 6 ký tự");
    user.mat_khau = matKhauMoi;
    saveDB();
    return true;
  },

  getOrderHistory(userId) {
    return DB.DON_HANG.filter((dh) => dh.ma_tai_khoan == userId)
      .map((dh) => {
        const tt = DB.THANH_TOAN.find((t) => t.ma_don_hang == dh.ma_don_hang);
        const items = DB.CHI_TIET_DON.filter(
          (ct) => ct.ma_don_hang == dh.ma_don_hang
        );
        return { ...dh, thanh_toan: tt || null, so_san_pham: items.length };
      })
      .sort((a, b) => b.ma_don_hang - a.ma_don_hang);
  },
};


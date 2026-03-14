/**
 * VALIDATOR UTILS - Kiểm tra dữ liệu đầu vào
 */
const Validator = {
  required(value, fieldName) {
    if (!value || value.toString().trim() === "") {
      return `${fieldName} không được để trống`;
    }
    return null;
  },

  minLength(value, min, fieldName) {
    if (value && value.length < min) {
      return `${fieldName} phải có ít nhất ${min} ký tự`;
    }
    return null;
  },

  positiveNumber(value, fieldName) {
    if (isNaN(value) || Number(value) <= 0) {
      return `${fieldName} phải là số dương`;
    }
    return null;
  },

  phone(value) {
    const regex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
    if (!regex.test(value)) return "Số điện thoại không hợp lệ";
    return null;
  },

  // Validate form checkout
  checkoutForm(data) {
    const errors = [];
    const checks = [
      this.required(data.ho_ten, "Họ tên"),
      this.required(data.so_dien_thoai, "Số điện thoại"),
      this.phone(data.so_dien_thoai),
      this.required(data.dia_chi, "Địa chỉ"),
    ];
    checks.forEach((e) => {
      if (e) errors.push(e);
    });
    return errors;
  },

  // Validate form sản phẩm admin
  productForm(data) {
    const errors = [];
    const checks = [
      this.required(data.ten_san_pham, "Tên sản phẩm"),
      this.required(data.ma_danh_muc, "Danh mục"),
    ];
    checks.forEach((e) => {
      if (e) errors.push(e);
    });
    return errors;
  },

  email(value) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) return "Email không hợp lệ";
    return null;
  },

  // Validate form SKU
  skuForm(data) {
    const errors = [];
    const checks = [
      this.required(data.ma_sku, "Mã SKU"),
      this.required(data.ten_bien_the, "Tên biến thể"),
      this.positiveNumber(data.gia_ban, "Giá bán"),
      this.positiveNumber(data.ton_kho, "Tồn kho"),
    ];
    checks.forEach((e) => {
      if (e) errors.push(e);
    });
    return errors;
  },

  // Validate form đăng nhập
  loginForm(data) {
    const errors = [];
    const checks = [
      this.required(data.email, "Email"),
      this.email(data.email),
      this.required(data.mat_khau, "Mật khẩu"),
    ];
    checks.forEach((e) => {
      if (e) errors.push(e);
    });
    return errors;
  },

  // Validate form đăng ký
  registerForm(data) {
    const errors = [];
    const checks = [
      this.required(data.ho_ten, "Họ và tên"),
      this.minLength(data.ho_ten, 2, "Họ và tên"),
      this.required(data.email, "Email"),
      this.email(data.email),
      this.required(data.mat_khau, "Mật khẩu"),
      this.minLength(data.mat_khau, 6, "Mật khẩu"),
    ];
    if (data.so_dien_thoai) checks.push(this.phone(data.so_dien_thoai));
    if (
      data.mat_khau_xac_nhan !== undefined &&
      data.mat_khau !== data.mat_khau_xac_nhan
    ) {
      errors.push("Mật khẩu xác nhận không khớp");
    }
    checks.forEach((e) => {
      if (e) errors.push(e);
    });
    return errors;
  },

  // Validate form cập nhật hồ sơ
  profileForm(data) {
    const errors = [];
    const checks = [
      this.required(data.ho_ten, "Họ và tên"),
      this.minLength(data.ho_ten, 2, "Họ và tên"),
    ];
    if (data.so_dien_thoai) checks.push(this.phone(data.so_dien_thoai));
    checks.forEach((e) => {
      if (e) errors.push(e);
    });
    return errors;
  },
};

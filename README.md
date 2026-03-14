# TechShop E-Commerce

Ứng dụng thương mại điện tử frontend-only, xây dựng bằng HTML, CSS và JavaScript thuần. Toàn bộ dữ liệu được lưu trữ trong localStorage của trình duyệt thông qua một mock database.

---

## Yêu cầu

- Trình duyệt hiện đại hỗ trợ ES6+ (Chrome, Firefox, Edge, Safari)
- Không cần cài đặt thêm thư viện hay công cụ build nào
- Không cần kết nối mạng sau lần tải trang đầu tiên

---

## Cách chạy

1. Clone hoặc tải về thư mục dự án.
2. Mở file `index.html` trực tiếp trong trình duyệt, hoặc dùng một local server (ví dụ: extension Live Server trong VS Code).
3. Lần đầu mở trang, dữ liệu mẫu sẽ tự động được tạo trong localStorage.

---

## Cấu trúc thư mục

```
e-commerce/
├── index.html                  Trang chủ (danh sách sản phẩm)
├── product-detail.html         Trang chi tiết sản phẩm
├── cart.html                   Giỏ hàng
├── checkout.html               Thanh toán
├── auth.html                   Đăng nhập / Đăng ký
├── profile.html                Trang hồ sơ cá nhân
├── admin.html                  Dashboard quản trị
├── admin-categories.html       Quản lý danh mục
├── admin-products.html         Quản lý sản phẩm
├── admin-skus.html             Quản lý phiên bản SKU
├── admin-orders.html           Quản lý đơn hàng
├── admin-order-detail.html     Chi tiết đơn hàng (admin)
├── admin-promos.html           Quản lý mã khuyến mãi
│
├── assets/
│   ├── css/
│   │   ├── base.css            Reset, biến CSS, typography
│   │   ├── layout.css          Header, footer, grid layout
│   │   ├── components.css      Button, card, badge, modal, pagination
│   │   ├── admin.css           Layout và component riêng cho trang admin
│   │   ├── auth.css            Form đăng nhập / đăng ký
│   │   ├── home.css            Trang chủ
│   │   ├── product.css         Trang chi tiết sản phẩm
│   │   ├── cart.css            Giỏ hàng
│   │   └── checkout.css        Trang thanh toán
│   │
│   └── js/
│       ├── main.js             Khởi tạo DB, render header người dùng
│       ├── data/
│       │   ├── mock-database.js    Định nghĩa cấu trúc DB và hàm loadDB/saveDB
│       │   └── seed.js             Dữ liệu mẫu ban đầu
│       ├── services/
│       │   ├── auth.service.js     Đăng nhập, đăng ký, đăng xuất, cập nhật hồ sơ
│       │   ├── product.service.js  CRUD sản phẩm
│       │   ├── category.service.js CRUD danh mục
│       │   ├── sku.service.js      CRUD phiên bản SKU
│       │   ├── cart.service.js     Quản lý giỏ hàng
│       │   ├── order.service.js    Tạo và quản lý đơn hàng
│       │   ├── payment.service.js  Xử lý thanh toán
│       │   ├── promo.service.js    Validate và CRUD mã khuyến mãi
│       │   └── admin.service.js    Thống kê dashboard, truy vấn admin
│       ├── pages/
│       │   ├── home.js             Logic trang chủ
│       │   ├── product-detail.js   Logic trang chi tiết sản phẩm
│       │   ├── cart.js             Logic giỏ hàng
│       │   ├── checkout.js         Logic thanh toán và áp dụng mã giảm giá
│       │   ├── auth.js             Logic đăng nhập / đăng ký
│       │   ├── profile.js          Logic hồ sơ cá nhân
│       │   ├── admin-dashboard.js  Thống kê dashboard
│       │   ├── admin-categories.js CRUD danh mục (admin)
│       │   ├── admin-products.js   CRUD sản phẩm (admin)
│       │   ├── admin-skus.js       CRUD SKU (admin)
│       │   ├── admin-orders.js     Quản lý đơn hàng (admin)
│       │   ├── admin-order-detail.js Chi tiết và cập nhật trạng thái đơn hàng
│       │   └── admin-promos.js     CRUD mã khuyến mãi (admin)
│       └── utils/
│           ├── formatter.js        Format tiền tệ, ngày giờ, trạng thái
│           ├── storage.js          Wrapper localStorage cho thông tin người dùng
│           └── validator.js        Hàm kiểm tra dữ liệu đầu vào
```

---

## Tài khoản mặc định

| Vai trò | Email           | Mat khau  |
|---------|-----------------|-----------|
| Admin   | admin@shop.vn   | admin123  |
| User    | user@shop.vn    | user123   |

---

## Mã khuyến mãi mặc định

| Ma code      | Uu dai                          | Dieu kien          |
|--------------|---------------------------------|--------------------|
| TECHSHOP10   | Giam 10% (toi da 300.000d)      | Khong gioi han     |
| GIAM50K      | Giam 50.000d                    | Don tu 500.000d    |
| NEWUSER20    | Giam 20% (toi da 500.000d)      | Khong gioi han     |
| LAPTOP200K   | Giam 200.000d                   | Don tu 10.000.000d |

---

## Schema co so du lieu (localStorage)

Du lieu duoc luu voi khoa `techshop_db_v4` gom cac bang sau:

| Bang          | Mo ta                                  |
|---------------|----------------------------------------|
| TAI_KHOAN     | Tai khoan nguoi dung                   |
| DANH_MUC      | Danh muc san pham                      |
| SAN_PHAM      | San pham                               |
| PHIEN_BAN_SP  | Phien ban / bien the san pham (SKU)    |
| GIO_HANG      | Gio hang cua nguoi dung                |
| CHI_TIET_GIO  | Chi tiet cac san pham trong gio        |
| DON_HANG      | Don hang da dat                        |
| CHI_TIET_DON  | Chi tiet san pham trong don hang       |
| THANH_TOAN    | Thong tin thanh toan cua don hang      |
| KHUYEN_MAI    | Ma khuyen mai                          |

> Khi doi phien ban DB_KEY, toan bo du lieu cu trong localStorage se bi xoa va seed lai tu dau.

---

## Luu y

- Du lieu chi luu trong localStorage cua trinh duyet, khong dong bo giua cac may tinh hay cac tab khac nhau.
- Xoa localStorage cua trinh duyet se xoa toan bo du lieu, ung dung se tu dong tao lai du lieu mau khi tai trang.
- Ung dung khong co backend nen khong co xac thuc bao mat thuc su. Khong su dung cho moi truong san xuat.


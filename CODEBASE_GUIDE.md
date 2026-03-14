# Hướng dẫn đọc code dự án cho người mới

Tài liệu này dành cho người mới mở repo và muốn hiểu nhanh dự án đang được tổ chức như thế nào, nên đọc từ đâu, và cần chú ý gì trước khi sửa code.

---

## 1. Nhìn nhanh trong 1 phút

- Đây là dự án **frontend-only**.
- Công nghệ chính: **HTML + CSS + JavaScript thuần**.
- Không có backend thật, không có bundler, không có framework.
- Dữ liệu được giả lập bằng **`localStorage`** thông qua object toàn cục `DB`.
- Mỗi trang HTML tự load các file JS qua thẻ `<script>` theo **đúng thứ tự phụ thuộc**.

Nói ngắn gọn: đây là một web e-commerce chạy hoàn toàn ở trình duyệt, với dữ liệu mẫu được seed sẵn.

---

## 2. Bắt đầu đọc từ đâu?

Thứ tự đọc đề xuất cho người mới:

1. `index.html`
2. `assets/js/main.js`
3. `assets/js/data/mock-database.js`
4. `assets/js/data/seed.js`
5. `assets/js/utils/storage.js`
6. `assets/js/services/*.js`
7. `assets/js/pages/*.js`
8. `assets/css/base.css` rồi tới các file CSS còn lại

Nếu bạn đọc theo thứ tự này, bạn sẽ hiểu:
- app khởi tạo dữ liệu ra sao
- session user được giữ như thế nào
- business logic nằm ở service nào
- logic từng trang nằm ở file page nào

---

## 3. Cấu trúc repo và ý nghĩa từng nhóm file

### HTML ở thư mục gốc

Mỗi file HTML tương ứng một màn hình:

- `index.html`: trang chủ / danh sách sản phẩm
- `product-detail.html`: chi tiết sản phẩm
- `cart.html`: giỏ hàng
- `checkout.html`: thanh toán
- `auth.html`: đăng nhập / đăng ký
- `profile.html`: hồ sơ người dùng
- `admin*.html`: các trang quản trị

Điểm quan trọng: mỗi HTML là một **entry point độc lập**.

### `assets/js/data/`

- `mock-database.js`: khai báo object `DB`, `DB_KEY`, `loadDB()`, `saveDB()`
- `seed.js`: đổ dữ liệu mẫu ban đầu vào `DB`

Hiện DB đang lưu với key:
- `lumiere_fashion_db_v1`

### `assets/js/utils/`

- `storage.js`: wrapper cho `localStorage`, đặc biệt là session `current_user`
- `formatter.js`: format tiền, ngày, trạng thái
- `validator.js`: validate dữ liệu form

### `assets/js/services/`

Đây là nơi chứa **logic nghiệp vụ dùng chung**.

Ví dụ:
- `auth.service.js`: login / register / logout
- `product.service.js`: lấy, tìm, lọc sản phẩm
- `cart.service.js`: thêm/xóa/cập nhật giỏ hàng
- `order.service.js`: tạo đơn, quản lý đơn
- `promo.service.js`: kiểm tra và áp dụng mã giảm giá
- `admin.service.js`: thống kê và dữ liệu dashboard admin

### `assets/js/pages/`

Đây là nơi chứa **logic riêng của từng màn hình**.

Ví dụ:
- `home.js`: render product grid, sort, search, quick add to cart
- `product-detail.js`: chọn biến thể, thêm giỏ, mua ngay
- `cart.js`: render giỏ hàng, cập nhật số lượng, checkout
- `checkout.js`: tổng tiền, khuyến mãi, tạo đơn
- `profile.js`: hồ sơ và lịch sử đơn

Quy tắc đơn giản:
- **service** = logic dùng lại được
- **page** = logic gắn với DOM của một trang cụ thể

---

## 4. App khởi động như thế nào?

Ở các trang HTML, script thường được load theo thứ tự:

1. data
2. utils
3. services
4. `main.js`
5. file page của trang hiện tại

Ví dụ ở `index.html`, thứ tự này rất quan trọng vì dự án dùng biến/hàm toàn cục.

Nếu đổi sai thứ tự `<script>`, code có thể lỗi kiểu:
- hàm chưa tồn tại
- service chưa được định nghĩa
- `DB` chưa được load

---

## 5. Luồng dữ liệu cốt lõi

### Dữ liệu nền

- `loadDB()` đọc dữ liệu từ `localStorage`
- nếu chưa có dữ liệu thì `seedData()` tạo dữ liệu mẫu
- mọi thay đổi sau đó gọi `saveDB()` để ghi lại

### Session người dùng

- user hiện tại được lưu ở key `current_user`
- lấy bằng `Storage.getCurrentUser()`
- hàm này có bước sync lại với `DB.TAI_KHOAN`

Ý nghĩa: khi cần biết user hiện tại, **đừng tự đọc localStorage thủ công**, hãy ưu tiên dùng `Storage`.

### Giỏ hàng / đơn hàng

- giỏ hàng gắn theo `ma_tai_khoan`
- `CartService` thao tác trên `GIO_HANG` và `CHI_TIET_GIO`
- khi đặt hàng, `OrderService` tạo dữ liệu vào `DON_HANG`, `CHI_TIET_DON`, `THANH_TOAN`

---

## 6. Cách đọc một tính năng mới

Ví dụ muốn hiểu tính năng “thêm vào giỏ”, hãy đi theo đường này:

1. tìm nút trong HTML
2. xem file `assets/js/pages/...` của trang đó bind event ở đâu
3. xem event đó gọi service nào
4. mở service tương ứng để xem dữ liệu bị đổi ở bảng nào
5. quay lại kiểm tra UI được render lại như thế nào

Flow này áp dụng tốt cho hầu hết tính năng trong repo.

---

## 7. CSS được chia như thế nào?

- `base.css`: reset, token màu, font, biến gốc
- `layout.css`: header, footer, nav, layout chung
- `components.css`: button, card, form, badge, table...
- các file như `home.css`, `auth.css`, `admin.css`...: style riêng từng khu vực

Nếu chưa biết sửa CSS ở đâu:
- sửa token / màu / font chung -> `base.css`
- sửa header/footer/nav -> `layout.css`
- sửa button/card/form -> `components.css`
- sửa riêng một màn hình -> file CSS của màn hình đó

---

## 8. Những quy ước quan trọng của codebase

- Tên field dữ liệu dùng nhiều tiếng Việt không dấu kiểu `ma_tai_khoan`, `ten_san_pham`
- Business domain hiện tại là **fashion / clothing**, nhưng một số tài liệu hoặc tên cũ có thể vẫn còn dấu vết từ giai đoạn trước
- Code chạy theo kiểu global script, nên phạm vi ảnh hưởng giữa các file khá lớn
- Sửa logic auth/cart/checkout cần kiểm tra cả user flow lẫn admin flow liên quan

---

## 9. Các bẫy người mới hay gặp

### 1. Tưởng đây là app module hóa theo bundler
Không phải. Đây là JS thuần, dùng biến/hàm toàn cục.

### 2. Sửa service nhưng quên render lại UI
Phần dữ liệu có thể đúng nhưng giao diện chưa cập nhật nếu quên gọi lại render/update badge.

### 3. Dùng thẳng `user.ma_tai_khoan` khi chưa check login
Luôn nghĩ tới trường hợp `Storage.getCurrentUser()` trả về `null`.

### 4. Quên dữ liệu đang nằm trong localStorage
Có lúc bạn sửa seed nhưng không thấy đổi gì vì trình duyệt vẫn đang dùng DB cũ.

---

## 10. Khi debug, nên kiểm tra gì trước?

Checklist ngắn:

1. Mở DevTools Console xem lỗi JS
2. Kiểm tra `localStorage` có `lumiere_fashion_db_v1` và `current_user` không
3. Kiểm tra file HTML đó đang load script nào
4. Kiểm tra event có bind trong file page đúng không
5. Kiểm tra service có gọi `saveDB()` không
6. Kiểm tra UI có gọi lại `render()` / `updateCartBadge()` không

---

## 11. Cách chạy và verify nhanh

- Mở trực tiếp `index.html`, hoặc dùng local server
- Smoke test hiện có ở:
  - `scripts/smoke-test.ps1`

Khi sửa chức năng, nên test ít nhất:
- trang chủ
- chi tiết sản phẩm
- giỏ hàng
- thanh toán
- đăng nhập / đăng ký
- một trang admin liên quan

---

## 12. Nếu chỉ có 15 phút để onboard

Hãy đọc đúng 5 file này trước:

1. `index.html`
2. `assets/js/main.js`
3. `assets/js/data/mock-database.js`
4. `assets/js/services/cart.service.js`
5. `assets/js/pages/home.js`

Chỉ 5 file đó là đủ để nắm được phần lớn “cách app này hoạt động”.

---

## 13. Kết luận

Muốn đọc codebase này nhanh, hãy nhớ 3 ý:

- **HTML là entry point**
- **services giữ logic nghiệp vụ**
- **pages nối service với giao diện**

Nếu bám đúng 3 lớp đó, bạn sẽ đọc dự án này dễ hơn rất nhiều.
# Danh sach chuc nang va Activity Diagram

## 1. Danh sach chuc nang

### 1.1 Chuc nang danh cho nguoi dung (User)

**Xac thuc tai khoan**

- Dang ky tai khoan moi bang email, ho ten, so dien thoai va mat khau
- Dang nhap bang email va mat khau
- Dang xuat khoi tai khoan
- Khi chua dang nhap, truy cap gio hang hoac thanh toan se duoc chuyen tu dong ve trang dang nhap

**Trang chu va duyet san pham**

- Xem danh sach san pham tren trang chu
- Loc san pham theo danh muc
- Tim kiem san pham theo tu khoa
- Xem gia thap nhat cua tung san pham (tinh tu cac bien the SKU)

**Chi tiet san pham**

- Xem thong tin day du san pham: ten, mo ta, hinh anh
- Chon bien the / phien ban san pham (SKU) truoc khi them vao gio
- Xem gia ban va tinh trang ton kho cua tung bien the
- Them san pham vao gio hang voi so luong mong muon

**Gio hang**

- Xem danh sach san pham da them vao gio
- Thay doi so luong san pham (kiem tra ton kho truoc khi cap nhat)
- Xoa tung san pham khoi gio
- Xem tong tien tam tinh
- Chuyen den trang thanh toan

**Thanh toan**

- Thong tin giao hang (ho ten, so dien thoai, dia chi) tu dong dien tu ho so ca nhan
- Chinh sua thong tin giao hang truoc khi xac nhan
- Them ghi chu cho don hang
- Nhap ma khuyen mai va xem so tien duoc giam ngay lap tuc
- Chon phuong thuc thanh toan: Tien mat khi nhan hang (COD) hoac Chuyen khoan ngan hang
- Xem tong tien cuoi (tam tinh + phi van chuyen - giam gia)
- Dat hang va nhan ma don hang sau khi thanh toan thanh cong
- Gio hang tu dong duoc xoa sau khi dat hang thanh cong

**Ho so ca nhan**

- Xem thong tin tai khoan (ten, email, so dien thoai, dia chi, vai tro)
- Cap nhat ho ten, so dien thoai va dia chi
- Doi mat khau (yeu cau nhap mat khau cu de xac nhan)
- Xem lich su dat hang: danh sach don hang, trang thai, tong tien, so san pham

---

### 1.2 Chuc nang danh cho quan tri vien (Admin)

**Dashboard tong quan**

- Xem so luong san pham, danh muc, don hang, doanh thu
- Xem thong ke don hang theo trang thai: cho xu ly, dang giao, hoan thanh, da huy
- Canh bao phien ban san pham sap het hang (ton kho <= 5)
- Xem danh sach 5 don hang gan nhat
- Xem danh sach san pham co ton kho thap

**Quan ly danh muc**

- Xem danh sach danh muc va so san pham trong moi danh muc
- Tim kiem danh muc theo ten
- Them danh muc moi (ten, mo ta)
- Chinh sua thong tin danh muc
- Xoa danh muc (khong cho xoa neu con san pham ben trong)

**Quan ly san pham**

- Xem danh sach san pham kem danh muc, so bien the, gia thap nhat
- Loc san pham theo danh muc
- Tim kiem san pham theo ten
- Them san pham moi (ten, danh muc, mo ta, hinh anh)
- Chinh sua thong tin san pham
- Xoa san pham (khong cho xoa neu con bien the SKU)
- Chuyen nhanh sang trang quan ly SKU cua san pham do

**Quan ly phien ban SKU**

- Xem tat ca phien ban san pham hoac loc theo san pham cu the
- Xem ma SKU, ten bien the, gia ban, ton kho, san pham tuong ung
- Tim kiem theo ma SKU hoac ten bien the
- Them phien ban moi (san pham, ma SKU, ten bien the, gia ban, ton kho)
- Chinh sua gia ban va ton kho
- Xoa phien ban (khong cho xoa neu da xuat hien trong don hang)

**Quan ly don hang**

- Xem danh sach tat ca don hang voi trang thai, khach hang, ngay dat, tong tien
- Loc don hang theo trang thai
- Tim kiem don hang theo ma don hoac ten khach
- Chuyen trang thai don hang:
  - Cho xu ly → Dang giao
  - Dang giao → Hoan thanh (dong thoi danh dau thanh toan la Da thanh toan)
  - Cho xu ly → Da huy
- Xem chi tiet don hang: thong tin khach, danh sach san pham, thong tin thanh toan, ma khuyen mai da dung

**Quan ly ma khuyen mai**

- Xem danh sach tat ca ma khuyen mai: ma code, ten, loai giam, gia tri, so luong, luot da dung, ngay het han, trang thai
- Loc theo trang thai (hoat dong / ngung)
- Tim kiem theo ma code hoac ten chuong trinh
- Them ma khuyen mai moi voi cac truong: ma code, loai (% hoac co dinh), gia tri giam, giam toi da, don hang toi thieu, so luong, ngay het han
- Chinh sua ma khuyen mai da tao
- Bat / Tat trang thai ma khuyen mai
- Xoa ma khuyen mai

---

## 2. Activity Diagram

### 2.1 Activity: Dang ky va Dang nhap

```
[Nguoi dung truy cap auth.html]
        |
        v
[Chon tab Dang ky hoac Dang nhap]
        |
   -----+-----
   |         |
   v         v
[Dang ky]  [Dang nhap]
   |              |
   v              v
[Nhap thong tin] [Nhap email + mat khau]
   |              |
   v              v
[Kiem tra email  [Tim tai khoan]
 trung lap]           |
   |              [Dung / Sai?]
[Hop le?]         |         |
   |    |       [Dung]    [Sai → Bao loi]
   |  [Sai →    |
   |  Bao loi]  |
   v            v
[Tao tai khoan] [Luu session vao localStorage]
        |
        v
[Chuyen den trang truoc hoac trang chu]
```

---

### 2.2 Activity: Mua hang (Nguoi dung)

```
[Duyet san pham tren trang chu]
        |
        v
[Chon san pham → Xem chi tiet]
        |
        v
[Chon bien the (SKU) + so luong]
        |
        v
[Da dang nhap?]
   |         |
  [Co]     [Chua → Chuyen auth.html]
   |
   v
[Them vao gio hang]
   |
   v
[Vao trang gio hang]
        |
        v
[Xem / chinh sua so luong / xoa san pham]
        |
        v
[Nhan "Tien hanh thanh toan"]
        |
        v
[Trang thanh toan]
   - Thong tin giao hang (tu dong dien tu profile)
   - Phuong thuc thanh toan
   - Nhap ma khuyen mai (tuy chon)
        |
   [Co ma khuyen mai?]
   |              |
  [Co]          [Khong]
   |              |
[Kiem tra       [Giu nguyen
 hop le]         tong tien]
   |
[Ap dung giam gia → Hien thi tong moi]
        |
        v
[Xac nhan dat hang]
        |
        v
[He thong tao don hang, tru ton kho, tang luot dung ma]
        |
        v
[Hien thi ma don hang → Xoa gio hang]
```

---

### 2.3 Activity: Quan ly don hang (Admin)

```
[Admin vao admin-orders.html]
        |
        v
[Xem danh sach don hang]
   - Loc theo trang thai
   - Tim kiem theo ma don / ten khach
        |
        v
[Chon don hang]
   |           |
[Xem chi tiet] [Cap nhat trang thai]
   |                    |
   v              [Cho xu ly]
[admin-order-detail]    |
   - Thong tin khach    +---> [Giao hang] → DANG_GIAO
   - Danh sach san pham |
   - Thong tin TT       +---> [Huy] → DA_HUY
                         |
                   [Dang giao]
                         |
                         +---> [Hoan thanh] → HOAN_THANH
                                   |
                               [Tu dong cap nhat
                                trang thai thanh toan
                                → Da thanh toan]
```

---

### 2.4 Activity: Quan ly ma khuyen mai (Admin)

```
[Admin vao admin-promos.html]
        |
        v
[Xem danh sach ma khuyen mai]
   - Loc theo trang thai
   - Tim kiem theo ma / ten
        |
        v
   -----+----+----+----+
   |         |         |         |
[Them]   [Sua]    [Bat/Tat]  [Xoa]
   |         |         |         |
[Mo modal]  [Mo modal  [Doi    [Confirm →
[Nhap:       voi du    trang   Xoa khoi DB]
 ma code,    lieu cu]  thai]
 loai, gia tri,   |
 so luong,   [Luu cap
 het han]    nhat]
   |
[Kiem tra trung ma code]
   |
[Luu vao DB → Hien thi trong bang]
```

---

### 2.5 Activity: Cap nhat ho so (Nguoi dung)

```
[Nguoi dung vao profile.html]
        |
   [Da dang nhap?]
   |           |
  [Co]       [Chua → auth.html]
   |
   v
[Xem thong tin hien tai]
        |
   -----+-----+-----
   |           |         |
[Thong tin]  [Mat khau]  [Lich su don hang]
   |           |              |
[Sua ho ten,  [Nhap mat khau  [Xem danh sach
 SDT,          cu + moi]       don hang]
 dia chi]      |
   |          [Kiem tra mat khau cu]
[Luu →         |           |
 Cap nhat     [Dung]     [Sai → Bao loi]
 DB +          |
 session]     [Cap nhat mat khau]
```

# 💰 Mô hình Chia sẻ Doanh thu & Quy trình Đối soát Thanh toán

**Phiên bản:** 2.0  
**Cập nhật:** 06/08/2026  
**Áp dụng:** Tất cả chương trình CPA  

---

## 📋 Mục lục

1. [Tỷ lệ Chia sẻ Doanh thu](#1-tỷ-lệ-chia-sẻ-doanh-thu)
2. [Ví dụ Tính toán Cụ thể](#2-ví-dụ-tính-toán-cụ-thể)
3. [Bảng Phân bổ theo Chương trình](#3-bảng-phân-bổ-theo-chương-trình)
4. [Dòng tiền — Từ NQC đến CTV](#4-dòng-tiền--từ-nhà-quảng-cáo-đến-ctv)
5. [Quy trình Đối soát Thanh toán](#5-quy-trình-đối-soát-thanh-toán)
6. [Bảng Trạng thái Giao dịch & Hoa hồng](#6-bảng-trạng-thái-giao-dịch--hoa-hồng)
7. [Cơ chế Bảo vệ Hai bên](#7-cơ-chế-bảo-vệ-hai-bên)
8. [Chu kỳ Thanh toán & Điều kiện](#8-chu-kỳ-thanh-toán--điều-kiện)

---

## 1. Tỷ lệ Chia sẻ Doanh thu

Toàn bộ phí CPA (Cost Per Action) mà nhà quảng cáo trả cho mỗi đơn hàng thành công được phân chia theo tỷ lệ **30 / 70**:

| Bên | Tỷ lệ | Mô tả |
|-----|--------|-------|
| **NextAgent** (Nền tảng) | **30%** | Phí vận hành, hạ tầng kỹ thuật, hỗ trợ đối tác, marketing tổng, R&D sản phẩm |
| **Cộng tác viên** (Affiliate) | **70%** | Hoa hồng trực tiếp cho mỗi đơn thành công. Thanh toán theo chu kỳ NET-15 |

```
┌──────────────────────────────────────────────────────────────┐
│ ████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│   30% NextAgent              70% Cộng tác viên               │
└──────────────────────────────────────────────────────────────┘
```

> **Nguyên tắc:** Cộng tác viên nhận phần lớn (70%) để khuyến khích tăng trưởng kênh phân phối. NextAgent giữ 30% để duy trì và phát triển nền tảng.

---

## 2. Ví dụ Tính toán Cụ thể

### Hình thức 1: Hoa hồng Cố định (FIXED)

Nhà quảng cáo trả một khoản cố định cho mỗi đơn hàng thành công.

**Ví dụ: Chương trình TPBank — Mở thẻ tín dụng**

| Mục | Giá trị |
|-----|---------|
| Phí CPA từ nhà quảng cáo | 6.000.000₫ |
| **Cộng tác viên nhận (70%)** | **4.200.000₫** |
| NextAgent giữ lại (30%) | 1.800.000₫ |

### Hình thức 2: Hoa hồng theo Phần trăm (PERCENTAGE)

Hoa hồng tính theo % giá trị giao dịch hoặc khoản vay của khách hàng.

**Ví dụ: Chương trình Techcombank — Vay tín chấp**

| Mục | Giá trị |
|-----|---------|
| Giá trị khoản vay khách hàng | 200.000.000₫ |
| Tổng phí CPA (3% giá trị) | 6.000.000₫ |
| **Cộng tác viên nhận (70%)** | **4.200.000₫** |
| NextAgent giữ lại (30%) | 1.800.000₫ |

---

## 3. Bảng Phân bổ theo Chương trình

Bảng dưới đây áp dụng tỷ lệ 30/70 lên các chương trình CPA đang hoạt động:

| Chương trình | Loại | CPA gốc | CTV nhận (70%) | NextAgent (30%) |
|-------------|------|---------|----------------|-----------------|
| **TPBank** — Mở thẻ | FIXED | 6.000.000₫ | **4.200.000₫** | 1.800.000₫ |
| **VPBank** — Thẻ tín dụng | FIXED | 4.000.000₫ | **2.800.000₫** | 1.200.000₫ |
| **Techcombank** — Vay tín chấp | 3% | 3% giá trị | **2,1% giá trị** | 0,9% giá trị |
| **MB Bank** — Tài khoản | FIXED | 500.000₫ | **350.000₫** | 150.000₫ |
| **FE Credit** — Vay tiêu dùng | 2,5% | 2,5% giá trị | **1,75% giá trị** | 0,75% giá trị |
| **Home Credit** — Vay trả góp | FIXED | 1.200.000₫ | **840.000₫** | 360.000₫ |
| **MoMo** — Đăng ký ví | FIXED | 150.000₫ | **105.000₫** | 45.000₫ |
| **VNPAY** — Thanh toán QR | 1,5% | 1,5% giá trị | **1,05% giá trị** | 0,45% giá trị |

> **Lưu ý:** Tỷ lệ CPA gốc có thể thay đổi theo từng chiến dịch và thời điểm. Tỷ lệ phân chia 30/70 luôn được giữ nguyên — CTV luôn nhận 70% trên mọi mức CPA.

---

## 4. Dòng tiền — Từ Nhà quảng cáo đến CTV

```
Khách hàng hoàn tất hành động
(Mở thẻ, đăng ký vay, kích hoạt tài khoản…)
        ↓
Nhà quảng cáo xác nhận đơn hợp lệ
(Hệ thống tracking ghi nhận conversion, 7–30 ngày)
        ↓
Phí CPA được ghi nhận
(NQC thanh toán vào tài khoản NextAgent, trạng thái Hold 30 ngày)
        ↓
Hệ thống tự động tính hoa hồng
(Phí CPA × 70% = hoa hồng CTV | 30% = NextAgent)
        ↓
Thanh toán cho CTV
(Sau kỳ hold, duyệt và thanh toán NET-15 qua chuyển khoản ngân hàng)
```

---

## 5. Quy trình Đối soát Thanh toán

Đối soát thanh toán là quy trình xác minh, đối chiếu dữ liệu giao dịch giữa NextAgent, nhà quảng cáo, và cộng tác viên trước khi thực hiện chi trả hoa hồng. Quy trình gồm **5 giai đoạn**:

### Giai đoạn 1 — Ghi nhận giao dịch (Ngày T+0)

Khi khách hàng hoàn tất hành động (mở thẻ, đăng ký vay…), hệ thống tự động:

- Tạo bản ghi **Transaction** với trạng thái `PENDING`
- Tạo bản ghi **Commission** (hoa hồng) ở trạng thái `PENDING`, tính theo 70% của phí CPA

**Dữ liệu ghi nhận:** Mã giao dịch, mã CTV, tên khách hàng, giá trị đơn, tỷ lệ hoa hồng, số tiền hoa hồng, ngày tạo.

### Giai đoạn 2 — Xác nhận từ Nhà quảng cáo (T+7 → T+30)

Nhà quảng cáo xác nhận đơn hàng hợp lệ (không gian lận, không hoàn tiền, khách hàng thực):

- Giao dịch chuyển sang trạng thái `COMPLETED` nếu hợp lệ, hoặc `REJECTED` nếu không đạt

**Đối soát cụ thể:**
- ✅ So khớp mã đơn hàng giữa hệ thống NextAgent và hệ thống nhà quảng cáo
- ✅ Kiểm tra trùng lặp (cùng khách hàng, cùng sản phẩm)
- ✅ Xác minh thông tin khách hàng (SĐT, CMND/CCCD, email)
- ✅ Kiểm tra gian lận: IP trùng, cookie stuffing, lead giả

### Giai đoạn 3 — Hold & Kiểm tra nội bộ (T+30 → T+60)

Sau khi nhà quảng cáo xác nhận, hoa hồng được giữ thêm 30 ngày (**Commission Hold**) để đảm bảo khách hàng không hoàn tiền hoặc hủy dịch vụ.

**Các bước kiểm tra nội bộ:**
- ✅ Đối chiếu tổng phí CPA nhận được từ NQC với tổng hoa hồng cần chi
- ✅ Xác minh tỷ lệ phân chia 30/70 trên từng giao dịch
- ✅ Kiểm tra trạng thái khách hàng — còn duy trì dịch vụ hay đã hủy
- ✅ Xử lý các trường hợp tranh chấp hoặc khiếu nại

### Giai đoạn 4 — Duyệt & Tạo đợt chi trả (Ngày thanh toán)

Admin duyệt các hoa hồng đủ điều kiện (qua kỳ hold, đơn vẫn hợp lệ). Hệ thống tạo **Payout** (đợt chi trả) gộp nhiều hoa hồng cho mỗi CTV:

**Quy trình duyệt:**
1. Commission chuyển trạng thái: `PENDING` → **`APPROVED`**
2. Admin chọn các commission đã APPROVED để gộp vào Payout
3. Kiểm tra ngưỡng thanh toán tối thiểu (mặc định: 1.000.000₫)
4. Tạo Payout → trạng thái **`PROCESSING`**
5. Xuất file đối soát (CSV/Excel) bao gồm: Mã CTV, Tên, Ngân hàng, STK, Tổng tiền

### Giai đoạn 5 — Chi trả & Xác nhận (NET-15)

Kế toán thực hiện chuyển khoản ngân hàng theo file đối soát:

1. Payout chuyển trạng thái: `PROCESSING` → **`COMPLETED`**
2. Commission chuyển trạng thái: `APPROVED` → **`PAID`**
3. Hệ thống gửi email thông báo thanh toán cho CTV
4. CTV kiểm tra trên Dashboard → mục *Payouts*
5. Lưu trữ bằng chứng thanh toán (UNC chuyển khoản, biên lai)

---

## 6. Bảng Trạng thái Giao dịch & Hoa hồng

| Trạng thái | Áp dụng cho | Ý nghĩa | Hành động tiếp |
|------------|-------------|---------|----------------|
| **PENDING** | Transaction, Commission | Đang chờ nhà quảng cáo xác nhận | Đợi xác nhận hoặc từ chối |
| **COMPLETED** | Transaction | NQC xác nhận đơn hợp lệ | Bắt đầu kỳ hold 30 ngày |
| **APPROVED** | Commission | Qua kỳ hold, Admin đã duyệt | Gộp vào đợt chi trả (Payout) |
| **PROCESSING** | Payout | Đang chuyển khoản cho CTV | Kế toán chuyển tiền, cập nhật UNC |
| **PAID** | Commission | Đã thanh toán thành công | Hoàn tất — CTV nhận tiền |
| **COMPLETED** | Payout | Đợt chi trả hoàn tất | Lưu trữ bằng chứng |
| **REFUNDED** | Transaction | Khách hàng hoàn tiền / hủy | Clawback hoa hồng CTV |
| **CLAWBACK** | Commission | Thu hồi hoa hồng do hoàn tiền | Trừ vào kỳ thanh toán tiếp |

---

## 7. Cơ chế Bảo vệ Hai bên

### Bảo vệ NextAgent (Nền tảng)

- ✅ **Hold 30 ngày** chống hoàn tiền/gian lận
- ✅ **Cơ chế Clawback** — thu hồi hoa hồng khi đơn bị hủy
- ✅ **Ngưỡng thanh toán tối thiểu** 1.000.000₫
- ✅ **Kiểm tra gian lận** tự động (IP, cookie, trùng lead)
- ✅ **Audit log** toàn bộ thao tác duyệt/chi trả

### Bảo vệ Cộng tác viên (Affiliate)

- ✅ **Cookie 30 ngày** — bảo vệ quyền lợi CTV
- ✅ **Thanh toán NET-15** — nhận tiền trong 15 ngày sau kỳ
- ✅ **Dashboard real-time** — theo dõi hoa hồng minh bạch
- ✅ **Email thông báo** khi có thanh toán mới
- ✅ **Hóa đơn/Invoice** tự động cho mỗi đợt chi trả

### Chính sách Clawback

> ⚠️ Nếu khách hàng hoàn tiền hoặc hủy dịch vụ trong vòng 30 ngày kể từ ngày đơn được xác nhận, hoa hồng tương ứng sẽ bị thu hồi (Clawback) và trừ vào kỳ thanh toán tiếp theo. CTV sẽ nhận được thông báo qua email kèm lý do cụ thể.

---

## 8. Chu kỳ Thanh toán & Điều kiện

| Điều kiện | Giá trị | Ghi chú |
|-----------|---------|---------|
| **Tần suất thanh toán** | Hàng tháng | Vào ngày 15 hoặc ngày làm việc kế tiếp |
| **Kỳ hạn thanh toán** | NET-15 | 15 ngày kể từ ngày chốt kỳ |
| **Ngưỡng tối thiểu** | 1.000.000₫ | Hoa hồng dưới ngưỡng được cộng dồn sang kỳ sau |
| **Kỳ hold hoa hồng** | 30 ngày | Tính từ ngày NQC xác nhận đơn hợp lệ |
| **Phương thức thanh toán** | Chuyển khoản NH | CTV cung cấp thông tin tài khoản trên Dashboard |
| **Đồng tiền** | VNĐ | Tất cả giao dịch quy đổi về VNĐ |

### Ví dụ chu kỳ thanh toán

> Các đơn hàng hợp lệ từ ngày 01/07 đến 31/07, sau 30 ngày hold, được chốt sổ vào ngày 01/09. Thanh toán thực hiện trước ngày 15/09 (NET-15). CTV nhận tiền vào tài khoản ngân hàng đã đăng ký.

---

**Tài liệu Nội bộ** — NextAgent v2.0 | Cập nhật lần cuối: 06/08/2026

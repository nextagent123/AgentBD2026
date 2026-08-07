# ⚡ Kiến trúc Hệ thống NextAgent — Sơ đồ Tổng quan & Luồng Dữ liệu

**Phiên bản:** 1.1.0  
**Cập nhật:** 06/08/2026  
**Tech Stack:** Next.js 16 · React 19 · PostgreSQL 16 · Prisma ORM · JWT · Resend · Docker

---

## 📋 Mục lục

1. [Tổng quan Kiến trúc](#1-tổng-quan-kiến-trúc)
2. [Công nghệ Sử dụng](#2-công-nghệ-sử-dụng)
3. [Luồng Referral Tracking](#3-luồng-referral-tracking)
4. [Luồng Conversion → Commission → Payout](#4-luồng-conversion--commission--payout)
5. [Luồng Xác thực & Phân quyền](#5-luồng-xác-thực--phân-quyền)
6. [Vai trò Người dùng & Quyền Truy cập](#6-vai-trò-người-dùng--quyền-truy-cập)
7. [Hệ thống Webhook hai chiều](#7-hệ-thống-webhook-hai-chiều)
8. [Database Models](#8-database-models--28-bảng)

---

## 1. Tổng quan Kiến trúc

NextAgent sử dụng kiến trúc **monolith phân tầng (layered monolith)** trên nền Next.js. Mọi request đều đi qua Middleware xác thực JWT trước khi đến API Routes, sau đó Service Layer xử lý logic nghiệp vụ và giao tiếp với PostgreSQL qua Prisma ORM.

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                              │
├──────────────┬──────────────┬──────────────┬───────────────────┤
│ Admin        │ Affiliate    │ Website NQC  │ Khách hàng        │
│ Dashboard    │ Portal       │ (JS snippet) │ /r/[code]         │
│ 15 trang     │ 7 trang      │              │                   │
├──────────────┴──────────────┴──────────────┴───────────────────┤
│               MIDDLEWARE LAYER (Next.js Edge)                    │
│  JWT Verify (jose) → Role Check → RBAC Guard → Rate Limit      │
├──────────────┬──────────────┬──────────────┬───────────────────┤
│              │              │              │                   │
│ ADMIN API    │ AFFILIATE API│ AUTH API     │ TRACK / WEBHOOK   │
│ 34 routes    │ 7 routes     │ 6 routes     │ API               │
│              │              │              │ 4 routes          │
├──────────────┴──────────────┴──────────────┴───────────────────┤
│                       SERVICE LAYER                              │
│  Auth · Email · Fraud Detection · Webhook · Notification · Log  │
├─────────────────────────────────────────────────────────────────┤
│                       DATA LAYER                                 │
│  Prisma ORM v6.16 → PostgreSQL 16 (28 models)                  │
└─────────────────────────────────────────────────────────────────┘
        ↕                                    ↕
   Docker Compose                      Vercel Deploy
   (app + db)                          (production)
```

### Giải thích các tầng

| Tầng | Chức năng | Công nghệ |
|------|-----------|-----------|
| **Client** | Giao diện người dùng cho Admin, Affiliate, và tracking endpoint | React 19, Next.js App Router, Tailwind CSS, shadcn/ui |
| **Middleware** | Xác thực JWT, kiểm tra role (RBAC), rate limiting, CORS | Next.js Middleware, jose, cookie-based auth |
| **API** | 51 REST API routes xử lý nghiệp vụ | Next.js API Routes (Route Handlers) |
| **Service** | Logic nghiệp vụ: email, fraud detection, webhook, audit | TypeScript modules trong `/src/lib/` |
| **Data** | Truy vấn và quản lý dữ liệu | Prisma ORM → PostgreSQL 16 |

---

## 2. Công nghệ Sử dụng

| Công nghệ | Vai trò | Phiên bản |
|-----------|---------|-----------|
| **Next.js** | Framework fullstack — SSR, API Routes, Middleware | v16.2 · App Router |
| **React** | UI library — Server & Client Components | v19.2 · RSC |
| **TypeScript** | Type safety toàn bộ codebase | v5 · strict |
| **PostgreSQL** | Cơ sở dữ liệu quan hệ chính | v16 · Alpine · Docker |
| **Prisma ORM** | Data access layer — schema-first | v6.16 · 28 models |
| **JWT (jose)** | Xác thực — cookie-based token | v6.1 · HS256 |
| **Resend** | Email transactional service | v6.1 · 10 templates |
| **Tailwind CSS** | Utility-first styling + Radix UI | v3.3 · shadcn/ui |
| **Docker** | Container hóa app + database | docker-compose |
| **Vercel** | Hosting & deploy target | Edge Functions |

---

## 3. Luồng Referral Tracking

Từ lúc CTV chia sẻ link đến khi hệ thống ghi nhận click và tạo lead.

```
CTV chia sẻ link     Khách click       Set Cookie        Redirect          Khách đăng ký      Tạo Referral
/r/ABC123       →    /r/[code]    →    ref=ABC123   →    Website NQC  →    Form submit    →   PENDING
                     route             30 ngày            302                POST /track        prisma.create
```

### Chi tiết:

1. **CTV chia sẻ link** — Mỗi CTV có mã giới thiệu duy nhất (referralCode), ví dụ `/r/ABC123`
2. **Khách click link** — Next.js route `/r/[code]` xử lý request
3. **Set Cookie 30 ngày** — Cookie `ref=ABC123` được lưu trên trình duyệt khách (last-click attribution)
4. **Redirect sang website NQC** — Khách được chuyển hướng đến trang sản phẩm của nhà quảng cáo
5. **Khách hoàn tất đăng ký** — Website NQC gọi POST `/api/track/referral` với API Key
6. **Tạo Referral** — Hệ thống tạo bản ghi Referral với trạng thái `PENDING`

### Fraud Detection tại bước tracking:

- ✅ **Bot detection** — Kiểm tra User-Agent có chứa bot/crawler/spider
- ✅ **IP rate limit** — Tối đa 10 clicks/IP/giờ, 5 clicks/affiliate/IP/ngày
- ✅ **Cookie stuffing check** — Phát hiện cookie injection bất thường
- ✅ **Risk scoring** — Tính riskScore 0–100, flagged khi ≥ 40

---

## 4. Luồng Conversion → Commission → Payout

Luồng chính tạo ra doanh thu — từ khi khách hoàn tất hành động đến khi CTV nhận tiền. Trải qua 3 phase:

### Phase 1 — Ghi nhận (T+0)

```
NQC gửi            Verify Auth          Tìm Affiliate       Tạo Conversion      Tạo Commission
POST /webhook  →   API Key | HMAC  →    referral_code   →   PENDING         →   = CPA × 70%
                    sig verify           lookup                                   PENDING, hold 30d
```

**Webhook payload:** `event_type`, `amount_cents`, `customer_email`, `referral_code`  
**Commission hold:** `maturesAt = now() + commissionHoldDays (default 30)`

### Phase 2 — Xử lý & Hold (T+7 → T+60)

```
Hold 30 ngày  →  Fraud Detection  →  NQC xác nhận  →  Đối soát nội bộ  →  Mature → APPROVED
                 riskScore 0-100     ✓ hợp lệ         CPA vs Commission
                                     ✗ reject
```

> **Quan trọng:** Balance CTV không tăng khi tạo Commission mà chỉ tăng khi Commission chuyển từ `PENDING → APPROVED` (sau kỳ hold). Điều này bảo vệ hệ thống khỏi trường hợp hoàn tiền trong giai đoạn hold.

Nếu khách hoàn tiền trong kỳ hold → Commission chuyển sang `CLAWBACK`.

### Phase 3 — Duyệt & Chi trả

```
Admin duyệt  →  Tạo Payout  →  Xuất file đối soát  →  Chuyển khoản  →  CTV nhận tiền
select           PROCESSING     CSV: CTV, NH, STK       Bank Transfer    PAID ✓
commissions                                                               📧 Email thông báo
```

---

## 5. Luồng Xác thực & Phân quyền

### Bước 1: Đăng ký / Đăng nhập

- POST `/api/auth/register` hoặc `/api/auth/login`
- Mật khẩu hash bằng **bcrypt**
- Affiliate mới: `status = PENDING` → phải chờ Admin duyệt

### Bước 2: JWT Token

- Server tạo JWT chứa `userId` + `role` (ADMIN | AFFILIATE)
- Ký bằng HS256 với `JWT_SECRET`
- Lưu trong cookie `auth-token` (HttpOnly, Secure)

### Bước 3: Middleware RBAC

```
Mọi request → middleware.ts → JWT verify → Role check → Inject headers
                                                         x-user-id
                                                         x-user-role
```

- `/admin/*` → chỉ role `ADMIN`
- `/affiliate/*` → role `AFFILIATE` hoặc `ADMIN`
- `/api/track/*`, `/api/webhook/*` → public (authenticate bằng API Key)

### OTP (tùy chọn)

- `/api/auth/send-otp` → tạo mã 6 số, hạn 5 phút, tối đa 3 lần thử
- `/api/auth/verify-otp` → xác minh

---

## 6. Vai trò Người dùng & Quyền Truy cập

Hệ thống NextAgent có **4 loại client** nhưng chỉ có **2 vai trò đăng nhập** (login role). Mỗi vai trò có giao diện và quyền truy cập riêng biệt.

### Sơ đồ phân quyền tổng quan

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    4 LOẠI CLIENT — 2 VAI TRÒ ĐĂNG NHẬP                      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─ VAI TRÒ 1: ADMIN ──────────────────────────────────────────────────┐   │
│  │  Quản trị viên hệ thống — Toàn quyền quản lý nền tảng              │   │
│  │  Login: /login → Cookie auth-token (role: ADMIN)                    │   │
│  │  Dashboard: /admin · 15 trang · 34 API routes                      │   │
│  │  Quyền: Quản lý CTV, duyệt referral, tạo payout, cấu hình hệ thống│   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─ VAI TRÒ 2: AFFILIATE (CTV / Cộng tác viên) ──────────────────────┐   │
│  │  Đối tác phân phối — Quản lý referral & thu nhập cá nhân           │   │
│  │  Login: /login → Cookie auth-token (role: AFFILIATE)               │   │
│  │  Dashboard: /affiliate · 7 trang · 7 API routes                    │   │
│  │  Quyền: Xem hoa hồng, gửi referral, theo dõi thanh toán           │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─ CLIENT 3: NHÀ QUẢNG CÁO (NQC) ──── Không đăng nhập ─────────────┐   │
│  │  Tương tác qua API: POST /api/webhook/* · POST /api/track/*        │   │
│  │  Xác thực bằng: API Key hoặc HMAC SHA-256 Signature                │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─ CLIENT 4: KHÁCH HÀNG ──── Không đăng nhập ───────────────────────┐   │
│  │  Truy cập qua link giới thiệu: /r/[code] → Redirect website NQC   │   │
│  │  Hệ thống tự set cookie tracking (ref=CODE, 30 ngày)               │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Admin — Dashboard & Các trang quản trị (15 trang)

| # | Trang | URL | Chức năng |
|---|-------|-----|-----------|
| 1 | Dashboard | `/admin` | Tổng quan: doanh thu, CTV, referrals, conversions |
| 2 | Quản lý Đối tác | `/admin/partners` | Danh sách CTV, duyệt PENDING, xem chi tiết |
| 3 | Chi tiết Đối tác | `/admin/partners/[id]` | Hồ sơ CTV, thống kê, referrals, commissions |
| 4 | Quản lý Khách hàng | `/admin/customers` | Danh sách khách hàng từ referral |
| 5 | Chi tiết Khách hàng | `/admin/customers/[id]` | Thông tin khách hàng, lịch sử giao dịch |
| 6 | Thanh toán / Payouts | `/admin/payouts` | Tạo đợt chi trả, duyệt, xuất file đối soát |
| 7 | Hóa đơn | `/admin/invoices` | Quản lý invoice cho mỗi đợt chi trả |
| 8 | Chương trình CPA | `/admin/programs` | Quản lý chiến dịch CPA (thêm/sửa/tắt) |
| 9 | Cấu hình Chương trình | `/admin/program-settings` | Cookie duration, payout term, branding |
| 10 | Báo cáo | `/admin/reports` | Báo cáo doanh thu, chuyển đổi, CTV hiệu suất |
| 11 | Mã giảm giá | `/admin/coupons` | Quản lý coupon (double-sided rewards) |
| 12 | Quản lý Email | `/admin/emails` | Cấu hình email templates, xem log gửi |
| 13 | API Keys & Analytics | `/admin/api-keys` | Tạo/thu hồi API key, xem usage log |
| 14 | Tài nguyên Marketing | `/admin/resources` | Upload banner, logo, tài liệu cho CTV |
| 15 | Quản lý Team | `/admin/team` | Thành viên team Admin (OWNER/ADMIN/MANAGER/VIEWER) |

### Affiliate (CTV) — Portal & Các trang cộng tác viên (7 trang)

| # | Trang | URL | Chức năng |
|---|-------|-----|-----------|
| 1 | Dashboard | `/affiliate` | Tổng thu nhập, pending, clicks, conversion rate |
| 2 | Chiến dịch | `/affiliate/campaigns` | Xem & đăng ký chương trình CPA đang hoạt động |
| 3 | Referrals | `/affiliate/referrals` | Danh sách lead đã giới thiệu, trạng thái |
| 4 | Thanh toán | `/affiliate/payouts` | Lịch sử chi trả, số dư, pending balance |
| 5 | Báo cáo | `/affiliate/reports` | Thống kê hiệu suất cá nhân theo thời gian |
| 6 | Tài nguyên | `/affiliate/resources` | Banner, tài liệu marketing từ Admin |
| 7 | Cài đặt | `/affiliate/settings` | Thông tin cá nhân, tài khoản ngân hàng |

### NQC (Nhà quảng cáo) — Tương tác qua API

Nhà quảng cáo không có giao diện đăng nhập. Họ tương tác với NextAgent thông qua:

| Endpoint | Phương thức | Xác thực | Mục đích |
|----------|-------------|----------|----------|
| `/api/track/referral` | POST | API Key | Ghi nhận lead/referral mới |
| `/api/track/conversion` | POST | API Key | Ghi nhận sự kiện chuyển đổi |
| `/api/webhook/conversion` | POST | API Key \| HMAC | Thông báo đơn hàng thành công |
| `/api/webhook/refund` | POST | API Key \| HMAC | Thông báo hoàn tiền/hủy đơn |

### Khách hàng — Chỉ truy cập qua link giới thiệu

Khách hàng truy cập qua link CTV chia sẻ (ví dụ: `/r/ABC123`). Hệ thống tự động:
- Set cookie tracking `ref=ABC123` (thời hạn 30 ngày, last-click attribution)
- Redirect sang website nhà quảng cáo (HTTP 302)
- Không yêu cầu đăng ký hay đăng nhập trên NextAgent

### Chế độ Demo — Chuyển đổi vai trò

Khi biến môi trường `DEMO_MODE=true`, hệ thống bỏ qua xác thực JWT và sử dụng dữ liệu mẫu. Hỗ trợ chuyển đổi giữa các vai trò qua cookie `demo-role`:

```
Chuyển vai trò Demo
───────────────────
GET /api/auth/demo-switch?role=ADMIN      → Set cookie demo-role=ADMIN     → Redirect /admin
GET /api/auth/demo-switch?role=AFFILIATE  → Set cookie demo-role=AFFILIATE → Redirect /affiliate
```

| Demo User | ID | Email | Vai trò | Dashboard |
|-----------|----|-------|---------|-----------|
| Demo Admin | `demo-admin` | admin@nextagent.demo | ADMIN | `/admin` |
| Demo CTV | `demo-affiliate` | minh.nv@gmail.com | AFFILIATE | `/affiliate` |

> **Dữ liệu mẫu:** Chế độ demo cung cấp đầy đủ dữ liệu giả lập — 8 chương trình CPA, 14 đối tác (156 tổng), 34.520 referrals, lịch sử thanh toán, tài nguyên marketing — để trải nghiệm toàn bộ tính năng mà không cần database thực.

---

## 7. Hệ thống Webhook hai chiều

### Inbound (NQC → NextAgent)

```
Nhà quảng cáo  →  Auth Check (API Key | SHA-256)  →  Process /webhook/*
POST + HMAC sig                                       → Conversion / Refund
                                                      → Commission / Clawback
```

### Outbound (NextAgent → External)

```
Event trigger  →  HMAC Sign (SHA-256 + secret)  →  POST → External URL
12 event types     SSRF protection                  Timeout: 30s
                   (block private IPs)               Auto-disable sau 10 failures
```

### Outbound Events

| Event | Trigger khi |
|-------|-------------|
| `affiliate.created` | CTV mới đăng ký |
| `affiliate.approved` | Admin duyệt CTV |
| `affiliate.rejected` | Admin từ chối CTV |
| `referral.submitted` | Lead mới được gửi |
| `referral.approved` | Admin duyệt referral |
| `referral.rejected` | Admin từ chối referral |
| `commission.created` | Hoa hồng mới được tạo |
| `commission.approved` | Hoa hồng qua kỳ hold, được duyệt |
| `commission.paid` | Hoa hồng đã thanh toán |
| `payout.requested` | CTV yêu cầu thanh toán |
| `payout.completed` | Đợt chi trả hoàn tất |
| `payout.failed` | Chi trả thất bại |

---

## 8. Database Models — 28 Bảng

### Core — Người dùng & Affiliate
| Model | Mô tả |
|-------|-------|
| `User` | Tài khoản người dùng (Admin / Affiliate) |
| `Affiliate` | Thông tin CTV, referralCode, partnerGroup |
| `PartnerGroup` | Nhóm đối tác với commissionRate riêng |
| `TeamMember` | Thành viên team Admin (OWNER/ADMIN/MANAGER/VIEWER) |

### Giao dịch & Hoa hồng
| Model | Mô tả |
|-------|-------|
| `Transaction` | Giao dịch thanh toán từ khách hàng |
| `Commission` | Hoa hồng cho CTV (PENDING → APPROVED → PAID) |
| `Payout` | Đợt chi trả gộp nhiều commission |
| `Invoice` | Hóa đơn cho mỗi đợt chi trả |

### Tracking & Referral
| Model | Mô tả |
|-------|-------|
| `Referral` | Lead/referral từ CTV (PENDING → APPROVED) |
| `ReferralClick` | Log click tracking (IP, User Agent, Referer) |
| `Conversion` | Sự kiện chuyển đổi (SIGNUP, PURCHASE, LEAD) |
| `CommissionRule` | Quy tắc tính hoa hồng (PERCENTAGE / FIXED) |

### Hệ thống & Cấu hình
| Model | Mô tả |
|-------|-------|
| `ProgramSettings` | Cấu hình chương trình (cookie, payout, branding) |
| `Program` | Nhiều chương trình affiliate |
| `OTP` | Mã xác thực một lần |
| `AuditLog` | Log mọi thao tác admin |
| `Coupon` | Mã giảm giá (double-sided rewards) |
| `Resource` | Tài nguyên marketing (banner, logo, doc) |
| `IntegrationSettings` | Cấu hình tích hợp bên thứ ba |

### Email & Webhook
| Model | Mô tả |
|-------|-------|
| `EmailTemplate` | 10 loại email template |
| `EmailLog` | Log gửi email |
| `Webhook` | Đăng ký webhook endpoint |
| `WebhookLog` | Log mỗi lần gửi webhook |

### API & Reporting
| Model | Mô tả |
|-------|-------|
| `ApiKey` | Quản lý API key (hash + prefix) |
| `ApiUsageLog` | Log API usage (endpoint, response time) |
| `RateLimitEntry` | Rate limiting per identifier |
| `ScheduledReport` | Báo cáo tự động (daily/weekly/monthly) |
| `SavedReport` | Báo cáo đã lưu với filters |

---

**Tài liệu Kỹ thuật** — NextAgent System Architecture v1.1.0 | 06/08/2026

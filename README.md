# Landing Page & CMS Ẩn — Nhóm Thiên Hoàng (Bảo Việt Nhân thọ Gia Lai)

Website giới thiệu dịch vụ bảo hiểm nhân thọ và thương hiệu cá nhân cho 2 Tư vấn viên thuộc **Nhóm Thiên Hoàng – Công ty Bảo Việt Nhân thọ Gia Lai**, tối ưu Mobile-first, kèm trang quản trị ẩn cho phép tự cập nhật nội dung, hình ảnh, video và quản lý khách hàng đăng ký ngay trên điện thoại.

---

## Tính năng chính
- **Trang Public (`/`):**
  - Chuẩn màu nhận diện Bảo Việt Nhân thọ (`#005BAA`, `#FDB913`, `#003366`).
  - Tuyệt đối **không** hiển thị chữ hay liên kết Đăng nhập / Quản trị.
  - Gồm: Header cố định, Hero Banner, Giới thiệu 2 Tư vấn viên (nút Gọi điện & Nhắn Zalo riêng), 4 nhóm Giải pháp bảo hiểm (nút *Tư vấn gói này* tự chọn sẵn trong Form), Thư viện Hình ảnh (Lightbox) & Video (upload trực tiếp hoặc nhúng YouTube / TikTok / Facebook), FAQ Accordion, Form đăng ký nhận bảng minh họa miễn phí, nút nổi Zalo/Gọi/Messenger và Footer kèm bản đồ + lưu ý pháp lý.
- **Trang Quản trị Ẩn (`/quan-tri-thien-hoang`):**
  - Chặn tìm kiếm Google (`noindex, nofollow` + `robots.txt`).
  - Lối tắt ẩn trên điện thoại: bấm liên tiếp **5 lần trong 3 giây** vào dòng chữ bản quyền ở cuối trang Footer (`© ... Nhóm Thiên Hoàng – Bảo Việt Nhân thọ Gia Lai`).
  - Đăng nhập bằng 1 tài khoản Admin duy nhất (không có nút Đăng ký).
  - 4 tab quản trị hoàn toàn bằng tiếng Việt: *Thông tin & 2 TVV*, *Giải pháp & FAQ*, *Ảnh & Video*, *Khách hàng*.

---

## Bước 1: Tạo Project Supabase & Chạy `supabase_schema.sql`

1. Truy cập [https://supabase.com](https://supabase.com), đăng nhập và bấm **New Project**.
2. Chọn **Region** gần Việt Nam (ví dụ: *Singapore*), đặt mật khẩu Database và chờ dự án khởi tạo xong (~1–2 phút).
3. Ở menu trái, mở **SQL Editor** → bấm **New query**.
4. Mở tệp [`supabase_schema.sql`](./supabase_schema.sql) trong dự án này, sao chép toàn bộ nội dung, dán vào SQL Editor và bấm **Run**.
   - Lệnh này sẽ tự động tạo đủ 6 bảng (`site_settings`, `advisors`, `solutions`, `media_items`, `faqs`, `leads`), bật **Row Level Security (RLS)** nghiêm ngặt, tạo Storage Bucket `media` (public read, admin write) và nạp sẵn dữ liệu khởi tạo.
5. Vào **Project Settings → API** (hoặc **Data API / API Keys**) để lấy 2 thông số:
   - `Project URL` → dùng cho `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → dùng cho `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Bước 2: Tạo 1 Tài khoản Admin duy nhất & Tắt Public Sign-up

Để bảo vệ dữ liệu khách hàng (`leads`) và ngăn người lạ đăng ký tài khoản mới:

1. **Tắt cho phép người ngoài tự đăng ký:**
   - Trong Supabase Dashboard, vào **Authentication → Sign In / Providers** (hoặc **Authentication → Settings** tùy phiên bản giao diện).
   - Tìm mục **Allow new users to sign up** (hoặc **Enable Signups**) và chuyển sang **OFF** → bấm **Save**.
2. **Tạo tài khoản Admin duy nhất:**
   - Vào **Authentication → Users** → bấm **Add user → Create new user**.
   - Nhập **Email** và **Password** dùng để quản trị web, tick **Auto Confirm User** → bấm **Create user**.

---

## Bước 3: Chạy thử trên máy tính (tùy chọn)

```bash
npm install
cp .env.example .env.local
```

Mở `.env.local` và điền 2 giá trị lấy ở Bước 1:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
```

Chạy server cục bộ:

```bash
npm run dev
```

Mở trình duyệt tại `http://localhost:3000` (trang khách) hoặc `http://localhost:3000/quan-tri-thien-hoang` (trang quản trị ẩn).

---

## Bước 4: Đưa web lên Vercel & Gắn tên miền riêng

1. Đẩy mã nguồn dự án này lên một repository **GitHub** (có thể để Private).
2. Truy cập [https://vercel.com](https://vercel.com), đăng nhập bằng GitHub → bấm **Add New... → Project** → chọn repository vừa đẩy lên.
3. Trong mục **Environment Variables**, thêm đúng 2 biến:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Bấm **Deploy** và chờ ~1–2 phút để nhận link `.vercel.app`.
5. **Gắn tên miền riêng (nếu có):**
   - Trong dự án trên Vercel, vào **Settings → Domains** → nhập tên miền của bạn (ví dụ `nhomthienhoang.vn`) → bấm **Add**.
   - Làm theo hướng dẫn trỏ DNS của Vercel (tạo bản ghi `A` trỏ về `76.76.21.21` cho domain gốc `@`, hoặc `CNAME` trỏ về `cname.vercel-dns.com` cho `www`) tại nhà cung cấp tên miền.
   - Chờ vài phút để Vercel tự cấp chứng chỉ HTTPS miễn phí.

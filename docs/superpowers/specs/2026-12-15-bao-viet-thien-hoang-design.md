# Thiết kế Hệ thống: Landing Page & CMS Ẩn — Nhóm Thiên Hoàng (Bảo Việt Nhân thọ Gia Lai)

**Ngày:** 2026-12-15  
**Phạm vi:** Dự án xây dựng mới hoàn toàn (Greenfield Next.js + Supabase + Vercel)  
**Tài liệu gốc:** [gemini.md](file:///e:/coder/BaoViet/gemini.md)

---

## 1. Mục tiêu & Bối cảnh (Intent & Why)
Xây dựng website giới thiệu dịch vụ bảo hiểm nhân thọ và thương hiệu cá nhân cho **2 Tư vấn viên thuộc Nhóm Thiên Hoàng – Công ty Bảo Việt Nhân thọ Gia Lai**:
- **Với khách truy cập (Public):** Trải nghiệm thuần túy như một Landing Page chuyên nghiệp, tối ưu tuyệt đối cho điện thoại (Mobile-first), cỡ chữ rõ ràng cho cả khách hàng trung niên, tạo sự tin cậy và thu thập thông tin khách hàng cần tư vấn (bảng minh họa). **Tuyệt đối không hiển thị bất kỳ chữ, nút hay liên kết Đăng nhập/Admin nào.**
- **Với chủ web (Admin):** Có **1 tài khoản quản trị duy nhất** truy cập qua đường dẫn ẩn để tự chỉnh sửa toàn bộ văn bản, ảnh chân dung, ảnh/video hoạt động, FAQ, thông tin liên hệ và theo dõi danh sách khách hàng đăng ký ngay trên điện thoại mà không cần động vào code.

### Goals
1. Đầy đủ 8 mục Landing Page Public theo nhận diện thương hiệu Bảo Việt Nhân thọ (`#005BAA`, `#FDB913`, `#003366`, nền xen kẽ `#FFFFFF` và `#F4F7FA`, font `Be Vietnam Pro` / `Inter`).
2. Hỗ trợ xem trước ngay khi mới khởi tạo dự án (fallback về dữ liệu mặc định `"Bổ sung sau"` + 6 ảnh sẵn có trong `public/images/` nếu chưa cấu hình Supabase `.env`).
3. Trang quản trị ẩn `/quan-tri-thien-hoang` tiếng Việt 100%, thao tác thuận tiện trên màn hình điện thoại (4 tab), chặn công cụ tìm kiếm (`noindex, nofollow` + `robots.txt`), mở nhanh bằng cách bấm **5 lần trong 3 giây** vào dòng chữ bản quyền ở Footer.
4. Bảo mật chặt chẽ bằng Supabase Auth (tắt public sign-up) và PostgreSQL/Storage Row Level Security (RLS): khách `anon` chỉ được `SELECT` nội dung công khai và `INSERT` vào bảng `leads`, tuyệt đối không đọc được `leads` hay sửa/xóa dữ liệu.
5. Cung cấp đầy đủ `supabase_schema.sql`, `.env.example`, và `README.md` hướng dẫn từng bước triển khai lên Supabase và Vercel.

### Non-Goals & Anti-Goals
- **Non-goals:** Không xây dựng hệ thống nhiều tài khoản (multi-tenant), không có trang đăng ký/quên mật khẩu công khai cho khách, không tích hợp cổng thanh toán hay tính phí bảo hiểm tự động.
- **Anti-goals:**
  - Tuyệt đối không để lộ link/text "Đăng nhập", "Admin", "Quản trị" trên giao diện Public hoặc trong menu điều hướng.
  - Không để lỗi/sập trang Public khi thiếu biến môi trường Supabase lúc chạy thử cục bộ.
  - Không làm giao diện Admin chật chội chỉ dùng được trên desktop.

---

## 2. Các hướng tiếp cận (Approaches)
1. **Hướng 1 (Đã chọn): Next.js App Router SSR (`force-dynamic`) + `@supabase/ssr` (Cookie Auth) + Fallback mặc định**
   - **Cơ chế:** Trang Public (`app/page.tsx`) là Server Component (`export const dynamic = 'force-dynamic'`) đọc dữ liệu trực tiếp từ Supabase qua `@supabase/ssr` (hoặc rơi về dữ liệu fallback nếu thiếu env/lỗi kết nối). Trang Admin (`/quan-tri-thien-hoang`) kiểm tra session cookie qua `@supabase/ssr` và dùng Supabase browser client đồng bộ cookie để thực hiện CRUD + upload file lên Storage bucket `media`.
   - **Ưu điểm:** Hiển thị nội dung ngay lập tức trên mạng di động không bị nhấp nháy skeleton, dữ liệu Admin vừa sửa hiển thị ngay khi bấm "Xem trang web", chuẩn bảo mật SSR của Next.js App Router.
   - **Đánh đổi:** Cần cấu hình `@supabase/ssr` (server client + browser client + proxy/session helper) thay vì chỉ 1 client JS thuần.
2. **Hướng 2 (Loại bỏ): Client-side Supabase thuần (`@supabase/supabase-js` chạy ở trình duyệt)**
   - **Lý do loại:** Tốn thêm bước loading trên màn hình điện thoại mạng 4G, ảnh hưởng trải nghiệm đầu trang (Hero) và SEO.

---

## 3. Kiến trúc & Dữ liệu (Architecture & Data Model)

### 3.1 Tech Stack
- **Framework:** Next.js (App Router, TypeScript)
- **Styling & Icons:** Tailwind CSS, `lucide-react`, `next/font/google` (`Be Vietnam Pro` + `Inter`)
- **Backend / DB / Auth / Storage:** Supabase (`@supabase/supabase-js`, `@supabase/ssr`)
- **Xử lý 6 ảnh đầu vào sẵn có:** Trong `e:/coder/BaoViet/images/` hiện có 6 ảnh `.jpg` (3 ảnh sân khấu vinh danh Nhóm Thiên Hoàng Q1/Q3 & Sao Việt, 3 ảnh chụp màn hình điện thoại có viền đen/thanh pin). Khi xây dựng, các ảnh này sẽ được xử lý sạch (cắt bỏ viền đen/thanh trạng thái của 3 ảnh chụp màn hình) và lưu vào `public/images/` để làm ảnh khởi tạo cho Hero Banner và Thư viện Hoạt động (đồng thời có thể thay thế/xóa hoàn toàn từ trang Admin).

### 3.2 Cấu trúc Database (`supabase_schema.sql`)
1. **`site_settings`** (1 dòng cố định `id = 1` hoặc `singleton = true`):
   - `hero_title` (mặc định: `"Bảo vệ tài chính vững chắc – Đồng hành trọn đời cùng gia đình Gia Lai"`)
   - `hero_subtitle` (`"Bổ sung sau"`)
   - `hero_image_url` (mặc định trỏ ảnh sân khấu Nhóm Thiên Hoàng trong `/images/...` hoặc chuỗi rỗng để fallback, Admin thay được bằng upload)
   - `zalo_link`, `phone_number`, `messenger_link` (`"Bổ sung sau"` / rỗng)
   - `office_address` (`"Bổ sung sau"`)
   - `maps_embed_url` (lưu URL `src` hoặc trích xuất an toàn `src` từ chuỗi `<iframe>` Google Maps Admin dán vào)
   - `updated_at`
2. **`advisors`** (2 dòng seed sẵn cho Tư vấn viên 1 & Tư vấn viên 2):
   - `id` (uuid/int), `sort_order` (1, 2)
   - `full_name` (`"Bổ sung sau"`), `title` (`"Bổ sung sau"`), `agent_code` (`"Bổ sung sau"`), `bio` (`"Bổ sung sau"`)
   - `avatar_url` (null -> hiện khung placeholder tỷ lệ `3:4` ghi chú kích thước gợi ý `600x800px`)
   - `phone` (`"Bổ sung sau"`), `zalo_link` (`""`)
3. **`solutions`** (4 dòng seed sẵn theo đúng 4 nhóm giải pháp):
   - `id`, `sort_order`
   - `title`:
     1. `"Bảo vệ thu nhập người trụ cột"`
     2. `"Quỹ học vấn cho con"`
     3. `"Chăm sóc sức khỏe & Bệnh hiểm nghèo"`
     4. `"Hưu trí an nhàn"`
   - `image_url` (null -> khung placeholder tỷ lệ `4:3` ghi chú `800x600px`)
   - `highlights` (`text[]`, mặc định 3 phần tử `"Bổ sung sau"`)
   - `is_active` (boolean)
4. **`media_items`** (Thư viện Ảnh & Video):
   - `id`, `media_type` (`'image' | 'video'`)
   - `title`, `published_date` (`date`), `description`
   - `media_url` (URL ảnh/video trên Supabase Storage hoặc đường dẫn ảnh khởi tạo `/images/...` hoặc link YouTube/TikTok/Facebook)
   - `thumbnail_url` (tùy chọn cho video)
   - `sort_order`, `created_at`
   - Seed ban đầu: 6 ảnh hoạt động/uy tín Bảo Việt từ `public/images/` (với tiêu đề & ngày rõ ràng, Admin sửa/xóa được).
5. **`faqs`** (Câu hỏi thường gặp):
   - `id`, `question`, `answer`, `sort_order`, `created_at`
   - Seed 4 câu hỏi mẫu phổ biến về bảo hiểm nhân thọ (Admin thêm/sửa/xóa được).
6. **`leads`** (Khách hàng đăng ký tư vấn):
   - `id`, `full_name` (not null), `phone` (not null), `birth_year` (nullable), `solution_interest`, `preferred_advisor` (`"Tư vấn viên 1" | "Tư vấn viên 2" | "Bất kỳ"`), `status` (`'new' | 'contacted'`, default `'new'`), `created_at`

### 3.3 Phân quyền Bảo mật (RLS & Storage)
- Bucket Storage `media`: `public = true` (để khách Public xem được ảnh/video đã tải lên).
- **Bảng nội dung công khai** (`site_settings`, `advisors`, `solutions`, `media_items`, `faqs`):
  - `anon`, `authenticated`: `SELECT` = `true`.
  - `authenticated`: `INSERT`, `UPDATE`, `DELETE` = `true`.
- **Bảng `leads`:**
  - `anon`, `authenticated`: `INSERT` = `true` (với kiểm tra cơ bản `full_name` & `phone` không rỗng).
  - Chỉ `authenticated`: `SELECT`, `UPDATE`, `DELETE` = `true`. Khách `anon` **không có** policy `SELECT`.
- **Storage `storage.objects` (bucket `media`):**
  - Public `SELECT` cho `bucket_id = 'media'`.
  - Chỉ `authenticated` được `INSERT`, `UPDATE`, `DELETE` trong `bucket_id = 'media'`.

---

## 4. Giao diện & Luồng hoạt động (UI/UX & Flows)

### 4.1 Trang Public (`/`)
1. **Header cố định (`sticky top-0`):** Logo chữ **Nhóm Thiên Hoàng** + phụ đề *Bảo Việt Nhân thọ Gia Lai*, menu smooth scroll (*Giới thiệu*, *Giải pháp*, *Hoạt động*, *Hỏi đáp*, *Liên hệ*), menu drawer gọn trên mobile, nút CTA vàng `#FDB913` `"Nhận tư vấn"` (scroll tới Form). Không có nút đăng nhập.
2. **Hero Banner:** Nền xanh Bảo Việt kết hợp ảnh Hero (mặc định ảnh vinh danh Nhóm Thiên Hoàng hoặc ảnh Admin upload, hỗ trợ khung placeholder nếu ảnh trống), tiêu đề lớn chỉnh được, mô tả ngắn, nút CTA `"Nhận bảng minh họa miễn phí"`.
3. **Giới thiệu 2 Tư vấn viên:** 2 thẻ cân đối (desktop 2 cột, mobile xếp dọc), hiển thị ảnh chân dung (placeholder `3:4` nếu chưa upload), Họ tên, Chức danh, Mã số đại lý, Giới thiệu & Cam kết, nút **Gọi điện** (`tel:`) và **Nhắn Zalo** (`https://zalo.me/...`, tự vô hiệu hóa hoặc hiện thông báo nhẹ nếu còn là `"Bổ sung sau"`).
4. **Giải pháp bảo hiểm (4 nhóm):** Ảnh minh họa (placeholder `4:3` nếu chưa upload), tên gói, 3–4 gạch đầu dòng quyền lợi, nút `"Tư vấn gói này"` -> khi bấm sẽ trượt xuống Form và tự chọn đúng nhu cầu tương ứng trong dropdown.
5. **Thư viện Hoạt động & Chi trả quyền lợi:**
   - 2 tab **Hình ảnh** và **Video**.
   - Tab Hình ảnh: lưới ảnh kèm Tiêu đề, Ngày đăng, Mô tả ngắn; bấm vào mở **Lightbox** phóng to kèm điều hướng/đóng dễ trên mobile.
   - Tab Video: bộ phân tích URL thông minh (`lib/video.ts`) hỗ trợ:
     - Video file trực tiếp (`.mp4`, `.webm`, `.mov` hoặc link Supabase Storage) -> `<video controls playsInline preload="metadata">`.
     - YouTube (`youtube.com/watch?v=`, `youtu.be/`, `youtube.com/shorts/`) -> iframe `youtube-nocookie.com/embed/<id>`.
     - TikTok (`tiktok.com/@.../video/<id>`) -> iframe `tiktok.com/embed/v2/<id>`.
     - Facebook (`facebook.com/.../videos/...`, `fb.watch/...`, `facebook.com/reel/...`) -> iframe `facebook.com/plugins/video.php?href=<encoded>&show_text=false`.
     - Fallback nếu link không nhận diện được: hiển thị thẻ mở liên kết ngoài an toàn (`rel="noopener noreferrer"`).
6. **Góc Giải đáp (FAQ):** Accordion đóng/mở mượt mà.
7. **Form Đăng ký nhận bảng minh họa miễn phí:**
   - Trường: Họ tên (`required`), SĐT/Zalo (`required`, kiểm tra định dạng SĐT VN cơ bản), Năm sinh, Nhu cầu quan tâm (lấy từ danh sách `solutions`), Chọn tư vấn viên (`Tư vấn viên 1` / `Tư vấn viên 2` / `Bất kỳ` — hiển thị kèm tên thật nếu đã cập nhật).
   - Submit qua Route Handler (`POST /api/leads`) hoặc Supabase client `anon` insert; hiện trạng thái loading và thông báo thành công rõ ràng.
8. **Floating Buttons & Footer:**
   - Nút nổi góc dưới bên phải: **Zalo**, **Gọi điện**, **Messenger** (chỉ hiển thị hoặc hoạt động với link hợp lệ từ `site_settings`, không gãy nếu đang để `"Bổ sung sau"`).
   - Footer nền `#003366`: Địa chỉ văn phòng, khung bản đồ Google Maps (`<iframe>` chỉ chấp nhận `https://` hợp lệ từ Google Maps hoặc placeholder sạch nếu chưa có), dòng lưu ý pháp lý bắt buộc theo `gemini.md`.
   - **Lối tắt ẩn Admin:** Dòng chữ bản quyền ở Footer gắn bộ đếm click/tap: nếu bấm đủ **5 lần trong 3 giây** sẽ điều hướng sang `/quan-tri-thien-hoang` (không đổi con trỏ chuột `cursor-pointer` hay gợi ý trực quan nào để giữ bí mật hoàn toàn với khách).

### 4.2 Trang Quản trị Ẩn (`/quan-tri-thien-hoang`)
- **Chặn index:** `export const metadata = { robots: { index: false, follow: false } }` + `app/robots.ts` disallow `/quan-tri-thien-hoang`.
- **Đăng nhập:** Chỉ có form Email + Mật khẩu, **không** có nút Đăng ký hay Tạo tài khoản. Nếu đăng nhập sai hiện thông báo lỗi tiếng Việt rõ ràng.
- **Dashboard 4 Tab (Mobile-first, nút bấm lớn, 100% tiếng Việt):**
  - Header Admin: Tiêu đề *"Quản trị Nhóm Thiên Hoàng"*, nút **Xem trang web** (`/`) và **Đăng xuất**.
  - **Tab 1 — Thông tin chung & 2 Tư vấn viên:** Form sửa Hero (tiêu đề, mô tả, upload ảnh Hero), thông tin 2 Tư vấn viên (upload ảnh chân dung), cấu hình SĐT/Zalo/Messenger nổi, địa chỉ văn phòng, ô dán mã nhúng Google Maps (tự tách `src` nếu người dùng dán cả thẻ `<iframe>`).
  - **Tab 2 — Giải pháp & FAQ:** Thêm/sửa/xóa gói giải pháp (kèm upload ảnh, chỉnh danh sách gạch đầu dòng quyền lợi) và thêm/sửa/xóa câu hỏi FAQ.
  - **Tab 3 — Thư viện Ảnh & Video:** Thêm mới bài Ảnh (upload từ điện thoại/máy tính lên Supabase Storage) hoặc Video (upload file video nhẹ HOẶC dán link YouTube/TikTok/Facebook), sửa/xóa bài.
  - **Tab 4 — Khách hàng đăng ký:** Danh sách `leads` mới nhất lên đầu, lọc nhanh theo trạng thái (**Tất cả** / **Mới** / **Đã liên hệ**), nút gọi điện trực tiếp (`tel:`), nút đổi trạng thái **Mới ↔ Đã liên hệ**, nút xóa có xác nhận.
- **File Upload & Giới hạn:** Tải trực tiếp từ trình duyệt lên Supabase Storage bucket `media` kèm thông báo tiến trình; kiểm tra định dạng ảnh/video và cảnh báo dung lượng hợp lý cho video upload trực tiếp (gợi ý <= 25MB để phát mượt trên 4G và không tốn quota Storage miễn phí).

---

## 5. Đầu ra & Tài liệu đi kèm
- Mã nguồn Next.js hoàn chỉnh, không lỗi TypeScript (`npx tsc --noEmit`) và build sạch (`npm run build`).
- File `supabase_schema.sql` ở thư mục gốc: tạo đủ 6 bảng, bật RLS + policies, tạo bucket `media` + storage policies, và chèn dữ liệu seed mặc định.
- File `.env.example` (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
- File `README.md` hướng dẫn chi tiết bằng tiếng Việt: tạo Supabase project, chạy `supabase_schema.sql`, tạo 1 tài khoản Admin duy nhất & tắt Public Sign-up trong Supabase Auth, deploy Vercel và gắn tên miền riêng.

---

## 6. Phần để kỹ sư triển khai tự quyết (Left to the Builder)
- Tổ chức chi tiết các file component trong `src/components/` và `src/lib/`.
- Cơ chế tinh chỉnh responsive CSS, khoảng cách, shadow, hiệu ứng mở accordion/lightbox.
- Viết unit test kiểm tra các hàm thuần quan trọng (như parser link video YouTube/TikTok/Facebook, parser iframe Google Maps, validate form lead, fallback dữ liệu khi thiếu env).

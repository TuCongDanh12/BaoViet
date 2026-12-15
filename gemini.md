# ĐẶC TẢ DỰ ÁN: LANDING PAGE & CMS ẨN — NHÓM THIÊN HOÀNG (BẢO VIỆT NHÂN THỌ GIA LAI)

## 1. Tổng quan & Mục tiêu
Xây dựng một website giới thiệu dịch vụ và thương hiệu cá nhân cho **2 Tư vấn viên thuộc Nhóm Thiên Hoàng – Công ty Bảo Việt Nhân thọ Gia Lai**.
- **Với khách truy cập (Public):** Hiển thị thuần túy là một trang Landing Page chuyên nghiệp, tối ưu tuyệt đối cho điện thoại (Mobile-first), tạo niềm tin và thu thập thông tin khách hàng cần tư vấn. **Tuyệt đối không hiển thị bất kỳ nút hay liên kết Đăng nhập/Admin nào.**
- **Với chủ web (Admin):** Có một tài khoản quản trị duy nhất truy cập qua đường dẫn ẩn để tự cập nhật toàn bộ văn bản, hình ảnh, video và xem danh sách khách hàng đăng ký ngay trên điện thoại mà không cần động vào code.

## 2. Nhận diện thương hiệu & Giao diện (UI/UX)
- **Bảng màu chuẩn Bảo Việt Nhân thọ:**
  - Màu chủ đạo (Primary): Xanh dương đậm `#005BAA` (Header, tiêu đề chính, nút chính).
  - Màu nhấn (Accent): Vàng kim `#FDB913` (Nút kêu gọi hành động CTA, icon nổi bật, đường viền nhấn).
  - Màu phụ trợ: Xanh đậm `#003366` (Footer, chữ nhấn đậm), nền trắng `#FFFFFF` và nền xám xanh nhạt `#F4F7FA` xen kẽ giữa các mục.
- **Font chữ & Bố cục:** Font không chân hiện đại (như `Inter` hoặc `Be Vietnam Pro`), hỗ trợ đầy đủ tiếng Việt, cỡ chữ dễ đọc cho cả khách hàng trung niên.
- **Dữ liệu mặc định (Placeholder):**
  - Mọi thông tin chưa có dữ liệu thật (tên, mã số đại lý, SĐT, địa chỉ, mô tả...) phải điền mặc định là **"Bổ sung sau"**.
  - Mọi vị trí hình ảnh phải hiển thị khung placeholder sạch sẽ kèm ghi chú tỷ lệ/kích thước gợi ý, và có thể thay ảnh trực tiếp trong trang Admin.

## 3. Cấu trúc các mục trên Trang Landing Page (Public)
1. **Header (Thanh điều hướng cố định):**
   - Tên thương hiệu: **Nhóm Thiên Hoàng** (dòng phụ nhỏ: *Bảo Việt Nhân thọ Gia Lai*).
   - Menu trượt mượt (smooth scroll): *Giới thiệu*, *Giải pháp*, *Hoạt động*, *Hỏi đáp*, *Liên hệ*.
   - Nút CTA màu vàng `#FDB913`: "Nhận tư vấn".
   - *(Không có nút Đăng nhập).*
2. **Hero Banner:**
   - Tiêu đề lớn: *"Bảo vệ tài chính vững chắc – Đồng hành trọn đời cùng gia đình Gia Lai"* (chỉnh sửa được trong Admin).
   - Mô tả ngắn ("Bổ sung sau").
   - Ảnh nền hoặc ảnh 2 tư vấn viên (placeholder tỷ lệ 16:9 hoặc 4:3, thay được trong Admin).
   - Nút CTA nổi bật: "Nhận bảng minh họa miễn phí" (trượt xuống Form đăng ký).
3. **Giới thiệu 2 Tư vấn viên (Nhóm Thiên Hoàng):**
   - Hiển thị 2 thẻ (Card) song song, cân đối trên máy tính và xếp dọc gọn gàng trên điện thoại.
   - Mỗi thẻ gồm: Ảnh chân dung (tỷ lệ 1:1 hoặc 3:4, upload được), Họ tên ("Bổ sung sau"), Chức danh ("Bổ sung sau"), Mã số đại lý ("Bổ sung sau"), Giới thiệu ngắn & Cam kết đồng hành ("Bổ sung sau"), kèm 2 nút hành động riêng của từng người: **Gọi điện** (`tel:`) và **Nhắn Zalo** (`https://zalo.me/...`).
4. **Giải pháp bảo hiểm (Chia theo nhu cầu thực tế):**
   - Khởi tạo sẵn 4 nhóm:
     1. *Bảo vệ thu nhập người trụ cột*
     2. *Quỹ học vấn cho con*
     3. *Chăm sóc sức khỏe & Bệnh hiểm nghèo*
     4. *Hưu trí an nhàn*
   - Mỗi nhóm gồm: Ảnh minh họa, 3–4 gạch đầu dòng quyền lợi nổi bật (mặc định "Bổ sung sau"), và nút "Tư vấn gói này" (tự động trượt xuống Form và chọn sẵn nhu cầu tương ứng).
5. **Thư viện Hoạt động & Chi trả quyền lợi (Ảnh & Video):**
   - Chia làm 2 tab: **Hình ảnh** (trao hợp đồng, chi trả quyền lợi, hoạt động đội nhóm) và **Video**.
   - Mỗi mục gồm: Tiêu đề, Ngày đăng, Mô tả ngắn, Ảnh (xem phóng to Lightbox khi bấm vào) hoặc Video.
   - **Hỗ trợ Video linh hoạt:** Cho phép phát trực tiếp video tải lên (dung lượng nhẹ) HOẶC tự động nhúng (embed) mượt mà từ link YouTube, TikTok, Facebook.
6. **Góc Giải đáp (FAQ):**
   - Dạng đóng/mở (Accordion) gồm các câu hỏi mẫu về bảo hiểm nhân thọ (thêm/sửa/xóa được trong Admin).
7. **Form Đăng ký nhận bảng minh họa miễn phí:**
   - Các trường: Họ tên (bắt buộc), Số điện thoại/Zalo (bắt buộc), Năm sinh, Nhu cầu quan tâm (chọn từ danh sách 4 giải pháp trên), Chọn tư vấn viên hỗ trợ (*Tư vấn viên 1* / *Tư vấn viên 2* / *Bất kỳ*).
   - Khi khách bấm gửi: Lưu vào cơ sở dữ liệu và hiển thị thông báo gửi thành công rõ ràng.
8. **Tiện ích nổi & Chân trang (Footer):**
   - Nút nổi (Floating buttons) góc dưới bên phải màn hình: **Zalo**, **Gọi điện**, **Messenger** (lấy link/SĐT từ cấu hình Admin).
   - Footer nền xanh đậm `#003366`: Địa chỉ văn phòng tại Gia Lai ("Bổ sung sau"), khung nhúng bản đồ Google Maps (iframe lấy từ cấu hình Admin).
   - **Bắt buộc có dòng lưu ý pháp lý:** *"Đây là website giới thiệu cá nhân của Tư vấn viên thuộc Nhóm Thiên Hoàng – Bảo Việt Nhân thọ Gia Lai, không phải trang thông tin điện tử chính thức của Tổng Công ty Bảo Việt Nhân thọ."*
   - **TUYỆT ĐỐI KHÔNG** đặt bất kỳ chữ hay link "Đăng nhập", "Admin", "Quản trị" nào trên giao diện Public.

## 4. Cơ chế Đăng nhập Ẩn & Trang Quản Trị (Admin CMS)
- **Truy cập ẩn:**
  - Đường dẫn bí mật: `/quan-tri-thien-hoang` (chặn index bằng thẻ `noindex, nofollow` và `robots.txt`).
  - Lối tắt ẩn cho điện thoại: Khi bấm liên tiếp **5 lần trong 3 giây** vào dòng chữ bản quyền ở Footer sẽ tự động chuyển hướng sang `/quan-tri-thien-hoang`.
  - Màn hình đăng nhập chỉ hỗ trợ **1 tài khoản Admin duy nhất** (Email + Mật khẩu), không có nút Đăng ký tài khoản mới.
- **Giao diện Quản trị (Tiếng Việt 100%, dễ thao tác trên điện thoại):**
  - **Tab 1 - Thông tin chung & 2 Tư vấn viên:** Chỉnh sửa tiêu đề Hero, ảnh Hero, thông tin 2 tư vấn viên, tải ảnh chân dung mới, cập nhật SĐT/Zalo/Messenger nổi, địa chỉ và mã nhúng Google Maps.
  - **Tab 2 - Giải pháp & FAQ:** Thêm, sửa, xóa các gói giải pháp (kèm upload ảnh) và câu hỏi thường gặp.
  - **Tab 3 - Thư viện Ảnh & Video:** Tải ảnh/video mới từ máy tính hoặc điện thoại lên Supabase Storage, hoặc dán link YouTube/TikTok/Facebook kèm tiêu đề, ngày, mô tả; hỗ trợ xóa bài.
  - **Tab 4 - Khách hàng đăng ký:** Danh sách khách hàng từ Form (Họ tên, SĐT, Năm sinh, Nhu cầu, TVV được chọn, Thời gian gửi) kèm nút chuyển trạng thái: **Mới** / **Đã liên hệ** và nút xóa.
  - Có nút **Xem trang web** và **Đăng xuất**.

## 5. Kiến trúc Kỹ thuật & Bảo mật
- **Tech Stack:**
  - Frontend & Framework: **Next.js (App Router)** + **TypeScript** + **Tailwind CSS** + **Lucide React** (icons).
  - Backend, Database, Auth & Storage: **Supabase** (PostgreSQL + Supabase Auth + Supabase Storage).
  - Deploy: Tối ưu để deploy 1 chạm lên **Vercel** (gói miễn phí).
- **Thiết kế Cơ sở dữ liệu & Bảo mật (Row Level Security - RLS):**
  - Cung cấp sẵn file `supabase_schema.sql` để tạo toàn bộ bảng (`site_settings`, `advisors`, `solutions`, `media_items`, `faqs`, `leads`), dữ liệu seed mặc định ("Bổ sung sau"), và Storage Bucket (`media`).
  - Bật **RLS nghiêm ngặt** cho tất cả các bảng và Storage:
    - Khách vãng lai (`anon`): Chỉ có quyền `SELECT` ở các bảng nội dung công khai và `INSERT` ở bảng `leads`. **Không được phép** `SELECT` bảng `leads` hay sửa/xóa bất kỳ dữ liệu nào.
    - Admin đã đăng nhập (`authenticated`): Toàn quyền `SELECT/INSERT/UPDATE/DELETE` trên mọi bảng và upload/xóa file trong Storage.

## 6. Yêu cầu đầu ra
1. Tạo đầy đủ mã nguồn sạch sẽ, chia component rõ ràng, không lỗi TypeScript.
2. Cung cấp file `supabase_schema.sql` hoàn chỉnh (gồm bảng, RLS policies, storage policies và dữ liệu khởi tạo "Bổ sung sau").
3. Cung cấp file `.env.example` và file `README.md` hướng dẫn chi tiết từng bước:
   - Cách tạo project Supabase và chạy `supabase_schema.sql`.
   - Cách tạo 1 tài khoản Admin duy nhất trong Supabase Auth (và tắt Public Sign-up).
   - Cách đưa web lên Vercel và gắn tên miền riêng (nếu có).
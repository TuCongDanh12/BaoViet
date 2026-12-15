-- =============================================================================
-- NHOM THIEN HOANG - BAO VIET NHAN THO GIA LAI
-- Supabase PostgreSQL Schema, RLS Policies, Storage Bucket & Initial Seed
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. TABLES
CREATE TABLE IF NOT EXISTS public.site_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  hero_title text NOT NULL DEFAULT 'Bảo vệ tài chính vững chắc – Đồng hành trọn đời cùng gia đình Gia Lai',
  hero_subtitle text NOT NULL DEFAULT 'Bổ sung sau',
  hero_image_url text NOT NULL DEFAULT '/images/hero-thien-hoang-q1.jpg',
  zalo_link text NOT NULL DEFAULT 'Bổ sung sau',
  phone_number text NOT NULL DEFAULT 'Bổ sung sau',
  messenger_link text NOT NULL DEFAULT 'Bổ sung sau',
  office_address text NOT NULL DEFAULT 'Bổ sung sau',
  maps_embed_url text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.advisors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sort_order integer NOT NULL DEFAULT 1,
  full_name text NOT NULL DEFAULT 'Bổ sung sau',
  title text NOT NULL DEFAULT 'Bổ sung sau',
  agent_code text NOT NULL DEFAULT 'Bổ sung sau',
  bio text NOT NULL DEFAULT 'Bổ sung sau',
  avatar_url text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT 'Bổ sung sau',
  zalo_link text NOT NULL DEFAULT 'Bổ sung sau',
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.solutions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sort_order integer NOT NULL DEFAULT 1,
  title text NOT NULL,
  image_url text NOT NULL DEFAULT '',
  highlights text[] NOT NULL DEFAULT ARRAY['Bổ sung sau', 'Bổ sung sau', 'Bổ sung sau'],
  is_active boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.media_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  media_type text NOT NULL CHECK (media_type IN ('image', 'video')),
  title text NOT NULL,
  published_date date NOT NULL DEFAULT CURRENT_DATE,
  description text NOT NULL DEFAULT '',
  media_url text NOT NULL,
  thumbnail_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL,
  answer text NOT NULL,
  sort_order integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  birth_year text,
  solution_interest text NOT NULL DEFAULT '',
  preferred_advisor text NOT NULL DEFAULT 'Bất kỳ',
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. ENABLE ROW LEVEL SECURITY
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.advisors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.solutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- 3. TABLE RLS POLICIES
-- Public content tables: anon & authenticated can SELECT; only authenticated can mutate.
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings"
  ON public.site_settings FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin manage site_settings" ON public.site_settings;
CREATE POLICY "Admin manage site_settings"
  ON public.site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read advisors" ON public.advisors;
CREATE POLICY "Public read advisors"
  ON public.advisors FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin manage advisors" ON public.advisors;
CREATE POLICY "Admin manage advisors"
  ON public.advisors FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read solutions" ON public.solutions;
CREATE POLICY "Public read solutions"
  ON public.solutions FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin manage solutions" ON public.solutions;
CREATE POLICY "Admin manage solutions"
  ON public.solutions FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read media_items" ON public.media_items;
CREATE POLICY "Public read media_items"
  ON public.media_items FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin manage media_items" ON public.media_items;
CREATE POLICY "Admin manage media_items"
  ON public.media_items FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read faqs" ON public.faqs;
CREATE POLICY "Public read faqs"
  ON public.faqs FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin manage faqs" ON public.faqs;
CREATE POLICY "Admin manage faqs"
  ON public.faqs FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Leads table: anon can ONLY INSERT valid leads; NEVER SELECT/UPDATE/DELETE.
DROP POLICY IF EXISTS "Public insert leads" ON public.leads;
CREATE POLICY "Public insert leads"
  ON public.leads FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(trim(full_name)) > 0
    AND char_length(trim(phone)) > 0
  );

DROP POLICY IF EXISTS "Admin read leads" ON public.leads;
CREATE POLICY "Admin read leads"
  ON public.leads FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "Admin update leads" ON public.leads;
CREATE POLICY "Admin update leads"
  ON public.leads FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admin delete leads" ON public.leads;
CREATE POLICY "Admin delete leads"
  ON public.leads FOR DELETE TO authenticated USING (true);

-- 4. STORAGE BUCKET & POLICIES
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read media bucket" ON storage.objects;
CREATE POLICY "Public read media bucket"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'media');

DROP POLICY IF EXISTS "Admin upload media bucket" ON storage.objects;
CREATE POLICY "Admin upload media bucket"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media');

DROP POLICY IF EXISTS "Admin update media bucket" ON storage.objects;
CREATE POLICY "Admin update media bucket"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'media') WITH CHECK (bucket_id = 'media');

DROP POLICY IF EXISTS "Admin delete media bucket" ON storage.objects;
CREATE POLICY "Admin delete media bucket"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'media');

-- 5. SEED DATA (IDEMPOTENT)
INSERT INTO public.site_settings (
  id, hero_title, hero_subtitle, hero_image_url,
  zalo_link, phone_number, messenger_link, office_address, maps_embed_url
) VALUES (
  1,
  'Bảo vệ tài chính vững chắc – Đồng hành trọn đời cùng gia đình Gia Lai',
  'Bổ sung sau',
  '/images/hero-thien-hoang-q1.jpg',
  'Bổ sung sau',
  'Bổ sung sau',
  'Bổ sung sau',
  'Bổ sung sau',
  ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.advisors (id, sort_order, full_name, title, agent_code, bio, avatar_url, phone, zalo_link)
VALUES
  ('00000000-0000-0000-0000-000000000001', 1, 'Bổ sung sau', 'Bổ sung sau', 'Bổ sung sau', 'Bổ sung sau', '', 'Bổ sung sau', 'Bổ sung sau'),
  ('00000000-0000-0000-0000-000000000002', 2, 'Bổ sung sau', 'Bổ sung sau', 'Bổ sung sau', 'Bổ sung sau', '', 'Bổ sung sau', 'Bổ sung sau')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.solutions (id, sort_order, title, image_url, highlights, is_active)
VALUES
  ('00000000-0000-0000-0000-000000000101', 1, 'Bảo vệ thu nhập người trụ cột', '', ARRAY['Bổ sung sau', 'Bổ sung sau', 'Bổ sung sau'], true),
  ('00000000-0000-0000-0000-000000000102', 2, 'Quỹ học vấn cho con', '', ARRAY['Bổ sung sau', 'Bổ sung sau', 'Bổ sung sau'], true),
  ('00000000-0000-0000-0000-000000000103', 3, 'Chăm sóc sức khỏe & Bệnh hiểm nghèo', '', ARRAY['Bổ sung sau', 'Bổ sung sau', 'Bổ sung sau'], true),
  ('00000000-0000-0000-0000-000000000104', 4, 'Hưu trí an nhàn', '', ARRAY['Bổ sung sau', 'Bổ sung sau', 'Bổ sung sau'], true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.media_items (id, media_type, title, published_date, description, media_url, thumbnail_url, sort_order)
VALUES
  ('00000000-0000-0000-0000-000000000201', 'image', 'Nhóm Thiên Hoàng hoàn thành xuất sắc KHKD Quý I/2026', '2026-04-01', 'Tập thể Nhóm Thiên Hoàng vinh dự nhận bằng khen hoàn thành xuất sắc kế hoạch kinh doanh Quý I/2026 tại Bảo Việt Nhân thọ Gia Lai.', '/images/hero-thien-hoang-q1.jpg', '', 1),
  ('00000000-0000-0000-0000-000000000202', 'image', 'Nhóm Thiên Hoàng hoàn thành xuất sắc KHKD Quý III', '2026-10-01', 'Ghi nhận nỗ lực đồng hành và phục vụ tận tâm khách hàng tại Gia Lai của đội ngũ tư vấn viên Nhóm Thiên Hoàng.', '/images/activity-q3.jpg', '', 2),
  ('00000000-0000-0000-0000-000000000203', 'image', 'Vinh danh Sao Việt Cống Hiến Gắn Bố', '2026-06-15', 'Các nữ tư vấn viên tiêu biểu được trao tặng danh hiệu Sao Việt Cống Hiến Gắn Bố vì sự tận tụy phục vụ khách hàng.', '/images/activity-sao-viet.jpg', '', 3),
  ('00000000-0000-0000-0000-000000000204', 'image', 'Sinh hoạt CLB Đẳng Cấp & Sao Việt', '2021-07-01', 'Kỷ niệm hành trình gắn bó bền bỉ và những thành tích nổi bật cùng Bảo Việt Nhân thọ.', '/images/activity-award-2021.jpg', '', 4),
  ('00000000-0000-0000-0000-000000000205', 'image', 'Bảo Việt Nhân thọ dẫn đầu Top 10 Công ty Bảo hiểm Uy tín 2026', '2026-08-01', 'Kết quả xếp hạng uy tín năm 2026 khẳng định vị thế vững chắc của Tổng Công ty Bảo Việt Nhân thọ.', '/images/activity-top10-2026.jpg', '', 5),
  ('00000000-0000-0000-0000-000000000206', 'image', 'Tự hào 30 năm Thương hiệu Bảo hiểm Nhân thọ Quốc gia (1996–2026)', '2026-08-15', '10 năm liên tiếp dẫn đầu danh sách Top 10 Công ty Bảo hiểm Nhân thọ Uy tín tại Việt Nam.', '/images/activity-30-years.jpg', '', 6)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.faqs (id, question, answer, sort_order)
VALUES
  ('00000000-0000-0000-0000-000000000301', 'Nên tham gia bảo hiểm nhân thọ khi nào là tốt nhất?', 'Thời điểm tốt nhất là khi bạn còn trẻ và sức khỏe ổn định, vì mức phí lúc này thấp và quyền lợi bảo vệ được mở rộng tối đa.', 1),
  ('00000000-0000-0000-0000-000000000302', 'Mức đóng bảo hiểm bao nhiêu một năm thì phù hợp?', 'Thông thường nên dành khoảng 10%–15% thu nhập năm cho bảo hiểm để đảm bảo vừa bảo vệ tài chính gia đình vừa duy trì thoải mái dài hạn.', 2),
  ('00000000-0000-0000-0000-000000000303', 'Thủ tục chi trả quyền lợi khi nằm viện hoặc sự kiện bảo hiểm như thế nào?', 'Nhóm Thiên Hoàng sẽ trực tiếp hướng dẫn chuẩn bị hồ sơ giấy tờ và theo sát quy trình giải quyết quyền lợi nhanh chóng, minh bạch cho khách hàng.', 3),
  ('00000000-0000-0000-0000-000000000304', 'Nhận bảng minh họa quyền lợi miễn phí có ràng buộc phải ký hợp đồng không?', 'Hoàn toàn không. Bảng minh họa giúp bạn xem rõ quyền lợi và dòng tiền dự kiến theo độ tuổi trước khi cân nhắc quyết định.', 4)
ON CONFLICT (id) DO NOTHING;

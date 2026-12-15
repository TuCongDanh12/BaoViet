# Bao Viet Thien Hoang Landing Page & Hidden CMS Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the mobile-first Public Landing Page and hidden `/quan-tri-thien-hoang` Admin CMS for 2 advisors of Nhóm Thiên Hoàng – Bảo Việt Nhân thọ Gia Lai using Next.js App Router, TypeScript, Tailwind CSS, and Supabase.

**Architecture:** The Public page (`src/app/page.tsx`) uses `force-dynamic` Server Components with `@supabase/ssr` to fetch live CMS content on every request and falls back seamlessly to `DEFAULT_LANDING_DATA` (`"Bổ sung sau"` + 6 cropped initial photos in `public/images/`) when Supabase env vars are not configured yet. The hidden `/quan-tri-thien-hoang` route is protected by `noindex, nofollow`, `robots.ts`, and cookie-based Supabase Auth (single-admin login only, no sign-up UI), backed by strict PostgreSQL/Storage RLS policies in `supabase_schema.sql`.

**Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Lucide React, `@supabase/supabase-js`, `@supabase/ssr`, Vitest.

**Spec:** [2026-12-15-bao-viet-thien-hoang-design.md](file:///e:/coder/BaoViet/docs/superpowers/specs/2026-12-15-bao-viet-thien-hoang-design.md)

## Global Constraints

- **Brand palette:** Primary `#005BAA`, Accent `#FDB913`, Dark `#003366`, alternating section backgrounds `#FFFFFF` and `#F4F7FA`, sans-serif Vietnamese typography (`Be Vietnam Pro` / `Inter`).
- **Default placeholder copy:** Unfilled text fields default to `"Bổ sung sau"`; missing portrait/solution images show clean aspect-ratio placeholder boxes (`3:4` for advisors, `4:3` for solutions).
- **Zero public admin exposure:** Never render `"Đăng nhập"`, `"Admin"`, `"Quản trị"`, or any link to `/quan-tri-thien-hoang` in the Public UI; only the invisible 5-taps-in-3s shortcut on the Footer copyright line navigates there.
- **Hidden CMS SEO & Auth:** `/quan-tri-thien-hoang` must emit `robots: { index: false, follow: false }`, `src/app/robots.ts` must disallow `/quan-tri-thien-hoang`, and the login screen must support Email + Password only (no sign-up button/link).
- **Strict RLS:** `anon` can only `SELECT` public tables (`site_settings`, `advisors`, `solutions`, `media_items`, `faqs`) and `INSERT` into `leads`; `anon` must never `SELECT`/`UPDATE`/`DELETE` `leads` or mutate content/storage.
- **Required deliverables:** Clean TypeScript build (`npx tsc --noEmit`), passing `npm test` and `npm run build`, complete `supabase_schema.sql`, `.env.example`, and step-by-step Vietnamese `README.md`.

## Review Focus

- **Missing Supabase env vars on first boot:** `getLandingPageData()` must fall back to `DEFAULT_LANDING_DATA`, and `POST /api/leads` must return HTTP `503` with a clear Vietnamese message instead of crashing with an unhandled exception.
- **Placeholder `"Bổ sung sau"` in contact/embed fields:** `normalizePhoneHref()`, `normalizeExternalHref()`, and `extractGoogleMapsUrl()` must treat `"Bổ sung sau"`, empty strings, and `javascript:`/`http:` URLs as inactive/null so Public buttons and iframes never produce broken or unsafe links.
- **Diverse video URL formats:** `parseVideoSource()` must handle YouTube (`watch?v=`, `youtu.be/`, `shorts/`), TikTok (`/video/<id>`), Facebook (`videos/`, `reel/`, `fb.watch`), direct `.mp4`/`.webm`/`.mov` files, and unrecognized URLs gracefully.
- **Admin pasting raw `<iframe>` HTML for Google Maps:** `extractGoogleMapsUrl()` must safely extract and validate the `https://` `src` attribute from an `<iframe>` string or accept a direct Google Maps embed URL.
- **Oversized or invalid uploads in Admin:** `uploadMediaFile()` must verify allowed image/video MIME types and enforce a clear 25MB limit for uploaded video files (5MB for images) with Vietnamese error messages.

---

## File Structure

- `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `.env.example` — App configuration, test runner, and env template.
- `public/images/*.jpg` — 6 cleaned images processed from `e:/coder/BaoViet/images/` (3 stage photos + 3 border-cropped screenshots).
- `supabase_schema.sql` — Tables, RLS policies, `media` bucket + storage policies, and seed data.
- `src/types/cms.ts` — Shared TypeScript interfaces (`SiteSettings`, `Advisor`, `Solution`, `MediaItem`, `FaqItem`, `LeadItem`, `LandingPageData`).
- `src/lib/defaults.ts` — Fallback `DEFAULT_LANDING_DATA` matching schema seeds.
- `src/lib/video.ts` — `parseVideoSource(url)` for direct video & YouTube/TikTok/Facebook embeds.
- `src/lib/sanitize.ts` — `extractGoogleMapsUrl`, `normalizePhoneHref`, `normalizeExternalHref`, `validateLeadInput`.
- `src/lib/supabase/config.ts`, `client.ts`, `server.ts`, `storage.ts` — Env guard, browser/server clients (`@supabase/ssr`), and `media` bucket upload helper.
- `src/middleware.ts` — Cookie session refresh for `/quan-tri-thien-hoang` without exposing/blocking `/`.
- `src/lib/data.ts` — `getLandingPageData()` with Supabase SSR query + fallback.
- `src/app/api/leads/route.ts` — `POST /api/leads` validation + Supabase insert.
- `src/app/layout.tsx`, `src/app/globals.css`, `src/app/robots.ts`, `src/app/page.tsx` — Root font/theme, `robots.txt`, and Public landing entry.
- `src/components/public/*` — `Header.tsx`, `HeroSection.tsx`, `AdvisorsSection.tsx`, `SolutionsSection.tsx`, `MediaGallerySection.tsx`, `FaqSection.tsx`, `LeadFormSection.tsx`, `FloatingActions.tsx`, `Footer.tsx`, `LandingPageClient.tsx`, `ImagePlaceholder.tsx`.
- `src/app/quan-tri-thien-hoang/page.tsx` + `src/components/admin/*` — `AdminLoginForm.tsx`, `AdminDashboard.tsx`, `GeneralAdvisorsTab.tsx`, `SolutionsFaqTab.tsx`, `MediaLibraryTab.tsx`, `LeadsTab.tsx`.
- `tests/*.test.ts` — Vitest unit suites for defaults, video parser, sanitizers/lead validation, data loader fallback, and leads API.
- `README.md` — Step-by-step Vietnamese deployment & setup guide.

---

### Task 1: Project Scaffolding, Brand Theme & Processed Initial Images

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `.env.example`
- Create: `src/app/layout.tsx`, `src/app/globals.css`, `src/app/robots.ts`
- Create: `public/images/hero-thien-hoang-q1.jpg`, `public/images/activity-q3.jpg`, `public/images/activity-sao-viet.jpg`, `public/images/activity-award-2021.jpg`, `public/images/activity-top10-2026.jpg`, `public/images/activity-30-years.jpg`

**Interfaces:**
- Produces: Next.js App Router workspace with `vitest` configured, CSS variables `--bv-primary: #005BAA`, `--bv-accent: #FDB913`, `--bv-dark: #003366`, `--bv-surface: #F4F7FA`, `robots.ts` disallowing `/quan-tri-thien-hoang`, and 6 cleaned `.jpg` assets in `public/images/`.

- [ ] **Step 1: Initialize Git repository (if missing) and scaffold Next.js TypeScript + Tailwind project**

Note: `e:\coder\BaoViet` already contains `images/`, `gemini.md`, and `docs/`. Scaffold Next.js into a temporary subdirectory or initialize `package.json` directly so existing files are not overwritten, then install dependencies:
`next`, `react`, `react-dom`, `lucide-react`, `@supabase/supabase-js`, `@supabase/ssr`, and devDependencies `typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `tailwindcss`, `@tailwindcss/postcss`, `vitest`, `@vitejs/plugin-react`.

- [ ] **Step 2: Configure `vitest.config.ts`, `next.config.ts` (allowing remote Supabase images), and `.env.example`**

`.env.example` defines:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

- [ ] **Step 3: Process the 6 images from `e:/coder/BaoViet/images/` into `public/images/`**

Copy the 3 clean stage photos directly (`hero-thien-hoang-q1.jpg`, `activity-q3.jpg`, `activity-sao-viet.jpg`). Use `.NET System.Drawing` in PowerShell to auto-crop the dark top/bottom phone screenshot borders from the 3 screenshot images (`activity-award-2021.jpg`, `activity-top10-2026.jpg`, `activity-30-years.jpg`) and visually inspect the cropped outputs with `read_file` to verify no status bar or nav bar remains.

- [ ] **Step 4: Write `src/app/globals.css`, `src/app/layout.tsx`, and `src/app/robots.ts`**

- `layout.tsx` loads `Be_Vietnam_Pro` and `Inter` from `next/font/google`, sets `lang="vi"`, and sets Public metadata for *Nhóm Thiên Hoàng – Bảo Việt Nhân thọ Gia Lai*.
- `globals.css` configures `scroll-behavior: smooth;` and Bao Việt theme tokens.
- `robots.ts` returns `{ rules: [{ userAgent: '*', allow: '/', disallow: '/quan-tri-thien-hoang' }] }`.

- [ ] **Step 5: Write a smoke test in `tests/setup.test.ts` verifying all 6 `public/images/*.jpg` files exist and `.env.example` contains both Supabase keys**

```ts
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("project setup", () => {
  it("contains all 6 prepared public images and .env.example keys", () => {
    const expectedImages = [
      "hero-thien-hoang-q1.jpg",
      "activity-q3.jpg",
      "activity-sao-viet.jpg",
      "activity-award-2021.jpg",
      "activity-top10-2026.jpg",
      "activity-30-years.jpg",
    ];
    for (const img of expectedImages) {
      expect(existsSync(path.join(process.cwd(), "public/images", img))).toBe(true);
    }
    const envExample = readFileSync(path.join(process.cwd(), ".env.example"), "utf8");
    expect(envExample).toContain("NEXT_PUBLIC_SUPABASE_URL=");
    expect(envExample).toContain("NEXT_PUBLIC_SUPABASE_ANON_KEY=");
  });
});
```

- [ ] **Step 6: Run `npx vitest run tests/setup.test.ts` and `npx tsc --noEmit` to verify Task 1 passes, then commit**

---

### Task 2: Database Schema (`supabase_schema.sql`), CMS Types & Default Fallback Data

**Files:**
- Create: `supabase_schema.sql`
- Create: `src/types/cms.ts`
- Create: `src/lib/defaults.ts`
- Test: `tests/defaults.test.ts`

**Interfaces:**
- Produces:
  - `SiteSettings`, `Advisor`, `Solution`, `MediaItem`, `FaqItem`, `LeadItem`, `LandingPageData` in `src/types/cms.ts`
  - `DEFAULT_LANDING_DATA: LandingPageData` in `src/lib/defaults.ts`
  - Complete idempotent `supabase_schema.sql` with tables, RLS, storage bucket `media`, storage policies, and seed rows.

- [ ] **Step 1: Write the failing test `tests/defaults.test.ts`**

```ts
import { describe, expect, it } from "vitest";
import { DEFAULT_LANDING_DATA } from "@/lib/defaults";

describe("DEFAULT_LANDING_DATA", () => {
  it("matches spec placeholders and seed requirements", () => {
    expect(DEFAULT_LANDING_DATA.settings.hero_title).toBe(
      "Bảo vệ tài chính vững chắc – Đồng hành trọn đời cùng gia đình Gia Lai"
    );
    expect(DEFAULT_LANDING_DATA.settings.hero_subtitle).toBe("Bổ sung sau");
    expect(DEFAULT_LANDING_DATA.advisors).toHaveLength(2);
    expect(DEFAULT_LANDING_DATA.advisors[0].full_name).toBe("Bổ sung sau");
    expect(DEFAULT_LANDING_DATA.solutions.map((s) => s.title)).toEqual([
      "Bảo vệ thu nhập người trụ cột",
      "Quỹ học vấn cho con",
      "Chăm sóc sức khỏe & Bệnh hiểm nghèo",
      "Hưu trí an nhàn",
    ]);
    expect(DEFAULT_LANDING_DATA.mediaItems).toHaveLength(6);
    expect(DEFAULT_LANDING_DATA.faqs.length).toBeGreaterThanOrEqual(4);
  });
});
```

- [ ] **Step 2: Run `npx vitest run tests/defaults.test.ts` and verify it fails**

Expected: FAIL because `@/lib/defaults` does not exist.

- [ ] **Step 3: Create `src/types/cms.ts` and `src/lib/defaults.ts`**

Define clean TypeScript types matching database columns and export `DEFAULT_LANDING_DATA` with `"Bổ sung sau"` placeholders, 4 exact solution titles, 4 sample Vietnamese FAQs, and 6 seeded image items pointing to `/images/...`.

- [ ] **Step 4: Create `supabase_schema.sql`**

Include:
- `site_settings`, `advisors`, `solutions`, `media_items`, `faqs`, `leads` tables (`IF NOT EXISTS` + `gen_random_uuid()`).
- `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` on all 6 tables.
- Strict policies: `anon, authenticated` `SELECT` on the 5 public tables; `authenticated` `ALL` on all 6 tables; `anon` `INSERT` only on `leads` with `char_length(trim(full_name)) > 0 AND char_length(trim(phone)) > 0`.
- `INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true) ON CONFLICT (id) DO NOTHING;` + `storage.objects` policies allowing public `SELECT` and `authenticated` `INSERT/UPDATE/DELETE` on `bucket_id = 'media'`.
- Seed inserts (`ON CONFLICT DO NOTHING` / conditional seed) matching `DEFAULT_LANDING_DATA`.

- [ ] **Step 5: Run `npx vitest run tests/defaults.test.ts` and verify it passes, then commit**

---

### Task 3: Pure Helpers — Video Embed Parser, Contact/Maps Sanitizers & Lead Validator

**Files:**
- Create: `src/lib/video.ts`
- Create: `src/lib/sanitize.ts`
- Test: `tests/video.test.ts`, `tests/sanitize.test.ts`

**Interfaces:**
- Produces:
  - `parseVideoSource(rawUrl: string): { kind: 'direct' | 'embed' | 'external' | 'invalid'; embedUrl: string; provider: 'mp4' | 'youtube' | 'tiktok' | 'facebook' | 'link' | 'none' }` in `src/lib/video.ts`
  - `extractGoogleMapsUrl(input: string): string | null` in `src/lib/sanitize.ts`
  - `normalizePhoneHref(phone: string): string | null` in `src/lib/sanitize.ts`
  - `normalizeExternalHref(url: string): string | null` in `src/lib/sanitize.ts`
  - `validateLeadInput(input: { full_name?: unknown; phone?: unknown; birth_year?: unknown; solution_interest?: unknown; preferred_advisor?: unknown }): { valid: true; data: LeadPayload } | { valid: false; error: string }` in `src/lib/sanitize.ts`

- [ ] **Step 1: Write failing tests in `tests/video.test.ts` and `tests/sanitize.test.ts`**

Include tests for all Review Focus cases:
- YouTube `watch?v=`, `youtu.be/`, `youtube.com/shorts/` -> `youtube-nocookie.com/embed/...`
- TikTok `https://www.tiktok.com/@user/video/7123456789` -> `https://www.tiktok.com/embed/v2/7123456789`
- Facebook `https://www.facebook.com/watch/?v=123` or `fb.watch/...` -> `https://www.facebook.com/plugins/video.php?href=...`
- Direct `.mp4` / `.webm` / Supabase storage URL -> `kind: 'direct'`
- `javascript:alert(1)` or `"Bổ sung sau"` -> `invalid` / `null`
- `extractGoogleMapsUrl('<iframe src="https://www.google.com/maps/embed?pb=abc"></iframe>')` -> returns `https://www.google.com/maps/embed?pb=abc`, while `javascript:` or non-`https:` returns `null`.
- `normalizePhoneHref("Bổ sung sau")` -> `null`; `normalizePhoneHref("0912 345 678")` -> `"tel:0912345678"`.
- `validateLeadInput` rejects empty name, invalid phone (`"abc"`), out-of-range `birth_year` (`1800`), and accepts valid payload.

- [ ] **Step 2: Run `npx vitest run tests/video.test.ts tests/sanitize.test.ts` and verify they fail**

- [ ] **Step 3: Implement `src/lib/video.ts` and `src/lib/sanitize.ts`**

Keep both modules pure, small, and single-purpose with shallow nesting.

- [ ] **Step 4: Run `npx vitest run tests/video.test.ts tests/sanitize.test.ts` and verify all pass, then commit**

---

### Task 4: Supabase Clients, Auth Middleware, Public Data Loader & Lead API

**Files:**
- Create: `src/lib/supabase/config.ts`, `src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/storage.ts`
- Create: `src/middleware.ts`
- Create: `src/lib/data.ts`
- Create: `src/app/api/leads/route.ts`
- Test: `tests/data-and-leads.test.ts`

**Interfaces:**
- Consumes: `DEFAULT_LANDING_DATA` (`@/lib/defaults`), `validateLeadInput` (`@/lib/sanitize`)
- Produces:
  - `hasSupabaseEnv(): boolean`
  - `createSupabaseBrowserClient()`
  - `createSupabaseServerClient()`
  - `uploadMediaFile(supabase, file: File, folder: string): Promise<{ url?: string; error?: string }>`
  - `getLandingPageData(): Promise<LandingPageData>`
  - `POST /api/leads` returning JSON `{ ok: true, message: string }` (`201`) or `{ ok: false, error: string }` (`400` / `503`)

- [ ] **Step 1: Write failing tests in `tests/data-and-leads.test.ts`**

Test:
- `getLandingPageData()` returns `DEFAULT_LANDING_DATA` when `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` are unset.
- `POST /api/leads` returns `400` when `full_name` or `phone` is missing/invalid, and returns `503` with a clear Vietnamese message when Supabase env is not configured.
- `uploadMediaFile` rejects unsupported MIME types and oversized videos (`> 25MB`) / images (`> 5MB`) before calling Supabase Storage.

- [ ] **Step 2: Run `npx vitest run tests/data-and-leads.test.ts` and verify it fails**

- [ ] **Step 3: Implement Supabase helpers, `src/middleware.ts`, `src/lib/data.ts`, and `src/app/api/leads/route.ts`**

- `middleware.ts` runs `@supabase/ssr` `updateSession` specifically on `/quan-tri-thien-hoang/:path*` so Public `/` stays zero-overhead and never exposes auth redirects.
- `getLandingPageData()` queries all 5 public tables in parallel when env exists, falling back cleanly per-table or globally to `DEFAULT_LANDING_DATA` if empty/errored.

- [ ] **Step 4: Run `npx vitest run tests/data-and-leads.test.ts` and verify it passes, then commit**

---

### Task 5: Public Landing Page Components & Main Page (`/`)

**Files:**
- Create: `src/components/public/ImagePlaceholder.tsx`
- Create: `src/components/public/Header.tsx`
- Create: `src/components/public/HeroSection.tsx`
- Create: `src/components/public/AdvisorsSection.tsx`
- Create: `src/components/public/SolutionsSection.tsx`
- Create: `src/components/public/MediaGallerySection.tsx`
- Create: `src/components/public/FaqSection.tsx`
- Create: `src/components/public/LeadFormSection.tsx`
- Create: `src/components/public/FloatingActions.tsx`
- Create: `src/components/public/Footer.tsx`
- Create: `src/components/public/LandingPageClient.tsx`
- Create: `src/app/page.tsx`
- Test: `tests/public-guard.test.ts`

**Interfaces:**
- Consumes: `LandingPageData` (`@/types/cms`), `getLandingPageData` (`@/lib/data`), `parseVideoSource` (`@/lib/video`), `extractGoogleMapsUrl`, `normalizePhoneHref`, `normalizeExternalHref` (`@/lib/sanitize`)
- Produces: Mobile-first Public Landing Page at `/` with alternating `#FFFFFF` / `#F4F7FA` sections, solution pre-fill into Lead Form, Lightbox modal, Video embed/player, floating action buttons, and 5-taps-in-3s hidden Footer shortcut to `/quan-tri-thien-hoang`.

- [ ] **Step 1: Write `tests/public-guard.test.ts` (static + helper guard ensuring zero Login/Admin text leaks into Public components and 5-tap timing helper behaves accurately)**

Extract a tiny pure `trackSecretTap(timestamps: number[], now: number, windowMs = 3000, requiredTaps = 5)` helper used by `Footer.tsx` and test it in `tests/public-guard.test.ts` (e.g., 4 taps don't trigger, 5 taps within 3s trigger, 5 taps spread over >3s don't trigger). Also assert Public components contain no `"Đăng nhập"` or `"Quản trị"` visible strings.

- [ ] **Step 2: Run `npx vitest run tests/public-guard.test.ts` and verify it fails**

- [ ] **Step 3: Implement all Public components cleanly**

Key UX details:
- **Header:** Sticky `#FFFFFF` with `#005BAA` brand **Nhóm Thiên Hoàng** (*Bảo Việt Nhân thọ Gia Lai*), smooth-scroll anchors (`#gioi-thieu`, `#giai-phap`, `#hoat-dong`, `#hoi-dap`, `#lien-he`), mobile hamburger drawer, `#FDB913` CTA `"Nhận tư vấn"`.
- **Hero:** Full-width responsive banner with `#005BAA`/`#003366` overlay or clean 2-column desktop / stacked mobile layout showing `hero_image_url` (or `ImagePlaceholder` `16:9`), `hero_title`, `hero_subtitle`, CTA `"Nhận bảng minh họa miễn phí"`.
- **Advisors:** 2 balanced cards (`grid-cols-1 md:grid-cols-2`), `3:4` portrait (`ImagePlaceholder` `Gợi ý: Tỷ lệ 3:4 (600×800px)` when empty), Name, Title, Agent code, Bio, `Gọi điện` & `Nhắn Zalo` buttons (disabled gracefully with `"Chưa cập nhật"` tooltip/label when `"Bổ sung sau"`).
- **Solutions:** 4 cards (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`), `4:3` image/placeholder, bullet highlights, `"Tư vấn gói này"` button that sets `selectedSolution` and scrolls smoothly to `#dang-ky`.
- **Media Gallery:** Tabs `Hình ảnh` / `Video`, Lightbox modal with ESC + close button for images, `parseVideoSource()` rendering `<video>` or responsive `16:9` iframe for YouTube/TikTok/Facebook.
- **FAQ:** Accessible Accordion (`aria-expanded`).
- **Lead Form (`#dang-ky`):** Controlled `solution_interest` synced with `"Tư vấn gói này"`, advisor selector (`Tư vấn viên 1` / `Tư vấn viên 2` / `Bất kỳ`, displaying advisor names if updated), submits to `POST /api/leads`, displays clear green success card.
- **Floating Actions & Footer:** Zalo/Phone/Messenger buttons bottom-right (rendered only when normalized href is valid); `#003366` Footer with office address, Google Maps iframe (or clean placeholder if null), mandatory legal disclaimer verbatim from `gemini.md`, and copyright line attaching `onClick` with `trackSecretTap` (no `cursor-pointer` or hover cue).

- [ ] **Step 4: Wire `src/app/page.tsx` (`export const dynamic = 'force-dynamic'`) and run `npx vitest run tests/public-guard.test.ts` + `npx tsc --noEmit`, then commit**

---

### Task 6: Hidden Admin CMS (`/quan-tri-thien-hoang`)

**Files:**
- Create: `src/app/quan-tri-thien-hoang/page.tsx`
- Create: `src/components/admin/AdminLoginForm.tsx`
- Create: `src/components/admin/AdminDashboard.tsx`
- Create: `src/components/admin/GeneralAdvisorsTab.tsx`
- Create: `src/components/admin/SolutionsFaqTab.tsx`
- Create: `src/components/admin/MediaLibraryTab.tsx`
- Create: `src/components/admin/LeadsTab.tsx`

**Interfaces:**
- Consumes: `createSupabaseServerClient`, `createSupabaseBrowserClient`, `hasSupabaseEnv`, `uploadMediaFile`, `extractGoogleMapsUrl`, `LandingPageData`, `LeadItem`
- Produces: Hidden `/quan-tri-thien-hoang` page (`robots: { index: false, follow: false }`) with single-admin login form and mobile-first 4-tab Vietnamese CMS.

- [ ] **Step 1: Create `src/app/quan-tri-thien-hoang/page.tsx`**

- Export `metadata` with `robots: { index: false, follow: false }`.
- Export `dynamic = 'force-dynamic'`.
- If `!hasSupabaseEnv()`, render a clear Vietnamese setup notice explaining how to copy `.env.example` -> `.env.local` and run `supabase_schema.sql`.
- Check `supabase.auth.getUser()`. If unauthenticated, render `<AdminLoginForm />`. If authenticated, fetch all CMS data + `leads` (ordered newest first) and render `<AdminDashboard />`.

- [ ] **Step 2: Create `AdminLoginForm.tsx`**

- Email + Password fields only, Vietnamese labels, **zero** sign-up or forgot-password public clutter. Calls `supabase.auth.signInWithPassword({ email, password })` and `router.refresh()`.

- [ ] **Step 3: Create `AdminDashboard.tsx` and the 4 Admin tabs**

- Top bar: *"Quản trị Nhóm Thiên Hoàng"*, **"Xem trang web"** (`/`), **"Đăng xuất"** (`supabase.auth.signOut()` + `router.refresh()`).
- Mobile-friendly horizontal scrollable / 2x2 tab switcher:
  1. **Thông tin & TVV:** Edit `site_settings` (Hero title/subtitle/image upload, Zalo/Phone/Messenger, office address, Google Maps iframe/URL input using `extractGoogleMapsUrl`) and both `advisors` (name, title, code, bio, phone, zalo, portrait upload).
  2. **Giải pháp & Hỏi đáp:** CRUD `solutions` (title, image upload, newline-separated highlights, sort order) and CRUD `faqs` (question, answer, sort order).
  3. **Ảnh & Video:** Upload image (`<= 5MB`) or lightweight video (`<= 25MB`) to `media` bucket, OR paste YouTube/TikTok/Facebook URL, plus title, published date, description, and delete.
  4. **Khách hàng:** Filter tabs (`Tất cả`, `Mới`, `Đã liên hệ`), cards with full lead details, quick `tel:` call link, toggle status (`Mới` <-> `Đã liên hệ`), and confirmed delete.

- [ ] **Step 4: Run `npx tsc --noEmit` and `npm run build` to confirm all server/client boundaries and types compile cleanly, then commit**

---

### Task 7: Deployment Guide (`README.md`) & End-to-End Verification

**Files:**
- Create: `README.md`

**Interfaces:**
- Produces: Complete Vietnamese `README.md` covering local run, Supabase project creation, running `supabase_schema.sql`, creating the single Admin user & disabling Public Sign-up, deploying to Vercel, and attaching a custom domain.

- [ ] **Step 1: Write `README.md` in Vietnamese covering every required step from `gemini.md` Section 6**

- [ ] **Step 2: Run full verification suite after final edits**
- `npm test` (all Vitest suites pass, 0 skipped)
- `npx tsc --noEmit` (0 errors)
- `npm run build` (clean production build)

- [ ] **Step 3: Start dev/production server briefly and verify live HTTP responses & HTML**
- Confirm `/` renders HTTP `200`, contains no `"Đăng nhập"` / `"Quản trị"` text, and references the 6 `/images/*.jpg` assets.
- Confirm `/quan-tri-thien-hoang` renders HTTP `200` with `noindex, nofollow` meta and no sign-up UI.
- Confirm `/robots.txt` disallows `/quan-tri-thien-hoang`.

- [ ] **Step 4: Final commit**

import { DEFAULT_LANDING_DATA } from "@/lib/defaults";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import type {
  Advisor,
  FaqItem,
  LandingPageData,
  MediaItem,
  SiteSettings,
  Solution,
} from "@/types/cms";

export async function getLandingPageData(): Promise<LandingPageData> {
  const supabase = createSupabaseAnonClient();
  if (!supabase) {
    return DEFAULT_LANDING_DATA;
  }

  try {
    const [settingsRes, advisorsRes, solutionsRes, mediaRes, faqsRes] =
      await Promise.all([
        supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
        supabase.from("advisors").select("*").order("sort_order", { ascending: true }),
        supabase
          .from("solutions")
          .select("*")
          .eq("is_active", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("media_items")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("published_date", { ascending: false }),
        supabase.from("faqs").select("*").order("sort_order", { ascending: true }),
      ]);

    const settings = (settingsRes.data as SiteSettings | null) ?? DEFAULT_LANDING_DATA.settings;
    const advisors =
      advisorsRes.data && advisorsRes.data.length > 0
        ? (advisorsRes.data as Advisor[])
        : DEFAULT_LANDING_DATA.advisors;
    const solutions =
      solutionsRes.data && solutionsRes.data.length > 0
        ? (solutionsRes.data as Solution[])
        : DEFAULT_LANDING_DATA.solutions;
    const mediaItems =
      mediaRes.data && mediaRes.data.length > 0
        ? (mediaRes.data as MediaItem[])
        : DEFAULT_LANDING_DATA.mediaItems;
    const faqs =
      faqsRes.data && faqsRes.data.length > 0
        ? (faqsRes.data as FaqItem[])
        : DEFAULT_LANDING_DATA.faqs;

    return { settings, advisors, solutions, mediaItems, faqs };
  } catch {
    return DEFAULT_LANDING_DATA;
  }
}

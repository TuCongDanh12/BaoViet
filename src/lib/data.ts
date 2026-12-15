import { resolveRowsOrFallback, sortMediaItemsForDisplay } from "@/lib/cms-utils";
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

export { resolveRowsOrFallback, sortMediaItemsForDisplay };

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
          .order("published_date", { ascending: false })
          .order("created_at", { ascending: false })
          .order("sort_order", { ascending: true }),
        supabase.from("faqs").select("*").order("sort_order", { ascending: true }),
      ]);

    const settings =
      !settingsRes.error && settingsRes.data
        ? (settingsRes.data as SiteSettings)
        : DEFAULT_LANDING_DATA.settings;

    return {
      settings,
      advisors: resolveRowsOrFallback(
        advisorsRes as { data: Advisor[] | null; error: unknown },
        DEFAULT_LANDING_DATA.advisors
      ),
      solutions: resolveRowsOrFallback(
        solutionsRes as { data: Solution[] | null; error: unknown },
        DEFAULT_LANDING_DATA.solutions
      ),
      mediaItems: sortMediaItemsForDisplay(
        resolveRowsOrFallback(
          mediaRes as { data: MediaItem[] | null; error: unknown },
          DEFAULT_LANDING_DATA.mediaItems
        )
      ),
      faqs: resolveRowsOrFallback(
        faqsRes as { data: FaqItem[] | null; error: unknown },
        DEFAULT_LANDING_DATA.faqs
      ),
    };
  } catch {
    return DEFAULT_LANDING_DATA;
  }
}

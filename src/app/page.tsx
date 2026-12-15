import { LandingPageClient } from "@/components/public/LandingPageClient";
import { getLandingPageData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getLandingPageData();
  return <LandingPageClient data={data} />;
}

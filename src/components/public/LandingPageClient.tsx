"use client";

import { useState } from "react";
import type { LandingPageData } from "@/types/cms";
import { AdvisorsSection } from "./AdvisorsSection";
import { FaqSection } from "./FaqSection";
import { FloatingActions } from "./FloatingActions";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { LeadFormSection } from "./LeadFormSection";
import { MediaGallerySection } from "./MediaGallerySection";
import { SolutionsSection } from "./SolutionsSection";

interface LandingPageClientProps {
  data: LandingPageData;
}

export function LandingPageClient({ data }: LandingPageClientProps) {
  const [selectedSolution, setSelectedSolution] = useState(
    data.solutions[0]?.title ?? ""
  );

  function handleSelectSolution(solutionTitle: string) {
    setSelectedSolution(solutionTitle);
    const target = document.getElementById("dang-ky");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection
          title={data.settings.hero_title}
          subtitle={data.settings.hero_subtitle}
          imageUrl={data.settings.hero_image_url}
        />
        <AdvisorsSection advisors={data.advisors} />
        <SolutionsSection
          solutions={data.solutions}
          onSelectSolution={handleSelectSolution}
        />
        <MediaGallerySection mediaItems={data.mediaItems} />
        <FaqSection faqs={data.faqs} />
        <LeadFormSection
          solutions={data.solutions}
          advisors={data.advisors}
          selectedSolution={selectedSolution}
          onChangeSelectedSolution={setSelectedSolution}
        />
      </main>
      <Footer settings={data.settings} />
      <FloatingActions settings={data.settings} />
    </div>
  );
}

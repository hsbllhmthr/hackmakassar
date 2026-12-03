import { useDocumentHead } from "@/hooks/useDocumentHead";
import { PixelGridBackdrop } from "@/components/ui/PixelGridBackdrop";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { SaveTheDateSection } from "@/sections/SaveTheDateSection";
import { OrganizersSection } from "@/sections/OrganizersSection";
import { PartnerContributionsSection } from "@/sections/PartnerContributionsSection";
import { WhatYouGetSection } from "@/sections/WhatYouGetSection";
import { ObjectivesSection } from "@/sections/ObjectivesSection";
import { CoCreationSection } from "@/sections/CoCreationSection";
import { ParticipantRequirementsSection } from "@/sections/ParticipantRequirementsSection";
import { TracksSection } from "@/sections/TracksSection";
import { TimelineSection } from "@/sections/TimelineSection";
// import { FaqSection } from "@/sections/FaqSection";
import { CtaSection } from "@/sections/CtaSection";

export function HomePage() {
  useDocumentHead({
    path: "/",
  });

  return (
    <>
      <HeroSection />
      <div className="relative bg-brand-blue">
        <PixelGridBackdrop />
        <AboutSection />
        <SaveTheDateSection />
      </div>
      <OrganizersSection />
      <PartnerContributionsSection />
      <WhatYouGetSection />
      <ObjectivesSection />
      <CoCreationSection />
      <ParticipantRequirementsSection />
      <TracksSection />
      <TimelineSection />
      {/* <FaqSection /> */}
      <CtaSection />
    </>
  );
}

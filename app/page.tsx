import { HeroSection } from '@/components/sections/hero-section'
import { HighlightsSection } from '@/components/sections/highlights-section'
import { AboutSection } from '@/components/sections/about-section'
import { PastWorkSection } from '@/components/sections/past-work-section'
import { VisionMissionSection } from '@/components/sections/vision-mission-section'
import { ExpertsSection } from '@/components/sections/experts-section'

export default function Home() {
  return (
    <>
      <HeroSection />
      <HighlightsSection />
      <AboutSection />
      <PastWorkSection />
      <VisionMissionSection />
      <ExpertsSection />
    </>
  );
}

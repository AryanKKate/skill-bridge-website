import { HeroSection } from '@/components/sections/hero-section'
import { HighlightsSection } from '@/components/sections/highlights-section'
import { WhyChooseUsSection } from '@/components/sections/why-choose-us-section'
import { IndustriesSection } from '@/components/sections/industries-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { AboutSection } from '@/components/sections/about-section'
import { PastWorkSection } from '@/components/sections/past-work-section'
import { VisionMissionSection } from '@/components/sections/vision-mission-section'
import { ExpertsSection } from '@/components/sections/experts-section'
import { ContactCtaSection } from '@/components/sections/contact-cta-section'

export default function Home() {
  return (
    <main className="bg-background">

      {/* Hero Section */}
      <HeroSection />

      {/* Core Services */}
      <HighlightsSection />

      {/* Why Choose Us */}
      <WhyChooseUsSection />

      {/* Industries */}
      <IndustriesSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* About Section */}
      <AboutSection />

      {/* Past Work Section */}
      <PastWorkSection />

      {/* Vision Mission Section */}
      <VisionMissionSection />

      {/* Experts Section */}
      <ExpertsSection />

      {/* Contact CTA Section */}
      <ContactCtaSection />

    </main>
  )
}

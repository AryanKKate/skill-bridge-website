import { HeroSection } from '@/components/sections/hero-section'
import { HighlightsSection } from '@/components/sections/highlights-section'
import { AboutSection } from '@/components/sections/about-section'
import { PastWorkSection } from '@/components/sections/past-work-section'
import { VisionMissionSection } from '@/components/sections/vision-mission-section'
import { ExpertsSection } from '@/components/sections/experts-section'

export default function Home() {
  return (
    <main className="bg-gray-50 py-6">

      <div className="max-w-7xl mx-auto px-4 space-y-6">

        <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
          <HeroSection />
        </div>

        <div className="w-full h-px bg-gray-200" />

        <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
          <HighlightsSection />
        </div>

        <div className="w-full h-px bg-gray-200" />

        <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
          <AboutSection />
        </div>

        <div className="w-full h-px bg-gray-200" />

        <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
          <PastWorkSection />
        </div>

        <div className="w-full h-px bg-gray-200" />

        <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
          <VisionMissionSection />
        </div>

        <div className="w-full h-px bg-gray-200" />

        <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
          <ExpertsSection />
        </div>

      </div>

    </main>
  )
}
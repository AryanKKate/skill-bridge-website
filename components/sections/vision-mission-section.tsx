import { Card } from '@/components/ui/card'
import { Target, Compass } from 'lucide-react'

export function VisionMissionSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Vision & Mission</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our commitment to transforming industrial workforce development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Vision Card */}
          <Card className="p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To build a skilled, disciplined, and self-managed workforce that contributes to manufacturing excellence and sustainable industrial growth.
              </p>
            </div>
          </Card>

          {/* Mission Card */}
          <Card className="p-8 bg-gradient-to-br from-accent/10 to-primary/10 border-accent/20 hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <Compass className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To bridge the gap between education and industry by delivering practical training, placement support, TPM-based manufacturing excellence programs, and industrial solutions that improve capability, productivity, reliability, and employment opportunities.
              </p>
            </div>
          </Card>
        </div>

        {/* Footer Tagline */}
        <div className="mt-12 text-center">
          <p className="text-2xl font-bold text-primary italic">
            &quot;Bridging Skills to Industry Success&quot;
          </p>
        </div>
      </div>
    </section>
  )
}

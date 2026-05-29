import { Card } from '@/components/ui/card'
import { Users, Briefcase, Award, Zap } from 'lucide-react'

const highlights = [
  {
    icon: Users,
    title: 'Industrial Training',
    description: 'Comprehensive programs focused on practical skill development and industry readiness.',
  },
  {
    icon: Briefcase,
    title: 'Placement Support',
    description: 'Strategic placement assistance connecting trained professionals with industry opportunities.',
  },
  {
    icon: Award,
    title: 'Manufacturing Excellence',
    description: 'TPM, SMART concepts, and lean practices for continuous improvement and productivity.',
  },
  {
    icon: Zap,
    title: 'Workforce Development',
    description: 'Building disciplined, skilled, and self-managed teams for sustainable industrial growth.',
  },
]

export function HighlightsSection() {
  return (
    <section className="py-24 bg-background" id="highlights">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-section-title text-foreground">Our Core Focus Areas</h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            Comprehensive solutions designed to bridge the gap between education and industry
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon
            const colors = ['bg-blue-50', 'bg-orange-50', 'bg-purple-50', 'bg-green-50']
            const iconColors = ['text-blue-600', 'text-orange-600', 'text-purple-600', 'text-green-600']
            const bgGradients = ['bg-gradient-to-br from-blue-100 to-blue-50', 'bg-gradient-to-br from-orange-100 to-orange-50', 'bg-gradient-to-br from-purple-100 to-purple-50', 'bg-gradient-to-br from-green-100 to-green-50']
            return (
              <Card
                key={index}
                className={`p-6 transition-all duration-300 border border-gray-200 ${bgGradients[index]} cursor-pointer hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]`}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className={`w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${iconColors[index]}`} />
                  </div>
                  <h3 className="text-card-title text-foreground">{highlight.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

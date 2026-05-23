import { Card } from '@/components/ui/card'
import { CheckCircle } from 'lucide-react'

const methodologies = [
  {
    title: 'TPM',
    subtitle: 'Total Productive Maintenance',
    description: 'Systematic approach to maximize equipment effectiveness and minimize downtime.',
  },
  {
    title: 'SMART',
    subtitle: 'Self Managed Autonomous Reliable Team',
    description: 'Empowering teams with autonomy, responsibility, and continuous learning culture.',
  },
  {
    title: 'Lean',
    subtitle: 'Lean Manufacturing Practices',
    description: 'Eliminating waste, optimizing processes, and creating customer value.',
  },
  {
    title: 'CI',
    subtitle: 'Continuous Improvement Culture',
    description: 'Fostering mindset of ongoing enhancement and innovation at all levels.',
  },
]

export function AboutSection() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl font-bold mb-4 text-foreground">About Skill Bridge</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Skill Bridge Industrial Solutions is a professional training, placement, and industrial supply company dedicated to developing industry-ready manpower and supporting industrial growth through practical skill development and workforce solutions.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We focus on bridging the gap between technical education and real industrial requirements by strengthening industry <span className="font-semibold text-foreground">Culture, Capability</span> building, <span className="font-semibold text-foreground">Productivity</span> improvement, manufacturing excellence, and <span className="font-semibold text-foreground">Cost-effective manufacturing</span> practices.
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-semibold text-foreground">Our approach is based on modern industrial systems:</p>
              <ul className="space-y-2">
                {methodologies.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      <span className="font-semibold text-foreground">{item.title}</span> – {item.subtitle}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Cards */}
          <div className="space-y-4">
            {methodologies.map((item, index) => (
              <Card key={index} className="p-6 bg-background hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary/10 text-primary font-bold text-lg">
                      {item.title}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{item.subtitle}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-primary/5 rounded-lg p-8 border border-primary/10">
          <p className="text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
            We empower industries with practical knowledge, technical expertise, workplace discipline, and industrial professionalism to meet modern manufacturing standards and drive sustainable growth.
          </p>
        </div>
      </div>
    </section>
  )
}

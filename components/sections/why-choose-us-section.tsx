import { Card } from '@/components/ui/card'
import { Users, BookOpen, Target, Briefcase, TrendingUp, Award } from 'lucide-react'

const reasons = [
  {
    icon: Users,
    title: 'Industry Experienced Trainers',
    description: 'Learn from TPM and Lean experts with decades of manufacturing floor experience.',
  },
  {
    icon: BookOpen,
    title: 'Practical Hands-on Learning',
    description: 'Real-world case studies and interactive workshops that translate directly to workplace impact.',
  },
  {
    icon: Target,
    title: 'Manufacturing-Centered Programs',
    description: 'Curriculum designed specifically for automotive, FMCG, engineering, and textile industries.',
  },
  {
    icon: Briefcase,
    title: 'Placement Guidance',
    description: 'Dedicated support connecting graduates with leading organizations seeking skilled professionals.',
  },
  {
    icon: TrendingUp,
    title: 'Productivity Improvement',
    description: 'Solutions that deliver measurable ROI through efficiency gains and waste reduction.',
  },
  {
    icon: Award,
    title: 'Certified Excellence',
    description: 'Industry-recognized certifications that validate competency and career advancement.',
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-section-title text-foreground">Why Choose Skill Bridge</h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            We deliver practical, industry-focused solutions that transform careers and drive organizational excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <Card
                key={index}
                className="p-6 border border-gray-200 bg-gradient-to-br from-gray-50 to-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
              >
                <div className="flex flex-col space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-card-title text-foreground">{reason.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {reason.description}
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

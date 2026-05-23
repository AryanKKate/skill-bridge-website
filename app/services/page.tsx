import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ServiceCard } from '@/components/sections/service-card'
import { SolutionCard } from '@/components/sections/solution-card'
import {
  BookOpen,
  Briefcase,
  Award,
  Users,
  TrendingUp,
  Wrench,
  Lightbulb,
  HeadsetIcon,
  Zap,
  BarChart3,
  Factory,
  DollarSign,
  UserCheck,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services & Solutions - Skill Bridge Industrial Solutions',
  description: 'Comprehensive industrial training, manufacturing excellence programs, and workforce development solutions.',
}

const services = [
  {
    icon: BookOpen,
    title: 'Industrial Training Programs',
    description: 'Comprehensive practical training designed to develop industry-ready skills.',
    benefits: ['Hands-on learning', 'Certification programs', 'Expert instructors'],
  },
  {
    icon: Briefcase,
    title: 'Placement Support',
    description: 'Strategic support connecting trained professionals with industry opportunities.',
    benefits: ['Job placement assistance', 'Interview coaching', 'Industry connections'],
  },
  {
    icon: Award,
    title: 'Manufacturing Excellence',
    description: 'TPM-based programs for continuous improvement and operational excellence.',
    benefits: ['Process optimization', 'Quality enhancement', 'Cost reduction'],
  },
  {
    icon: Users,
    title: 'Workforce Development',
    description: 'Building disciplined, skilled teams for sustainable industrial growth.',
    benefits: ['Team building', 'Leadership development', 'Culture building'],
  },
  {
    icon: TrendingUp,
    title: 'Productivity Improvement',
    description: 'Strategic solutions to maximize operational efficiency and output.',
    benefits: ['Performance metrics', 'Efficiency gains', 'ROI optimization'],
  },
  {
    icon: Wrench,
    title: 'TPM Implementation',
    description: 'Full-scale Total Productive Maintenance program deployment and training.',
    benefits: ['Equipment reliability', 'Downtime reduction', 'Team empowerment'],
  },
  {
    icon: Lightbulb,
    title: 'Skill Development',
    description: 'Specialized skill enhancement programs tailored to industrial requirements.',
    benefits: ['Technical skills', 'Soft skills', 'Advanced training'],
  },
  {
    icon: HeadsetIcon,
    title: 'Industrial Consulting',
    description: 'Expert guidance for manufacturing optimization and organizational development.',
    benefits: ['Strategy consulting', 'Process review', 'Implementation support'],
  },
]

const solutions = [
  {
    icon: Factory,
    title: 'Manufacturing Excellence',
    description: 'Comprehensive approach to achieving world-class manufacturing standards through TPM, lean principles, and continuous improvement culture.',
    color: 'primary' as const,
  },
  {
    icon: Users,
    title: 'Capability Building',
    description: 'Develop organizational and workforce capabilities to meet modern industry challenges and create sustainable competitive advantage.',
    color: 'accent' as const,
  },
  {
    icon: TrendingUp,
    title: 'Productivity Improvement',
    description: 'Strategic initiatives to maximize output, reduce waste, and optimize resource utilization across all operational areas.',
    color: 'primary' as const,
  },
  {
    icon: DollarSign,
    title: 'Cost-Effective Manufacturing',
    description: 'Implement cost reduction strategies without compromising quality through operational excellence and waste elimination.',
    color: 'accent' as const,
  },
  {
    icon: UserCheck,
    title: 'Workforce Optimization',
    description: 'Create self-managed, autonomous teams empowered with right skills, mindset for operational excellence.',
    color: 'primary' as const,
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1a3a52] via-[#1e4462] to-[#162d3f] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-balance">Services & Solutions</h1>
            <p className="text-xl text-white/90 max-w-2xl">
              Comprehensive industrial solutions designed to drive manufacturing excellence and organizational growth
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tailored solutions to enhance your workforce and operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Our Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Strategic approaches to organizational and operational excellence
            </p>
          </div>

          {/* Solutions Grid with Flow */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {solutions.map((solution, index) => (
              <div key={index} className="flex flex-col items-center">
                <SolutionCard {...solution} />
                {index < solutions.length - 1 && (
                  <div className="hidden lg:block mt-4 text-primary font-bold">→</div>
                )}
              </div>
            ))}
          </div>

          {/* Process Flow Description */}
          <div className="mt-16 bg-primary/5 rounded-lg p-8 border border-primary/10">
            <p className="text-center text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Our integrated approach begins with <span className="font-semibold text-foreground">Manufacturing Excellence</span> initiatives, which build organizational <span className="font-semibold text-foreground">Capability</span>, leading to measurable <span className="font-semibold text-foreground">Productivity Improvement</span>, enabling <span className="font-semibold text-foreground">Cost-Effective Manufacturing</span>, and ultimately creating an empowered <span className="font-semibold text-foreground">Workforce</span> ready for sustained growth.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Ready to Transform Your Operations?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact us today to discuss how our services and solutions can drive excellence in your organization.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">Get Started Today</Link>
          </Button>
        </div>
      </section>
    </>
  )
}

import { Card } from '@/components/ui/card'
import { Wrench, ShoppingCart, Cpu, Factory, Package, Zap } from 'lucide-react'

const industries = [
  {
    icon: Wrench,
    name: 'Automotive',
    description: 'Manufacturing excellence for vehicle production and supply chains',
  },
  {
    icon: ShoppingCart,
    name: 'FMCG',
    description: 'Fast-moving goods production with lean manufacturing focus',
  },
  {
    icon: Factory,
    name: 'Engineering',
    description: 'Heavy machinery and precision manufacturing solutions',
  },
  {
    icon: Cpu,
    name: 'Electronics',
    description: 'Assembly and quality control for electronic components',
  },
  {
    icon: Package,
    name: 'Packaging',
    description: 'Efficient packaging line management and TPM implementation',
  },
  {
    icon: Zap,
    name: 'Textile',
    description: 'Process optimization and waste reduction in textile production',
  },
]

export function IndustriesSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-section-title text-foreground">Industries We Serve</h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            Proven expertise across diverse manufacturing sectors with tailored solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon
            return (
              <Card
                key={index}
                className="p-8 border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] flex flex-col items-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-card-title text-foreground font-semibold">{industry.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {industry.description}
                </p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

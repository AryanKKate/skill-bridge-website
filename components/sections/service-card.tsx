import { Card } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  benefits: string[]
}

export function ServiceCard({ icon: Icon, title, description, benefits }: ServiceCardProps) {
  return (
    <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 border-border bg-card hover:bg-card/90 flex flex-col">
      <div className="space-y-4 flex-1">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-foreground uppercase tracking-wide">Key Benefits:</p>
          <ul className="space-y-1">
            {benefits.slice(0, 3).map((benefit, idx) => (
              <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                <span className="text-primary mt-1">▸</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold text-sm">
          Learn More
          <ArrowRight size={16} />
        </button>
      </div>
    </Card>
  )
}

import { Card } from '@/components/ui/card'
import type { LucideIcon } from 'lucide-react'

interface SolutionCardProps {
  icon: LucideIcon
  title: string
  description: string
  color?: 'primary' | 'accent' | 'secondary'
}

export function SolutionCard({
  icon: Icon,
  title,
  description,
  color = 'primary'
}: SolutionCardProps) {

  const bgGradient =
    color === 'primary'
      ? 'from-[#1a3a52]/15 to-[#1a3a52]/5 border-[#1a3a52]/20'
      : 'from-[#ff6b35]/15 to-[#ff6b35]/5 border-[#ff6b35]/20'

  const iconColor =
    color === 'primary'
      ? '#1a3a52'
      : '#ff6b35'

  const iconBgColor =
    color === 'primary'
      ? 'bg-[#1a3a52]/10'
      : 'bg-[#ff6b35]/10'

  return (
    <Card
      className="
p-8
bg-gradient-to-br
hover:shadow-lg
transition-all
duration-300
hover:scale-105
cursor-pointer
border-2
h-[400px]
flex
flex-col
"
    >
      <div className="flex flex-col h-full">

        <div
          className={`
          w-16 h-16
          rounded-full
          ${iconBgColor}
          flex items-center justify-center
          mb-4
        `}
        >
          <Icon
            className="w-8 h-8"
            style={{ color: iconColor }}
          />
        </div>

        <h3 className="text-2xl font-bold text-[#1a3a52] mb-4">
          {title}
        </h3>

        <p className="text-gray-600 leading-relaxed flex-grow">
          {description}
        </p>

      </div>
    </Card>
  )
}
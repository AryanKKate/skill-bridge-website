'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 500, label: 'Professionals Trained', suffix: '+' },
  { value: 50, label: 'Industry Partners', suffix: '+' },
  { value: 90, label: 'Placement Success Rate', suffix: '%' },
  { value: 20, label: 'Specialized Programs', suffix: '+' },
]

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const countRef = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          let current = 0
          const increment = target / 30

          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, 50)

          return () => clearInterval(timer)
        }
      },
      { threshold: 0.1 }
    )

    if (countRef.current) {
      observer.observe(countRef.current)
    }

    return () => observer.disconnect()
  }, [target])

  return (
    <div ref={countRef} className="text-4xl md:text-5xl font-bold text-[#ff6b35]">
      {count}
      <span className="text-3xl md:text-4xl">{suffix}</span>
    </div>
  )
}

export function StatsSection() {
  return (
    <section className="py-20 bg-[#1a3a52] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white">Our Impact</h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Driving manufacturing excellence through skilled workforce development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-2 p-6 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <p className="text-white/90 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

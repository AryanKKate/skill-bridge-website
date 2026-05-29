'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Star, Users } from 'lucide-react'

const defaultTestimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    company: 'Automotive Tier-1 Supplier',
    role: 'Operations Manager',
    content: 'Skill Bridge\'s TPM training transformed our production efficiency by 35%. The practical approach and industry experts made all the difference in our lean journey.',
    rating: 5,
    avatar: '👨‍💼',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    company: 'FMCG Manufacturing',
    role: 'Production Lead',
    content: 'The hands-on workshops and real-world case studies gave our team the confidence to implement process improvements immediately. Highly recommended!',
    rating: 5,
    avatar: '👩‍💼',
  },
  {
    id: 3,
    name: 'Amit Patel',
    company: 'Engineering Solutions Ltd',
    role: 'Plant Manager',
    content: 'Outstanding training program with excellent follow-up support. Our equipment utilization improved significantly after implementing the concepts taught.',
    rating: 5,
    avatar: '👨‍🔧',
  },
]

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState(defaultTestimonials)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch('/api/testimonials')
        if (response.ok) {
          const data = await response.json()
          if (data.length > 0) {
            setTestimonials(data)
          }
        }
      } catch (error) {
        console.log('[v0] Using default testimonials')
      } finally {
        setLoading(false)
      }
    }

    fetchTestimonials()
  }, [])

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-section-title text-foreground">Success Stories</h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            Hear from professionals and organizations who've experienced transformative results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="p-6 border border-gray-200 bg-gradient-to-br from-gray-50 to-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] flex flex-col space-y-4"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground leading-relaxed flex-1">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                    <p className="text-muted-foreground text-xs">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground italic">{testimonial.company}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Ready to join section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
            <Users size={16} />
            Join 500+ trained professionals
          </div>
          <p className="text-foreground text-lg">
            Ready to transform your skills and career?
          </p>
        </div>
      </div>
    </section>
  )
}

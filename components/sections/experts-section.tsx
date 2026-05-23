'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Card } from '@/components/ui/card'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Expert {
  id: number
  Name: string
  Subtitle: string
  Description: string
  image: string
}

export function ExpertsSection() {
  const [experts, setExperts] = useState<Expert[]>([])
  const [loading, setLoading] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const fetchExperts = async () => {
      try {
        const response = await fetch('/api/experts')
        const data = await response.json()

        setExperts(data || [])
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }

    fetchExperts()
  }, [])

  const nextCard = () => {
    setActiveIndex((prev) =>
      prev === experts.length - 1 ? 0 : prev + 1
    )
  }

  const prevCard = () => {
    setActiveIndex((prev) =>
      prev === 0 ? experts.length - 1 : prev - 1
    )
  }

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) {
        nextCard()
      } else {
        prevCard()
      }
    }

    window.addEventListener('wheel', handleWheel)

    return () => {
      window.removeEventListener(
        'wheel',
        handleWheel
      )
    }
  }, [experts])

  if (loading) {
    return (
      <section className="py-12 text-center">
        Loading experts...
      </section>
    )
  }

  return (
    <section className="py-12 bg-white overflow-hidden">

      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-[#1a3a52]">
          Our Experts
        </h2>

        <p className="text-gray-600 mt-2">
          Meet our experienced professionals
        </p>
      </div>

      <div className="relative h-[420px] flex justify-center items-center">

        {experts.map((expert, index) => {

          let offset = index - activeIndex

          if (offset > experts.length / 2)
            offset -= experts.length

          if (offset < -experts.length / 2)
            offset += experts.length

          return (
            <Card
              key={expert.id}
              className="absolute w-[300px] transition-all duration-700 shadow-lg"
              style={{
  transform: `
    translateX(${offset * 200}px)
    scale(${offset === 0 ? 1.05 : 0.82})
    rotateY(${offset * -12}deg)
  `,
  opacity:
    offset === 0
      ? 1
      : 0.45,
  zIndex:
    100 - Math.abs(offset),

  filter:
    offset === 0
      ? 'none'
      : 'blur(1px)'
}}
            >
              <div className="p-4 flex flex-col items-center">

                <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-[#1a3a52]">

                  {expert.image ? (
                    <Image
                      src={expert.image}
                      alt={expert.Name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#1a3a52] flex items-center justify-center text-white text-xl font-bold">
                      {expert.Name[0]}
                    </div>
                  )}

                </div>

                <h3 className="mt-3 text-lg font-bold text-[#1a3a52] text-center">
                  {expert.Name}
                </h3>

                <p className="text-[#ff6b35] font-semibold text-sm text-center">
                  {expert.Subtitle}
                </p>

                <p className="text-gray-600 text-center mt-3 text-sm line-clamp-4">
                  {expert.Description}
                </p>

              </div>
            </Card>
          )
        })}

        {/* Previous */}
        <button
          onClick={prevCard}
          className="absolute left-6 p-2 rounded-full bg-white shadow-md hover:scale-110 transition"
        >
          <ChevronLeft size={20}/>
        </button>

        {/* Next */}
        <button
          onClick={nextCard}
          className="absolute right-6 p-2 rounded-full bg-white shadow-md hover:scale-110 transition"
        >
          <ChevronRight size={20}/>
        </button>

      </div>

    </section>
  )
}
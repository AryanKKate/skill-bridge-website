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

    return () =>
      window.removeEventListener(
        'wheel',
        handleWheel
      )
  }, [experts])

  if (loading) {
    return (
      <section className="py-20 text-center">
        Loading experts...
      </section>
    )
  }

  return (
    <section className="py-24 bg-white overflow-hidden">

      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#1a3a52]">
          Our Experts
        </h2>

        <p className="text-gray-600 mt-4">
          Meet our experienced professionals
        </p>
      </div>

      <div className="relative h-[550px] flex justify-center items-center">

        {experts.map((expert, index) => {

          let offset = index - activeIndex

          if (
            offset > experts.length / 2
          )
            offset -= experts.length

          if (
            offset < -experts.length / 2
          )
            offset += experts.length

          return (
            <Card
              key={expert.id}
              className="absolute w-[340px] transition-all duration-700"
              style={{
                transform: `
                  translateX(${offset * 220}px)
                  scale(${offset === 0 ? 1 : 0.8})
                  rotateY(${offset * -20}deg)
                `,
                opacity:
                  offset === 0
                    ? 1
                    : 0.35,
                zIndex:
                  100 - Math.abs(offset)
              }}
            >
              <div className="p-6 flex flex-col items-center">

                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-[#1a3a52]">

                  {expert.image ? (
                    <Image
                      src={expert.image}
                      alt={expert.Name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#1a3a52] flex items-center justify-center text-white">
                      {expert.Name[0]}
                    </div>
                  )}
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#1a3a52]">
                  {expert.Name}
                </h3>

                <p className="text-[#ff6b35] font-semibold text-sm">
                  {expert.Subtitle}
                </p>

                <p className="text-gray-600 text-center mt-4">
                  {expert.Description}
                </p>

              </div>
            </Card>
          )
        })}

        {/* Previous button */}

        <button
          onClick={prevCard}
          className="absolute left-4 p-3 rounded-full bg-white shadow-lg"
        >
          <ChevronLeft />
        </button>

        {/* Next button */}

        <button
          onClick={nextCard}
          className="absolute right-4 p-3 rounded-full bg-white shadow-lg"
        >
          <ChevronRight />
        </button>

      </div>

    </section>
  )
}
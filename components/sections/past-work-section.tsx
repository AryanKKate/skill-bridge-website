'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Card } from '@/components/ui/card'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PastWork {
  id: number
  Company: string
  Description: string
  Date: string
  Location: string
  image_link: string
}

export function PastWorkSection() {
  const [projects, setProjects] = useState<PastWork[]>([])
  const [loading, setLoading] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const fetchPastWork = async () => {
      try {
        const response = await fetch('/api/past-work')

        if (!response.ok)
          throw new Error('Failed to fetch')

        const data = await response.json()

        setProjects(data || [])
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchPastWork()
  }, [])

  const nextCard = () => {
    setActiveIndex((prev) =>
      prev === projects.length - 1 ? 0 : prev + 1
    )
  }

  const prevCard = () => {
    setActiveIndex((prev) =>
      prev === 0 ? projects.length - 1 : prev - 1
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

    window.addEventListener(
      'wheel',
      handleWheel
    )

    return () =>
      window.removeEventListener(
        'wheel',
        handleWheel
      )
  }, [projects])

  if (loading) {
    return (
      <section className="py-20 text-center bg-gray-50">
        Loading past work...
      </section>
    )
  }

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">

      <div className="text-center mb-16">

        <h2 className="text-4xl font-bold mb-4 text-[#1a3a52]">
          Our Past Work
        </h2>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Successful projects and partnerships that demonstrate our expertise
        </p>

      </div>

      <div className="relative h-[600px] flex justify-center items-center">

        {projects.map((project, index) => {

          let offset = index - activeIndex

          if (
            offset > projects.length / 2
          )
            offset -= projects.length

          if (
            offset < -projects.length / 2
          )
            offset += projects.length

          return (
            <Card
              key={project.id}
              className="absolute w-[400px] overflow-hidden transition-all duration-700 shadow-xl"
              style={{
                transform: `
                  translateX(${offset * 250}px)
                  scale(${offset === 0 ? 1 : 0.8})
                  rotateY(${offset * -15}deg)
                `,
                opacity:
                  offset === 0
                    ? 1
                    : 0.3,
                zIndex:
                  100 - Math.abs(offset)
              }}
            >

              <div className="relative h-56 w-full">

                {project.image_link ? (
                  <Image
                    src={project.image_link}
                    alt={project.Company}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#1a3a52] to-[#2d5a7b] flex items-center justify-center">

                    <span className="text-white font-semibold text-center px-4">
                      {project.Company}
                    </span>

                  </div>
                )}

              </div>

              <div className="p-6">

                <h3 className="text-xl font-bold text-[#1a3a52] mb-2">
                  {project.Company}
                </h3>

                <p className="text-gray-600 mb-4">
                  {project.Description}
                </p>

                <div className="space-y-2 text-sm">

                  <p>
                    <span className="font-semibold">
                      Location:
                    </span>{' '}
                    {project.Location}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Date:
                    </span>{' '}
                    {new Date(
                      project.Date
                    ).toLocaleDateString(
                      'en-US',
                      {
                        year: 'numeric',
                        month: 'long'
                      }
                    )}
                  </p>

                </div>

              </div>

            </Card>
          )
        })}

        <button
          onClick={prevCard}
          className="absolute left-5 z-50 bg-white p-3 rounded-full shadow-lg hover:scale-110 transition"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={nextCard}
          className="absolute right-5 z-50 bg-white p-3 rounded-full shadow-lg hover:scale-110 transition"
        >
          <ChevronRight />
        </button>

      </div>

    </section>
  )
}
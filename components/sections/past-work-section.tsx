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
      prev === projects.length - 1
        ? 0
        : prev + 1
    )
  }

  const prevCard = () => {
    setActiveIndex((prev) =>
      prev === 0
        ? projects.length - 1
        : prev - 1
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
      <section className="py-12 text-center bg-gray-50">
        Loading past work...
      </section>
    )
  }

  return (
    <section className="py-12 bg-gray-50 overflow-hidden">

      <div className="text-center mb-8">

        <h2 className="text-3xl font-bold mb-2 text-[#1a3a52]">
          Our Past Work
        </h2>

        <p className="text-gray-600 max-w-xl mx-auto">
          Successful projects and partnerships
        </p>

      </div>

      <div className="relative h-[450px] flex justify-center items-center">

        {projects.map((project, index) => {

          let offset = index - activeIndex

          if (offset > projects.length / 2)
            offset -= projects.length

          if (offset < -projects.length / 2)
            offset += projects.length

          return (
            <Card
              key={project.id}
              className="absolute w-[340px] overflow-hidden transition-all duration-700 shadow-lg"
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

              <div className="relative h-44 w-full">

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

              <div className="p-4">

                <h3 className="text-lg font-bold text-[#1a3a52] mb-2">
                  {project.Company}
                </h3>

                <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                  {project.Description}
                </p>

                <div className="space-y-1 text-xs text-gray-500">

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
          className="absolute left-6 p-2 rounded-full bg-white shadow-md hover:scale-110 transition z-50"
        >
          <ChevronLeft size={20}/>
        </button>

        <button
          onClick={nextCard}
          className="absolute right-6 p-2 rounded-full bg-white shadow-md hover:scale-110 transition z-50"
        >
          <ChevronRight size={20}/>
        </button>

      </div>

    </section>
  )
}
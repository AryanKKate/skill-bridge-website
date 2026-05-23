import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-[#1a3a52] via-[#1e4462] to-[#162d3f] text-white overflow-hidden">

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">

          {/* Left Content */}
          <div className="space-y-6">

            <div className="space-y-3">

              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Bridging Skills to Industry Success
              </h1>

              <p className="text-lg text-white/90">
                Professional training, placement support, and industrial solutions for manufacturing excellence.
              </p>

            </div>

            {/* Divider line BEFORE buttons */}
            <div className="w-160 h-[2px] bg-white/40 rounded-full" />

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">

              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Link href="/services" className="flex items-center gap-2">
                  Explore Services
                  <ArrowRight size={18} />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>

            </div>

          </div>

          {/* Right Visual */}
          <div className="hidden md:flex justify-center">

            <div className="relative w-full max-w-md h-72">

              <div className="absolute inset-0 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20"></div>

              <div className="absolute inset-6 bg-gradient-to-br from-white/20 to-transparent rounded-xl flex items-center justify-center">

                <div className="text-center">

                  <p className="text-white/80 text-base font-semibold">
                    Industrial Excellence Platform
                  </p>

                  <p className="text-white/60 text-sm mt-1">
                    Manufacturing • Training • Solutions
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}
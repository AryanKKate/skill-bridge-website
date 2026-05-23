import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a3a52] via-[#1e4462] to-[#162d3f] text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance">
                Bridging Skills to Industry Success
              </h1>
              <p className="text-xl text-white/90 text-balance">
                Professional training, placement support, and industrial solutions for manufacturing excellence and sustainable growth.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Link href="/services" className="flex items-center gap-2">
                  Explore Services
                  <ArrowRight size={20} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>

            {/* Stats Preview */}
            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/20">
              <div>
                <p className="text-3xl font-bold">500+</p>
                <p className="text-sm text-white/80">Professionals Trained</p>
              </div>
              <div>
                <p className="text-3xl font-bold">90%</p>
                <p className="text-sm text-white/80">Placement Success Rate</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 md:h-full hidden md:flex items-center justify-center">
            <div className="relative w-full h-96">
              <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm border border-white/20"></div>
              <div className="absolute inset-8 bg-gradient-to-br from-white/20 to-transparent rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <p className="text-white/80 text-lg font-semibold">Industrial Excellence Platform</p>
                  <p className="text-white/60 text-sm mt-2">Manufacturing • Training • Solutions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

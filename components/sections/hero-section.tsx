import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Users, Building2, Award, TrendingUp } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-primary via-primary/95 to-secondary text-white overflow-hidden">

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div className="space-y-8">

            <div className="space-y-4">

              <h1 className="text-hero text-white">
                Bridging Skills to Industry Success
              </h1>

              <p className="text-body-lg text-white/90">
                Professional training, placement support, and industrial solutions for manufacturing excellence.
              </p>

            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-accent">500+</p>
                <p className="text-sm text-white/80">Trainees Trained</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-accent">50+</p>
                <p className="text-sm text-white/80">Industry Partners</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-accent">98%</p>
                <p className="text-sm text-white/80">Placement Rate</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-accent">15+</p>
                <p className="text-sm text-white/80">Years Experience</p>
              </div>
            </div>

            {/* Divider line */}
            <div className="w-full h-[1px] bg-white/20" />

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">

              <Button
                asChild
                size="lg"
                className="bg-accent text-primary hover:bg-accent/90 font-semibold"
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Get Training Consultation
                  <ArrowRight size={18} />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Link href="#highlights">
                  Explore Programs
                </Link>
              </Button>

            </div>

          </div>

          {/* Right Visual */}
          <div className="hidden md:flex justify-center">

            <div className="relative w-full max-w-md">

              {/* Background layers */}
              <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm border border-white/20 transform -rotate-3"></div>
              <div className="absolute inset-2 bg-white/5 rounded-2xl border border-white/10 transform rotate-2"></div>

              {/* Main card */}
              <div className="relative bg-gradient-to-br from-white/15 to-white/5 rounded-2xl p-8 backdrop-blur border border-white/20 space-y-6">

                {/* Icon Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col items-center justify-center p-4 bg-white/10 rounded-lg hover:bg-white/15 transition-colors">
                    <Users size={32} className="mb-2 text-accent" />
                    <p className="text-xs text-white/80 text-center">Expert Trainers</p>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-white/10 rounded-lg hover:bg-white/15 transition-colors">
                    <Building2 size={32} className="mb-2 text-accent" />
                    <p className="text-xs text-white/80 text-center">Industry Focus</p>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-white/10 rounded-lg hover:bg-white/15 transition-colors">
                    <Award size={32} className="mb-2 text-accent" />
                    <p className="text-xs text-white/80 text-center">Certification</p>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-white/10 rounded-lg hover:bg-white/15 transition-colors">
                    <TrendingUp size={32} className="mb-2 text-accent" />
                    <p className="text-xs text-white/80 text-center">Career Growth</p>
                  </div>
                </div>

                {/* Text */}
                <div className="text-center space-y-2 border-t border-white/10 pt-4">
                  <p className="text-white/90 font-semibold">
                    Manufacturing Excellence Platform
                  </p>
                  <p className="text-white/60 text-sm">
                    TPM • Lean • Industrial Solutions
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

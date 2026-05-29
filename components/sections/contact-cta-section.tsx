import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react'

export function ContactCtaSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary to-secondary text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6">
          <h2 className="text-section-title text-white">Ready to Transform Your Career?</h2>
          <p className="text-body-lg text-white/90 max-w-2xl mx-auto">
            Connect with our training experts and discover how Skill Bridge can help you achieve your professional goals and drive organizational excellence.
          </p>

          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 mb-8">
            {/* Phone */}
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-3 p-4 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-300 group"
            >
              <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <p className="text-sm text-white/80">Call Us</p>
                <p className="font-semibold">+91 98765 43210</p>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 p-4 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-300 group"
            >
              <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <p className="text-sm text-white/80">WhatsApp</p>
                <p className="font-semibold">Chat with us</p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:info@skillbridge.com"
              className="flex items-center justify-center gap-3 p-4 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-300 group"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <p className="text-sm text-white/80">Email</p>
                <p className="font-semibold">info@skillbridge.com</p>
              </div>
            </a>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button
              asChild
              size="lg"
              className="bg-accent text-primary hover:bg-accent/90 font-semibold"
            >
              <Link href="/contact" className="flex items-center gap-2">
                Book a Free Consultation
                <ArrowRight size={18} />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 font-semibold"
            >
              <Link href="#highlights">
                Explore Programs
              </Link>
            </Button>
          </div>

          {/* Trust badge */}
          <div className="mt-12 pt-8 border-t border-white/20 text-white/80 text-sm">
            <p>✓ Industry-recognized training ✓ 98% placement support ✓ Lifetime access to materials</p>
          </div>
        </div>
      </div>
    </section>
  )
}

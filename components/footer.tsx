import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#1a3a52] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 flex items-center space-x-2">
              {/* <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-[#1a3a52] text-xs font-bold">
                SB
              </div> */}
              <span>Skill Bridge Industrial Solutions</span>
            </h3>
            <p className="text-sm opacity-90">
              Bridging skills to industry success through practical training and workforce solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:opacity-80 transition-opacity">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:opacity-80 transition-opacity">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:opacity-80 transition-opacity">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:opacity-80 transition-opacity">
                  Industrial Training
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80 transition-opacity">
                  Placement Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80 transition-opacity">
                  Manufacturing Excellence
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <a href="mailto:info@skillbridge.com" className="hover:opacity-80 transition-opacity">
                  info@skillbridge.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <a href="tel:+91-XXXXXXXXXX" className="hover:opacity-80 transition-opacity">
                  +91-XXXXXXXXXX
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>Industrial Solutions Hub<br />City, Country</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm opacity-90">
            <p>&copy; 2026 Skill Bridge Industrial Solutions. All rights reserved.</p>
            <p className="mt-4 sm:mt-0">&quot;Bridging Skills to Industry Success&quot;</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

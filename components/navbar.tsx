'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
<nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="flex justify-between items-center h-20">

      {/* Logo */}
      <Link
        href="/"
        className="hover:scale-105 transition-transform duration-300"
      >
        <Image
          src="/logo_final.png"
          alt="Skill Bridge Logo"
          width={100}
          height={100}
          priority
          className="object-contain"
        />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-8">

        <Link
          href="/"
          className="text-primary hover:text-accent transition-all duration-200 font-medium relative group"
        >
          Home
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"/>
        </Link>

        <Link
          href="#highlights"
          className="text-primary hover:text-accent transition-all duration-200 font-medium relative group"
        >
          Services
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"/>
        </Link>

        <Link
          href="/contact"
          className="text-primary hover:text-accent transition-all duration-200 font-medium relative group"
        >
          Contact
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"/>
        </Link>

      </div>

      {/* CTA Button and Mobile Menu Toggle */}
      <div className="flex items-center gap-4">
        <Button
          asChild
          className="hidden md:flex bg-accent text-primary hover:bg-accent/90 font-semibold"
          size="sm"
        >
          <Link href="/contact" className="flex items-center gap-2">
            <Phone size={16} />
            Book Consultation
          </Link>
        </Button>

        {/* Mobile Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-md text-primary hover:bg-gray-100"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

    </div>

    {/* Mobile Menu */}
    {isOpen && (
      <div className="md:hidden pb-4 space-y-4 bg-white/95 backdrop-blur-sm border-t">

        <Link
          href="/"
          className="block text-primary hover:text-accent px-4 py-2 font-medium"
          onClick={() => setIsOpen(false)}
        >
          Home
        </Link>

        <Link
          href="#highlights"
          className="block text-primary hover:text-accent px-4 py-2 font-medium"
          onClick={() => setIsOpen(false)}
        >
          Services
        </Link>

        <Link
          href="/contact"
          className="block text-primary hover:text-accent px-4 py-2 font-medium"
          onClick={() => setIsOpen(false)}
        >
          Contact
        </Link>

        <div className="px-4 pt-2">
          <Button
            asChild
            className="w-full bg-accent text-primary hover:bg-accent/90"
          >
            <Link href="/contact">Book Consultation</Link>
          </Button>
        </div>

      </div>
    )}
  </div>
</nav>
  )
}

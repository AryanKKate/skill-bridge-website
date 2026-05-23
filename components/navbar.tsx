'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
<nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-md">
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
          className="text-gray-700 hover:text-[#1a3a52] transition-all duration-200 font-medium relative group"
        >
          Home
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#1a3a52] to-[#ff6b35] group-hover:w-full transition-all duration-300"/>
        </Link>

        <Link
          href="/services"
          className="text-gray-700 hover:text-[#1a3a52] transition-all duration-200 font-medium relative group"
        >
          Services
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#1a3a52] to-[#ff6b35] group-hover:w-full transition-all duration-300"/>
        </Link>

        <Link
          href="/contact"
          className="text-gray-700 hover:text-[#1a3a52] transition-all duration-200 font-medium relative group"
        >
          Contact
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#1a3a52] to-[#ff6b35] group-hover:w-full transition-all duration-300"/>
        </Link>

      </div>

      {/* Mobile Button */}
      <button
        onClick={toggleMenu}
        className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

    </div>

    {/* Mobile Menu */}
    {isOpen && (
      <div className="md:hidden pb-4 space-y-4 bg-gray-50 border-t">

        <Link
          href="/"
          className="block text-gray-700 hover:text-[#1a3a52] px-2 py-2"
          onClick={() => setIsOpen(false)}
        >
          Home
        </Link>

        <Link
          href="/services"
          className="block text-gray-700 hover:text-[#1a3a52] px-2 py-2"
          onClick={() => setIsOpen(false)}
        >
          Services
        </Link>

        <Link
          href="/contact"
          className="block text-gray-700 hover:text-[#1a3a52] px-2 py-2"
          onClick={() => setIsOpen(false)}
        >
          Contact
        </Link>

      </div>
    )}
  </div>
</nav>
  )
}

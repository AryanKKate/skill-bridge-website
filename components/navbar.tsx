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

        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-200 group"
          >
            <div className="p-2 bg-gradient-to-br from-[#1a3a52] to-[#2d5a7b] rounded-lg shadow-lg group-hover:shadow-xl transition-shadow">
              <Image
                src="/logo_final.png"
                alt="Skill Bridge Logo"
                width={60}
                height={60}
                className="object-contain"
              />
            </div>

            <span className="hidden sm:inline font-bold text-xl text-[#1a3a52] group-hover:text-[#2d5a7b] transition-colors">
              Skill Bridge
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">

            <Link
              href="/"
              className="text-gray-700 hover:text-[#1a3a52] transition-all duration-200 font-medium relative group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#1a3a52] to-[#ff6b35] group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link
              href="/services"
              className="text-gray-700 hover:text-[#1a3a52] transition-all duration-200 font-medium relative group"
            >
              Services
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#1a3a52] to-[#ff6b35] group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link
              href="/contact"
              className="text-gray-700 hover:text-[#1a3a52] transition-all duration-200 font-medium relative group"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#1a3a52] to-[#ff6b35] group-hover:w-full transition-all duration-300"></span>
            </Link>

            {/* <Button
              asChild
              className="bg-[#ff6b35] hover:bg-[#e55a27] text-white"
            >
              <Link href="/contact">
                Get Started
              </Link>
            </Button> */}

          </div>

          {/* Mobile Menu Button */}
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
              className="block text-gray-700 hover:text-[#1a3a52] transition-colors font-medium px-2 py-2"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/services"
              className="block text-gray-700 hover:text-[#1a3a52] transition-colors font-medium px-2 py-2"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>

            <Link
              href="/contact"
              className="block text-gray-700 hover:text-[#1a3a52] transition-colors font-medium px-2 py-2"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>

            {/* <Button asChild className="w-full">
              <Link href="/contact">
                Get Started
              </Link>
            </Button> */}

          </div>
        )}
      </div>
    </nav>
  )
}

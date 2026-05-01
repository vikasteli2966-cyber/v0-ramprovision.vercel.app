"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-forest sticky top-0 z-50 shadow-lg">
      <div className="flex items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="font-serif text-xl text-turmeric md:text-2xl">
          <span className="mr-2">&#127807;</span>
          Shree Ram <span className="text-white">Provision</span>
        </Link>
        
        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-7 md:flex">
          <li>
            <Link href="#categories" className="text-sm font-medium text-white transition-colors hover:text-turmeric">
              Products
            </Link>
          </li>
          <li>
            <Link href="#why" className="text-sm font-medium text-white transition-colors hover:text-turmeric">
              Why Us
            </Link>
          </li>
          <li>
            <Link href="#order" className="text-sm font-medium text-white transition-colors hover:text-turmeric">
              Order Now
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-white/10 px-6 pb-4 md:hidden">
          <ul className="flex flex-col gap-4">
            <li>
              <Link
                href="#categories"
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 text-sm font-medium text-white transition-colors hover:text-turmeric"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href="#why"
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 text-sm font-medium text-white transition-colors hover:text-turmeric"
              >
                Why Us
              </Link>
            </li>
            <li>
              <Link
                href="#order"
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 text-sm font-medium text-white transition-colors hover:text-turmeric"
              >
                Order Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}

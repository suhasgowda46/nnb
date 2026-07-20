"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, Heart, ShoppingCart, User, Menu, X } from "lucide-react"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-[#2E7D32]">
              <path
                d="M12 2C9.5 2 7 4 7 7c0 2.5 2 5 5 8 3-3 5-5.5 5-8 0-3-2.5-5-5-5z"
                fill="currentColor"
              />
              <path d="M12 17c-2-3-5-5-5-8 0-1.5.5-2.8 1.5-3.8" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="font-heading font-bold text-xl text-[#2E7D32]">NNB Products</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#1E293B] hover:text-[#2E7D32] font-medium transition-colors text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-5">
            <button className="text-[#1E293B] hover:text-[#2E7D32] transition-colors p-1.5">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-[#1E293B] hover:text-[#2E7D32] transition-colors p-1.5">
              <Heart className="w-5 h-5" />
            </button>
            <Link href="/cart" className="relative text-[#1E293B] hover:text-[#2E7D32] transition-colors p-1.5">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-[#2E7D32] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                3
              </span>
            </Link>
            <button className="text-[#1E293B] hover:text-[#2E7D32] transition-colors p-1.5">
              <User className="w-5 h-5" />
            </button>
          </div>

          <button
            className="lg:hidden text-[#1E293B] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t bg-white">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-[#1E293B] hover:text-[#2E7D32] font-medium transition-colors py-2"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-5 pt-3 border-t">
              <Search className="w-5 h-5 text-[#1E293B]" />
              <Heart className="w-5 h-5 text-[#1E293B]" />
              <div className="relative">
                <ShoppingCart className="w-5 h-5 text-[#1E293B]" />
                <span className="absolute -top-2 -right-2 bg-[#2E7D32] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  3
                </span>
              </div>
              <User className="w-5 h-5 text-[#1E293B]" />
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
]

const categories = [
  { label: "Milk", href: "/shop?category=milk" },
  { label: "Ghee", href: "/shop?category=ghee" },
  { label: "Paneer", href: "/shop?category=paneer" },
  { label: "Butter", href: "/shop?category=butter" },
  { label: "Fresh Cream", href: "/shop?category=fresh-cream" },
  { label: "Curd", href: "/shop?category=curd" },
  { label: "Cheese", href: "/shop?category=cheese" },
  { label: "Yogurt", href: "/shop?category=yogurt" },
]

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "Youtube" },
]

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-[#4CAF50]">
                <path
                  d="M12 2C9.5 2 7 4 7 7c0 2.5 2 5 5 8 3-3 5-5.5 5-8 0-3-2.5-5-5-5z"
                  fill="currentColor"
                />
                <path d="M12 17c-2-3-5-5-5-8 0-1.5.5-2.8 1.5-3.8" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="font-heading font-bold text-xl">NNB Products</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Farm-fresh dairy products delivered to your doorstep. Premium quality milk, ghee, paneer, butter, and more.
              Freshness you can trust, quality you can taste.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link
                    href={cat.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex items-center gap-3 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/10 hover:bg-[#2E7D32] rounded-full flex items-center justify-center transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <p className="text-gray-400 text-sm">Stay connected for updates and offers.</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <p className="text-center text-gray-500 text-sm">
            &copy; 2026 NNB Products. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

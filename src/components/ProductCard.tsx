"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, Star, ShoppingCart } from "lucide-react"

interface Product {
  id: string
  slug: string
  name: string
  image: string
  price: number
  discountPrice?: number
  originalPrice?: number
  discount?: number
  rating: number
  weightOptions: string[]
  category: string
  inStock?: boolean
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false)
  const [selectedWeight, setSelectedWeight] = useState(product.weightOptions[0])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link
        href={`/shop/${product.slug}`}
        className="group block bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      >
        <div className="relative bg-[#FFF8E7] p-8 flex items-center justify-center">
          {product.discount && (
            <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              {product.discount}% OFF
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault()
              setWishlisted(!wishlisted)
            }}
            className="absolute top-3 right-3 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                wishlisted ? "text-red-500 fill-red-500" : "text-gray-400"
              }`}
            />
          </button>
          <span className="text-7xl group-hover:scale-110 transition-transform duration-500">
            {product.image}
          </span>
        </div>

        <div className="p-5">
          <h3 className="font-heading font-semibold text-[#1E293B] text-base mb-2 line-clamp-1">
            {product.name}
          </h3>

          <div className="flex items-center gap-1 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? "text-[#D4AF37] fill-[#D4AF37]"
                    : "text-gray-200"
                }`}
              />
            ))}
            <span className="text-xs text-gray-400 ml-1">({product.rating})</span>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <span className="font-heading font-bold text-lg text-[#2E7D32]">₹{product.discountPrice || product.price}</span>
            {product.discount && (
              <span className="text-sm text-gray-400 line-through">₹{product.price}</span>
            )}
          </div>

          <div className="relative mb-4">
            <select
              value={selectedWeight}
              onChange={(e) => setSelectedWeight(e.target.value)}
              onClick={(e) => e.preventDefault()}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-[#F8FAFC] text-[#1E293B] outline-none focus:border-[#2E7D32] transition-colors appearance-none cursor-pointer"
            >
              {product.weightOptions.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={(e) => {
              e.preventDefault()
            }}
            className="w-full flex items-center justify-center gap-2 py-3 bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-semibold rounded-lg transition-colors text-sm"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </Link>
    </motion.div>
  )
}

'use client'

import { useState, useMemo } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Star, Heart, ShoppingCart, Minus, Plus, Share2, ChevronLeft, Shield, Truck, RotateCcw } from 'lucide-react'

const allProducts = [
  { id: '1', name: 'Pure Cow Ghee', slug: 'pure-cow-ghee', category: 'Ghee', price: 899, discountPrice: 699, discount: 22, image: '🧈', rating: 4.8, reviews: 124, weightOptions: ['500ml', '1L'], isFeatured: true, isBestSeller: true, inStock: true },
  { id: '2', name: 'Fresh Paneer', slug: 'fresh-paneer', category: 'Paneer', price: 349, discountPrice: 299, discount: 14, image: '🧀', rating: 4.7, reviews: 98, weightOptions: ['250g', '500g'], isFeatured: true, isBestSeller: true, inStock: true },
  { id: '3', name: 'Fresh Cream', slug: 'fresh-cream', category: 'Fresh Cream', price: 179, discountPrice: 149, discount: 17, image: '🥛', rating: 4.6, reviews: 76, weightOptions: ['200ml', '500ml'], isFeatured: true, isBestSeller: true, inStock: true },
  { id: '4', name: 'Full Cream Milk', slug: 'full-cream-milk', category: 'Milk', price: 84, discountPrice: 74, discount: 12, image: '🥛', rating: 4.9, reviews: 256, weightOptions: ['500ml', '1L'], isFeatured: true, isBestSeller: false, inStock: true },
  { id: '5', name: 'Salted Butter', slug: 'salted-butter', category: 'Butter', price: 299, discountPrice: 249, discount: 17, image: '🧈', rating: 4.5, reviews: 62, weightOptions: ['100g', '250g', '500g'], isFeatured: true, isBestSeller: false, inStock: true },
  { id: '6', name: 'Natural Curd', slug: 'natural-curd', category: 'Curd', price: 99, discountPrice: 79, discount: 20, image: '🫗', rating: 4.7, reviews: 134, weightOptions: ['500g', '1kg'], isFeatured: true, isBestSeller: false, inStock: true },
  { id: '7', name: 'Mozzarella Cheese', slug: 'mozzarella-cheese', category: 'Cheese', price: 399, discountPrice: 349, discount: 13, image: '🧀', rating: 4.6, reviews: 45, weightOptions: ['200g', '400g'], isFeatured: false, isBestSeller: false, inStock: true },
  { id: '8', name: 'Strawberry Yogurt', slug: 'strawberry-yogurt', category: 'Yogurt', price: 59, discountPrice: 49, discount: 17, image: '🍶', rating: 4.4, reviews: 88, weightOptions: ['100g', '200g'], isFeatured: false, isBestSeller: false, inStock: true },
  { id: '9', name: 'Badam Flavoured Milk', slug: 'badam-flavoured-milk', category: 'Flavoured Milk', price: 69, discountPrice: 59, discount: 14, image: '🥤', rating: 4.5, reviews: 56, weightOptions: ['200ml', '500ml'], isFeatured: false, isBestSeller: false, inStock: true },
  { id: '10', name: 'Masala Buttermilk', slug: 'masala-buttermilk', category: 'Buttermilk', price: 49, discountPrice: 39, discount: 20, image: '🥤', rating: 4.6, reviews: 72, weightOptions: ['200ml', '500ml'], isFeatured: false, isBestSeller: false, inStock: true },
]

function StarRating({ rating, size = 5 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${size === 5 ? 'w-5 h-5' : 'w-4 h-4'} ${i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
      ))}
      <span className="text-sm text-gray-500 ml-2">({rating})</span>
    </div>
  )
}

export default function ProductDetailPage() {
  const params = useParams()
  const slug = params.id as string

  const product = allProducts.find((p) => p.slug === slug)
  const [selectedWeight, setSelectedWeight] = useState(product?.weightOptions[0] ?? '')
  const [quantity, setQuantity] = useState(1)

  const relatedProducts = useMemo(() => {
    if (!product) return []
    return allProducts
      .filter((p) => p.slug !== slug)
      .sort(() => Math.random() - 0.5)
      .slice(0, 4)
  }, [product, slug])

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-7xl mb-6">😕</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Product not found</h1>
          <p className="text-gray-500 mb-6">The product you are looking for does not exist or has been removed.</p>
          <Link href="/shop" className="inline-flex items-center gap-2 text-green-600 font-medium hover:text-green-700">
            <ChevronLeft className="w-5 h-5" />
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-green-600">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-green-600">Shop</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-sm border p-10 flex items-center justify-center relative"
          >
            <span className="text-[6rem]">{product.image}</span>
            <button className="absolute top-4 right-4 p-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
            {product.discount > 0 && (
              <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-full">
                -{product.discount}%
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-3">
              {product.category}
            </div>
            <h1 className="text-3xl font-bold font-heading text-gray-900 mb-3">{product.name}</h1>
            <StarRating rating={product.rating} />
            <p className="text-gray-500 mt-1 text-sm">{product.reviews} reviews</p>

            <div className="flex items-baseline gap-3 mt-5">
              <span className="text-4xl font-bold text-green-600">₹{product.discountPrice}</span>
              {product.price > product.discountPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">₹{product.price}</span>
                  <span className="bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">
                    Save ₹{product.price - product.discountPrice}
                  </span>
                </>
              )}
            </div>

            <p className="text-gray-600 mt-5 leading-relaxed">
              Our {product.name.toLowerCase()} is made from the freshest milk sourced from local farms. 
              Packed with natural goodness and rich flavor, it is the perfect addition to your daily diet.
            </p>

            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Weight</h3>
              <div className="flex flex-wrap gap-2">
                {product.weightOptions.map((weight) => (
                  <button
                    key={weight}
                    onClick={() => setSelectedWeight(weight)}
                    className={`px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                      selectedWeight === weight
                        ? 'border-green-600 bg-green-50 text-green-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {weight}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-50 text-gray-600 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 py-3 font-medium text-gray-900 min-w-[3rem] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-gray-50 text-gray-600 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <button className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3.5 rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-sm">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-300 transition-colors">
                <Heart className="w-5 h-5" />
                Add to Wishlist
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8 p-5 bg-gray-50 rounded-xl">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Truck className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-xs text-gray-600 font-medium">Free Delivery</p>
                <p className="text-xs text-gray-400">On orders above ₹499</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <RotateCcw className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-xs text-gray-600 font-medium">7-Day Return</p>
                <p className="text-xs text-gray-400">Easy return policy</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-xs text-gray-600 font-medium">Secure Payment</p>
                <p className="text-xs text-gray-400">100% secure checkout</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedProducts.map((rp) => (
              <Link key={rp.id} href={`/shop/${rp.slug}`} className="block group">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all hover:-translate-y-1">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 flex items-center justify-center">
                    <span className="text-4xl group-hover:scale-110 transition-transform">{rp.image}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors text-sm line-clamp-1">{rp.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-lg font-bold text-green-600">₹{rp.discountPrice}</span>
                      {rp.price > rp.discountPrice && (
                        <span className="text-xs text-gray-400 line-through">₹{rp.price}</span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

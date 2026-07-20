'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, ChevronDown, Star } from 'lucide-react'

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

const categories = ['All', 'Ghee', 'Paneer', 'Fresh Cream', 'Milk', 'Butter', 'Curd', 'Cheese', 'Yogurt', 'Flavoured Milk', 'Buttermilk']

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
      ))}
      <span className="text-sm text-gray-500 ml-1">({rating})</span>
    </div>
  )
}

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000])
  const [sortBy, setSortBy] = useState('Newest')
  const [searchQuery, setSearchQuery] = useState('')
  const [showMobileFilter, setShowMobileFilter] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [showSortDropdown, setShowSortDropdown] = useState(false)
  const productsPerPage = 9

  const filteredProducts = useMemo(() => {
    let result = [...allProducts]

    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory)
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter((p) => p.name.toLowerCase().includes(q))
    }

    result = result.filter((p) => p.discountPrice >= priceRange[0] && p.discountPrice <= priceRange[1])

    switch (sortBy) {
      case 'Price: Low to High':
        result.sort((a, b) => a.discountPrice - b.discountPrice)
        break
      case 'Price: High to Low':
        result.sort((a, b) => b.discountPrice - a.discountPrice)
        break
      case 'Popular':
        result.sort((a, b) => b.reviews - a.reviews)
        break
      default:
        break
    }

    return result
  }, [selectedCategory, priceRange, sortBy, searchQuery])

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage)

  const sortOptions = ['Newest', 'Price: Low to High', 'Price: High to Low', 'Popular']

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold font-heading text-gray-900">Shop</h1>
          <p className="text-gray-500 mt-1">Discover our range of fresh dairy products</p>
        </div>
      </div>

      <div className="bg-white border-b sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4 py-3 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setSelectedCategory(cat); setCurrentPage(1) }}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-xl p-6 shadow-sm border sticky top-32">
              <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat}
                      onChange={() => { setSelectedCategory(cat); setCurrentPage(1) }}
                      className="accent-green-600"
                    />
                    <span className="text-sm text-gray-700">{cat}</span>
                  </label>
                ))}
              </div>

              <hr className="my-4" />

              <h3 className="font-semibold text-gray-900 mb-4">Price Range</h3>
              <div className="space-y-2">
                <input
                  type="range"
                  min={0}
                  max={2000}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full accent-green-600"
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>₹{priceRange[0]}</span>
                  <span>₹{priceRange[1]}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="relative flex-1 w-full sm:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1) }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                />
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setShowMobileFilter(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </button>

                <div className="relative">
                  <button
                    onClick={() => setShowSortDropdown(!showSortDropdown)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 min-w-[160px] justify-between"
                  >
                    {sortBy}
                    <ChevronDown className={`w-4 h-4 transition-transform ${showSortDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  {showSortDropdown && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setShowSortDropdown(false)} />
                      <div className="absolute right-0 top-full mt-1 w-52 bg-white rounded-xl shadow-lg border z-20 py-2">
                        {sortOptions.map((option) => (
                          <button
                            key={option}
                            onClick={() => { setSortBy(option); setShowSortDropdown(false) }}
                            className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 ${
                              sortBy === option ? 'text-green-600 font-medium' : 'text-gray-700'
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {paginatedProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-6xl mb-4">🔍</p>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            ) : (
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
              >
                {paginatedProducts.map((product, index) => (
                  <motion.div key={product.id} variants={item}>
                    <Link href={`/shop/${product.slug}`} className="block group">
                      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all hover:-translate-y-1">
                        <div className="relative bg-gradient-to-br from-green-50 to-emerald-50 p-8 flex items-center justify-center">
                          <span className="text-6xl group-hover:scale-110 transition-transform duration-300">{product.image}</span>
                          {product.discount > 0 && (
                            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                              -{product.discount}%
                            </div>
                          )}
                        </div>
                        <div className="p-4">
                          <p className="text-xs text-green-600 font-medium uppercase tracking-wide mb-1">{product.category}</p>
                          <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors line-clamp-1">{product.name}</h3>
                          <StarRating rating={product.rating} />
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xl font-bold text-green-600">₹{product.discountPrice}</span>
                            {product.price > product.discountPrice && (
                              <span className="text-sm text-gray-400 line-through">₹{product.price}</span>
                            )}
                          </div>
                          <button className="mt-3 w-full bg-green-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Prev
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-10 h-10 rounded-lg text-sm font-medium ${
                      currentPage === i + 1
                        ? 'bg-green-600 text-white'
                        : 'border border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showMobileFilter && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilter(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-gray-900 text-lg">Filters</h3>
              <button onClick={() => setShowMobileFilter(false)} className="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
            </div>
            <h4 className="font-medium text-gray-900 mb-3">Categories</h4>
            <div className="space-y-2 mb-6">
              {categories.map((cat) => (
                <label key={cat} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="mobileCategory"
                    checked={selectedCategory === cat}
                    onChange={() => { setSelectedCategory(cat); setCurrentPage(1) }}
                    className="accent-green-600"
                  />
                  <span className="text-sm text-gray-700">{cat}</span>
                </label>
              ))}
            </div>
            <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
            <input
              type="range"
              min={0}
              max={2000}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full accent-green-600"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>₹{priceRange[0]}</span>
              <span>₹{priceRange[1]}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

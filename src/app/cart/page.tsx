'use client'

import { useState } from 'react'
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, CreditCard } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const initialCartItems = [
  { id: '1', name: 'Pure Cow Ghee', slug: 'pure-cow-ghee', image: '🧈', price: 699, quantity: 2, weight: '500ml' },
  { id: '2', name: 'Fresh Paneer', slug: 'fresh-paneer', image: '🧀', price: 299, quantity: 1, weight: '250g' },
  { id: '3', name: 'Fresh Cream', slug: 'fresh-cream', image: '🥛', price: 149, quantity: 3, weight: '200ml' },
]

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems)

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 0
  const total = subtotal + shipping

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="w-32 h-32 rounded-full bg-orange-100 flex items-center justify-center mb-6">
              <ShoppingBag className="w-16 h-16 text-orange-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">Your Cart is Empty</h1>
            <p className="text-gray-500 mb-8 max-w-md">
              Looks like you haven't added any dairy products yet. Browse our fresh selection!
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-orange-500 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-orange-600 transition-all shadow-lg shadow-orange-200"
            >
              <ShoppingBag className="w-5 h-5" />
              Shop Now
            </Link>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <span className="text-gray-500">{cartItems.length} items</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-5"
              >
                <div className="w-16 h-16 rounded-xl bg-orange-50 flex items-center justify-center text-3xl shrink-0">
                  {item.image}
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-semibold text-gray-900 hover:text-orange-500 transition-colors truncate block"
                  >
                    {item.name}
                  </Link>
                  <p className="text-sm text-gray-400 mt-0.5">{item.weight}</p>
                  <p className="text-orange-500 font-semibold mt-1">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center bg-gray-50 rounded-xl p-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-500"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-semibold text-gray-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-500"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-right min-w-[80px]">
                    <p className="font-bold text-gray-900">₹{item.price * item.quantity}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}

            <div className="pt-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-500 transition-colors font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                Continue Shopping
              </Link>
            </div>
          </div>

          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-500">Free</span>
                </div>
                <div className="border-t border-gray-100 pt-4 flex justify-between text-lg">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-bold text-gray-900">₹{total}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="mt-6 w-full bg-orange-500 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-orange-600 transition-all shadow-lg shadow-orange-200"
              >
                <CreditCard className="w-5 h-5" />
                Proceed to Checkout
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

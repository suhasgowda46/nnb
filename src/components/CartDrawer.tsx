"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Minus, Plus, ShoppingBag } from "lucide-react"
import Link from "next/link"

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

const cartItems = [
  { id: 1, name: "Fresh Cow Milk", quantity: 2, price: 120, image: "🥛" },
  { id: 2, name: "Malai Paneer", quantity: 1, price: 180, image: "🧀" },
  { id: 3, name: "Pure Desi Ghee", quantity: 1, price: 450, image: "🫗" },
]

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/40 z-[110]"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[120] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#2E7D32]" />
                <span className="font-heading font-semibold text-lg">Your Cart ({itemCount})</span>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-[#1E293B] transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-3 bg-[#F8FAFC] rounded-xl"
                >
                  <span className="text-3xl">{item.image}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-[#1E293B]">{item.name}</p>
                    <p className="text-[#2E7D32] font-semibold text-sm mt-0.5">
                      ₹{item.price}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors">
                      <Minus className="w-3 h-3 text-gray-500" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                    <button className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors">
                      <Plus className="w-3 h-3 text-gray-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t px-6 py-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-heading font-bold text-xl text-[#1E293B]">₹{total}</span>
              </div>
              <p className="text-xs text-gray-400">Shipping calculated at checkout</p>
              <div className="flex gap-3">
                <Link
                  href="/cart"
                  onClick={onClose}
                  className="flex-1 text-center py-3 border-2 border-[#2E7D32] text-[#2E7D32] font-semibold rounded-lg hover:bg-[#2E7D32] hover:text-white transition-colors text-sm"
                >
                  View Cart
                </Link>
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="flex-1 text-center py-3 bg-[#2E7D32] text-white font-semibold rounded-lg hover:bg-[#1B5E20] transition-colors text-sm"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

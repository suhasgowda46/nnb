'use client'

import { useState } from 'react'
import { LayoutDashboard, Package, ShoppingCart, Users, Tag, BarChart3, Settings, LogOut, TrendingUp, DollarSign, PackageCheck, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

type TabId = 'dashboard' | 'products' | 'orders' | 'categories' | 'customers' | 'coupons' | 'reports' | 'settings'

const navItems: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'categories', label: 'Categories', icon: Tag },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'coupons', label: 'Coupons', icon: BarChart3 },
  { id: 'reports', label: 'Reports', icon: TrendingUp },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const recentOrders = [
  { customer: 'Rahul Sharma', product: 'Pure Cow Ghee', date: '20 Jul 2026', amount: 1398, status: 'Delivered' as const },
  { customer: 'Priya Patel', product: 'Fresh Paneer', date: '19 Jul 2026', amount: 299, status: 'Shipped' as const },
  { customer: 'Amit Singh', product: 'Fresh Cream', date: '19 Jul 2026', amount: 447, status: 'Processing' as const },
  { customer: 'Neha Gupta', product: 'Organic Milk', date: '18 Jul 2026', amount: 198, status: 'Delivered' as const },
  { customer: 'Vikram Joshi', product: 'Butter Pack', date: '18 Jul 2026', amount: 240, status: 'Pending' as const },
]

const allOrders = [
  { id: 'ORD-1001', customer: 'Rahul Sharma', product: 'Pure Cow Ghee', date: '20 Jul 2026', amount: 1398, status: 'Delivered' },
  { id: 'ORD-1002', customer: 'Priya Patel', product: 'Fresh Paneer', date: '19 Jul 2026', amount: 299, status: 'Shipped' },
  { id: 'ORD-1003', customer: 'Amit Singh', product: 'Fresh Cream', date: '19 Jul 2026', amount: 447, status: 'Processing' },
  { id: 'ORD-1004', customer: 'Neha Gupta', product: 'Organic Milk', date: '18 Jul 2026', amount: 198, status: 'Delivered' },
  { id: 'ORD-1005', customer: 'Vikram Joshi', product: 'Butter Pack', date: '18 Jul 2026', amount: 240, status: 'Pending' },
]

const products = [
  { image: '🧈', name: 'Pure Cow Ghee', category: 'Ghee', price: 699, stock: 45 },
  { image: '🧀', name: 'Fresh Paneer', category: 'Paneer', price: 299, stock: 30 },
  { image: '🥛', name: 'Organic Milk', category: 'Milk', price: 99, stock: 120 },
  { image: '🧈', name: 'Butter Pack', category: 'Butter', price: 120, stock: 60 },
  { image: '🍶', name: 'Flavored Yogurt', category: 'Yogurt', price: 89, stock: 25 },
]

const statusColors: Record<string, string> = {
  Delivered: 'bg-green-100 text-green-700',
  Shipped: 'bg-blue-100 text-blue-700',
  Processing: 'bg-yellow-100 text-yellow-700',
  Pending: 'bg-gray-100 text-gray-700',
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              {[
                { icon: DollarSign, value: '₹12,45,000', label: 'Total Revenue', color: 'bg-green-500' },
                { icon: ShoppingCart, value: '1,234', label: 'Total Orders', color: 'bg-blue-500' },
                { icon: Package, value: '50', label: 'Total Products', color: 'bg-orange-500' },
                { icon: Users, value: '5,678', label: 'Total Customers', color: 'bg-purple-500' },
              ].map((card, i) => {
                const Icon = card.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 overflow-hidden relative"
                  >
                    <div className={`absolute top-0 left-0 w-1 h-full ${card.color}`} />
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                        <p className="text-sm text-gray-400 mt-1">{card.label}</p>
                      </div>
                      <div className={`p-3 rounded-xl ${card.color.replace('bg-', 'bg-').replace('500', '100')}`}>
                        <Icon className={`w-6 h-6 ${card.color.replace('bg-', 'text-').replace('500', '600')}`} />
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-5">Recent Orders</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left py-3 text-sm font-medium text-gray-400">Customer</th>
                        <th className="text-left py-3 text-sm font-medium text-gray-400">Product</th>
                        <th className="text-left py-3 text-sm font-medium text-gray-400">Date</th>
                        <th className="text-left py-3 text-sm font-medium text-gray-400">Amount</th>
                        <th className="text-left py-3 text-sm font-medium text-gray-400">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order, i) => (
                        <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                          <td className="py-3 font-medium text-gray-900">{order.customer}</td>
                          <td className="py-3 text-gray-600">{order.product}</td>
                          <td className="py-3 text-gray-600">{order.date}</td>
                          <td className="py-3 font-semibold text-gray-900">₹{order.amount}</td>
                          <td className="py-3">
                            <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-medium ${statusColors[order.status]}`}>
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-5">Revenue Overview</h3>
                <div className="flex items-end justify-between gap-2 h-48">
                  {[65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 50, 88].map((height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: i * 0.03, duration: 0.5 }}
                      className="flex-1 bg-gradient-to-t from-orange-400 to-orange-300 rounded-t-lg hover:from-orange-500 hover:to-orange-400 transition-all cursor-pointer relative group"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ₹{height * 1000}
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="flex justify-between mt-3 text-xs text-gray-400">
                  <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                  <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                </div>
              </div>
            </div>
          </div>
        )

      case 'products':
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Products</h2>
              <button className="bg-orange-500 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-orange-600 transition-all shadow-lg shadow-orange-200">+ Add Product</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Product</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Category</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Price</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Stock</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{p.image}</span>
                          <span className="font-medium text-gray-900">{p.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-gray-600">{p.category}</td>
                      <td className="py-4 px-2 font-semibold text-gray-900">₹{p.price}</td>
                      <td className="py-4 px-2">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${p.stock > 50 ? 'bg-green-100 text-green-700' : p.stock > 20 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                          {p.stock}
                        </span>
                      </td>
                      <td className="py-4 px-2">
                        <div className="flex gap-2">
                          <button className="text-sm text-orange-500 hover:text-orange-600 font-medium">Edit</button>
                          <button className="text-sm text-red-400 hover:text-red-500 font-medium">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'orders':
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">All Orders</h2>
              <div className="flex gap-2">
                <select className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500">
                  <option>All Status</option>
                  <option>Delivered</option>
                  <option>Shipped</option>
                  <option>Processing</option>
                  <option>Pending</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Order ID</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Customer</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Product</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Date</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Amount</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {allOrders.map((order, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-2 font-medium text-gray-900">{order.id}</td>
                      <td className="py-4 px-2 text-gray-600">{order.customer}</td>
                      <td className="py-4 px-2 text-gray-600">{order.product}</td>
                      <td className="py-4 px-2 text-gray-600">{order.date}</td>
                      <td className="py-4 px-2 font-semibold text-gray-900">₹{order.amount}</td>
                      <td className="py-4 px-2">
                        <select
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-medium outline-none cursor-pointer ${statusColors[order.status] || 'bg-gray-100 text-gray-700'}`}
                          defaultValue={order.status}
                        >
                          <option>Delivered</option>
                          <option>Shipped</option>
                          <option>Processing</option>
                          <option>Pending</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      default:
        return (
          <div className="flex items-center justify-center h-64 text-gray-400">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 mx-auto mb-3" />
              <p className="font-medium">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} section coming soon</p>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <aside className="w-64 bg-white border-r border-gray-100 min-h-screen p-4 hidden lg:block">
          <div className="flex items-center gap-3 mb-8 px-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold">NNB</div>
            <div>
              <h2 className="font-bold text-gray-900">NNB Admin</h2>
              <p className="text-xs text-gray-400">Dashboard</p>
            </div>
          </div>
          <nav className="space-y-1">
            {navItems.map(item => {
              const Icon = item.icon
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    active
                      ? 'bg-orange-500 text-white shadow-lg shadow-orange-200'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>
          <div className="mt-8 pt-6 border-t border-gray-100">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-500 transition-all">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <div className="lg:hidden bg-white border-b border-gray-100 p-4 overflow-x-auto">
            <div className="flex gap-1">
              {navItems.map(item => {
                const Icon = item.icon
                const active = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap shrink-0 transition-all ${
                      active
                        ? 'bg-orange-500 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="p-4 lg:p-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {renderTab()}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

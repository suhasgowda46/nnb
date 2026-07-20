'use client'

import { useState } from 'react'
import { User, Package, Heart, MapPin, Bell, Settings, LogOut, Clock } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
] as const

type TabId = typeof tabs[number]['id']

const orders = [
  { id: '#ORD-001', date: '15 Jul 2026', items: 'Pure Cow Ghee, Fresh Paneer', total: 997, status: 'Delivered' as const },
  { id: '#ORD-002', date: '12 Jul 2026', items: 'Fresh Cream, Butter', total: 448, status: 'Shipped' as const },
  { id: '#ORD-003', date: '08 Jul 2026', items: 'Milk (6 Pack)', total: 354, status: 'Processing' as const },
]

const wishlist = [
  { id: 1, name: 'Pure Cow Ghee', price: 699, image: '🧈' },
  { id: 2, name: 'Organic Milk', price: 99, image: '🥛' },
  { id: 3, name: 'Fresh Paneer', price: 299, image: '🧀' },
  { id: 4, name: 'Flavored Yogurt', price: 89, image: '🍶' },
]

const addresses = [
  { id: 1, label: 'Home', street: '123 Dairy Lane, Andheri East', city: 'Mumbai', pincode: '400093' },
  { id: 2, label: 'Work', street: '456 Business Park, BKC', city: 'Mumbai', pincode: '400051' },
]

const notifications = [
  { id: 1, title: 'Order Delivered', message: 'Your order #ORD-001 has been delivered', time: '2 hours ago', read: false },
  { id: 2, title: 'Flash Sale', message: 'Get 20% off on Pure Cow Ghee - limited time!', time: '1 day ago', read: false },
  { id: 3, title: 'Order Shipped', message: 'Your order #ORD-002 is on its way', time: '2 days ago', read: true },
]

const statusColors = {
  Delivered: 'bg-green-100 text-green-700',
  Shipped: 'bg-blue-100 text-blue-700',
  Processing: 'bg-yellow-100 text-yellow-700',
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabId>('profile')

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Account</h1>
            <p className="text-gray-500 mt-1">Welcome back, John!</p>
          </div>
          <button className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors font-medium">
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
              {tabs.map(tab => {
                const Icon = tab.icon
                const active = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl whitespace-nowrap transition-all shrink-0 ${
                      active
                        ? 'bg-orange-500 text-white shadow-lg shadow-orange-200'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              {activeTab === 'profile' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Profile Information</h2>
                    <button className="text-sm font-medium text-orange-500 hover:text-orange-600 transition-colors">Edit</button>
                  </div>
                  <div className="flex items-center gap-5 mb-8">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-2xl font-bold">
                      JD
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">John Doe</h3>
                      <p className="text-gray-500">Premium Member</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-400">Full Name</label>
                      <p className="font-semibold text-gray-900">John Doe</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400">Email</label>
                      <p className="font-semibold text-gray-900">john@example.com</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400">Phone</label>
                      <p className="font-semibold text-gray-900">+91 9876543210</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400">Member Since</label>
                      <p className="font-semibold text-gray-900 flex items-center gap-2"><Clock className="w-4 h-4 text-gray-400" /> January 2025</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'orders' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Order History</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Order ID</th>
                          <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Date</th>
                          <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Items</th>
                          <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Total</th>
                          <th className="text-left py-3 px-2 text-sm font-medium text-gray-400">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map(order => (
                          <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                            <td className="py-4 px-2 font-medium text-gray-900">{order.id}</td>
                            <td className="py-4 px-2 text-gray-600">{order.date}</td>
                            <td className="py-4 px-2 text-gray-600">{order.items}</td>
                            <td className="py-4 px-2 font-semibold text-gray-900">₹{order.total}</td>
                            <td className="py-4 px-2">
                              <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium ${statusColors[order.status]}`}>
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'wishlist' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">My Wishlist</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {wishlist.map(item => (
                      <div key={item.id} className="bg-gray-50 rounded-xl p-4 text-center hover:shadow-sm transition-all">
                        <div className="text-4xl mb-3">{item.image}</div>
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-orange-500 font-bold mt-1">₹{item.price}</p>
                        <button className="mt-3 w-full bg-white border border-gray-200 text-gray-700 py-2 rounded-lg text-sm font-medium hover:border-orange-500 hover:text-orange-500 transition-all">
                          Add to Cart
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'addresses' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Saved Addresses</h2>
                    <button className="text-sm font-medium text-orange-500 hover:text-orange-600 transition-colors">+ Add New</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {addresses.map(addr => (
                      <div key={addr.id} className="border border-gray-100 rounded-xl p-5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-orange-500 bg-orange-50 px-2 py-1 rounded-lg">{addr.label}</span>
                          <div className="flex gap-2">
                            <button className="text-sm text-gray-400 hover:text-orange-500 transition-colors">Edit</button>
                            <button className="text-sm text-gray-400 hover:text-red-500 transition-colors">Delete</button>
                          </div>
                        </div>
                        <p className="text-gray-900 font-medium">{addr.street}</p>
                        <p className="text-gray-500 text-sm">{addr.city} — {addr.pincode}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Notifications</h2>
                  <div className="space-y-2">
                    {notifications.map(n => (
                      <div
                        key={n.id}
                        className={`p-4 rounded-xl flex items-start gap-4 transition-all ${
                          n.read ? 'bg-white' : 'bg-orange-50 border border-orange-100'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${n.read ? 'bg-gray-100' : 'bg-orange-100'}`}>
                          <Bell className={`w-5 h-5 ${n.read ? 'text-gray-400' : 'text-orange-500'}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className={`font-semibold ${n.read ? 'text-gray-700' : 'text-gray-900'}`}>{n.title}</h4>
                            {!n.read && <span className="w-2 h-2 rounded-full bg-orange-500" />}
                          </div>
                          <p className="text-sm text-gray-500 mt-0.5">{n.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Account Settings</h2>
                  <div className="space-y-5">
                    {[
                      { label: 'Email Notifications', desc: 'Receive order updates and offers via email' },
                      { label: 'SMS Alerts', desc: 'Get delivery status updates on your phone' },
                      { label: 'WhatsApp Updates', desc: 'Receive order confirmations on WhatsApp' },
                      { label: 'Two-Factor Authentication', desc: 'Add an extra layer of security to your account' },
                    ].map((setting, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div>
                          <p className="font-semibold text-gray-900">{setting.label}</p>
                          <p className="text-sm text-gray-500">{setting.desc}</p>
                        </div>
                        <div className={`w-12 h-7 rounded-full relative transition-colors cursor-pointer bg-gray-200`}>
                          <div className="w-5 h-5 rounded-full bg-white shadow absolute top-1 left-1 transition-all" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

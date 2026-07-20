'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const floatingMilk = [
  { emoji: '🥛', x: '10%', delay: 0 },
  { emoji: '💧', x: '25%', delay: 0.5 },
  { emoji: '🥛', x: '50%', delay: 1 },
  { emoji: '💧', x: '70%', delay: 1.5 },
  { emoji: '🥛', x: '85%', delay: 2 },
  { emoji: '💧', x: '92%', delay: 2.5 },
];

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-white to-[#E8F5E9]">
      {floatingMilk.map((item, i) => (
        <motion.span
          key={i}
          className="absolute text-3xl md:text-5xl opacity-20 pointer-events-none"
          style={{ left: item.x, top: '60%' }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 4,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.emoji}
        </motion.span>
      ))}

      <motion.div
        className="absolute top-20 left-10 w-32 h-32 rounded-full bg-green-100/40 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-20 right-16 w-40 h-40 rounded-full bg-green-100/30 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-24 h-24 rounded-full bg-gold/10 blur-2xl"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          className="text-5xl md:text-7xl font-heading font-black tracking-tight leading-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' as const }}
        >
          <span className="text-[#2E7D32]">NNB PRODUCTS</span>
          <br />
          <span className="text-dark">Freshness You Can Trust,</span>
          <br />
          <span className="text-dark">Quality You Can Taste.</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' as const }}
        >
          Farm-fresh dairy products delivered to your doorstep with guaranteed quality.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' as const }}
        >
          <Link
            href="/shop"
            className="rounded-full px-8 py-4 font-semibold bg-[#2E7D32] text-white hover:bg-[#1B5E20] transition-colors shadow-lg hover:shadow-xl"
          >
            Shop Now
          </Link>
          <Link
            href="/categories"
            className="rounded-full px-8 py-4 font-semibold border-2 border-[#2E7D32] text-[#2E7D32] hover:bg-[#2E7D32] hover:text-white transition-colors"
          >
            Explore Products
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

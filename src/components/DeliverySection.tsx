'use client';

import { motion } from 'framer-motion';

const deliveryFeatures = [
  { icon: '🚚', title: 'Fast Delivery', desc: 'Within 24 hours' },
  { icon: '📦', title: 'Fresh Packaging', desc: 'Eco-friendly & hygienic' },
  { icon: '⏰', title: 'Same Day Delivery', desc: 'Order before 10 AM' },
  { icon: '📍', title: 'Track Orders', desc: 'Real-time tracking' },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function DeliverySection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark">
            We Deliver Freshness
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            Fast, safe, and reliable delivery
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          {deliveryFeatures.map((feat, i) => (
            <motion.div
              key={i}
              variants={item}
              className="rounded-xl p-6 border border-gray-200 hover:border-[#2E7D32] transition-all duration-300 text-center"
            >
              <span className="text-4xl block mb-4">{feat.icon}</span>
              <h3 className="text-lg font-heading font-bold text-dark mb-1">
                {feat.title}
              </h3>
              <p className="text-gray-500 text-sm">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

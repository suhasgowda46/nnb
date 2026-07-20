'use client';

import { motion } from 'framer-motion';

const stats = [
  { value: '10,000+', label: 'Happy Customers' },
  { value: '50+', label: 'Products' },
  { value: '100%', label: 'Fresh Guarantee' },
  { value: '500+', label: 'Cities' },
];

export default function AboutSection() {
  return (
    <section className="py-20 px-4 bg-gray-bg">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' as const }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-6">
              About NNB Products
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              At NNB Products, we believe that great dairy starts with great care. From our family-owned farms to your table, every product is crafted with a commitment to purity, hygiene, and unmatched quality. We work directly with local farmers to bring you the freshest milk, ghee, paneer, and more &mdash; with no middlemen, no compromises.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our journey began with a simple mission: to make pure, chemical-free dairy accessible to every home. Today, we serve thousands of happy families across the country, and every product we deliver carries our promise of freshness.
            </p>

            <div className="border-l-4 border-[#2E7D32] pl-6 py-4 bg-white rounded-r-xl shadow-sm">
              <p className="text-xl font-heading font-semibold text-[#2E7D32] italic">
                &ldquo;Pure dairy, honest promise.&rdquo;
              </p>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-5"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className="rounded-2xl bg-white border border-gray-100 p-8 text-center shadow-sm hover:shadow-md transition-all duration-300"
                whileHover={{ scale: 1.03 }}
              >
                <p className="text-3xl md:text-4xl font-heading font-black text-[#2E7D32]">
                  {stat.value}
                </p>
                <p className="text-gray-500 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

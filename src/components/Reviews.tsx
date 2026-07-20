'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  { id: '1', name: 'Priya Sharma', rating: 5, text: 'Best ghee I have ever tasted. The aroma is incredible and the quality is top-notch!', location: 'Mumbai' },
  { id: '2', name: 'Rahul Verma', rating: 5, text: 'Fresh paneer delivered on time. So soft and delicious. My family loves it!', location: 'Delhi' },
  { id: '3', name: 'Anita Patel', rating: 5, text: 'The milk tastes just like what we used to get back home in the village. Pure and fresh.', location: 'Pune' },
  { id: '4', name: 'Vikram Singh', rating: 4, text: 'Great quality products. The butter is exceptionally creamy. Highly recommended!', location: 'Bangalore' },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function Reviews() {
  return (
    <section className="py-20 px-4 bg-[#FFF8E7]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            Trusted by thousands of happy families
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              variants={item}
              className="rounded-2xl p-6 bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < t.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-200'}
                  />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-4 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <p className="font-heading font-semibold text-dark">{t.name}</p>
                <p className="text-sm text-gray-400">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
